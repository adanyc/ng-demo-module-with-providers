import { Injectable } from "@angular/core";
import { LoggerLevelProvider } from "./logger/logger";

@Injectable()
export class RemoteConfigLoggerLevelService implements LoggerLevelProvider {
  getLevel(): 'info' | 'error' {
    return Math.random() > 0.5 ? 'info' : 'error';
  }
}