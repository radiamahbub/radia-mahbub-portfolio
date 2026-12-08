
import logging

from django import forms
from django.contrib import admin
from django.core.files.storage import default_storage
from django.db import transaction
from django.forms.widgets import ClearableFileInput
from django.shortcuts import redirect
from django.urls import reverse
from django.utils.html import format_html

from .image_utils import create_profile_image_derivative
from .models import SiteProfile, SocialLink
from .storage import PrivateProfileImageStorage


logger = logging.getLogger(__name__)

admin.site.site_header = "Portfolio Admin"
admin.site.site_title = "Portfolio Admin"
admin.site.index_title = "Manage your portfolio content"

private_storage = PrivateProfileImageStorage()


class SocialLinkInline(admin.TabularInline):
    model = SocialLink
    extra = 1
    fields = (
        "platform",
        "label",
        "url",
        "icon",
        "sort_order",
        "is_active",
    )


class PrivateOriginalImageWidget(ClearableFileInput):
    """
    Displays the private filename without generating a public URL.
    Retains Django's normal clear-checkbox field behavior.
    """

    def render(self, name, value, attrs=None, renderer=None):
        file_input = super(
            ClearableFileInput,
            self,
        ).render(
            name,
            None,
            attrs,
            renderer,
        )

        if not value or not getattr(value, "name", None):
            return file_input

        checkbox_name = self.clear_checkbox_name(name)
        checkbox_id = self.clear_checkbox_id(name)

        clear_checkbox = format_html(
            '<label for="{}">'
            '<input type="checkbox" name="{}" id="{}" /> '
            'Clear private original'
            '</label>',
            checkbox_id,
            checkbox_name,
            checkbox_id,
        )

        return format_html(
            '<div>{}'
            '<p>Private original stored: {}</p>'
            '{}'
            '</div>',
            file_input,
            value.name,
            clear_checkbox,
        )


class SiteProfileAdminForm(forms.ModelForm):
    class Meta:
        model = SiteProfile
        fields = "__all__"
        widgets = {
            "profile_image_original": PrivateOriginalImageWidget,
        }


@admin.register(SiteProfile)
class SiteProfileAdmin(admin.ModelAdmin):
    form = SiteProfileAdminForm

    list_display = (
        "full_name",
        "headline",
        "email",
        "is_available",
        "photo",
    )

    readonly_fields = (
        "photo_preview",
        "created_at",
        "updated_at",
    )

    inlines = [SocialLinkInline]

    fieldsets = (
        (
            "Identity",
            {
                "fields": (
                    "full_name",
                    "headline",
                    "tagline",
                    "profile_image_original",
                    "photo_preview",
                    "is_available",
                )
            },
        ),
        (
            "Home and About text",
            {
                "fields": (
                    "short_intro",
                    "about",
                    "engineering_approach",
                    "interests",
                )
            },
        ),
        (
            "Contact and resume",
            {
                "fields": (
                    "email",
                    "location",
                    "resume_file",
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

    def _cleanup_new_uploads(self, request):
        """Best-effort cleanup of assets from a failed admin save."""

        derivative_name = getattr(
            request,
            "_new_profile_derivative",
            None,
        )
        original_name = getattr(
            request,
            "_new_profile_original",
            None,
        )

        try:
            if derivative_name:
                default_storage.delete(derivative_name)
        except Exception:
            logger.exception(
                "Could not clean up a failed profile derivative upload."
            )

        try:
            if original_name:
                private_storage.delete(original_name)
        except Exception:
            logger.exception(
                "Could not clean up a failed private profile upload."
            )

        request._new_profile_derivative = None
        request._new_profile_original = None

    def changeform_view(
        self,
        request,
        object_id=None,
        form_url="",
        extra_context=None,
    ):
        try:
            response = super().changeform_view(
                request,
                object_id,
                form_url,
                extra_context,
            )
        except Exception:
            logger.exception(
                "Unhandled error while saving SiteProfile in Django admin."
            )
            self._cleanup_new_uploads(request)
            raise

        # Keep tracking information until the entire admin save succeeds.
        request._new_profile_derivative = None
        request._new_profile_original = None

        return response

    def save_model(self, request, obj, form, change):
        old_profile_image = None
        old_original_image = None

        if change:
            old_profile = SiteProfile.objects.get(pk=obj.pk)

            old_profile_image = old_profile.profile_image.name
            old_original_image = (
                old_profile.profile_image_original.name
            )

        uploaded_image = request.FILES.get(
            "profile_image_original"
        )

        clear_original = (
            form.cleaned_data.get("profile_image_original") is False
        )

        try:
            if uploaded_image:
                derivative = create_profile_image_derivative(
                    uploaded_image
                )

                # Save the processed derivative to public storage.
                obj.profile_image.save(
                    derivative.name,
                    derivative,
                    save=False,
                )

                request._new_profile_derivative = (
                    obj.profile_image.name
                )

            elif clear_original:
                # Clearing the private original also clears its derivative.
                obj.profile_image = None

            # Saves the private original through its own storage backend.
            super().save_model(
                request,
                obj,
                form,
                change,
            )

            if uploaded_image:
                request._new_profile_original = (
                    obj.profile_image_original.name
                )

        except Exception:
            # Track any asset that was stored before the failure.
            if (
                obj.profile_image
                and obj.profile_image.name != old_profile_image
                and getattr(obj.profile_image, "_committed", False)
            ):
                request._new_profile_derivative = (
                    obj.profile_image.name
                )

            original_field = obj.profile_image_original

            if (
                uploaded_image
                and original_field
                and original_field.name != old_original_image
                and getattr(original_field, "_committed", False)
            ):
                request._new_profile_original = (
                    original_field.name
                )

            raise

        # Delete previous files only after the database transaction commits.
        if uploaded_image or clear_original:
            if (
                old_profile_image
                and old_profile_image != obj.profile_image.name
            ):
                transaction.on_commit(
                    lambda name=old_profile_image: (
                        default_storage.delete(name)
                    ),
                    robust=True,
                )

            if old_original_image:
                transaction.on_commit(
                    lambda name=old_original_image: (
                        private_storage.delete(name)
                    ),
                    robust=True,
                )

    @admin.display(description="Photo")
    def photo(self, obj):
        if not obj.profile_image:
            return "-"

        return format_html(
            '<img src="{}" width="36" height="36" '
            'style="object-fit:cover;border-radius:50%;" />',
            obj.profile_image.url,
        )

    @admin.display(description="Current photo")
    def photo_preview(self, obj):
        if not obj or not obj.profile_image:
            return "No photo uploaded yet"

        return format_html(
            '<img src="{}" width="120" height="120" '
            'style="object-fit:cover;border-radius:8px;" />',
            obj.profile_image.url,
        )

    def changelist_view(self, request, extra_context=None):
        profile = SiteProfile.objects.first()

        if profile:
            return redirect(
                reverse(
                    "admin:portfolio_siteprofile_change",
                    args=[profile.pk],
                )
            )

        return super().changelist_view(
            request,
            extra_context,
        )

    def has_add_permission(self, request):
        return not SiteProfile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False
