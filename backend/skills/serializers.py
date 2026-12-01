
from rest_framework import serializers

from .models import Skill, SkillCategory


class SkillBriefSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = [
            "id",
            "name",
            "icon",
        ]
        read_only_fields = fields


class NestedSkillSerializer(serializers.ModelSerializer):
    proficiency_label = serializers.CharField(
        source="get_proficiency_display",
        read_only=True,
    )

    class Meta:
        model = Skill
        fields = [
            "id",
            "name",
            "proficiency",
            "proficiency_label",
            "icon",
            "description",
            "is_featured",
        ]
        read_only_fields = fields


class SkillSerializer(serializers.ModelSerializer):
    category = serializers.CharField(
        source="category.name",
        read_only=True,
    )

    proficiency_label = serializers.CharField(
        source="get_proficiency_display",
        read_only=True,
    )

    class Meta:
        model = Skill
        fields = [
            "id",
            "name",
            "category",
            "proficiency",
            "proficiency_label",
            "icon",
            "description",
            "is_featured",
        ]
        read_only_fields = fields


class SkillCategorySerializer(serializers.ModelSerializer):
    # skills = SkillBriefSerializer(
    #     many=True,
    #     read_only=True,
    # )
    skills = NestedSkillSerializer(many=True, read_only=True)

    class Meta:
        model = SkillCategory
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "skills",
        ]
        read_only_fields = fields
