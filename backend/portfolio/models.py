from .storage import PrivateProfileImageStorage
from PIL import Image, UnidentifiedImageError

from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models


def validate_profile_image(value):
    """Validate profile image size and actual image format."""

    if not value:
        return

    # Skip validation for files already stored.
    # Only validate newly uploaded files.
    if getattr(value, "_committed", False):
        return  

    max_size = 5 * 1024 * 1024  # 5 MB

    file_size = getattr(value, "size", None)

    if file_size is not None and file_size > max_size:
        raise ValidationError("Profile image must not exceed 5 MB.")

    try:
        value.seek(0)

        with Image.open(value) as image:
            if image.format not in {"JPEG", "PNG", "WEBP"}:
                raise ValidationError("Profile image must be JPEG, PNG, or WebP.")

            image.verify()

    except (UnidentifiedImageError, OSError, ValueError):
        raise ValidationError("Upload a valid image file.")

    finally:
        value.seek(0)


def validate_resume_pdf(value):
    """Validate resume size and PDF file signature."""

    if not value:
        return
    
    # Skip validation for files already stored.
    # Only validate newly uploaded files.
    if getattr(value, "_committed", False):
        return

    max_size = 10 * 1024 * 1024  # 10 MB

    file_size = getattr(value, "size", None)

    if file_size is not None and file_size > max_size:
        raise ValidationError("Resume PDF must not exceed 10 MB.")

    try:
        value.seek(0)
        signature = value.read(5)

        if signature != b"%PDF-":
            raise ValidationError("Upload a valid PDF document.")

    finally:
        value.seek(0)

def validate_resume_extension(value):
    if not value:
        return

    # Existing Cloudinary files may not retain their original filename extension.
    # Validate the extension only when a new file is uploaded.
    if getattr(value, "_committed", False):
        return

    FileExtensionValidator(["pdf"])(value)

class SiteProfile(models.Model):
    """
    Stores the personal information for the portfolio owner.
    Only one profile can exist.
    """

    # A unique constant ensures that only one profile row can exist.
    singleton_key = models.BooleanField(
        default=True,
        unique=True,
        editable=False,
    )

    full_name = models.CharField(max_length=120)

    headline = models.CharField(
        max_length=160,
        help_text="Example: Full-stack Developer",
    )

    tagline = models.CharField(max_length=200, blank=True)

    short_intro = models.TextField(blank=True)
    about = models.TextField(blank=True)

    engineering_approach = models.TextField(blank=True)
    interests = models.TextField(blank=True)

    profile_image = models.ImageField(
        upload_to="profile/",
        blank=True,
        null=True,
        validators=[validate_profile_image],
    )

    profile_image_original = models.ImageField(
        storage=PrivateProfileImageStorage(),
        upload_to="profile/originals/",
        max_length=255,
        blank=True,
        null=True,
        validators=[validate_profile_image],
        help_text=(
            "Private original image. "
            "Only a processed, watermarked derivative is displayed publicly."
        ),
    )

    resume_file = models.FileField(
        upload_to="resume/",
        blank=True,
        null=True,
        validators=[
            validate_resume_extension,
            validate_resume_pdf,
        ],
    )

    email = models.EmailField(blank=True)
    location = models.CharField(max_length=120, blank=True)

    is_available = models.BooleanField(
        default=True,
        help_text="Display availability for new opportunities",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Portfolio Profile"
        verbose_name_plural = "Portfolio Profile"

    def __str__(self):
        return self.full_name


class SocialLink(models.Model):
    profile = models.ForeignKey(
        SiteProfile,
        on_delete=models.CASCADE,
        related_name="social_links",
    )

    platform = models.CharField(max_length=50)
    label = models.CharField(max_length=100, blank=True)
    url = models.URLField()

    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text="Lucide icon name, e.g. github",
    )

    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["sort_order", "platform"]

        constraints = [
            models.UniqueConstraint(
                fields=["profile", "platform"],
                name="unique_social_platform_per_profile",
            ),
        ]

    def __str__(self):
        return self.platform
