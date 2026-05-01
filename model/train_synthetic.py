from pathlib import Path

import tensorflow as tf

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "dataset"
MODEL_PATH = BASE_DIR / "brain_tumor_cnn.h5"

IMG_SIZE = (224, 224)
BATCH_SIZE = 16
EPOCHS = 8


def build_model(num_classes: int) -> tf.keras.Model:
  model = tf.keras.Sequential(
    [
      tf.keras.layers.Input(shape=(*IMG_SIZE, 3)),
      tf.keras.layers.Rescaling(1.0 / 255.0),
      tf.keras.layers.Conv2D(32, 3, activation="relu"),
      tf.keras.layers.MaxPooling2D(),
      tf.keras.layers.Conv2D(64, 3, activation="relu"),
      tf.keras.layers.MaxPooling2D(),
      tf.keras.layers.Conv2D(128, 3, activation="relu"),
      tf.keras.layers.MaxPooling2D(),
      tf.keras.layers.Dropout(0.3),
      tf.keras.layers.Flatten(),
      tf.keras.layers.Dense(128, activation="relu"),
      tf.keras.layers.Dropout(0.4),
      tf.keras.layers.Dense(num_classes, activation="softmax")
    ]
  )
  model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
  )
  return model


def main() -> None:
  train_dir = DATA_DIR / "train"
  val_dir = DATA_DIR / "val"
  if not train_dir.exists():
    raise FileNotFoundError("Synthetic dataset not found. Run create_synthetic_dataset.py first.")

  train_ds = tf.keras.utils.image_dataset_from_directory(
    train_dir,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="int"
  )
  val_ds = tf.keras.utils.image_dataset_from_directory(
    val_dir,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode="int"
  )

  model = build_model(num_classes=len(train_ds.class_names))
  model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS)
  model.save(MODEL_PATH)
  print(f"Synthetic model saved to {MODEL_PATH}")


if __name__ == "__main__":
  main()
