from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.models.prediction import Prediction
from app.schemas.prediction import PredictionOut

router = APIRouter()


@router.get("/history", response_model=list[PredictionOut])
def history(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
  records = (
    db.query(Prediction)
    .filter(Prediction.user_id == current_user.id)
    .order_by(Prediction.created_at.desc())
    .all()
  )
  return [
    PredictionOut(
      id=record.id,
      result=record.result,
      confidence=record.confidence,
      image_url=f"/uploads/{record.image}",
      created_at=record.created_at.isoformat() if record.created_at else ""
    )
    for record in records
  ]
