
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


# --------------------------------------------------
# SKILLS
# --------------------------------------------------

router.register(
    "skills",
    SkillViewSet,
    basename="skill",
)

router.register(
    "skill-categories",
    SkillCategoryViewSet,
    basename="skill-category",
)


# --------------------------------------------------
# PROJECTS AND EXPERIENCE
# --------------------------------------------------

router.register(
    "projects",
    ProjectViewSet,
    basename="project",
)

router.register(
    "experience",
    ExperienceViewSet,
    basename="experience",
)


# --------------------------------------------------
# EDUCATION AND CERTIFICATIONS
# --------------------------------------------------

router.register(
    "education",
    EducationViewSet,
    basename="education",
)

router.register(
    "certifications",
    CertificationViewSet,
    basename="certification",
)


# --------------------------------------------------
# GALLERY
# --------------------------------------------------

router.register(
    "artworks",
    ArtworkViewSet,
    basename="artwork",
)

router.register(
    "collections",
    CollectionViewSet,
    basename="collection",
)


# --------------------------------------------------
# BLOG
# --------------------------------------------------

router.register(
    "blog/posts",
    BlogPostViewSet,
    basename="blog-post",
)

router.register(
    "blog/categories",
    BlogCategoryViewSet,
    basename="blog-category",
)

router.register(
    "blog/tags",
    BlogTagViewSet,
    basename="blog-tag",
)


# --------------------------------------------------
# URL PATTERNS
# --------------------------------------------------

urlpatterns = [
    path(
        "profile/",
        ProfileView.as_view(),
        name="profile",
    ),

    path(
        "contact/",
        ContactMessageCreateView.as_view(),
        name="contact",
    ),

    path(
        "",
        include(router.urls),
    ),
]
