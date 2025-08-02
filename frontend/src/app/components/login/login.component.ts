import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import * as confetti from 'canvas-confetti';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';

  @ViewChild('confettiCanvas', { static: false }) confettiCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      return; // Optional: Handle validation fallback
    }

    this.http.post('http://localhost:3000/api/auth/login', {
      username: this.username,
      password: this.password
    }).subscribe((res: any) => {
      localStorage.setItem('username', res.username);
      this.fireConfetti(); // 🎉 Trigger the effect

      // Slight delay to let the animation play before routing
      setTimeout(() => {
        this.router.navigate(['/chat']);
      }, 1500);
    });
  }

  private fireConfetti() {
    if (!this.confettiCanvas) return;

    const myConfetti = confetti.create(this.confettiCanvas.nativeElement, {
      resize: true,
      useWorker: true
    });

    myConfetti({
      particleCount: 120,
      spread: 60,
      origin: { x: 0, y: 0.5 }
    });

    myConfetti({
      particleCount: 120,
      spread: 60,
      origin: { x: 1, y: 0.5 }
    });
  }
}
