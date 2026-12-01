
from rest_framework import serializers

from .models import Project, ProjectImage


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = [
            "id",
            "image",
            "caption",
            "alt_text",
        ]
        read_only_fields = fields


class ProjectCardSerializer(serializers.ModelSerializer):
    technologies = serializers.StringRelatedField(
        source="tech_stack",
        many=True,
        read_only=True,
    )

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "summary",
            "cover_image",
            "status",
            "technologies",
            "is_featured",
            "live_url",
            "repo_url",
        ]
        read_only_fields = fields


class ProjectDetailSerializer(serializers.ModelSerializer):
    technologies = serializers.StringRelatedField(
        source="tech_stack",
        many=True,
        read_only=True,
    )

    feature_list = serializers.ListField(
        child=serializers.CharField(),
        read_only=True,
    )

    images = ProjectImageSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "summary",
            "problem",
            "solution",
            "outcome",
            "features",
            "feature_list",
            "role",
            "technologies",
            "cover_image",
            "live_url",
            "repo_url",
            "status",
            "started_on",
            "completed_on",
            "is_featured",
            "images",
            "created_at",
        ]
        read_only_fields = fields
