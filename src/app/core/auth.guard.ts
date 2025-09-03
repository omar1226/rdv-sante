import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // routes publiques (login/register) ne devraient pas utiliser ce guard,
  // mais on protège quand même pour éviter une boucle
  const url = router.routerState.snapshot.url || '';
  if (url.startsWith('/login') || url.startsWith('/register')) return true;

  if (auth.isAuthenticated()) return true;

  // pas connecté -> go login
  return router.parseUrl('/login') as UrlTree;
};
