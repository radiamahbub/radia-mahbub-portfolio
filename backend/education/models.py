from django.conf import settings
from django.core.files.storage import FileSystemStorage
from django.utils.deconstruct import deconstructible
from PIL import Image, UnidentifiedImageError

from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models

from .storage import PrivateCloudinaryStorage
from .utils import generate_certificate_preview


def validate_pdf_content(uploaded_file):
    """Validate PDF signature and file size."""

    if uploaded_file.size > 20 * 1024 * 1024:
        raise ValidationError(
            "Certificate PDF cannot exceed 20 MB."
        )

    position = uploaded_file.tell()

    try:
        uploaded_file.seek(0)

        if uploaded_file.read(5) != b"%PDF-":
            raise ValidationError(
                "The uploaded certificate must be a valid PDF file."
            )
    finally:
        uploaded_file.seek(position)

@deconstructible
class PrivateCertificateStorage(FileSystemStorage):
    """
    Legacy storage reference retained for migration 0002.
    New certificate uploads use PrivateCloudinaryStorage.
    """

    def __init__(self, *args, **kwargs):
        kwargs["location"] = settings.PRIVATE_MEDIA_ROOT
        kwargs["base_url"] = None
        super().__init__(*args, **kwargs)

def validate_preview_image(uploaded_file):
    """Validate the actual preview image format and dimensions."""

    if uploaded_file.size > 10 * 1024 * 1024:
        raise ValidationError(
            "Certificate preview cannot exceed 10 MB."
        )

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
                    "Preview image dimensions are too small."
                )

            image.verify()

    except ValidationError:
        raise
    except (
        UnidentifiedImageError,
        OSError,
        Image.DecompressionBombError,
    ):
        raise ValidationError(
            "The certificate preview is not a valid image."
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

        if (
            self.start_date
            and self.end_date
            and self.end_date < self.start_date
        ):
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
        storage=PrivateCloudinaryStorage(),
        upload_to="",
        max_length=255,
        blank=True,
        null=True,
        validators=[
            FileExtensionValidator(["pdf"]),
        ],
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

        if (
            self.issued_on
            and self.expires_on
            and self.expires_on < self.issued_on
        ):
            raise ValidationError({
                "expires_on": "Expiry date cannot be before issue date."
            })

        # Validate the actual PDF only while it is a new upload.
        # Existing private Cloudinary files are not downloaded
        # during ordinary model validation.
        if (
            self.certificate_file
            and not self.certificate_file._committed
        ):
            validate_pdf_content(self.certificate_file)

        # Validate newly generated preview images.
        if (
            self.certificate_preview
            and not self.certificate_preview._committed
        ):
            validate_preview_image(self.certificate_preview)

    def save(self, *args, **kwargs):
        """
        When a new PDF is uploaded:
        1. Generate a first-page PNG preview.
        2. Apply the watermark.
        3. Save the PDF privately and the preview publicly.
        """

        new_pdf_uploaded = (
            self.certificate_file
            and not self.certificate_file._committed
        )

        if new_pdf_uploaded:
            self.certificate_preview = generate_certificate_preview(
                self.certificate_file
            )

        # Validate before saving either file.
        self.full_clean()

        old_preview_name = None

        if self.pk:
            old_preview_name = (
                type(self).objects
                .filter(pk=self.pk)
                .values_list("certificate_preview", flat=True)
                .first()
            )

        old_pdf_name = None

        if self.pk:
            old_pdf_name = (
                type(self).objects
                .filter(pk=self.pk)
                .values_list("certificate_file", flat=True)
                .first()
            )

        update_fields = kwargs.get("update_fields")

        if update_fields is not None and new_pdf_uploaded:
            kwargs["update_fields"] = (
                set(update_fields)
                | {"certificate_file", "certificate_preview"}
            )

        try:
            super().save(*args, **kwargs)

        except Exception:
            # Remove newly uploaded files if the database save fails.
            if (
                new_pdf_uploaded
                and self.certificate_file
                and self.certificate_file._committed
            ):
                self.certificate_file.storage.delete(
                    self.certificate_file.name
                )

            if (
                new_pdf_uploaded
                and self.certificate_preview
                and self.certificate_preview._committed
            ):
                self.certificate_preview.storage.delete(
                    self.certificate_preview.name
                )

            raise

        # Delete the previous files only after the new record is saved.
        if new_pdf_uploaded and old_pdf_name:
            self.certificate_file.storage.delete(old_pdf_name)

        if new_pdf_uploaded and old_preview_name:
            self.certificate_preview.storage.delete(old_preview_name)
