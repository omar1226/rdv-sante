import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { PatientService, Patient } from '../../services/patient.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <div class="container">
      <h4 class="mb-3">Patients</h4>

      <div *ngIf="loading" class="text-muted">Chargement…</div>

      <table *ngIf="!loading" class="table table-striped">
        <thead class="table-light">
        <tr><th>ID</th><th>Nom</th><th>Email</th></tr>
        </thead>
        <tbody>
        <tr *ngFor="let p of patients">
          <td>{{ p.id }}</td>
          <td>{{ p.name }}</td>
          <td>{{ p.email }}</td>
        </tr>
        <tr *ngIf="patients.length === 0">
          <td colspan="3" class="text-center text-muted">Aucun patient</td>
        </tr>
        </tbody>
      </table>
    </div>
  `
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  loading = true;
  constructor(private service: PatientService) {}
  ngOnInit(): void {
    this.service.list().subscribe(list => {
      this.patients = list || [];
      this.loading = false;
    });
  }
}
