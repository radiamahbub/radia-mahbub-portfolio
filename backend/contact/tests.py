
from django.core.cache import cache
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from .models import ContactMessage


class ContactMessageAPITests(APITestCase):
    def setUp(self):
        self.url = reverse("contact")
        cache.clear()

        self.valid_payload = {
            "name": "Radia Mahbub",
            "email": "radia@example.com",
            "subject": "Portfolio inquiry",
            "message": (
                "Hello! I would like to discuss "
                "a development opportunity with you."
            ),
            "website": "",
        }

    def test_successful_contact_submission(self):
        response = self.client.post(
            self.url,
            self.valid_payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(
            response.data["detail"],
            "Thank you for contacting me! "
            "Your message has been received.",
        )

    def test_submission_without_optional_subject(self):
        payload = self.valid_payload.copy()
        payload.pop("subject")

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_submission_with_invalid_email(self):
        payload = self.valid_payload.copy()
        payload["email"] = "invalid-email"

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_submission_with_short_message(self):
        payload = self.valid_payload.copy()
        payload["message"] = "Too short"

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_submission_with_message_exceeding_max_length(self):
        payload = self.valid_payload.copy()
        payload["message"] = "A" * 4001

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_submission_with_filled_honeypot(self):
        payload = self.valid_payload.copy()
        payload["website"] = "https://spam.example.com"

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_submission_with_empty_name(self):
        payload = self.valid_payload.copy()
        payload["name"] = "   "

        response = self.client.post(
            self.url,
            payload,
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )
        self.assertEqual(ContactMessage.objects.count(), 0)
