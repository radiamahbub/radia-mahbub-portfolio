
from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Artwork, Collection
from .serializers import ArtworkSerializer, CollectionSerializer


class ArtworkViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for published artworks.
    """

    serializer_class = ArtworkSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        queryset = Artwork.objects.filter(
            is_published=True
        ).select_related("collection")

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        medium = self.request.query_params.get("medium")

        if medium:
            queryset = queryset.filter(medium=medium)

        collection = self.request.query_params.get("collection")

        if collection:
            queryset = queryset.filter(
                collection__slug=collection
            )

        return queryset


class CollectionViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for collections containing published artworks.
    """

    serializer_class = CollectionSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        return (
            Collection.objects
            .filter(artworks__is_published=True)
            .annotate(
                artwork_count=Count(
                    "artworks",
                    filter=Q(artworks__is_published=True),
                )
            )
            .distinct()
            .order_by("sort_order", "name")
        )
