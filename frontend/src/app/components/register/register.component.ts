import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  showHandshake = false;

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    this.http.post('http://localhost:3000/api/auth/register', {
      username: this.username,
      password: this.password
    }).subscribe(
      () => {
        alert('Registration successful!');
        this.showHandshake = true;
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      (error: any) => {
        alert('Registration failed. Try another username.');
      }
    );
  }
}
