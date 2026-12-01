from django.db import models
from portfolio.utils import generate_unique_slug
#from django.utils.text import slugify


class SkillCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(
        max_length=120,
        unique=True,
        blank=True
    )
    description = models.CharField(max_length=255, blank=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "name"]
        verbose_name_plural = "Skill Categories"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self, self.name, SkillCategory
            )
        super().save(*args, **kwargs)


class Skill(models.Model):

    class Proficiency(models.TextChoices):
        LEARNING = "learning", "Currently Learning"
        FAMILIAR = "familiar", "Familiar"
        PROFICIENT = "proficient", "Proficient"
        ADVANCED = "advanced", "Advanced"

    category = models.ForeignKey(
        SkillCategory,
        on_delete=models.CASCADE,
        related_name="skills"
    )

    name = models.CharField(max_length=100)
    proficiency = models.CharField(
        max_length=20,
        choices=Proficiency.choices,
        blank=True
    )

    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text="Lucide icon name, e.g. database"
    )

    description = models.CharField(max_length=255, blank=True)

    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["category__sort_order", "sort_order", "name"]
        constraints = [
            models.UniqueConstraint(
                fields=["category", "name"],
                name="unique_skill_per_category"
            )
        ]

    def __str__(self):
        return self.name
