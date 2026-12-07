import { Routes } from '@angular/router';

export const ESTADISTIQUES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./estadistiques.component')
        .then(m => m.Estadistiques)
  }
];
