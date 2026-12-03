
from urllib.parse import quote, urlencode

from django.contrib import admin
from django.utils.html import format_html

from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "subject",
        "preview",
        "status",
        "created_at",
        "reply",
    )

    list_editable = ("status",)

    list_filter = ("status", "created_at")
    search_fields = ("name", "email", "subject", "message")
    date_hierarchy = "created_at"
    ordering = ("-created_at",)

    save_on_top = True

    actions = [
        "mark_as_read",
        "mark_as_replied",
        "archive_messages",
    ]

    readonly_fields = (
        "name",
        "email",
        "subject",
        "message",
        "created_at",
        "updated_at",
    )

    fieldsets = (
        (
            "Sender Information",
            {"fields": ("name", "email")},
        ),
        (
            "Message",
            {"fields": ("subject", "message")},
        ),
        (
            "Management",
            {"fields": ("status",)},
        ),
        (
            "Timestamps",
            {
                "classes": ("collapse",),
                "fields": ("created_at", "updated_at"),
            },
        ),
    )

    def has_add_permission(self, request):
        return False

    def change_view(
        self,
        request,
        object_id,
        form_url="",
        extra_context=None,
    ):
        if request.method == "GET":
            ContactMessage.objects.filter(
                pk=object_id,
                status=ContactMessage.Status.NEW,
            ).update(
                status=ContactMessage.Status.READ,
            )

        return super().change_view(
            request,
            object_id,
            form_url,
            extra_context,
        )

    @admin.display(description="Message")
    def preview(self, obj):
        text = obj.message

        return (
            text[:60] + "..."
            if len(text) > 60
            else text
        )

    @admin.display(description="Reply")
    def reply(self, obj):
        subject = (
            f"Re: {obj.subject}"
            if obj.subject
            else "Re: your message"
        )

        query = urlencode(
            {"subject": subject},
            quote_via=quote,
        )

        return format_html(
            '<a href="mailto:{}?{}">Reply by email</a>',
            obj.email,
            query,
        )

    @admin.action(description="Mark selected messages as read")
    def mark_as_read(self, request, queryset):
        queryset.update(
            status=ContactMessage.Status.READ,
        )

    @admin.action(description="Mark selected messages as replied")
    def mark_as_replied(self, request, queryset):
        queryset.update(
            status=ContactMessage.Status.REPLIED,
        )

    @admin.action(description="Archive selected messages")
    def archive_messages(self, request, queryset):
        queryset.update(
            status=ContactMessage.Status.ARCHIVED,
        )
