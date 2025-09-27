import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {MatTabsModule} from '@angular/material/tabs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [MatTabsModule]
})
export class Dashboard implements OnInit, OnDestroy {
  private timeoutId: any;
  private readonly timeout = 9999999999999999; 
    ingreso: number = 1200000;
    gastos: number = 300000;
    balance: number = 900000;
    saldo: number = 900000;

  constructor(private router: Router) {}

  ngOnInit() {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      this.router.navigate(['']);
    } else {
      this.resetTimeout();
    }
  }

  ngOnDestroy() {
    this.clearTimeout();
  }

  @HostListener('window:mousemove')
  @HostListener('window:mousedown')
  @HostListener('window:keypress')
  @HostListener('window:scroll')
  @HostListener('window:touchstart')
  resetTimeout() {
    this.clearTimeout();
    this.timeoutId = setTimeout(() => {
      this.logout();
    }, this.timeout);
  }

  clearTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  logout() {
    localStorage.removeItem('auth_token');
    this.router.navigate(['/']);
    alert('Tu sesion ha expirado, por favor ingresa nuevamente');
  }
}
