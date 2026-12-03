
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone

from portfolio.utils import generate_unique_slug


class BlogCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)

    slug = models.SlugField(
        max_length=120,
        unique=True,
        blank=True,
        allow_unicode=True,
    )

    description = models.CharField(max_length=255, blank=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "name"]
        verbose_name_plural = "Blog Categories"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self,
                self.name,
                BlogCategory,
            )

            if kwargs.get("update_fields") is not None:
                kwargs["update_fields"] = (
                    set(kwargs["update_fields"]) | {"slug"}
                )

        super().save(*args, **kwargs)


class BlogTag(models.Model):
    name = models.CharField(max_length=50, unique=True)

    slug = models.SlugField(
        max_length=60,
        unique=True,
        blank=True,
        allow_unicode=True,
    )

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self,
                self.name,
                BlogTag,
            )

            if kwargs.get("update_fields") is not None:
                kwargs["update_fields"] = (
                    set(kwargs["update_fields"]) | {"slug"}
                )

        super().save(*args, **kwargs)


class BlogPost(models.Model):

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        SCHEDULED = "scheduled", "Scheduled"
        PUBLISHED = "published", "Published"

    title = models.CharField(max_length=250)

    slug = models.SlugField(
        max_length=270,
        unique=True,
        blank=True,
        allow_unicode=True,
    )

    excerpt = models.CharField(
        max_length=350,
        help_text="A short introduction shown in blog previews",
    )

    content = models.TextField(
        help_text="Write your article in Markdown",
    )

    category = models.ForeignKey(
        BlogCategory,
        on_delete=models.SET_NULL,
        related_name="posts",
        blank=True,
        null=True,
    )

    tags = models.ManyToManyField(
        BlogTag,
        related_name="posts",
        blank=True,
    )

    cover_image = models.ImageField(
        upload_to="blog/covers/",
        blank=True,
        null=True,
    )

    cover_alt_text = models.CharField(max_length=200, blank=True)

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.DRAFT,
    )

    published_at = models.DateTimeField(
        blank=True,
        null=True,
        help_text="Set a future date to schedule publication",
    )

    is_featured = models.BooleanField(default=False)

    seo_title = models.CharField(max_length=70, blank=True)
    seo_description = models.CharField(max_length=160, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at", "-created_at"]
        indexes = [
            models.Index(fields=["status", "published_at"]),
        ]

    def __str__(self):
        return self.title

    def clean(self):
        super().clean()

        if (
            self.status == self.Status.SCHEDULED
            and not self.published_at
        ):
            raise ValidationError({
                "published_at": "Scheduled posts need a publish date."
            })

        if (
            self.status == self.Status.PUBLISHED
            and not self.published_at
        ):
            raise ValidationError({
                "published_at": (
                    "Published posts need a publication date."
                )
            })

    def save(self, *args, **kwargs):
        self.full_clean()

        update_fields = kwargs.get("update_fields")
        fields_to_update = set(update_fields) if update_fields is not None else None

        if not self.slug:
            self.slug = generate_unique_slug(
                self,
                self.title,
                BlogPost,
            )

            if fields_to_update is not None:
                fields_to_update.add("slug")

        if (
            self.status == self.Status.PUBLISHED
            and self.published_at is None
        ):
            self.published_at = timezone.now()

            if fields_to_update is not None:
                fields_to_update.add("published_at")

        if fields_to_update is not None:
            kwargs["update_fields"] = fields_to_update

        super().save(*args, **kwargs)

    @property
    def is_public(self):
        return (
            self.status in [
                self.Status.PUBLISHED,
                self.Status.SCHEDULED,
            ]
            and self.published_at is not None
            and self.published_at <= timezone.now()
        )

    @property
    def reading_time(self):
        word_count = len(self.content.split())
        return max(1, (word_count + 199) // 200)
