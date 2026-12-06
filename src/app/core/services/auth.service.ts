import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, firstValueFrom, of, switchMap, tap } from 'rxjs';
import { AuthUserDto } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly _user = signal<AuthUserDto>({ authenticated: false, email: null, role: null });
  private readonly _checked = signal(false);

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user().authenticated);
  readonly checked = this._checked.asReadonly();

  async ensureSessionChecked(): Promise<boolean> {
    if (this._checked()) {
      return this.isAuthenticated();
    }
    try {
      const me = await firstValueFrom(
        this.http.get<AuthUserDto>('/api/auth/me', { withCredentials: true }).pipe(
          catchError(() => of<AuthUserDto>({ authenticated: false, email: null, role: null })),
        ),
      );
      this._user.set(me);
      this._checked.set(true);
      return me.authenticated;
    } catch {
      this._user.set({ authenticated: false, email: null, role: null });
      this._checked.set(true);
      return false;
    }
  }

  fetchCsrf(): Observable<{ token: string; headerName: string }> {
    return this.http.get<{ token: string; headerName: string }>('/api/auth/csrf', {
      withCredentials: true,
    });
  }

  login(email: string, password: string): Observable<AuthUserDto> {
    return this.fetchCsrf().pipe(
      switchMap(() =>
        this.http.post<AuthUserDto>(
          '/api/auth/login',
          { email, password },
          { withCredentials: true },
        ),
      ),
      tap((user) => {
        this._user.set(user);
        this._checked.set(true);
      }),
    );
  }

  logout(): Observable<void> {
    return this.fetchCsrf().pipe(
      switchMap(() =>
        this.http.post<void>('/api/auth/logout', {}, { withCredentials: true }),
      ),
      tap(() => {
        this._user.set({ authenticated: false, email: null, role: null });
        this._checked.set(true);
      }),
      catchError(() => {
        this._user.set({ authenticated: false, email: null, role: null });
        return of(undefined);
      }),
    );
  }

  markUnauthenticated(): void {
    this._user.set({ authenticated: false, email: null, role: null });
  }
}
