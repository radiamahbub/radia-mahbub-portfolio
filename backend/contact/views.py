
import logging

import requests
from django.conf import settings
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
        serializer = ContactMessageSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        # Silently discard honeypot submissions.
        if not serializer.is_spam:
            contact_message = serializer.save()

            subject = (
                f"[Portfolio Contact] "
                f"{contact_message.subject or 'New message'}"
            )

            message = (
                "You have received a new message through your portfolio.\n\n"
                f"Name: {contact_message.name}\n"
                f"Email: {contact_message.email}\n"
                f"Subject: {contact_message.subject or 'No subject'}\n"
                f"Received: {contact_message.created_at}\n\n"
                f"Message:\n{contact_message.message}\n"
            )

            payload = {
                "sender": {
                    "name": "Radia Mahbub",
                    "email": settings.DEFAULT_FROM_EMAIL,
                },
                "to": [
                    {
                        "email": settings.CONTACT_NOTIFICATION_EMAIL,
                    }
                ],
                "replyTo": {
                    "email": contact_message.email,
                    "name": contact_message.name,
                },
                "subject": subject,
                "textContent": message,
            }

            headers = {
                "accept": "application/json",
                "api-key": settings.BREVO_API_KEY,
                "content-type": "application/json",
            }

            try:
                response = requests.post(
                    "https://api.brevo.com/v3/smtp/email",
                    headers=headers,
                    json=payload,
                    timeout=15,
                )
                response.raise_for_status()

            except requests.RequestException:
                logger.exception(
                    "Failed to send contact notification through Brevo "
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
