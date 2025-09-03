import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // DOIT matcher json-server (tu as :3000 d’après tes logs)
  private base = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  get<T>(path: string)   { return this.http.get<T>(`${this.base}/${path}`); }
  post<T>(path: string, data: any) { return this.http.post<T>(`${this.base}/${path}`, data); }
  patch<T>(path: string, data: any){ return this.http.patch<T>(`${this.base}/${path}`, data); }
}
