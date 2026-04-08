import axios from '@/utils/axios';

const request = axios;
import {
  DiplomaBook,
  GraduationDecision,
  DiplomaField,
  DiplomaInfo,
  SearchDiplomaParams,
  SearchResult,
  SearchStats,
} from '@/models/diploma';

// Diploma Book APIs
export async function getDiplomaBooks(params?: { year?: number }) {
  return request<{
    data: DiplomaBook[];
  }>('/api/diploma-books', {
    method: 'GET',
    params,
  });
}

export async function createDiplomaBook(data: { year: number }) {
  return request<{
    data: DiplomaBook;
  }>('/api/diploma-books', {
    method: 'POST',
    data,
  });
}

export async function updateDiplomaBook(id: string, data: Partial<DiplomaBook>) {
  return request<{
    data: DiplomaBook;
  }>(`/api/diploma-books/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteDiplomaBook(id: string) {
  return request(`/api/diploma-books/${id}`, {
    method: 'DELETE',
  });
}

// Graduation Decision APIs
export async function getGraduationDecisions(params?: { diplomaBookId?: string }) {
  return request<{
    data: GraduationDecision[];
  }>('/api/graduation-decisions', {
    method: 'GET',
    params,
  });
}

export async function createGraduationDecision(data: Omit<GraduationDecision, 'id' | 'createdAt' | 'updatedAt'>) {
  return request<{
    data: GraduationDecision;
  }>('/api/graduation-decisions', {
    method: 'POST',
    data,
  });
}

export async function updateGraduationDecision(id: string, data: Partial<GraduationDecision>) {
  return request<{
    data: GraduationDecision;
  }>(`/api/graduation-decisions/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteGraduationDecision(id: string) {
  return request(`/api/graduation-decisions/${id}`, {
    method: 'DELETE',
  });
}

// Diploma Field APIs
export async function getDiplomaFields() {
  return request<{
    data: DiplomaField[];
  }>('/api/diploma-fields', {
    method: 'GET',
  });
}

export async function createDiplomaField(data: Omit<DiplomaField, 'id' | 'createdAt' | 'updatedAt'>) {
  return request<{
    data: DiplomaField;
  }>('/api/diploma-fields', {
    method: 'POST',
    data,
  });
}

export async function updateDiplomaField(id: string, data: Partial<DiplomaField>) {
  return request<{
    data: DiplomaField;
  }>(`/api/diploma-fields/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteDiplomaField(id: string) {
  return request(`/api/diploma-fields/${id}`, {
    method: 'DELETE',
  });
}

// Diploma Info APIs
export async function getDiplomaInfos(params?: { graduationDecisionId?: string }) {
  return request<{
    data: DiplomaInfo[];
  }>('/api/diploma-infos', {
    method: 'GET',
    params,
  });
}

export async function createDiplomaInfo(data: Omit<DiplomaInfo, 'id' | 'sequenceNumber' | 'createdAt' | 'updatedAt'>) {
  return request<{
    data: DiplomaInfo;
  }>('/api/diploma-infos', {
    method: 'POST',
    data,
  });
}

export async function updateDiplomaInfo(id: string, data: Partial<DiplomaInfo>) {
  return request<{
    data: DiplomaInfo;
  }>(`/api/diploma-infos/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteDiplomaInfo(id: string) {
  return request(`/api/diploma-infos/${id}`, {
    method: 'DELETE',
  });
}

// Search APIs
export async function searchDiplomas(params: SearchDiplomaParams) {
  return request<{
    data: SearchResult[];
  }>('/api/search-diplomas', {
    method: 'GET',
    params,
  });
}

export async function getSearchStats() {
  return request<{
    data: SearchStats[];
  }>('/api/search-stats', {
    method: 'GET',
  });
}