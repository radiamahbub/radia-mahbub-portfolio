from django.contrib import admin
from django.shortcuts import redirect
from django.urls import reverse
from django.utils.html import format_html

from .models import SiteProfile, SocialLink

admin.site.site_header = "Portfolio Admin"
admin.site.site_title = "Portfolio Admin"
admin.site.index_title = "Manage your portfolio content"


class SocialLinkInline(admin.TabularInline):
    model = SocialLink
    extra = 1
    fields = ("platform", "label", "url", "icon", "sort_order", "is_active")


@admin.register(SiteProfile)
class SiteProfileAdmin(admin.ModelAdmin):
    list_display = ("full_name", "headline", "email", "is_available", "photo")
    readonly_fields = ("photo_preview", "created_at", "updated_at")
    inlines = [SocialLinkInline]
    fieldsets = (
        ("Identity", {"fields": ("full_name", "headline", "tagline", "profile_image", "photo_preview", "is_available")}),
        ("Home and About text", {"fields": ("short_intro", "about", "engineering_approach", "interests")}),
        ("Contact and resume", {"fields": ("email", "location", "resume_file")}),
        ("Timestamps", {"classes": ("collapse",), "fields": ("created_at", "updated_at")}),
    )

    @admin.display(description="Photo")
    def photo(self, obj):
        if obj.profile_image:
            return format_html('<img src="{}" style="height:36px;border-radius:50%;">', obj.profile_image.url)
        return "-"

    @admin.display(description="Current photo")
    def photo_preview(self, obj):
        if obj.profile_image:
            return format_html('<img src="{}" style="height:120px;border-radius:8px;">', obj.profile_image.url)
        return "No photo uploaded yet"

    # Only one profile: skip the list page and open the edit form directly
    def changelist_view(self, request, extra_context=None):
        profile = SiteProfile.objects.first()
        if profile:
            return redirect(reverse("admin:portfolio_siteprofile_change", args=[profile.pk]))
        return super().changelist_view(request, extra_context)

    def has_add_permission(self, request):
        return not SiteProfile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False