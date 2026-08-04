import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideZard } from '@portal/ui-foundation';
import { I18nService, UserPreferencesService } from '@portal/core';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideAppInitializer(() => inject(I18nService).load(inject(UserPreferencesService).locale())),
    provideAnimationsAsync(),
    provideRouter(routes, withComponentInputBinding()),
    provideZard(),
  ],
};
