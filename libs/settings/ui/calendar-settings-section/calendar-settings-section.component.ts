import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CalendarPreferencesService, I18nService, TranslatePipe } from '@portal/core';
import { ZardSelectComponent, ZardSelectItemComponent } from '@portal/ui-atoms';

@Component({
  selector: 'app-calendar-settings-section',
  imports: [ReactiveFormsModule, TranslatePipe, ZardSelectComponent, ZardSelectItemComponent],
  templateUrl: './calendar-settings-section.component.html',
  styleUrls: ['../settings-section.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarSettingsSectionComponent {
  private readonly preferences = inject(CalendarPreferencesService);

  private readonly i18n = inject(I18nService);

  readonly startTimeOptions = computed(() => this.createHourOptions(0, 23));

  readonly endTimeOptions = computed(() => this.createHourOptions(1, 24));

  readonly form = new FormGroup({
    startTime: new FormControl(this.preferences.hours().startTime, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    endTime: new FormControl(this.preferences.hours().endTime, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  invalidRange(): boolean {
    const { startTime, endTime } = this.form.getRawValue();
    return startTime >= endTime;
  }

  save(): void {
    if (this.form.invalid || this.invalidRange()) return;
    this.preferences.update(this.form.getRawValue());
  }

  private createHourOptions(firstHour: number, lastHour: number) {
    const formatter = new Intl.DateTimeFormat(this.i18n.locale(), { hour: 'numeric' });
    return Array.from({ length: lastHour - firstHour + 1 }, (_, index) => {
      const hour = firstHour + index;
      const date = new Date(2000, 0, 1, hour % 24);
      return {
        value: `${String(hour).padStart(2, '0')}:00`,
        label: formatter.format(date),
      };
    });
  }
}
