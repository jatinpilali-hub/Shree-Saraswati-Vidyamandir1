import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(Auth);
  const router = inject(Router);

  // If not logged in
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  // 🔥 Admin-only Dashboard protection
  if (state.url === '/dashboard') {

    const role = localStorage.getItem('role');

    if (role !== 'admin') {
      alert("Access Denied! Admin Only.");
      router.navigate(['/']);
      return false;
    }
  }

  return true;
};