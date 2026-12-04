import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste, title: 'Evenements' },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
    title: "Détail de l'événement",
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
    title: 'Connexion',
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.Reservation),
    canActivate: [authGuard],
    title: 'Réservation',
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
    canActivate: [authGuard],
    title: 'Mes réservations',
  },
  // Les autres routes seront ajoutees ici.
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: '404 - Page introuvable',
  },
];
