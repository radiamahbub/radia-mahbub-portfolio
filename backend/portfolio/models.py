
from django.core.validators import FileExtensionValidator
from django.db import models



class SiteProfile(models.Model):
    """
    Stores the personal information for the portfolio owner.
    Only one profile should exist.
    """

    full_name = models.CharField(max_length=120)
    headline = models.CharField(
        max_length=160,
        help_text="Example: Full-stack Developer"
    )
    tagline = models.CharField(max_length=200, blank=True)

    short_intro = models.TextField(blank=True)
    about = models.TextField(blank=True)

    engineering_approach = models.TextField(blank=True)
    interests = models.TextField(blank=True)

    profile_image = models.ImageField(
        upload_to="profile/",
        blank=True,
        null=True
    )

    resume_file = models.FileField(
        upload_to="resume/",
        blank=True,
        null=True,
        validators=[FileExtensionValidator(["pdf"])]
    )

    email = models.EmailField(blank=True)
    location = models.CharField(max_length=120, blank=True)

    is_available = models.BooleanField(
        default=True,
        help_text="Display availability for new opportunities"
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
        related_name="social_links"
    )

    platform = models.CharField(max_length=50)
    label = models.CharField(max_length=100, blank=True)
    url = models.URLField()
    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text="Lucide icon name, e.g. github"
    )

    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["sort_order", "platform"]

    def __str__(self):
        return self.platform
