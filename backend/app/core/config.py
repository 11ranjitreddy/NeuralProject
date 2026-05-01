from pathlib import Path
import os
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parents[2]

SECRET_KEY = os.getenv("SECRET_KEY", "dev_secret_key_change_me")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

raw_model_path = os.getenv("MODEL_PATH")
if raw_model_path:
    model_path = Path(raw_model_path)
    MODEL_PATH = (model_path if model_path.is_absolute() else (BASE_DIR / model_path)).resolve()
else:
    MODEL_PATH = (BASE_DIR / ".." / "model" / "brain_tumor_cnn.h5").resolve()

raw_upload_dir = os.getenv("UPLOAD_DIR")
if raw_upload_dir:
    upload_path = Path(raw_upload_dir)
    UPLOAD_DIR = (upload_path if upload_path.is_absolute() else (BASE_DIR / upload_path)).resolve()
else:
    UPLOAD_DIR = (BASE_DIR / "uploads").resolve()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    f"sqlite:///{(BASE_DIR / '..' / 'database' / 'brain_tumor.db').resolve()}"
)
