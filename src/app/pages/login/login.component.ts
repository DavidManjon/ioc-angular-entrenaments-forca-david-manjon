import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class Login {
  private router = inject(Router);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);

  public email = '';
  public password = '';
  public error = '';

  public iniciarSessio(): void {
    this.error = '';

    const autenticat = this.authService.iniciarSessio(this.email, this.password);

    if (autenticat) {
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
      const destinacio =
        returnUrl?.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : '/zona-privada';

      this.router.navigateByUrl(destinacio);
    } else {
      this.error = 'El correu electrònic o la contrasenya no són correctes.';
    }
  }
}
