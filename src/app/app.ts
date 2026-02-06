import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoggerService } from './logger/logger';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Module With Providers Demo');
  private readonly logger = inject(LoggerService);

  ngOnInit(): void {
    this.logger.log('Alex');
  }
}
