
from django import forms
from django.contrib import admin
from django.db import models
from django.utils import timezone
from django.utils.html import format_html

from .models import Certification, Education


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = (
        "degree",
        "institution",
        "field_of_study",
        "period",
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
        "is_featured",
        "is_published",
    )

    search_fields = (
        "degree",
        "institution",
        "field_of_study",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-start_date", "sort_order")
    save_on_top = True

    fieldsets = (
        (
            "Academic Information",
            {
                "fields": (
                    "degree",
                    "field_of_study",
                    "institution",
                    "institution_url",
                    "location",
                    "grade",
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
            "Additional Details",
            {
                "fields": ("description",)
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
        start = (
            obj.start_date.strftime("%b %Y")
            if obj.start_date
            else "?"
        )

        end = (
            obj.end_date.strftime("%b %Y")
            if obj.end_date
            else "Ongoing"
        )

        return f"{start} to {end}"


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "issuer",
        "issued_on",
        "validity",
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
        "issuer",
        "is_featured",
        "is_published",
    )

    search_fields = (
        "title",
        "issuer",
        "credential_id",
    )

    readonly_fields = (
        "created_at",
        "certificate_preview_display",
        "certificate_preview",
    )

    ordering = ("-issued_on", "sort_order")
    save_on_top = True

    # Prevent Django admin from displaying a clickable link
    # to the original private PDF.
    formfield_overrides = {
        models.FileField: {
            "widget": forms.FileInput,
        },
    }

    fieldsets = (
        (
            "Certification Information",
            {
                "fields": (
                    "title",
                    "issuer",
                    "description",
                )
            },
        ),
        (
            "Credential",
            {
                "fields": (
                    "credential_id",
                    "credential_url",
                    "certificate_file",
                    "certificate_preview",
                    "certificate_preview_display",
                )
            },
        ),
        (
            "Validity",
            {
                "fields": (
                    "issued_on",
                    "expires_on",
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
                "fields": ("created_at",),
            },
        ),
    )

    @admin.display(description="Certificate preview")
    def certificate_preview_display(self, obj):
        if obj and obj.certificate_preview:
            return format_html(
                '<img src="{}" '
                'style="max-width:420px; max-height:300px; '
                'object-fit:contain; border-radius:8px;" />',
                obj.certificate_preview.url,
            )

        return "No preview generated yet."

    @admin.display(description="Validity", ordering="expires_on")
    def validity(self, obj):
        if not obj.expires_on:
            return "No expiry"

        if obj.expires_on < timezone.localdate():
            return "Expired"

        return "Valid"
