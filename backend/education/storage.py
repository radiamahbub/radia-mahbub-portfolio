
import uuid
from pathlib import PurePosixPath

import cloudinary.uploader

from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible


@deconstructible
class PrivateCloudinaryStorage(Storage):
    """
    Store original certificate PDFs as authenticated Cloudinary assets.

    These files are not available through ordinary public delivery URLs.
    """

    def __init__(self, folder="education/certificates"):
        self.folder = folder.strip("/")

    def get_available_name(self, name, max_length=None):
        """
        Generate a unique filename while respecting the FileField length.
        """
        path = PurePosixPath(name)

        unique_suffix = f"-{uuid.uuid4().hex}"
        extension = path.suffix
        folder_prefix = f"{self.folder}/" if self.folder else ""

        available_stem_length = None

        if max_length:
            available_stem_length = (
                max_length
                - len(folder_prefix)
                - len(unique_suffix)
                - len(extension)
            )

            if available_stem_length < 1:
                raise ValueError("The certificate filename is too long.")

        stem = path.stem

        if available_stem_length is not None:
            stem = stem[:available_stem_length]

        unique_name = f"{stem}{unique_suffix}{extension}"

        return f"{folder_prefix}{unique_name}"

    def _save(self, name, content):
        """
        Upload the PDF as a raw, authenticated Cloudinary asset.
        """
        content.seek(0)

        result = cloudinary.uploader.upload(
            content,
            public_id=name,
            resource_type="raw",
            type="authenticated",
            overwrite=False,
            invalidate=True,
        )

        return result["public_id"]

    def delete(self, name):
        """
        Delete the authenticated PDF from Cloudinary.
        """
        if not name:
            return

        cloudinary.uploader.destroy(
            name,
            resource_type="raw",
            type="authenticated",
            invalidate=True,
        )

    def exists(self, name):
        """
        Names are unique, so new uploads do not need an existence check.
        """
        return False

    def url(self, name):
        """
        Never generate a public URL for a private certificate.
        """
        raise ValueError(
            "Private certificate PDFs do not have public URLs."
        )

    def _open(self, name, mode="rb"):
        raise NotImplementedError(
            "Private certificate files cannot be opened through public storage."
        )
