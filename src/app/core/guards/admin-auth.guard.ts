import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminAuthGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const isAuth = await auth.ensureSessionChecked();
  if (isAuth) {
    return true;
  }
  return router.createUrlTree(['/admin/login']);
};
