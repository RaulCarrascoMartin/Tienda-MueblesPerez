import { HttpErrorResponse } from '@angular/common/http';
import { apiUrl, errorMessages } from './api';

describe('apiUrl', () => {
  it('builds a URL from a single segment', () => {
    expect(apiUrl('provinces')).toBe('/api/provinces');
  });

  it('builds a URL from several segments', () => {
    expect(apiUrl('provinces', 46)).toBe('/api/provinces/46');
  });

  it('encodes each segment', () => {
    expect(apiUrl('search', 'a b/c')).toBe('/api/search/a%20b%2Fc');
  });
});

describe('errorMessages', () => {
  it('returns the field errors of a 400 Problem', () => {
    const error = new HttpErrorResponse({
      status: 400,
      error: {
        title: 'Petición no válida',
        status: 400,
        detail: 'Hay datos con formato inválido.',
        errors: ['name: no puede estar vacío'],
      },
    });

    expect(errorMessages(error)).toEqual(['name: no puede estar vacío']);
  });

  it('returns the detail of a 409 Problem without errors', () => {
    const error = new HttpErrorResponse({
      status: 409,
      error: { title: 'Conflicto', status: 409, detail: 'Ya existe una provincia con ese código.' },
    });

    expect(errorMessages(error)).toEqual(['Ya existe una provincia con ese código.']);
  });

  it('returns a generic message when the body is not a Problem', () => {
    const error = new HttpErrorResponse({ status: 500, error: 'Internal Server Error' });

    expect(errorMessages(error)).toEqual(['No se ha podido completar la operación. Inténtalo de nuevo.']);
  });

  it('returns a generic message when the body is an object without any Problem key', () => {
    const error = new HttpErrorResponse({ status: 500, error: { foo: 'bar' } });

    expect(errorMessages(error)).toEqual(['No se ha podido completar la operación. Inténtalo de nuevo.']);
  });

  it('returns a generic message for a Problem without detail nor errors', () => {
    const error = new HttpErrorResponse({ status: 400, error: { title: 'Petición no válida', status: 400 } });

    expect(errorMessages(error)).toEqual(['No se ha podido completar la operación. Inténtalo de nuevo.']);
  });

  it('returns a no-connection message when the backend is down (status 0)', () => {
    const error = new HttpErrorResponse({ status: 0 });

    expect(errorMessages(error)).toEqual(['No se puede conectar con el servidor.']);
  });

  it('returns a no-connection message when the dev proxy has no target (status 502)', () => {
    const error = new HttpErrorResponse({ status: 502, error: '' });

    expect(errorMessages(error)).toEqual(['No se puede conectar con el servidor.']);
  });

  it('returns a no-connection message when the reverse proxy times out (status 504)', () => {
    const error = new HttpErrorResponse({ status: 504, error: 'Gateway Timeout' });

    expect(errorMessages(error)).toEqual(['No se puede conectar con el servidor.']);
  });

  it('returns a generic message when the error is not an HttpErrorResponse', () => {
    expect(errorMessages(new Error('boom'))).toEqual(['No se ha podido completar la operación. Inténtalo de nuevo.']);
  });
});
