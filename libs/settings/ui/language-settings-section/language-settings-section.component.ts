import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { I18nService, SupportedLocale, TranslatePipe, UserPreferencesService } from '@portal/core';

@Component({
  selector: 'app-language-settings-section',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './language-settings-section.component.html',
  styleUrls: ['../settings-section.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSettingsSectionComponent {
  private localeChangeSequence = 0;

  private readonly preferences = inject(UserPreferencesService);

  private readonly i18n = inject(I18nService);

  readonly form = new FormGroup({
    locale: new FormControl<SupportedLocale>(this.preferences.locale(), { nonNullable: true }),
  });

  async setLocale(locale: SupportedLocale): Promise<void> {
    const sequence = ++this.localeChangeSequence;
    try {
      await this.i18n.load(locale);
      if (sequence === this.localeChangeSequence && this.i18n.locale() === locale) {
        this.preferences.setLocale(locale);
      }
    } catch {
      if (sequence === this.localeChangeSequence) {
        this.form.controls.locale.setValue(this.preferences.locale(), { emitEvent: false });
      }
    }
  }
}
