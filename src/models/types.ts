export interface Book {
  id: number;
  year: number;
  currentNumber: number;
}

export interface Decision {
  id: number;
  soQD: string;
  date: string;
  description: string;
  bookId: number;
  views: number;
}

export interface FieldConfig {
  id: number;
  name: string;
  type: 'string' | 'number' | 'date';
}

export interface Certificate {
  id: number;
  soVaoSo: number;
  soHieu: string;
  msv: string;
  name: string;
  dob: string;
  decisionId: number;
  extra: Record<string, any>;
}
