
import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExpenseApiService } from './services/expense-api';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {

  constructor(private service: ExpenseApiService) {}

  protected readonly title = signal('expense-splitter');

  message = signal('Connecting to backend...');

  ngOnInit(): void {
    this.service.getTestMessage().subscribe({
      next: (msg) => {
        console.log('Received:', msg);
        this.message.set(msg);
      },
      error: (error) => {
        console.error('HTTP error:', error);
        this.message.set('Backend connection failed');
      }
    });
  }
}
