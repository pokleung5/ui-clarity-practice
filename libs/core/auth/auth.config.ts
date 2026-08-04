import { InjectionToken } from '@angular/core';

export interface AuthConfig {
  enabled: boolean;
  loginPath: string;
}

// Authentication is intentionally disabled for the demo. Route guards can consume this token later.
export const AUTH_CONFIG = new InjectionToken<AuthConfig>('AUTH_CONFIG', {
  factory: () => ({ enabled: false, loginPath: '/login' }),
});
