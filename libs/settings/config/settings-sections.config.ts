import { InjectionToken, Type } from '@angular/core';
import { FeatureFlags } from '@portal/core';

import { AppearanceSettingsSectionComponent } from '../ui/appearance-settings-section/appearance-settings-section.component';
import { CalendarSettingsSectionComponent } from '../ui/calendar-settings-section/calendar-settings-section.component';
import { LanguageSettingsSectionComponent } from '../ui/language-settings-section/language-settings-section.component';

export interface SettingsSection {
  id: string;
  labelKey: string;
  feature: keyof FeatureFlags;
  component: Type<unknown>;
}

export const SETTINGS_SECTIONS: readonly SettingsSection[] = [
  {
    id: 'appearance',
    labelKey: 'settings.appearance.tab',
    feature: 'appearancePreferences',
    component: AppearanceSettingsSectionComponent,
  },
  {
    id: 'language',
    labelKey: 'settings.language.tab',
    feature: 'languagePreferences',
    component: LanguageSettingsSectionComponent,
  },
  {
    id: 'calendar',
    labelKey: 'settings.calendar.tab',
    feature: 'calendarPreferences',
    component: CalendarSettingsSectionComponent,
  },
];

export const SETTINGS_SECTION_REGISTRY = new InjectionToken<readonly SettingsSection[]>(
  'SETTINGS_SECTION_REGISTRY',
  { factory: () => SETTINGS_SECTIONS },
);
