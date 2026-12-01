from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from .models import Artwork, Collection


class ArtworkInline(admin.TabularInline):
    model = Artwork
    extra = 1
    fields = ("title", "image", "preview", "alt_text", "medium", "year", "is_featured", "is_published", "sort_order")
    readonly_fields = ("preview",)

    @admin.display(description="Preview")
    def preview(self, obj):
        if obj.pk and obj.image:
            return format_html('<img src="{}" style="height:56px;border-radius:4px;">', obj.image.url)
        return "-"


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "artwork_count", "sort_order")
    list_editable = ("sort_order",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}
    inlines = [ArtworkInline]

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_artwork_count=Count("artworks"))

    @admin.display(description="Artworks", ordering="_artwork_count")
    def artwork_count(self, obj):
        return obj._artwork_count


@admin.register(Artwork)
class ArtworkAdmin(admin.ModelAdmin):
    list_display = ("title", "thumbnail", "collection", "medium", "year", "is_featured", "is_published", "sort_order")
    list_editable = ("is_featured", "is_published", "sort_order")
    list_filter = ("collection", "medium", "is_featured", "is_published")
    list_select_related = ("collection",)
    search_fields = ("title", "description", "alt_text")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview", "created_at")
    save_on_top = True
    actions = ["publish", "unpublish", "feature", "unfeature"]

    fieldsets = (
        ("Artwork Information", {"fields": ("title", "slug", "collection", "medium", "year")}),
        ("Image", {"fields": ("image", "image_preview", "alt_text")}),
        ("Artwork Story", {"fields": ("dimensions", "description")}),
        ("Publishing", {"fields": ("is_featured", "is_published", "sort_order")}),
        ("Timestamps", {"classes": ("collapse",), "fields": ("created_at",)}),
    )

    @admin.display(description="Thumbnail")
    def thumbnail(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:48px;border-radius:5px;">', obj.image.url)
        return "-"

    @admin.display(description="Image preview")
    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="max-height:200px;border-radius:8px;">', obj.image.url)
        return "No image uploaded"

    @admin.action(description="Publish selected")
    def publish(self, request, queryset):
        queryset.update(is_published=True)

    @admin.action(description="Unpublish selected")
    def unpublish(self, request, queryset):
        queryset.update(is_published=False)

    @admin.action(description="Mark selected as featured")
    def feature(self, request, queryset):
        queryset.update(is_featured=True)

    @admin.action(description="Remove featured from selected")
    def unfeature(self, request, queryset):
        queryset.update(is_featured=False)