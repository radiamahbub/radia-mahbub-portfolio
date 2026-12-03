
from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    # Honeypot field: genuine visitors should leave this empty.
    website = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        max_length=200,
    )

    message = serializers.CharField(
        max_length=4000,
        trim_whitespace=True,
    )

    class Meta:
        model = ContactMessage
        fields = [
            "name",
            "email",
            "subject",
            "message",
            "website",
        ]

    def validate_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Please enter your name."
            )

        return value

    def validate_subject(self, value):
        return value.strip()

    def validate_message(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Please enter a message."
            )

        if len(value) < 10:
            raise serializers.ValidationError(
                "Your message must contain at least 10 characters."
            )

        return value

    def create(self, validated_data):
        validated_data.pop("website", None)

        return ContactMessage.objects.create(
            **validated_data
        )

    @property
    def is_spam(self):
        return bool(self.validated_data.get("website"))
