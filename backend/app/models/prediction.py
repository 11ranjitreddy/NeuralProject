from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.sql import func
from app.db.base import Base


class Prediction(Base):
  __tablename__ = "predictions"

  id = Column(Integer, primary_key=True, index=True)
  user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
  image = Column(String, nullable=False)
  result = Column(String, nullable=False)
  confidence = Column(Float, nullable=False)
  created_at = Column(DateTime(timezone=True), server_default=func.now())
