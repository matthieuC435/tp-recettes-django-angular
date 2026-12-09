import { Injectable, inject, signal } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from '../app.config';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly oauthService = inject(OAuthService);

  readonly isAuthenticated = signal<boolean>(false);
  readonly accessToken = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    this.initAuth();
  }

  async initAuth(): Promise<void> {
    this.errorMessage.set(null);
    this.oauthService.configure(authConfig);

    try {
      await this.oauthService.tryLoginCodeFlow();
      this.refreshState();
    } catch (err) {
      console.error('Erreur OAuth2 callback :', err);
      this.errorMessage.set('Échec de la finalisation de la connexion OAuth2.');
      this.refreshState();
    }
  }

  login(): void {
    this.oauthService.initCodeFlow();
  }

  logout(): void {
    this.oauthService.logOut();
    this.refreshState();
  }

  private refreshState(): void {
    const valid = this.oauthService.hasValidAccessToken();
    this.isAuthenticated.set(valid);
    this.accessToken.set(valid ? this.oauthService.getAccessToken() : null);
  }
}

