
from django.db.models import Prefetch

from drf_spectacular.utils import extend_schema
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import NotFound

from .models import SiteProfile, SocialLink
from .serializers import SiteProfileSerializer


class ProfileView(APIView):
    """
    Returns the portfolio owner's profile
    together with active social links.
    """

    permission_classes = [AllowAny]

    @extend_schema(
        summary="Retrieve portfolio profile",
        description="Returns the public profile and active social links.",
        responses=SiteProfileSerializer,
    )
    def get(self, request):
        profile = (
            SiteProfile.objects
            .prefetch_related(
                Prefetch(
                    "social_links",
                    queryset=SocialLink.objects.filter(is_active=True),
                )
            )
            .first()
        )

        if profile is None:
            raise NotFound("Portfolio profile has not been created yet.")

        serializer = SiteProfileSerializer(
            profile,
            context={"request": request},
        )

        return Response(serializer.data)
