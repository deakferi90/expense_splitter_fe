
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExpenseApiService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api';

  getTestMessage(): Observable<string> {
    return this.http.get(
      `${this.apiUrl}/expenses/test`,
      { responseType: 'text' }
    );
  }
}
