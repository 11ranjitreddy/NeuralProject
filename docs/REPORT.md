# AI-Based Brain Tumor Detection Platform - Project Report

## Abstract
This project delivers a production-grade AI platform that detects brain tumors from MRI scans using a CNN model. The solution includes secure authentication, database-backed prediction history, and a premium frontend experience.

## Objectives
- Build a full-stack web platform for MRI scan analysis.
- Integrate CNN-based deep learning for prediction and confidence.
- Provide secure user authentication and history tracking.
- Deliver a professional UI/UX with dashboards and analytics.

## System Architecture
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Backend: FastAPI + JWT Authentication
- Database: SQLite (Users, Predictions)
- AI Model: CNN with TensorFlow/Keras

## Modules
1. Authentication module (Register/Login/Logout)
2. Upload module (MRI image upload + preview)
3. Prediction module (Model inference + confidence)
4. History module (User-specific prediction history)
5. Dashboard module (Analytics + trends)

## Data Flow
1. User logs in and uploads MRI image.
2. Backend stores file and runs CNN inference.
3. Prediction is stored in SQLite and returned to UI.
4. Dashboard reads history and renders analytics.

## Implementation Highlights
- JWT-based secure routes
- BCrypt password hashing
- File upload with validation
- Model loading cached in memory
- Responsive UI with animations and data visualization

## Testing
- API tested via Postman or Swagger UI
- UI tested on mobile and desktop
- Edge cases handled for invalid files and auth failures

## Future Scope
- Replace SQLite with PostgreSQL for scale
- Add multi-model ensemble
- Integrate DICOM support
- Add admin panel and audit reports
