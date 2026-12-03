
from django.contrib import admin
from django.db.models import Count

from .models import Skill, SkillCategory


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = (
        "name",
        "proficiency",
        "icon",
        "is_featured",
        "is_active",
        "sort_order",
    )
    ordering = ("sort_order", "name")


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "slug",
        "skill_count",
        "sort_order",
    )

    list_editable = ("sort_order",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("sort_order", "name")
    inlines = [SkillInline]

    def get_queryset(self, request):
        return (
            super()
            .get_queryset(request)
            .annotate(_skill_count=Count("skills"))
        )

    @admin.display(description="Skills", ordering="_skill_count")
    def skill_count(self, obj):
        return obj._skill_count


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "proficiency",
        "is_featured",
        "is_active",
        "sort_order",
    )

    list_editable = (
        "proficiency",
        "is_featured",
        "is_active",
        "sort_order",
    )

    list_filter = (
        "category",
        "proficiency",
        "is_active",
        "is_featured",
    )

    list_select_related = ("category",)

    search_fields = (
        "name",
        "description",
    )

    ordering = ("category__sort_order", "sort_order", "name")

    actions = [
        "feature",
        "unfeature",
        "activate",
        "deactivate",
    ]

    fieldsets = (
        (
            "Skill Information",
            {
                "fields": (
                    "category",
                    "name",
                    "proficiency",
                    "icon",
                    "description",
                )
            },
        ),
        (
            "Display Settings",
            {
                "fields": (
                    "is_featured",
                    "is_active",
                    "sort_order",
                )
            },
        ),
    )

    @admin.action(description="Mark selected as featured")
    def feature(self, request, queryset):
        queryset.update(is_featured=True)

    @admin.action(description="Remove featured from selected")
    def unfeature(self, request, queryset):
        queryset.update(is_featured=False)

    @admin.action(description="Activate selected")
    def activate(self, request, queryset):
        queryset.update(is_active=True)

    @admin.action(description="Deactivate selected")
    def deactivate(self, request, queryset):
        queryset.update(is_active=False)
