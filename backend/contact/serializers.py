
from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    # Honeypot field: genuine visitors leave this empty.
    website = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        max_length=200,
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

    # def validate_message(self, value):
    #     value = value.strip()

    #     if len(value) < 10:
    #         raise serializers.ValidationError(
    #             "Your message must contain at least 10 characters."
    #         )

    #     if not value:
    #         raise serializers.ValidationError(
    #             "Please enter a message."
    #         )

    #     return value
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

    def validate(self, attrs):
        if attrs.get("website"):
            raise serializers.ValidationError(
                "Unable to process this submission."
            )

        return attrs

    def create(self, validated_data):
        validated_data.pop("website", None)

        return ContactMessage.objects.create(
            **validated_data
        )
