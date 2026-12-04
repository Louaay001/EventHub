import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const authGuard: CanActivateFn = (_route, state) => {
  const session = inject(Session);
  const router = inject(Router);
  // Le UrlTree conserve la destination demandée pour y revenir après connexion.
  return session.connecte()
    ? true
    : router.createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
};
