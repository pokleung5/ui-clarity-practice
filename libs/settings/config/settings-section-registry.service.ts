import { computed, inject, Injectable } from '@angular/core';
import { FeatureFlagsService } from '@portal/core';

import { SETTINGS_SECTION_REGISTRY } from './settings-sections.config';

@Injectable({ providedIn: 'root' })
export class SettingsSectionRegistryService {
  private readonly registry = inject(SETTINGS_SECTION_REGISTRY);

  private readonly featureFlags = inject(FeatureFlagsService);

  readonly sections = computed(() =>
    this.registry.filter((section) => this.featureFlags.enabled(section.feature)),
  );
}
