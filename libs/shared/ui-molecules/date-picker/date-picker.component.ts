import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ZardInputComponent } from '@portal/ui-atoms';

let nextDatePickerId = 0;

@Component({
  selector: 'app-date-picker',
  imports: [ZardInputComponent],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickerComponent {
  readonly label = input.required<string>();

  readonly value = input('');

  readonly min = input<string>();

  readonly max = input<string>();

  readonly inputId = input(`date-picker-${++nextDatePickerId}`);

  readonly valueChange = output<string>();

  changeValue(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    if (value) this.valueChange.emit(value);
  }
}
