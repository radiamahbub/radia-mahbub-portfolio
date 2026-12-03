
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer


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
            serializer.save()

        return Response(
            {
                "detail": (
                    "Thank you for contacting me! "
                    "Your message has been received."
                )
            },
            status=status.HTTP_201_CREATED,
        )
