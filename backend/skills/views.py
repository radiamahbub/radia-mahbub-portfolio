
from django.db.models import Prefetch
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Skill, SkillCategory
from .serializers import (
    NestedSkillSerializer,
    SkillCategorySerializer,
    SkillSerializer,
)


class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for retrieving active skills.
    """

    serializer_class = SkillSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Skill.objects.filter(
            is_active=True,
        ).select_related("category")

        featured = self.request.query_params.get("featured", "").lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        category = self.request.query_params.get("category")

        if category:
            queryset = queryset.filter(category__slug=category)

        return queryset


class SkillCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for skill categories with their active skills.
    """

    serializer_class = SkillCategorySerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        active_skills = Skill.objects.filter(
            is_active=True,
        )

        return (
            SkillCategory.objects
            .filter(skills__is_active=True)
            .distinct()
            .prefetch_related(
                Prefetch(
                    "skills",
                    queryset=active_skills,
                )
            )
        )
