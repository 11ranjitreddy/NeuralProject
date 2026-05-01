from pathlib import Path
from uuid import uuid4
from fastapi import UploadFile

from app.core.config import UPLOAD_DIR


def save_upload(file: UploadFile) -> str:
  UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
  extension = Path(file.filename).suffix or ".png"
  safe_name = f"{uuid4().hex}{extension}"
  destination = UPLOAD_DIR / safe_name
  with destination.open("wb") as buffer:
    buffer.write(file.file.read())
  return safe_name
