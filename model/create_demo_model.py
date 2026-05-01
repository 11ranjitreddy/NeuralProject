import tensorflow as tf
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "brain_tumor_cnn.h5"
IMG_SIZE = (224, 224)


def build_demo_model() -> tf.keras.Model:
  model = tf.keras.Sequential(
    [
      tf.keras.layers.Input(shape=(*IMG_SIZE, 3)),
      tf.keras.layers.Rescaling(1.0 / 255.0),
      tf.keras.layers.Conv2D(16, 3, activation="relu"),
      tf.keras.layers.MaxPooling2D(),
      tf.keras.layers.Conv2D(32, 3, activation="relu"),
      tf.keras.layers.MaxPooling2D(),
      tf.keras.layers.Flatten(),
      tf.keras.layers.Dense(64, activation="relu"),
      tf.keras.layers.Dense(4, activation="softmax")
    ]
  )
  model.compile(optimizer="adam", loss="sparse_categorical_crossentropy")
  return model


def main():
  model = build_demo_model()
  MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
  model.save(MODEL_PATH)
  print(f"Demo model saved to {MODEL_PATH}")


if __name__ == "__main__":
  main()
