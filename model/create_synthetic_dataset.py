import random
from pathlib import Path
from typing import Tuple

from PIL import Image, ImageDraw, ImageFilter

BASE_DIR = Path(__file__).resolve().parent
DATASET_DIR = BASE_DIR / "dataset"

CLASSES = ["no_tumor", "glioma", "meningioma", "pituitary"]
IMAGE_SIZE = (224, 224)
TRAIN_PER_CLASS = 180
VAL_PER_CLASS = 40


def _noise_background(size: Tuple[int, int]) -> Image.Image:
  base = Image.new("RGB", size, (10, 20, 35))
  pixels = base.load()
  for x in range(size[0]):
    for y in range(size[1]):
      jitter = random.randint(0, 18)
      pixels[x, y] = (10 + jitter, 20 + jitter, 35 + jitter)
  return base.filter(ImageFilter.GaussianBlur(radius=1.4))


def _draw_no_tumor(draw: ImageDraw.ImageDraw, size: Tuple[int, int]) -> None:
  for _ in range(6):
    radius = random.randint(18, 36)
    x = random.randint(30, size[0] - 30)
    y = random.randint(30, size[1] - 30)
    draw.ellipse(
      (x - radius, y - radius, x + radius, y + radius),
      outline=(60, 85, 120),
      width=2
    )


def _draw_glioma(draw: ImageDraw.ImageDraw, size: Tuple[int, int]) -> None:
  radius = random.randint(26, 40)
  x = random.randint(40, size[0] - 40)
  y = random.randint(40, size[1] - 40)
  draw.ellipse(
    (x - radius, y - radius, x + radius, y + radius),
    fill=(235, 90, 90),
    outline=(255, 200, 200),
    width=3
  )


def _draw_meningioma(draw: ImageDraw.ImageDraw, size: Tuple[int, int]) -> None:
  radius = random.randint(28, 42)
  x = random.randint(40, size[0] - 40)
  y = random.randint(40, size[1] - 40)
  draw.ellipse(
    (x - radius, y - radius, x + radius, y + radius),
    outline=(120, 220, 240),
    width=5
  )


def _draw_pituitary(draw: ImageDraw.ImageDraw, size: Tuple[int, int]) -> None:
  x = random.randint(60, size[0] - 60)
  y = random.randint(60, size[1] - 60)
  spread = random.randint(28, 40)
  points = [(x, y - spread), (x - spread, y + spread), (x + spread, y + spread)]
  draw.polygon(points, fill=(120, 200, 140), outline=(200, 255, 220))


def _generate_image(label: str) -> Image.Image:
  image = _noise_background(IMAGE_SIZE)
  draw = ImageDraw.Draw(image)
  if label == "no_tumor":
    _draw_no_tumor(draw, IMAGE_SIZE)
  elif label == "glioma":
    _draw_glioma(draw, IMAGE_SIZE)
  elif label == "meningioma":
    _draw_meningioma(draw, IMAGE_SIZE)
  else:
    _draw_pituitary(draw, IMAGE_SIZE)
  return image.filter(ImageFilter.GaussianBlur(radius=0.6))


def _write_split(split: str, per_class: int) -> None:
  for label in CLASSES:
    target_dir = DATASET_DIR / split / label
    target_dir.mkdir(parents=True, exist_ok=True)
    for idx in range(per_class):
      image = _generate_image(label)
      image.save(target_dir / f"{label}_{idx}.png")


def main() -> None:
  if DATASET_DIR.exists():
    for path in DATASET_DIR.rglob("*.png"):
      path.unlink()
  _write_split("train", TRAIN_PER_CLASS)
  _write_split("val", VAL_PER_CLASS)
  print(f"Synthetic dataset created at {DATASET_DIR}")


if __name__ == "__main__":
  main()
