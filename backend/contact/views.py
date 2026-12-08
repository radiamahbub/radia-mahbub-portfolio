
import logging

from django.conf import settings
from django.core.mail import send_mail
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer


logger = logging.getLogger(__name__)


class ContactMessageCreateView(APIView):
    """
    Public API for submitting portfolio contact messages.
    """

    permission_classes = [AllowAny]

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    @extend_schema(
        summary="Submit a contact message",
        description=(
            "Allows visitors to send a message through "
            "the portfolio contact form."
        ),
        request=ContactMessageSerializer,
        responses={
            201: {"description": "Message submitted successfully."},
        },
    )
    def post(self, request):
        serializer = ContactMessageSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        # Silently discard honeypot submissions.
        if not serializer.is_spam:
            contact_message = serializer.save()

            subject = (
                f"[Portfolio Contact] "
                f"{contact_message.subject or 'New message'}"
            )

            message = (
                f"You have received a new message through your portfolio.\n\n"
                f"Name: {contact_message.name}\n"
                f"Email: {contact_message.email}\n"
                f"Subject: {contact_message.subject or 'No subject'}\n"
                f"Received: {contact_message.created_at}\n\n"
                f"Message:\n{contact_message.message}\n"
            )

            try:
                send_mail(
                    subject=subject,
                    message=message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[
                        settings.CONTACT_NOTIFICATION_EMAIL
                    ],
                    reply_to=[contact_message.email],
                    fail_silently=False,
                )
            except Exception:
                logger.exception(
                    "Failed to send contact notification email "
                    "for message ID %s.",
                    contact_message.pk,
                )

        return Response(
            {
                "detail": (
                    "Thank you for contacting me! "
                    "Your message has been received."
                )
            },
            status=status.HTTP_201_CREATED,
        )
