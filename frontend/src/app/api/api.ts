import { HttpErrorResponse } from '@angular/common/http';
import { Problem } from './generated/model/models';

export const API_BASE_URL = '/api';

const GENERIC_ERROR_MESSAGE = 'No se ha podido completar la operación. Inténtalo de nuevo.';
const NO_CONNECTION_MESSAGE = 'No se puede conectar con el servidor.';

export function apiUrl(...segments: (string | number)[]): string {
  const path = segments.map((segment) => encodeURIComponent(String(segment))).join('/');
  return `${API_BASE_URL}/${path}`;
}

export function errorMessages(error: unknown): string[] {
  if (!(error instanceof HttpErrorResponse)) {
    return [GENERIC_ERROR_MESSAGE];
  }
  // 502/504: el proxy (ng serve en desarrollo, nginx en producción) no llega al backend.
  // El backend nunca los devuelve él mismo.
  if (error.status === 0 || error.status === 502 || error.status === 504) {
    return [NO_CONNECTION_MESSAGE];
  }

  const problem = error.error;
  if (isProblem(problem)) {
    if (problem.errors?.length) {
      return problem.errors;
    }
    if (problem.detail) {
      return [problem.detail];
    }
  }
  return [GENERIC_ERROR_MESSAGE];
}

function isProblem(value: unknown): value is Problem {
  return (
    typeof value === 'object' &&
    value !== null &&
    ('detail' in value || 'errors' in value || 'title' in value || 'type' in value || 'status' in value)
  );
}
