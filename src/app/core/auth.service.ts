import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly claveAutenticacio = 'usuariAutenticat';

  public autenticat = signal(
    localStorage.getItem(this.claveAutenticacio) === 'true'
  );

  public iniciarSessio(email: string, password: string): boolean {
    if (
      email === 'alumne@ioc.cat' &&
      password === 'forca123'
    ) {
      localStorage.setItem(this.claveAutenticacio, 'true');
      this.autenticat.set(true);
      return true;
    }

    return false;
  }

  public estaAutenticat(): boolean {
    return this.autenticat();
  }

  public tancarSessio(): void {
    localStorage.removeItem(this.claveAutenticacio);
    this.autenticat.set(false);
  }
}
