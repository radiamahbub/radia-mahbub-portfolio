
from django.db.models import Prefetch
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Project, ProjectImage
from .serializers import (
    ProjectCardSerializer,
    ProjectDetailSerializer,
)


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for retrieving published portfolio projects.
    """

    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        queryset = Project.objects.filter(
            is_published=True
        ).prefetch_related("tech_stack")

        # Load project images only for individual project details.
        if self.action == "retrieve":
            queryset = queryset.prefetch_related(
                Prefetch(
                    "images",
                    queryset=ProjectImage.objects.order_by(
                        "sort_order", "id"
                    ),
                )
            )

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        status = self.request.query_params.get("status")

        if status:
            queryset = queryset.filter(status=status)

        technology = self.request.query_params.get("technology")

        if technology:
            queryset = queryset.filter(
                tech_stack__name__iexact=technology
            )

        return queryset.distinct()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProjectDetailSerializer

        return ProjectCardSerializer
