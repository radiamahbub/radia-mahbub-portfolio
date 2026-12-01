from django.db import models
from portfolio.utils import generate_unique_slug



class Collection(models.Model):
    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    description = models.CharField(max_length=255, blank=True)

    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "name"]
        verbose_name_plural = "Collections"

    def __str__(self):
        return self.name

    

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self, self.name, Collection
            )
        super().save(*args, **kwargs)


class Artwork(models.Model):

    class Medium(models.TextChoices):
        WATERCOLOR = "watercolor", "Watercolor"
        ACRYLIC = "acrylic", "Acrylic"
        OIL = "oil", "Oil Painting"
        PENCIL = "pencil", "Pencil"
        CHARCOAL = "charcoal", "Charcoal"
        DIGITAL = "digital", "Digital Art"
        MIXED = "mixed", "Mixed Media"
        OTHER = "other", "Other"

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)

    collection = models.ForeignKey(
        Collection,
        on_delete=models.SET_NULL,
        related_name="artworks",
        blank=True,
        null=True
    )

    image = models.ImageField(upload_to="gallery/artworks/")

    alt_text = models.CharField(
        max_length=200,
        help_text="Describe the artwork for screen readers"
    )

    medium = models.CharField(
        max_length=20,
        choices=Medium.choices,
        default=Medium.OTHER
    )

    dimensions = models.CharField(
        max_length=100,
        blank=True,
        help_text="Example: 12 × 16 inches"
    )

    year = models.PositiveSmallIntegerField(
        blank=True,
        null=True
    )

    description = models.TextField(
        blank=True,
        help_text="Optional story or inspiration behind the artwork"
    )

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)

    sort_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["sort_order", "-year", "-created_at"]

    def __str__(self):
        return self.title

    

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(
                self, self.title, Artwork
            )
        super().save(*args, **kwargs)






#from django.utils.text import slugify
# def save(self, *args, **kwargs):
    #     if not self.slug:
    #         base_slug = slugify(self.name)
    #         slug = base_slug
    #         counter = 1

    #         while Collection.objects.filter(slug=slug).exclude(pk=self.pk).exists():
    #             slug = f"{base_slug}-{counter}"
    #             counter += 1

    #         self.slug = slug

    #     super().save(*args, **kwargs)
# def save(self, *args, **kwargs):
    #     if not self.slug:
    #         base_slug = slugify(self.title)
    #         slug = base_slug
    #         counter = 1

    #         while Artwork.objects.filter(slug=slug).exclude(pk=self.pk).exists():
    #             slug = f"{base_slug}-{counter}"
    #             counter += 1

    #         self.slug = slug

    #     super().save(*args, **kwargs)