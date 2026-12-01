
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Experience
from .serializers import ExperienceSerializer


class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for retrieving published work experiences.
    """

    serializer_class = ExperienceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Experience.objects.filter(
            is_published=True
        ).prefetch_related("tech_stack")

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        experience_type = self.request.query_params.get(
            "type"
        )

        if experience_type:
            queryset = queryset.filter(
                experience_type=experience_type
            )

        return queryset
