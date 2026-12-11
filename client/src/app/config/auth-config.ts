import { AuthConfig } from "angular-oauth2-oidc";


const isLocal = window.location.hostname === 'localhost';
const authBaseUrl = isLocal
  ? 'http://localhost:8000'
  : 'https://recettes-api-xa8m.onrender.com';

export const authConfig: AuthConfig = {
  loginUrl: `${authBaseUrl}/o/authorize/`,
  tokenEndpoint: `${authBaseUrl}/o/token/`,
  redirectUri: `${window.location.origin}/callback`,
  clientId: isLocal
    ? 'NlFnexHWxclWy5FcXXTnZt4ksFWVA4ERGRWUAuz4'
    : 'rM1BmLAzj7yIG4ieKuYHRogsNvHNHG8UELCoevNW',
  responseType: 'code',
  scope: 'read write',
  requireHttps: false,
  oidc: false,
};
// HLmC8xypkD3gnXKDyZsPTRB8lJRbuitSMNhkxzrX7mmSqe2bUz7xjCV0R7zVo9xuL2wmbP06YDDP9mNS9n25ZiAmmbzHAQr1GBDsd6lC74oC1tCT8pxyAVL3EVNUx2oy