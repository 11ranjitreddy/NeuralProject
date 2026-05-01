from pydantic import BaseModel


class UploadResponse(BaseModel):
  file_name: str


class PredictRequest(BaseModel):
  file_name: str


class PredictResponse(BaseModel):
  result: str
  confidence: float


class PredictionOut(BaseModel):
  id: int
  result: str
  confidence: float
  image_url: str
  created_at: str
