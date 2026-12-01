
from rest_framework import serializers

from .models import Artwork, Collection


class CollectionSerializer(serializers.ModelSerializer):
    # artwork_count = serializers.IntegerField(
    #     source="artworks.count",
    #     read_only=True,
    # )
    artwork_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Collection
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "artwork_count",
        ]
        read_only_fields = fields


class ArtworkSerializer(serializers.ModelSerializer):
    collection = serializers.StringRelatedField(read_only=True)

    medium_label = serializers.CharField(
        source="get_medium_display",
        read_only=True,
    )

    class Meta:
        model = Artwork
        fields = [
            "id",
            "title",
            "slug",
            "collection",
            "image",
            "alt_text",
            "medium",
            "medium_label",
            "dimensions",
            "year",
            "description",
            "is_featured",
            "created_at",
        ]
        read_only_fields = fields
