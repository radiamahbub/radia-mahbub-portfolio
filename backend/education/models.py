
from io import BytesIO

from PIL import Image, UnidentifiedImageError

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.files.storage import FileSystemStorage
from django.core.validators import FileExtensionValidator
from django.db import models
from django.utils.deconstruct import deconstructible

from .utils import watermark_certificate_preview


@deconstructible
class PrivateCertificateStorage(FileSystemStorage):
    def __init__(self, *args, **kwargs):
        kwargs["location"] = settings.PRIVATE_MEDIA_ROOT
        kwargs["base_url"] = None
        super().__init__(*args, **kwargs)


private_certificate_storage = PrivateCertificateStorage()


def validate_pdf_content(uploaded_file):
    """Check that an uploaded file has a PDF signature."""

    if uploaded_file.size > 20 * 1024 * 1024:
        raise ValidationError("Certificate PDF cannot exceed 20 MB.")

    position = uploaded_file.tell()

    try:
        uploaded_file.seek(0)
        signature = uploaded_file.read(5)

        if signature != b"%PDF-":
            raise ValidationError(
                "The uploaded certificate must be a valid PDF file."
            )
    finally:
        uploaded_file.seek(position)


def validate_preview_image(uploaded_file):
    """Validate the actual image format and its dimensions."""

    if uploaded_file.size > 10 * 1024 * 1024:
        raise ValidationError("Certificate preview cannot exceed 10 MB.")

    position = uploaded_file.tell()

    try:
        uploaded_file.seek(0)

        with Image.open(uploaded_file) as image:
            if image.format not in {"JPEG", "PNG", "WEBP"}:
                raise ValidationError(
                    "Preview must be a JPEG, PNG, or WebP image."
                )

            if image.width < 50 or image.height < 50:
                raise ValidationError(
                    "Certificate preview dimensions are too small."
                )

            image.verify()

    except ValidationError:
        raise
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError):
        raise ValidationError(
            "The uploaded certificate preview is not a valid image."
        )
    finally:
        uploaded_file.seek(position)


class Education(models.Model):
    institution = models.CharField(max_length=200)
    institution_url = models.URLField(blank=True)

    degree = models.CharField(
        max_length=200,
        help_text="Example: Bachelor of Science",
    )

    field_of_study = models.CharField(max_length=200, blank=True)
    location = models.CharField(max_length=150, blank=True)

    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)

    grade = models.CharField(
        max_length=100,
        blank=True,
        help_text="Optional GPA, CGPA, or result",
    )

    description = models.TextField(blank=True)

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "-end_date", "-start_date"]
        verbose_name_plural = "Education"

    def __str__(self):
        return f"{self.degree} - {self.institution}"

    def clean(self):
        super().clean()

        if self.start_date and self.end_date:
            if self.end_date < self.start_date:
                raise ValidationError({
                    "end_date": "End date cannot be before start date."
                })


class Certification(models.Model):
    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)

    issued_on = models.DateField(blank=True, null=True)
    expires_on = models.DateField(blank=True, null=True)

    credential_id = models.CharField(max_length=150, blank=True)
    credential_url = models.URLField(blank=True)

    certificate_file = models.FileField(
        storage=private_certificate_storage,
        upload_to="education/certificates/",
        blank=True,
        null=True,
        validators=[FileExtensionValidator(["pdf"])],
    )

    certificate_preview = models.ImageField(
        upload_to="education/certificate_previews/",
        blank=True,
        null=True,
    )

    description = models.TextField(blank=True)

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["sort_order", "-issued_on"]
        verbose_name_plural = "Certifications"

    def __str__(self):
        return f"{self.title} - {self.issuer}"

    def clean(self):
        super().clean()

        if self.issued_on and self.expires_on:
            if self.expires_on < self.issued_on:
                raise ValidationError({
                    "expires_on": "Expiry date cannot be before issue date."
                })

        if self.certificate_file:
            try:
                validate_pdf_content(self.certificate_file)
            except ValidationError as error:
                raise ValidationError({
                    "certificate_file": error.messages
                })

        if self.certificate_preview:
            try:
                validate_preview_image(self.certificate_preview)
            except ValidationError as error:
                raise ValidationError({
                    "certificate_preview": error.messages
                })

    def save(self, *args, **kwargs):
        # Validate before processing or saving uploaded files.
        self.full_clean()

        old_preview_name = None

        if self.pk:
            old_preview_name = (
                type(self).objects
                .filter(pk=self.pk)
                .values_list("certificate_preview", flat=True)
                .first()
            )

        update_fields = kwargs.get("update_fields")

        preview_is_being_saved = (
            update_fields is None
            or "certificate_preview" in update_fields
        )

        preview_changed = (
            self.certificate_preview
            and preview_is_being_saved
            and (
                self._state.adding
                or old_preview_name != self.certificate_preview.name
            )
        )

        if preview_changed:
            try:
                self.certificate_preview = watermark_certificate_preview(
                    self.certificate_preview
                )
            except Exception as error:
                raise ValidationError({
                    "certificate_preview": (
                        f"Could not process certificate preview: {error}"
                    )
                }) from error

            if update_fields is not None:
                kwargs["update_fields"] = (
                    set(update_fields) | {"certificate_preview"}
                )

        try:
            super().save(*args, **kwargs)

        except Exception:
            # Clean up a newly stored preview if the database save fails.
            if (
                preview_changed
                and self.certificate_preview
                and self.certificate_preview._committed
                and self.certificate_preview.name != old_preview_name
            ):
                self.certificate_preview.storage.delete(
                    self.certificate_preview.name
                )

            raise

        # Delete the old preview only after the new one is saved.
        if (
            preview_changed
            and old_preview_name
            and old_preview_name != self.certificate_preview.name
        ):
            self.certificate_preview.storage.delete(old_preview_name)
