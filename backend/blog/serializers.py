
from rest_framework import serializers

from .models import BlogPost, BlogCategory, BlogTag


class BlogCategorySerializer(serializers.ModelSerializer):
    post_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = BlogCategory
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "post_count",
        ]
        read_only_fields = fields


class BlogTagSerializer(serializers.ModelSerializer):
    post_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = BlogTag
        fields = [
            "id",
            "name",
            "slug",
            "post_count",
        ]
        read_only_fields = fields


class BlogPostListSerializer(serializers.ModelSerializer):
    category = serializers.StringRelatedField(read_only=True)

    tags = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name",
    )

    reading_time = serializers.IntegerField(read_only=True)

    class Meta:
        model = BlogPost
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "category",
            "tags",
            "cover_image",
            "cover_alt_text",
            "published_at",
            "is_featured",
            "reading_time",
        ]
        read_only_fields = fields


class BlogPostDetailSerializer(BlogPostListSerializer):
    class Meta(BlogPostListSerializer.Meta):
        fields = BlogPostListSerializer.Meta.fields + [
            "content",
            "seo_title",
            "seo_description",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields
