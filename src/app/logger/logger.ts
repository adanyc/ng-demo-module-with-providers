import { Provider, makeEnvironmentProviders, EnvironmentProviders, InjectionToken, inject, Injectable } from '@angular/core';

export const LOGGER_LEVEL_PROVIDER = new InjectionToken<LoggerLevelProvider>('LOGGER_LEVEL_PROVIDER');

export interface LoggerLevelProvider {
  getLevel(): 'info' | 'error';
}

export interface LoggerFeature {
  providers: Provider[];
}

export function provideLogger(features: LoggerFeature[]): EnvironmentProviders {
  return makeEnvironmentProviders([
    LoggerService,
    ...features.map(f => f.providers)
  ]);
}

export function withLoggerLevel(useClass: new (...args: any[]) => LoggerLevelProvider): LoggerFeature {
  return {
    providers: [
      { provide: LOGGER_LEVEL_PROVIDER, useClass }
    ]
  };
}

@Injectable()
export class LoggerService {
  private readonly levelProvider = inject(LOGGER_LEVEL_PROVIDER);

  log(message: string) {
    console.log(this.levelProvider.getLevel(), message);
  }
}