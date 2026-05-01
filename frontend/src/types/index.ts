export interface User {
  id: number;
  name: string;
  email: string;
}

export interface PredictionRecord {
  id: number;
  result: string;
  confidence: number;
  image_url: string;
  created_at: string;
}
