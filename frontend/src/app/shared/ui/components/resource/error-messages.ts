import { InjectionToken } from '@angular/core';

export const ERROR_MESSAGES = new InjectionToken<(error: unknown) => string[]>('ERROR_MESSAGES');
