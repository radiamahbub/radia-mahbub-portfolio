
from django.contrib import admin

from .models import Experience


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = (
        "role",
        "organization",
        "experience_type",
        "period",
        "current",
        "is_featured",
        "is_published",
        "sort_order",
    )

    list_editable = (
        "is_featured",
        "is_published",
        "sort_order",
    )

    list_filter = (
        "experience_type",
        "is_featured",
        "is_published",
        "tech_stack",
    )

    search_fields = (
        "role",
        "organization",
        "description",
        "achievements",
    )

    filter_horizontal = ("tech_stack",)

    date_hierarchy = "start_date"

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    save_on_top = True

    ordering = ("-start_date", "sort_order")

    actions = [
        "publish",
        "unpublish",
        "feature",
        "unfeature",
    ]

    fieldsets = (
        (
            "Position",
            {
                "fields": (
                    "role",
                    "organization",
                    "organization_url",
                    "experience_type",
                    "location",
                )
            },
        ),
        (
            "Timeline",
            {
                "fields": (
                    "start_date",
                    "end_date",
                )
            },
        ),
        (
            "Details",
            {
                "fields": (
                    "description",
                    "responsibilities",
                    "achievements",
                    "tech_stack",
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

    @admin.display(description="Period", ordering="start_date")
    def period(self, obj):
        start = obj.start_date.strftime("%b %Y")

        end = (
            obj.end_date.strftime("%b %Y")
            if obj.end_date
            else "Present"
        )

        return f"{start} to {end}"

    @admin.display(boolean=True, description="Current")
    def current(self, obj):
        return obj.is_current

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
