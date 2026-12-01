
from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models


class Education(models.Model):
    institution = models.CharField(max_length=200)
    institution_url = models.URLField(blank=True)

    degree = models.CharField(
        max_length=200,
        help_text="Example: Bachelor of Science"
    )

    field_of_study = models.CharField(max_length=200, blank=True)
    location = models.CharField(max_length=150, blank=True)

    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)

    grade = models.CharField(
        max_length=100,
        blank=True,
        help_text="Optional GPA, CGPA, or result"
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
        upload_to="education/certificates/",
        blank=True,
        null=True,
        validators=[FileExtensionValidator(["pdf"])]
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
        if self.issued_on and self.expires_on:
            if self.expires_on < self.issued_on:
                raise ValidationError({
                    "expires_on": "Expiry date cannot be before issue date."
                })
