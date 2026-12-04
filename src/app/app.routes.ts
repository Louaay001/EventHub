import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste, title: 'Evenements' },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
    title: "Détail de l'événement",
  },
  // Les autres routes seront ajoutees ici.
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: '404 - Page introuvable',
  },
];
