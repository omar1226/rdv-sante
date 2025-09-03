import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../core/api.service';
import { NgIf, NgClass } from '@angular/common';
import jsPDF from 'jspdf';
import * as QRCode from 'qrcode';

type RDV = {
    id: number;
    patientName: string;
    medecinName: string;
    specialite: string;
    date: string;
    heure: string;
    montant: number;
    mode_paiement: 'en_ligne' | 'cabinet';
    statut_paiement: 'en_attente' | 'paye' | 'cabinet';
    statut: 'en_attente' | 'confirme' | 'refuse' | string;
};

@Component({
    selector: 'app-recap',
    standalone: true,
    imports: [NgIf, NgClass],
    templateUrl: './recap.html'
})
export class RecapComponent implements OnInit {
    rdv?: RDV;
    loading = true;
    error = '';

    constructor(private route: ActivatedRoute, private api: ApiService) {}

    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('rdvId');
        if (!id) {
            this.error = 'Identifiant du rendez-vous manquant.';
            this.loading = false;
            return;
        }
        this.api.get<RDV>('rdvs/' + id).subscribe({
            next: r => { this.rdv = r; this.loading = false; },
            error: () => { this.error = 'Impossible de charger le rendez-vous.'; this.loading = false; }
        });
    }

    async telecharger() {
        if (!this.rdv) return;

        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text('Justificatif de Prise de Rendez-vous', 10, 15);

        doc.setFontSize(11);
        doc.text(`Patient: ${this.rdv.patientName}`, 10, 30);
        doc.text(`Médecin: ${this.rdv.medecinName} (${this.rdv.specialite})`, 10, 40);
        doc.text(`Date/Heure: ${this.rdv.date} ${this.rdv.heure}`, 10, 50);
        doc.text(`Montant: ${this.rdv.montant} XOF`, 10, 60);
        doc.text(`Mode: ${this.rdv.mode_paiement} | Statut paiement: ${this.rdv.statut_paiement}`, 10, 70);
        doc.text(`Référence: RDV-${this.rdv.id}`, 10, 80);

        const qrData = `RDV-${this.rdv.id}|${this.rdv.patientName}|${this.rdv.medecinName}|${this.rdv.date} ${this.rdv.heure}`;
        const dataUrl = await QRCode.toDataURL(qrData);
        doc.addImage(dataUrl, 'PNG', 150, 20, 40, 40);

        doc.save(`justificatif-RDV-${this.rdv.id}.pdf`);
    }
}
