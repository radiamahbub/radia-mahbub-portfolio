from django.contrib import admin
from django.db import models
from django.db.models import Count, Q
from django.forms import Textarea
from django.utils import timezone
from django.utils.html import format_html

from .models import BlogCategory, BlogPost, BlogTag


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "post_count", "sort_order")
    list_editable = ("sort_order",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_post_count=Count("posts"))

    @admin.display(description="Posts", ordering="_post_count")
    def post_count(self, obj):
        return obj._post_count


@admin.register(BlogTag)
class BlogTagAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "post_count")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_post_count=Count("posts"))

    @admin.display(description="Posts", ordering="_post_count")
    def post_count(self, obj):
        return obj._post_count


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "cover", "category", "status", "published_at", "reading_time", "is_featured")
    list_editable = ("status", "is_featured")
    list_filter = ("status", "category", "is_featured", "tags")
    list_select_related = ("category",)
    search_fields = ("title", "excerpt", "content")
    date_hierarchy = "published_at"
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ("tags",)
    readonly_fields = ("created_at", "updated_at", "reading_time")
    save_on_top = True
    actions = ["publish_posts", "unpublish_posts", "feature_posts", "unfeature_posts"]

    # A taller, monospaced box is easier for writing Markdown
    formfield_overrides = {
        models.TextField: {"widget": Textarea(attrs={"rows": 24, "style": "width:100%;font-family:monospace;"})},
    }

    fieldsets = (
        ("Post Information", {"fields": ("title", "slug", "excerpt", "category", "tags")}),
        ("Content", {"fields": ("content",)}),
        ("Featured Image", {"fields": ("cover_image", "cover_alt_text")}),
        ("Publishing", {"fields": ("status", "published_at", "is_featured")}),
        ("SEO", {"classes": ("collapse",), "fields": ("seo_title", "seo_description")}),
        ("Timestamps", {"classes": ("collapse",), "fields": ("created_at", "updated_at", "reading_time")}),
    )

    @admin.display(description="Cover")
    def cover(self, obj):
        if obj.cover_image:
            return format_html('<img src="{}" style="height:40px;border-radius:4px;">', obj.cover_image.url)
        return "-"

    @admin.action(description="Publish selected posts")
    def publish_posts(self, request, queryset):
        now = timezone.now()
        # Posts with no date, or a future date, go live now
        queryset.filter(Q(published_at__isnull=True) | Q(published_at__gt=now)).update(published_at=now)
        queryset.update(status=BlogPost.Status.PUBLISHED)

    @admin.action(description="Move selected posts to drafts")
    def unpublish_posts(self, request, queryset):
        queryset.update(status=BlogPost.Status.DRAFT)

    @admin.action(description="Feature selected posts")
    def feature_posts(self, request, queryset):
        queryset.update(is_featured=True)

    @admin.action(description="Remove featured status")
    def unfeature_posts(self, request, queryset):
        queryset.update(is_featured=False)