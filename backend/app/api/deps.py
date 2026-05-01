from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.db.session import SessionLocal
from app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")


def get_db():
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()


def get_current_user(
  token: str = Depends(oauth2_scheme),
  db: Session = Depends(get_db)
) -> User:
  try:
    subject = decode_access_token(token)
  except Exception:
    raise HTTPException(
      status_code=status.HTTP_401_UNAUTHORIZED,
      detail="Invalid authentication"
    )
  user = db.query(User).filter(User.email == subject).first()
  if not user:
    raise HTTPException(status_code=404, detail="User not found")
  return user
