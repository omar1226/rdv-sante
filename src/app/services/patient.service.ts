import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../core/api.service';

export interface Patient {
  id: number;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  constructor(private api: ApiService) {}
  list(): Observable<Patient[]> {
    return this.api.get<Patient[]>('users?role=patient');
  }
}
