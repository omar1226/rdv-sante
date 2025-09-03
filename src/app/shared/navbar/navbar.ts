import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgIf, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg bg-light border-bottom shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold" [routerLink]="homeLink()">RdvSanté</a>

        <div class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto">
            <li class="nav-item" *ngIf="auth.isPatient()">
              <a class="nav-link" routerLink="/patient/medecins" routerLinkActive="active">Médecins</a>
            </li>
            <li class="nav-item" *ngIf="auth.isMedecin()">
              <a class="nav-link" routerLink="/medecin" routerLinkActive="active">Espace Médecin</a>
            </li>
            <li class="nav-item" *ngIf="auth.isAdmin()">
              <a class="nav-link" routerLink="/admin" routerLinkActive="active">Administration</a>
            </li>
          </ul>

          <!-- À DROITE -->
          <div class="d-flex align-items-center gap-2">
            <!-- Non connecté -->
            <ng-container *ngIf="!auth.isLoggedIn(); else logged">
              <a class="btn btn-outline-primary btn-sm" routerLink="/login">Se connecter</a>
              <a class="btn btn-primary btn-sm" routerLink="/register">Créer un compte</a>
            </ng-container>

            <!-- Connecté : NOM + bouton Déconnexion visible -->
            <ng-template #logged>
            <span class="text-muted small">
              {{ auth.currentUser()?.name }}
              <span class="badge text-bg-secondary text-capitalize ms-1">{{ auth.currentUser()?.role }}</span>
            </span>
              <button class="btn btn-danger btn-sm" (click)="logout()">Déconnexion</button>
            </ng-template>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router) {}
  homeLink(): string {
    const r = this.auth.currentUser()?.role;
    if (r === 'patient') return '/patient/medecins';
    if (r === 'medecin') return '/medecin';
    if (r === 'admin') return '/admin';
    return '/login';
  }
  logout() { this.auth.logout(); this.router.navigateByUrl('/login'); }
}
