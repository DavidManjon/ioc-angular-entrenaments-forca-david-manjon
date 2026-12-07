import { Routes } from '@angular/router';

import { Exercicis } from './pages/exercicis/exercicis.component';
import { Login } from './pages/login/login.component';
import { ZonaPrivada } from './pages/zona-privada/zona-privada.component';
import { authGuard } from './core/auth.guard';
import { DetallExercici } from './pages/detall-exercici/detall-exercici.component';

export const routes: Routes = [
  {
    path: 'exercicis',
    component: Exercicis
  },
  {
  path: 'exercicis/:id',
  component: DetallExercici
  },
  {
  path: 'estadistiques',
  loadChildren: () =>
    import('./pages/estadistiques/estadistiques.routes')
      .then(m => m.ESTADISTIQUES_ROUTES)
  },
  {
    path: 'login',
    component: Login
  },
  {
  path: 'zona-privada',
  component: ZonaPrivada,
  canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'exercicis',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'exercicis'
  }
];
