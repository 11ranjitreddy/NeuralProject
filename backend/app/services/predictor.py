from functools import lru_cache
from pathlib import Path
import numpy as np
from PIL import Image
import tensorflow as tf

from app.core.config import MODEL_PATH, UPLOAD_DIR

CLASSES = ["No Tumor", "Glioma", "Meningioma", "Pituitary"]


@lru_cache(maxsize=1)
def get_model() -> tf.keras.Model:
  if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model not found at {MODEL_PATH}")
  return tf.keras.models.load_model(MODEL_PATH)


def preprocess_image(image_path: Path) -> np.ndarray:
  image = Image.open(image_path).convert("RGB")
  image = image.resize((224, 224))
  data = np.array(image) / 255.0
  return np.expand_dims(data, axis=0)


def predict_from_file(file_name: str) -> tuple[str, float]:
  model = get_model()
  primary_path = (UPLOAD_DIR / file_name).resolve()
  if primary_path.exists():
    image_path = primary_path
  else:
    fallback_dir = Path(__file__).resolve().parents[2] / "uploads"
    fallback_path = (fallback_dir / file_name).resolve()
    if not fallback_path.exists():
      raise FileNotFoundError("Image not found")
    image_path = fallback_path
  input_data = preprocess_image(image_path)
  predictions = model.predict(input_data, verbose=0)[0]
  best_index = int(np.argmax(predictions))
  return CLASSES[best_index], float(predictions[best_index])
