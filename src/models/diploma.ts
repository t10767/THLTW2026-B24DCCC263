// Types for Diploma Management System

export interface DiplomaBook {
  id: string;
  year: number;
  currentSequenceNumber: number; // Số vào sổ hiện tại, tự động tăng
  createdAt: string;
  updatedAt: string;
}

export interface GraduationDecision {
  id: string;
  decisionNumber: string; // Số QĐ
  issueDate: string; // Ngày ban hành
  summary: string; // Trích yếu
  diplomaBookId: string; // Thuộc sổ văn bằng nào
  createdAt: string;
  updatedAt: string;
}

export interface DiplomaField {
  id: string;
  name: string; // Tên trường
  type: 'string' | 'number' | 'date'; // Kiểu dữ liệu
  required: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DiplomaInfo {
  id: string;
  sequenceNumber: number; // Số vào sổ
  diplomaNumber: string; // Số hiệu văn bằng
  studentId: string; // Mã sinh viên
  fullName: string; // Họ tên
  birthDate: string; // Ngày sinh
  graduationDecisionId: string; // Thuộc quyết định nào
  additionalFields: Record<string, any>; // Các trường từ cấu hình
  createdAt: string;
  updatedAt: string;
}

export interface SearchDiplomaParams {
  diplomaNumber?: string;
  sequenceNumber?: string;
  studentId?: string;
  fullName?: string;
  birthDate?: string;
}

export interface SearchResult {
  diploma: DiplomaInfo;
  decision: GraduationDecision;
  book: DiplomaBook;
}

export interface SearchStats {
  decisionId: string;
  searchCount: number;
}