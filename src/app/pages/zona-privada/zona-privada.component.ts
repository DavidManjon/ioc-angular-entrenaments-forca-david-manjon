import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-zona-privada',
  imports: [],
  templateUrl: './zona-privada.component.html',
  styleUrl: './zona-privada.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ZonaPrivada {
  private authService = inject(AuthService);
  private router = inject(Router);

  public tancarSessio(): void {
    this.authService.tancarSessio();
    this.router.navigate(['/login']);
  }
}
