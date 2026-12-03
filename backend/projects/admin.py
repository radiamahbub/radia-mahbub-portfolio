
from django.contrib import admin
from django.utils.html import format_html

from .models import Project, ProjectImage


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1

    fields = (
        "image",
        "preview",
        "alt_text",
        "caption",
        "sort_order",
    )

    readonly_fields = ("preview",)
    ordering = ("sort_order",)

    @admin.display(description="Preview")
    def preview(self, obj):
        if obj.pk and obj.image:
            return format_html(
                '<img src="{}" width="84" height="56" '
                'style="object-fit:cover;border-radius:4px;" />',
                obj.image.url,
            )

        return "-"


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "cover",
        "status",
        "is_featured",
        "is_published",
        "sort_order",
        "created_at",
    )

    list_editable = (
        "status",
        "is_featured",
        "is_published",
        "sort_order",
    )

    list_filter = (
        "status",
        "is_featured",
        "is_published",
        "tech_stack",
    )

    search_fields = (
        "title",
        "summary",
        "problem",
        "solution",
    )

    date_hierarchy = "created_at"

    prepopulated_fields = {
        "slug": ("title",),
    }

    filter_horizontal = ("tech_stack",)
    inlines = [ProjectImageInline]

    readonly_fields = (
        "cover_preview",
        "created_at",
        "updated_at",
    )

    save_on_top = True

    ordering = ("sort_order", "-created_at")

    actions = [
        "publish",
        "unpublish",
        "feature",
        "unfeature",
    ]

    fieldsets = (
        (
            "Project Information",
            {
                "fields": (
                    "title",
                    "slug",
                    "summary",
                    "status",
                    "role",
                )
            },
        ),
        (
            "Case Study",
            {
                "fields": (
                    "problem",
                    "solution",
                    "outcome",
                    "features",
                )
            },
        ),
        (
            "Technologies & Media",
            {
                "fields": (
                    "tech_stack",
                    "cover_image",
                    "cover_preview",
                )
            },
        ),
        (
            "Project Links",
            {
                "fields": (
                    "live_url",
                    "repo_url",
                )
            },
        ),
        (
            "Timeline",
            {
                "fields": (
                    "started_on",
                    "completed_on",
                )
            },
        ),
        (
            "Publishing",
            {
                "fields": (
                    "is_featured",
                    "is_published",
                    "sort_order",
                )
            },
        ),
        (
            "Timestamps",
            {
                "classes": ("collapse",),
                "fields": (
                    "created_at",
                    "updated_at",
                ),
            },
        ),
    )

    @admin.display(description="Cover")
    def cover(self, obj):
        if not obj.cover_image:
            return "-"

        return format_html(
            '<img src="{}" width="66" height="44" '
            'style="object-fit:cover;border-radius:4px;" />',
            obj.cover_image.url,
        )

    @admin.display(description="Current cover")
    def cover_preview(self, obj):
        if not obj or not obj.cover_image:
            return "No cover uploaded yet"

        return format_html(
            '<img src="{}" style="max-width:240px;'
            'max-height:160px;object-fit:cover;border-radius:8px;" />',
            obj.cover_image.url,
        )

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
