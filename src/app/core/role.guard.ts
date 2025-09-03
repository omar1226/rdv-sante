import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthService, Role } from './auth.service';

export const roleGuard: CanActivateFn = (route): boolean | UrlTree => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.currentUser();
  if (!user) return router.parseUrl('/login');

  const allowed = (route.data?.['roles'] as Role[] | undefined) ?? undefined;
  if (allowed && !allowed.includes(user.role)) {
    // pas autorisé pour ce rôle -> retour login (ou page dédiée)
    return router.parseUrl('/login');
  }
  return true;
};
