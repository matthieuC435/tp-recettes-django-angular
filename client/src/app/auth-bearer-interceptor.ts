import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

export const authBearerInterceptor: HttpInterceptorFn = (req, next) => {
  const oauthService = inject(OAuthService);
  const token = oauthService.getAccessToken();

  const isApiUrl =
    req.url.startsWith('http://localhost:8000/api/') ||
    req.url.startsWith('http://127.0.0.1:8000/api/') ||
    req.url.startsWith('https://recettes-api-xa8m.onrender.com/api/');

  if (token && isApiUrl) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(authReq);
  }
  return next(req);
};