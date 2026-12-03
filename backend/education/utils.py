
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from django.core.files.base import ContentFile


def watermark_certificate_preview(uploaded_file):
    """
    Permanently embed a subtle RADIA MAHBUB watermark
    in the bottom-right corner of a certificate preview.
    """

    uploaded_file.seek(0)

    try:
        with Image.open(uploaded_file) as source:
            source.load()
            image = source.convert("RGBA")
    finally:
        uploaded_file.seek(0)

    width, height = image.size
    shortest_side = min(width, height)

    text = "RADIA MAHBUB"

    font_size = max(8, min(18, int(shortest_side * 0.025)))
    padding_x = max(6, int(font_size * 0.8))
    padding_y = max(4, int(font_size * 0.5))
    margin = max(6, int(shortest_side * 0.025))

    try:
        font = ImageFont.truetype("DejaVuSans.ttf", font_size)
    except OSError:
        font = ImageFont.load_default()

    overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    text_box = draw.textbbox((0, 0), text, font=font)

    text_width = text_box[2] - text_box[0]
    text_height = text_box[3] - text_box[1]

    box_width = text_width + padding_x * 2
    box_height = text_height + padding_y * 2

    # Keep the watermark within the image boundaries.
    scale = min(
        1,
        (width - 2 * margin) / box_width if width > 2 * margin else 0,
        (height - 2 * margin) / box_height if height > 2 * margin else 0,
    )

    if scale <= 0:
        raise ValueError("Image dimensions are too small for a watermark.")

    if scale < 1:
        font_size = max(6, int(font_size * scale))
        padding_x = max(2, int(padding_x * scale))
        padding_y = max(2, int(padding_y * scale))

        try:
            font = ImageFont.truetype("DejaVuSans.ttf", font_size)
        except OSError:
            font = ImageFont.load_default()

        text_box = draw.textbbox((0, 0), text, font=font)
        text_width = text_box[2] - text_box[0]
        text_height = text_box[3] - text_box[1]

        box_width = text_width + padding_x * 2
        box_height = text_height + padding_y * 2

    right = width - margin
    bottom = height - margin

    left = max(0, right - box_width)
    top = max(0, bottom - box_height)

    draw.rounded_rectangle(
        (left, top, right, bottom),
        radius=max(3, int(font_size * 0.3)),
        fill=(20, 18, 16, 155),
    )

    draw.text(
        (left + padding_x, top + padding_y - text_box[1]),
        text,
        font=font,
        fill=(255, 255, 255, 225),
    )

    watermarked = Image.alpha_composite(image, overlay)

    output = BytesIO()
    watermarked.save(output, format="PNG", optimize=True)
    output.seek(0)

    original_name = Path(uploaded_file.name).stem
    filename = f"{original_name}-watermarked.png"

    return ContentFile(output.read(), name=filename)
