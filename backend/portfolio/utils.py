
from django.utils.text import slugify


def generate_unique_slug(instance, value, model):
    base_slug = slugify(value, allow_unicode=True) or "item"

    slug = base_slug
    counter = 1

    while model.objects.filter(slug=slug).exclude(
        pk=instance.pk
    ).exists():
        slug = f"{base_slug}-{counter}"
        counter += 1

    return slug
