import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AuthConfig } from 'angular-oauth2-oidc';
import { provideOAuthClient } from 'angular-oauth2-oidc';
import { authInterceptor } from './interceptors/auth.interceptor';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideOAuthClient(),
  ],
};

export const authConfig: AuthConfig = {
  loginUrl: 'http://127.0.0.1:8000/o/authorize/',
  tokenEndpoint: 'http://127.0.0.1:8000/o/token/',
  redirectUri: 'http://localhost:4200/callback',
  clientId: 'uN3FzZSszAFtI4P4oA0lHPR4Y6mm51RqWEAa9gGI',
  responseType: 'code',
  scope: 'read write',
  requireHttps: false,
  oidc: false,
};
