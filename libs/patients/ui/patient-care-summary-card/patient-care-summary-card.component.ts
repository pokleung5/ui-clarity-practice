import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-patient-care-summary-card',
  imports: [ZardButtonComponent, ZardCardComponent, TranslatePipe],
  templateUrl: './patient-care-summary-card.component.html',
  styleUrl: './patient-care-summary-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientCareSummaryCardComponent {
  readonly summary = input.required<string>();

  readonly editRequested = output<void>();
}
