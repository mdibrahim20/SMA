export interface FaqRow {
  id: string;
  question: string;
  answer: string;
  category?: string;
  isActive: boolean;
  createdAt?: string; // ISO
  updatedAt?: string; // ISO
}

export interface FaqListResponse {
  items: FaqRow[];
  total: number;
}

export interface FaqCreatePayload {
  question: string;
  answer: string;
  category?: string;
  isActive: boolean;
}

export interface FaqUpdatePayload extends FaqCreatePayload {
  id: string;
}
