import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideLogger, withLoggerLevel } from './logger/logger';
import { RemoteConfigLoggerLevelService } from './remote-config-logger-level.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideLogger([
      withLoggerLevel(RemoteConfigLoggerLevelService)
    ]),
  ]
};
