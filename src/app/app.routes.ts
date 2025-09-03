import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './pages/auth/login/login';
import { RegisterComponent } from './pages/auth/register/register';

// Patient
import { MedecinsComponent } from './pages/patient/medecins/medecins';
import { BookingComponent } from './pages/patient/booking/booking';
import { PaiementComponent } from './pages/patient/paiement/paiement';
import { RecapComponent } from './pages/patient/recap/recap';

// Médecin & Admin
import { DashboardComponent as DocDashboard } from './pages/medecin/dashboard/dashboard';
import { DashboardComponent as AdminDashboard } from './pages/admin/dashboard/dashboard';

// Garde par rôles
import { roleGuard } from './core/role.guard';

export const routes: Routes = [
  // --- Public ---
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // --- Espace PATIENT ---
  {
    path: 'patient',
    canActivate: [roleGuard],
    data: { roles: ['patient'] as const },
    children: [
      { path: 'medecins', component: MedecinsComponent },
      { path: 'booking/:id', component: BookingComponent },
      { path: 'paiement/:rdvId', component: PaiementComponent },
      { path: 'recap/:rdvId', component: RecapComponent },
      { path: '', pathMatch: 'full', redirectTo: 'medecins' }
    ]
  },

  // --- Espace MEDECIN ---
  {
    path: 'medecin',
    component: DocDashboard,
    canActivate: [roleGuard],
    data: { roles: ['medecin'] as const }
  },

  // --- Espace ADMIN ---
  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [roleGuard],
    data: { roles: ['admin'] as const }
  },

  // --- Défaut ---
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];
