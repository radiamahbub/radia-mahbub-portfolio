
import posixpath
import uuid

from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible

import cloudinary.uploader


@deconstructible
class PrivateProfileImageStorage(Storage):
    """
    Stores original profile images as authenticated Cloudinary images.
    Does not expose public delivery URLs.
    """

    def _save(self, name, content):
        name = name.replace("\\", "/")

        public_id = posixpath.splitext(name)[0]

        content.seek(0)

        result = cloudinary.uploader.upload(
            content,
            public_id=public_id,
            resource_type="image",
            type="authenticated",
            overwrite=False,
            invalidate=True,
        )

        return result["public_id"]

    def delete(self, name):
        if not name:
            return

        cloudinary.uploader.destroy(
            name,
            resource_type="image",
            type="authenticated",
            invalidate=True,
        )

    def exists(self, name):
        return False

    def url(self, name):
        raise ValueError(
            "Private profile originals do not have public URLs."
        )

    def _open(self, name, mode="rb"):
        raise NotImplementedError(
            "Private profile originals cannot be opened through public storage."
        )

    def get_available_name(self, name, max_length=None):
        name = name.replace("\\", "/")

        directory, filename = posixpath.split(name)
        stem, extension = posixpath.splitext(filename)

        unique_filename = (
            f"{stem}_{uuid.uuid4().hex}{extension}"
        )

        if directory:
            return posixpath.join(
                directory,
                unique_filename,
            )

        return unique_filename
