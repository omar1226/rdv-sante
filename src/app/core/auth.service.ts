import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { map, tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export type Role = 'patient' | 'medecin' | 'admin';
export type User = { id: number; role: Role; email: string; name: string; password?: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private KEY = 'user';
  constructor(private api: ApiService) {}

  login(email: string, password: string) {
    const e = encodeURIComponent(email);
    const p = encodeURIComponent(password);
    return this.api.get<User[]>(`users?email=${e}&password=${p}`).pipe(
      map(arr => (Array.isArray(arr) && arr.length ? arr[0] : null)),
      tap(u => { if (u) localStorage.setItem(this.KEY, JSON.stringify(u)); }),
      catchError(() => of(null))
    );
  }

  currentUser(): User | null {
    const raw = localStorage.getItem(this.KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  isAuthenticated(): boolean { return !!this.currentUser(); }
  isLoggedIn(): boolean { return this.isAuthenticated(); }

  isAdmin(): boolean   { return this.currentUser()?.role === 'admin'; }
  isMedecin(): boolean { return this.currentUser()?.role === 'medecin'; }
  isPatient(): boolean { return this.currentUser()?.role === 'patient'; }

  logout(): void { localStorage.removeItem(this.KEY); }
}
