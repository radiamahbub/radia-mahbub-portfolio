
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Education, Certification
from .serializers import (
    EducationSerializer,
    CertificationSerializer,
)


class EducationViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for published education records.
    """

    serializer_class = EducationSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Education.objects.filter(
            is_published=True
        )

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        return queryset


class CertificationViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for published certifications.
    """

    serializer_class = CertificationSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Certification.objects.filter(
            is_published=True
        )

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        return queryset
