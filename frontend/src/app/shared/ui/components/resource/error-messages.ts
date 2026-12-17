import { InjectionToken } from '@angular/core';

// Convierte un error en los mensajes que ve el usuario. Lo provee app.config.ts: así
// shared/ui no importa de api/.
export const ERROR_MESSAGES = new InjectionToken<(error: unknown) => string[]>('ERROR_MESSAGES');
