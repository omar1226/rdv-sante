import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/api.service';
import { Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-medecins',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './medecins.html'
})
export class MedecinsComponent implements OnInit {
  q = '';
  spec = '';
  ville = '';
  medecins: any[] = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.get<any[]>('medecins').subscribe(res => {
      const q = this.q.toLowerCase();
      const spec = this.spec.toLowerCase();
      const ville = this.ville.toLowerCase();

      this.medecins = (res || []).filter(m =>
          (!q    || (m?.name        || '').toLowerCase().includes(q)) &&
          (!spec || (m?.specialite  || '').toLowerCase().includes(spec)) &&
          (!ville|| (m?.ville       || '').toLowerCase().includes(ville))
      );
    });
  }

  reserver(m: any) {
    if (!m?.id) return;
    this.router.navigate(['/patient/booking', m.id]);
  }
}
