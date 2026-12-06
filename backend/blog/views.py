
from django.db.models import Count, Q
from django.utils import timezone
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import BlogPost, BlogCategory, BlogTag
from .serializers import (
    BlogCategorySerializer,
    BlogTagSerializer,
    BlogPostListSerializer,
    BlogPostDetailSerializer,
)


def public_posts_filter():
    """
    Return published or scheduled posts whose publication
    date has arrived.
    """

    now = timezone.now()

    return (
        Q(
            status=BlogPost.Status.PUBLISHED,
            published_at__lte=now,
        )
        |
        Q(
            status=BlogPost.Status.SCHEDULED,
            published_at__lte=now,
        )
    )


class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for published blog articles.
    """

    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        queryset = (
            BlogPost.objects
            .filter(public_posts_filter())
            .select_related("category")
            .prefetch_related("tags")
        )

        featured = self.request.query_params.get(
            "featured", ""
        ).lower()

        if featured in {"true", "1", "yes"}:
            queryset = queryset.filter(is_featured=True)

        category = self.request.query_params.get("category")

        if category:
            queryset = queryset.filter(category__slug=category)

        tag = self.request.query_params.get("tag")

        if tag:
            queryset = queryset.filter(tags__slug=tag)

        search = self.request.query_params.get("q")

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(excerpt__icontains=search)
            )

        return queryset.distinct()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return BlogPostDetailSerializer

        return BlogPostListSerializer



class BlogCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for categories containing public articles.
    """

    serializer_class = BlogCategorySerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        now = timezone.now()

        public_posts = BlogPost.objects.filter(
            public_posts_filter()
        )

        return (
            BlogCategory.objects
            .filter(posts__in=public_posts)
            .annotate(
                post_count=Count(
                    "posts",
                    filter=(
                        Q(
                            posts__status=BlogPost.Status.PUBLISHED,
                            posts__published_at__lte=now,
                        )
                        |
                        Q(
                            posts__status=BlogPost.Status.SCHEDULED,
                            posts__published_at__lte=now,
                        )
                    ),
                    distinct=True,
                )
            )
            .distinct()
            .order_by("sort_order", "name")
        )




class BlogTagViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Public API for tags attached to public articles.
    """

    serializer_class = BlogTagSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        now = timezone.now()

        public_posts = BlogPost.objects.filter(
            public_posts_filter()
        )

        return (
            BlogTag.objects
            .filter(posts__in=public_posts)
            .annotate(
                post_count=Count(
                    "posts",
                    filter=(
                        Q(
                            posts__status=BlogPost.Status.PUBLISHED,
                            posts__published_at__lte=now,
                        )
                        |
                        Q(
                            posts__status=BlogPost.Status.SCHEDULED,
                            posts__published_at__lte=now,
                        )
                    ),
                    distinct=True,
                )
            )
            .distinct()
            .order_by("name")
        )
