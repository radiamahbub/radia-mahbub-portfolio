
from django.core.exceptions import ValidationError
from django.db import models


class Experience(models.Model):

    class ExperienceType(models.TextChoices):
        FULL_TIME = "full_time", "Full-time"
        PART_TIME = "part_time", "Part-time"
        INTERNSHIP = "internship", "Internship"
        FREELANCE = "freelance", "Freelance"
        VOLUNTEER = "volunteer", "Volunteer"
        TRAINING = "training", "Training"
        PROJECT = "project", "Project-based"

    role = models.CharField(max_length=150)
    organization = models.CharField(max_length=200)
    organization_url = models.URLField(blank=True)

    experience_type = models.CharField(
        max_length=20,
        choices=ExperienceType.choices
    )

    location = models.CharField(max_length=150, blank=True)

    description = models.TextField(blank=True)

    responsibilities = models.TextField(
        blank=True,
        help_text="Enter one responsibility per line"
    )

    achievements = models.TextField(
        blank=True,
        help_text="Enter one achievement per line"
    )

    tech_stack = models.ManyToManyField(
        "skills.Skill",
        related_name="experiences",
        blank=True
    )

    start_date = models.DateField()
    end_date = models.DateField(
        blank=True,
        null=True,
        help_text="Leave empty if this experience is ongoing"
    )

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "-start_date"]
        verbose_name_plural = "Experiences"

    def __str__(self):
        return f"{self.role} at {self.organization}"

    def clean(self):
        if self.start_date and self.end_date:
            if self.end_date < self.start_date:
                raise ValidationError({
                    "end_date": "End date cannot be before start date."
                })

    @property
    def is_current(self):
        return self.end_date is None

    @property
    def responsibility_list(self):
        return [
            line.strip()
            for line in self.responsibilities.splitlines()
            if line.strip()
        ]

    @property
    def achievement_list(self):
        return [
            line.strip()
            for line in self.achievements.splitlines()
            if line.strip()
        ]
