
from rest_framework import serializers

from .models import Experience


class ExperienceSerializer(serializers.ModelSerializer):
    experience_type_label = serializers.CharField(
        source="get_experience_type_display",
        read_only=True,
    )

    technologies = serializers.StringRelatedField(
        source="tech_stack",
        many=True,
        read_only=True,
    )

    is_current = serializers.BooleanField(read_only=True)

    responsibility_list = serializers.ListField(
        child=serializers.CharField(),
        read_only=True,
    )

    achievement_list = serializers.ListField(
        child=serializers.CharField(),
        read_only=True,
    )

    class Meta:
        model = Experience
        fields = [
            "id",
            "role",
            "organization",
            "organization_url",
            "experience_type",
            "experience_type_label",
            "location",
            "description",
            "responsibilities",
            "responsibility_list",
            "achievements",
            "achievement_list",
            "technologies",
            "start_date",
            "end_date",
            "is_current",
            "is_featured",
            "created_at",
        ]
        read_only_fields = fields
