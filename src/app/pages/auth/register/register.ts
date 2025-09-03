import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class RegisterComponent {
  name = ''; email = ''; password = '';
  constructor(private api: ApiService, private router: Router) {}
  submit() {
    const data = { name: this.name, email: this.email, password: this.password, role: 'patient' };
    this.api.post('users', data).subscribe(() => this.router.navigateByUrl('/login'));
  }
}
