import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { errorMessages } from './api/api';
import { routes } from './app.routes';
import { ERROR_MESSAGES } from './shared/ui/components/resource/error-messages';

registerLocaleData(localeEs);

// Sin withInterceptors([authInterceptor]) todavía: no hay sesión real (ver core/auth/session.ts).
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: LOCALE_ID, useValue: 'es-ES' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
    { provide: ERROR_MESSAGES, useValue: errorMessages },
  ],
};
