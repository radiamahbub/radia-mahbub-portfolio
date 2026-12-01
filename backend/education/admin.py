from django.contrib import admin
from django.utils import timezone

from .models import Certification, Education


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = (
        "degree", "institution", "field_of_study", "period",
        "is_featured", "is_published", "sort_order",
    )
    list_editable = ("is_featured", "is_published", "sort_order")
    list_filter = ("is_featured", "is_published")
    search_fields = ("degree", "institution", "field_of_study")
    readonly_fields = ("created_at", "updated_at")
    save_on_top = True

    fieldsets = (
        ("Academic Information", {"fields": ("degree", "field_of_study", "institution", "institution_url", "location", "grade")}),
        ("Timeline", {"fields": ("start_date", "end_date")}),
        ("Additional Details", {"fields": ("description",)}),
        ("Publishing", {"fields": ("is_featured", "is_published", "sort_order")}),
        ("Timestamps", {"classes": ("collapse",), "fields": ("created_at", "updated_at")}),
    )

    @admin.display(description="Period", ordering="start_date")
    def period(self, obj):
        start = obj.start_date.strftime("%b %Y") if obj.start_date else "?"
        end = obj.end_date.strftime("%b %Y") if obj.end_date else "Ongoing"
        return f"{start} to {end}"


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = (
        "title", "issuer", "issued_on", "validity",
        "is_featured", "is_published", "sort_order",
    )
    list_editable = ("is_featured", "is_published", "sort_order")
    list_filter = ("issuer", "is_featured", "is_published")
    search_fields = ("title", "issuer", "credential_id")
    readonly_fields = ("created_at",)
    save_on_top = True

    fieldsets = (
        ("Certification Information", {"fields": ("title", "issuer", "description")}),
        ("Credential", {"fields": ("credential_id", "credential_url", "certificate_file")}),
        ("Validity", {"fields": ("issued_on", "expires_on")}),
        ("Publishing", {"fields": ("is_featured", "is_published", "sort_order")}),
        ("Timestamps", {"classes": ("collapse",), "fields": ("created_at",)}),
    )

    @admin.display(description="Validity", ordering="expires_on")
    def validity(self, obj):
        if not obj.expires_on:
            return "No expiry"
        return "Expired" if obj.expires_on < timezone.localdate() else "Valid"