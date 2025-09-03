import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/api.service';
import { AuthService } from '../../../core/auth.service';

type RDV = {
  id:number; patientId:number; patientName:string;
  medecinId:number; medecinName:string; specialite:string;
  date:string; heure:string;
  statut:'en_attente'|'confirme'|'refuse';
  statut_paiement:'en_attente'|'paye'|'cabinet';
  mode_paiement:'en_ligne'|'cabinet';
  montant:number;
};

@Component({
  selector: 'app-doc-dashboard',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, DatePipe, DecimalPipe],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  loading = true;
  error = '';
  rdvs: RDV[] = [];
  filtreStatut = 'tous';
  totalXof = 0;
  enAttente = 0;
  confirmes = 0;
  payes = 0;

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit(): void {
    const me = this.auth.currentUser();
    if (!me) { this.error = 'Non connecté'; return; }
    // RDVs du médecin connecté
    this.api.get<RDV[]>(`rdvs?medecinId=${me.id}`).subscribe({
      next: list => {
        this.rdvs = (list||[]).sort((a,b)=> (a.date+a.heure).localeCompare(b.date+b.heure));
        this.calcStats();
        this.loading = false;
      },
      error: ()=>{ this.error='Impossible de charger les rendez-vous'; this.loading=false; }
    });
  }

  calcStats() {
    this.totalXof = this.rdvs.reduce((s,r)=> s + (r.statut!=='refuse' ? r.montant : 0), 0);
    this.enAttente = this.rdvs.filter(r=>r.statut==='en_attente').length;
    this.confirmes = this.rdvs.filter(r=>r.statut==='confirme').length;
    this.payes = this.rdvs.filter(r=>r.statut_paiement==='paye').length;
  }

  listAffichee() {
    if (this.filtreStatut==='tous') return this.rdvs;
    return this.rdvs.filter(r=> r.statut===this.filtreStatut as any);
  }

  confirmer(r: RDV) {
    this.api.patch(`rdvs/${r.id}`, { statut:'confirme' }).subscribe(()=>{ r.statut='confirme'; this.calcStats(); });
  }
  refuser(r: RDV) {
    this.api.patch(`rdvs/${r.id}`, { statut:'refuse' }).subscribe(()=>{ r.statut='refuse'; this.calcStats(); });
  }
  marquerPaye(r: RDV) {
    this.api.patch(`rdvs/${r.id}`, { statut_paiement:'paye' }).subscribe(()=>{ r.statut_paiement='paye'; this.calcStats(); });
  }
}
