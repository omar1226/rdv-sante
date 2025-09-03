import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/api.service';

type RDV = {
  id:number; patientName:string; medecinName:string; specialite:string;
  date:string; heure:string; montant:number;
  statut:'en_attente'|'confirme'|'refuse';
  statut_paiement:'en_attente'|'paye'|'cabinet';
};

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, DatePipe, DecimalPipe],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  loading = true;
  error = '';
  rdvs: RDV[] = [];
  q = '';
  filtrePaiement = 'tous';
  total = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<RDV[]>('rdvs').subscribe({
      next: list => {
        this.rdvs = (list||[]).sort((a,b)=> (a.date+a.heure).localeCompare(b.date+b.heure));
        this.total = this.rdvs.reduce((s,r)=> s + (r.statut!=='refuse' ? r.montant : 0), 0);
        this.loading = false;
      },
      error: ()=>{ this.error='Chargement impossible'; this.loading=false; }
    });
  }

  rows() {
    let out = this.rdvs;
    if (this.q.trim()) {
      const t = this.q.toLowerCase();
      out = out.filter(r =>
        r.patientName.toLowerCase().includes(t) ||
        r.medecinName.toLowerCase().includes(t) ||
        r.specialite.toLowerCase().includes(t)
      );
    }
    if (this.filtrePaiement!=='tous') {
      out = out.filter(r => r.statut_paiement===this.filtrePaiement as any);
    }
    return out;
  }
}
