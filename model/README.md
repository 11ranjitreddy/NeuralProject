# Model Training

## Dataset Structure

Place your MRI dataset in the following structure:

```
model/
  dataset/
    train/
      glioma/
      meningioma/
      pituitary/
      no_tumor/
    val/
      glioma/
      meningioma/
      pituitary/
      no_tumor/
```

## Training

1. Create a Python environment and install TensorFlow.
2. Run:

```
python train.py
```

The trained model is saved as `brain_tumor_cnn.h5`.

## Demo Model (No Training)

If you do not have a dataset yet, generate a demo model to unblock the app flow:

```
python create_demo_model.py
```

This produces a valid model file for testing UI and API integration.

## Synthetic Dataset + Training (No real data needed)

Use this if you do not have a dataset but want a working end-to-end flow:

```
python create_synthetic_dataset.py
python train_synthetic.py
```

This trains a model on synthetic images. It is for demo/testing only.
