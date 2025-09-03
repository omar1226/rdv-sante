import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './paiement.html'
})
export class PaiementComponent implements OnInit {
  rdv: any;
  loading = true;

  // champs simulés
  card = '4242 4242 4242 4242';
  exp = '12/34';
  cvc = '123';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('rdvId');
    if (!id) return;
    this.api.get<any>('rdvs/' + id).subscribe(r => {
      this.rdv = r;
      this.loading = false;
    });
  }

  payer() {
    if (!this.rdv) return;
    this.api
      .patch('rdvs/' + this.rdv.id, { statut_paiement: 'paye', statut: 'confirme' })
      .subscribe(() => this.router.navigate(['/patient/recap', this.rdv.id]));
  }
}
