
from django.utils import timezone
from rest_framework import serializers

from .models import Education, Certification


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = [
            "id",
            "institution",
            "institution_url",
            "degree",
            "field_of_study",
            "location",
            "start_date",
            "end_date",
            "grade",
            "description",
            "is_featured",
            "created_at",
        ]
        read_only_fields = fields


class CertificationSerializer(serializers.ModelSerializer):
    validity_status = serializers.SerializerMethodField()

    class Meta:
        model = Certification
        fields = [
            "id",
            "title",
            "issuer",
            "issued_on",
            "expires_on",
            "validity_status",
            "credential_id",
            "credential_url",
            "certificate_file",
            "description",
            "is_featured",
            "created_at",
        ]
        read_only_fields = fields

    def get_validity_status(self, obj):
        today = timezone.localdate()

        if not obj.expires_on:
            return "No expiry"

        if obj.expires_on < today:
            return "Expired"

        return "Valid"
