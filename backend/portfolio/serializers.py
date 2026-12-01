
from rest_framework import serializers

from .models import SiteProfile, SocialLink


class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = [
            "id",
            "platform",
            "label",
            "url",
            "icon",
        ]
        read_only_fields = fields


class SiteProfileSerializer(serializers.ModelSerializer):
    social_links = SocialLinkSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = SiteProfile
        fields = [
            "id",
            "full_name",
            "headline",
            "tagline",
            "short_intro",
            "about",
            "engineering_approach",
            "interests",
            "profile_image",
            "resume_file",
            "email",
            "location",
            "is_available",
            "social_links",
        ]
        read_only_fields = fields
