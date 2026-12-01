
from django.core.exceptions import ValidationError
from django.db import models
from portfolio.utils import generate_unique_slug



class Project(models.Model):

    class Status(models.TextChoices):
        COMPLETED = "completed", "Completed"
        IN_PROGRESS = "in_progress", "In Progress"
        CONCEPT = "concept", "Concept"

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)

    summary = models.CharField(
        max_length=300,
        help_text="A short description for project cards"
    )

    # Case study content
    problem = models.TextField(blank=True)
    solution = models.TextField(blank=True)
    outcome = models.TextField(
        blank=True,
        help_text="Describe actual results or what you accomplished"
    )
    features = models.TextField(
        blank=True,
        help_text="Enter one feature per line"
    )
    role = models.CharField(
        max_length=150,
        blank=True,
        help_text="Example: Full-stack developer / Solo developer"
    )

    tech_stack = models.ManyToManyField(
        "skills.Skill",
        related_name="projects",
        blank=True
    )

    cover_image = models.ImageField(
        upload_to="projects/covers/",
        blank=True,
        null=True
    )

    live_url = models.URLField(blank=True)
    repo_url = models.URLField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.COMPLETED
    )

    started_on = models.DateField(blank=True, null=True)
    completed_on = models.DateField(blank=True, null=True)

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "-created_at"]

    def __str__(self):
        return self.title

    def clean(self):
        if (
            self.started_on
            and self.completed_on
            and self.completed_on < self.started_on
        ):
            raise ValidationError({
                "completed_on": "Completion date cannot be before the start date."
            })

  
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self, self.title, Project
            )
        super().save(*args, **kwargs)

    @property
    def feature_list(self):
        return [
            line.strip()
            for line in self.features.splitlines()
            if line.strip()
        ]


class ProjectImage(models.Model):
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.ImageField(upload_to="projects/gallery/")

    caption = models.CharField(max_length=200, blank=True)
    alt_text = models.CharField(
        max_length=200,
        blank=True,
        help_text="Describe the screenshot for screen readers"
    )

    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self):
        return f"{self.project.title} - Image"








#from django.utils.text import slugify

  # def save(self, *args, **kwargs):
    #     if not self.slug:
    #         base_slug = slugify(self.title)
    #         slug = base_slug
    #         counter = 1

    #         while Project.objects.filter(slug=slug).exclude(pk=self.pk).exists():
    #             slug = f"{base_slug}-{counter}"
    #             counter += 1

    #         self.slug = slug

    #     super().save(*args, **kwargs)