import { inject, Injectable, InjectionToken } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export interface FeatureFlags {
  settings: boolean;
  calendarPreferences: boolean;
  appearancePreferences: boolean;
  languagePreferences: boolean;
}

// This is the single place to enable or disable application features.
export const DEFAULT_FEATURE_FLAGS: Readonly<FeatureFlags> = {
  settings: true,
  calendarPreferences: true,
  appearancePreferences: true,
  languagePreferences: true,
};

export const FEATURE_FLAGS = new InjectionToken<Readonly<FeatureFlags>>('FEATURE_FLAGS', {
  factory: () => DEFAULT_FEATURE_FLAGS,
});

@Injectable({ providedIn: 'root' })
export class FeatureFlagsService {
  private readonly flags = inject(FEATURE_FLAGS);

  enabled(feature: keyof FeatureFlags): boolean {
    return this.flags[feature];
  }
}

export const canMatchFeature =
  (feature: keyof FeatureFlags): CanMatchFn =>
  () => {
    const enabled = inject(FeatureFlagsService).enabled(feature);
    return enabled ? true : inject(Router).createUrlTree(['/dashboard']);
  };
