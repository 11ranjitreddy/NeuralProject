from pathlib import Path

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.models.prediction import Prediction
from app.schemas.prediction import PredictRequest, PredictResponse, UploadResponse
from app.services.predictor import predict_from_file
from app.core.config import MODEL_PATH
from app.services.storage import save_upload

router = APIRouter()


@router.post("/upload", response_model=UploadResponse)
async def upload_image(
  file: UploadFile = File(...),
  current_user=Depends(get_current_user)
):
  if not file.filename:
    raise HTTPException(status_code=400, detail="Missing file name")
  allowed_ext = {".png", ".jpg", ".jpeg", ".webp"}
  extension = Path(file.filename).suffix.lower()
  if extension not in allowed_ext and (not file.content_type or "image" not in file.content_type):
    raise HTTPException(status_code=400, detail="Only JPG, PNG, or WEBP images are supported")
  file_name = save_upload(file)
  return UploadResponse(file_name=file_name)


@router.post("/predict", response_model=PredictResponse)
def predict(
  payload: PredictRequest,
  db: Session = Depends(get_db),
  current_user=Depends(get_current_user)
):
  if not MODEL_PATH.exists():
    raise HTTPException(
      status_code=500,
      detail="Model not found. Train the CNN and place brain_tumor_cnn.h5 in the model folder."
    )
  try:
    result, confidence = predict_from_file(payload.file_name)
  except FileNotFoundError:
    raise HTTPException(status_code=404, detail="Image not found")
  prediction = Prediction(
    user_id=current_user.id,
    image=payload.file_name,
    result=result,
    confidence=confidence
  )
  db.add(prediction)
  db.commit()
  return PredictResponse(result=result, confidence=confidence)
