# AI-Based Brain Tumor Detection Platform

## Project Structure
```
frontend/
backend/
model/
database/
docs/
```

## Frontend Setup
```
cd frontend
npm install
npm run dev
```

Create `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:8000
```

## Backend Setup
```
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env` from `.env.example` and update values.

Run backend:
```
uvicorn app.main:app --reload --port 8000
```

## Model Setup
1. Place dataset in `model/dataset`.
2. Run training:
```
cd model
python train.py
```
3. Model file will be saved as `model/brain_tumor_cnn.h5`.

## API Endpoints
- POST `/register`
- POST `/login`
- POST `/upload`
- POST `/predict`
- GET `/history`

## Notes
- Use Postman or Swagger (http://localhost:8000/docs) for API testing.
- Prediction history is user-specific.
