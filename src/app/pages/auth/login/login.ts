import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html'
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.email.trim(), this.password).subscribe(user => {
      this.loading = false;
      if (!user) { this.error = 'Identifiants invalides'; return; }

      // redirection par rôle
      if (user.role === 'patient') this.router.navigateByUrl('/patient/medecins');
      else if (user.role === 'medecin') this.router.navigateByUrl('/medecin');
      else this.router.navigateByUrl('/admin');
    });
  }
}
