
from io import BytesIO

from PIL import Image, ImageDraw, ImageFont
from django.core.files.base import ContentFile


def create_profile_image_derivative(uploaded_file):
    """
    Create a resized, watermarked WebP derivative.
    The original uploaded file remains untouched.
    """

    uploaded_file.seek(0)

    with Image.open(uploaded_file) as source:
        image = source.convert("RGB")

    # Resize without enlarging smaller images.
    image.thumbnail(
        (1200, 1500),
        Image.Resampling.LANCZOS,
    )

    width, height = image.size
    draw = ImageDraw.Draw(image)

    watermark_text = "RADIA MAHBUB"

    font_size = max(12, min(24, width // 35))

    try:
        font = ImageFont.truetype(
            "DejaVuSans.ttf",
            font_size,
        )
    except OSError:
        font = ImageFont.load_default()

    bbox = draw.textbbox(
        (0, 0),
        watermark_text,
        font=font,
    )

    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    padding = max(8, width // 70)
    margin = max(10, width // 60)

    box_width = text_width + padding * 2
    box_height = text_height + padding * 2

    # Keep the watermark inside the image boundaries.
    x = max(margin, width - box_width - margin)
    y = max(margin, height - box_height - margin)

    # Semi-transparent watermark background.
    overlay = Image.new(
        "RGBA",
        image.size,
        (0, 0, 0, 0),
    )

    overlay_draw = ImageDraw.Draw(overlay)

    overlay_draw.rounded_rectangle(
        (
            x,
            y,
            min(width, x + box_width),
            min(height, y + box_height),
        ),
        radius=8,
        fill=(21, 19, 17, 150),
    )

    image = Image.alpha_composite(
        image.convert("RGBA"),
        overlay,
    )

    draw = ImageDraw.Draw(image)

    draw.text(
        (x + padding, y + padding),
        watermark_text,
        font=font,
        fill=(245, 240, 232, 220),
    )

    output = BytesIO()

    image.convert("RGB").save(
        output,
        format="WEBP",
        quality=82,
        method=6,
    )

    output.seek(0)

    return ContentFile(
        output.read(),
        name="radia-mahbub-profile.webp",
    )
