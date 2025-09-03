import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { AuthService } from '../../../core/auth.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './booking.html'
})
export class BookingComponent implements OnInit {
  medecin: any;
  date = '';
  heure = '';
  mode: 'en_ligne' | 'cabinet' = 'en_ligne';
  saving = false;
  error = '';
  montant = 20000;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.api.get<any>('medecins/' + id).subscribe({
      next: res => (this.medecin = res),
      error: () => (this.error = 'Impossible de charger le médecin')
    });
  }

  valider() {
    this.error = '';

    const user = this.auth.currentUser();
    if (!user) { this.error = 'Session expirée. Merci de vous reconnecter.'; this.router.navigateByUrl('/login'); return; }
    if (!this.medecin) { this.error = 'Médecin introuvable.'; return; }
    if (!this.date || !this.heure) { this.error = 'Choisissez une date et une heure.'; return; }
    if (this.mode !== 'en_ligne' && this.mode !== 'cabinet') { this.error = 'Mode de paiement invalide.'; return; }

    const rdv = {
      patientId: user.id,
      patientName: user.name,
      medecinId: this.medecin.id,
      medecinName: this.medecin.name,
      specialite: this.medecin.specialite,
      date: this.date,
      heure: this.heure,
      statut: 'en_attente',
      statut_paiement: this.mode === 'en_ligne' ? 'en_attente' : 'cabinet',
      montant: this.montant,
      mode_paiement: this.mode
    };

    this.saving = true;

    this.api.post<any>('rdvs', rdv).pipe(
      catchError(err => {
        console.error('POST /rdvs error:', err);
        this.saving = false;
        this.error = 'Échec de l’enregistrement.';
        return of(null);
      }),
      // Fallback: si l’API ne renvoie pas d’id, on récupère le dernier RDV de ce patient
      switchMap((created: any) => {
        if (created?.id) return of(created);
        // fallback json-server: rdvs?patientId=...&_sort=id&_order=desc&_limit=1
        return this.api.get<any[]>(`rdvs?patientId=${rdv.patientId}&_sort=id&_order=desc&_limit=1`);
      })
    )
      .subscribe((res: any) => {
        this.saving = false;

        const created = Array.isArray(res) ? res[0] : res;
        const createdId = created?.id;

        if (!createdId) {
          this.error = 'Rendez-vous créé, mais id introuvable. Actualisez le récap depuis la liste.';
          console.warn('No created id, response was:', res);
          return;
        }

        if (this.mode === 'en_ligne') {
          this.router.navigate(['/patient/paiement', createdId]);
        } else {
          this.router.navigate(['/patient/recap', createdId]); // ✅ cabinet → récap
        }
      });
  }
}
