import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  InterfaceZoom,
  ThemePreference,
  TranslatePipe,
  UserPreferencesService,
} from '@portal/core';

@Component({
  selector: 'app-appearance-settings-section',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './appearance-settings-section.component.html',
  styleUrls: ['../settings-section.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppearanceSettingsSectionComponent {
  private readonly preferences = inject(UserPreferencesService);

  readonly zoomOptions: readonly {
    value: InterfaceZoom;
    labelKey: string;
    percentage: string;
  }[] = [
    { value: 1, labelKey: 'settings.appearance.zoomDefault', percentage: '100%' },
    { value: 1.15, labelKey: 'settings.appearance.zoomComfortable', percentage: '115%' },
    { value: 1.3, labelKey: 'settings.appearance.zoomLarge', percentage: '130%' },
  ];

  readonly form = new FormGroup({
    theme: new FormControl<ThemePreference>(this.preferences.theme(), { nonNullable: true }),
    interfaceZoom: new FormControl<InterfaceZoom>(this.preferences.interfaceZoom(), {
      nonNullable: true,
    }),
  });

  setTheme(theme: ThemePreference): void {
    this.preferences.setTheme(theme);
  }

  setInterfaceZoom(zoom: InterfaceZoom): void {
    this.preferences.setInterfaceZoom(zoom);
  }
}
