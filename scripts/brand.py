"""Render the project's original camera-and-bowl mark (requires Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw

out = Path(__file__).resolve().parents[1] / "custom_components/hholove_localtuya/brand"
for size, name in ((256, "icon.png"), (512, "icon@2x.png")):
    image = Image.new("RGBA", (1024, 1024))
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((0, 0, 1023, 1023), radius=220, fill="#007e89")
    draw.rounded_rectangle((298, 125, 726, 590), radius=155, fill="#ffffff")
    draw.ellipse((381, 208, 643, 470), fill="#143c48")
    draw.ellipse((454, 281, 570, 397), fill="#66dedb")
    draw.ellipse((486, 292, 523, 329), fill="#ffffff")
    draw.rounded_rectangle((197, 669, 827, 744), radius=35, fill="#ffffff")
    draw.polygon(((244, 733), (780, 733), (699, 887), (325, 887)), fill="#ffffff")
    image.resize((size, size), Image.Resampling.LANCZOS).save(out / name, optimize=True)
