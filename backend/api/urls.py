# from rest_framework.routers import DefaultRouter

# router = DefaultRouter()

# urlpatterns = router.urls


# from django.urls import path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView


# router = DefaultRouter()

# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
# ]

# urlpatterns += router.urls



# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView
# from skills.views import SkillCategoryViewSet, SkillViewSet


# router = DefaultRouter()

# router.register(
#     "skills",
#     SkillViewSet,
#     basename="skill",
# )

# router.register(
#     "skill-categories",
#     SkillCategoryViewSet,
#     basename="skill-category",
# )


# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
#     path("", include(router.urls)),
# ]


# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView
# from skills.views import SkillCategoryViewSet, SkillViewSet
# from projects.views import ProjectViewSet


# router = DefaultRouter()

# router.register(
#     "skills",
#     SkillViewSet,
#     basename="skill",
# )

# router.register(
#     "skill-categories",
#     SkillCategoryViewSet,
#     basename="skill-category",
# )

# router.register(
#     "projects",
#     ProjectViewSet,
#     basename="project",
# )


# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
#     path("", include(router.urls)),
# ]


# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView
# from skills.views import SkillCategoryViewSet, SkillViewSet
# from projects.views import ProjectViewSet
# from experience.views import ExperienceViewSet


# router = DefaultRouter()

# router.register(
#     "skills",
#     SkillViewSet,
#     basename="skill",
# )

# router.register(
#     "skill-categories",
#     SkillCategoryViewSet,
#     basename="skill-category",
# )

# router.register(
#     "projects",
#     ProjectViewSet,
#     basename="project",
# )

# router.register(
#     "experience",
#     ExperienceViewSet,
#     basename="experience",
# )


# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
#     path("", include(router.urls)),
# ]



# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView
# from skills.views import SkillCategoryViewSet, SkillViewSet
# from projects.views import ProjectViewSet
# from experience.views import ExperienceViewSet
# from education.views import EducationViewSet, CertificationViewSet


# router = DefaultRouter()

# router.register("skills", SkillViewSet, basename="skill")
# router.register("skill-categories", SkillCategoryViewSet, basename="skill-category")
# router.register("projects", ProjectViewSet, basename="project")
# router.register("experience", ExperienceViewSet, basename="experience")
# router.register("education", EducationViewSet, basename="education")
# router.register("certifications", CertificationViewSet, basename="certification")


# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
#     path("", include(router.urls)),
# ]



# from django.urls import include, path
# from rest_framework.routers import DefaultRouter

# from portfolio.views import ProfileView
# from skills.views import SkillCategoryViewSet, SkillViewSet
# from projects.views import ProjectViewSet
# from experience.views import ExperienceViewSet
# from education.views import EducationViewSet, CertificationViewSet
# from gallery.views import ArtworkViewSet, CollectionViewSet


# router = DefaultRouter()

# router.register("skills", SkillViewSet, basename="skill")
# router.register("skill-categories", SkillCategoryViewSet, basename="skill-category")
# router.register("projects", ProjectViewSet, basename="project")
# router.register("experience", ExperienceViewSet, basename="experience")
# router.register("education", EducationViewSet, basename="education")
# router.register("certifications", CertificationViewSet, basename="certification")
# router.register("artworks", ArtworkViewSet, basename="artwork")
# router.register("collections", CollectionViewSet, basename="collection")


# urlpatterns = [
#     path("profile/", ProfileView.as_view(), name="profile"),
#     path("", include(router.urls)),
# ]



# from drf_spectacular.utils import extend_schema
# from rest_framework import status
# from rest_framework.permissions import AllowAny
# from rest_framework.response import Response
# from rest_framework.throttling import ScopedRateThrottle
# from rest_framework.views import APIView

# from .serializers import ContactMessageSerializer


# class ContactMessageCreateView(APIView):
#     """
#     Public API for submitting portfolio contact messages.
#     """

#     permission_classes = [AllowAny]

#     throttle_classes = [ScopedRateThrottle]
#     throttle_scope = "contact"

#     @extend_schema(
#         summary="Submit a contact message",
#         description=(
#             "Allows visitors to send a message through "
#             "the portfolio contact form."
#         ),
#         request=ContactMessageSerializer,
#         responses={
#             201: {"description": "Message submitted successfully."},
#         },
#     )
#     def post(self, request):
#         serializer = ContactMessageSerializer(
#             data=request.data
#         )

#         serializer.is_valid(raise_exception=True)
#         serializer.save()

#         return Response(
#             {
#                 "detail": (
#                     "Thank you for contacting me! "
#                     "Your message has been received."
#                 )
#             },
#             status=status.HTTP_201_CREATED,
#         )



from django.urls import include, path
from rest_framework.routers import DefaultRouter

from portfolio.views import ProfileView
from skills.views import SkillCategoryViewSet, SkillViewSet
from projects.views import ProjectViewSet
from experience.views import ExperienceViewSet
from education.views import EducationViewSet, CertificationViewSet
from gallery.views import ArtworkViewSet, CollectionViewSet
from contact.views import ContactMessageCreateView
from blog.views import (
    BlogPostViewSet,
    BlogCategoryViewSet,
    BlogTagViewSet,
)


router = DefaultRouter()

# Skills
router.register("skills", SkillViewSet, basename="skill")
router.register("skill-categories", SkillCategoryViewSet, basename="skill-category")

# Projects and experience
router.register("projects", ProjectViewSet, basename="project")
router.register("experience", ExperienceViewSet, basename="experience")

# Education
router.register("education", EducationViewSet, basename="education")
router.register("certifications", CertificationViewSet, basename="certification")

# Gallery
router.register("artworks", ArtworkViewSet, basename="artwork")
router.register("collections", CollectionViewSet, basename="collection")

# Blog
router.register("blog/posts", BlogPostViewSet, basename="blog-post")
router.register("blog/categories", BlogCategoryViewSet, basename="blog-category")
router.register("blog/tags", BlogTagViewSet, basename="blog-tag")


urlpatterns = [
    path("profile/", ProfileView.as_view(), name="profile"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact"),
    path("", include(router.urls)),
]
