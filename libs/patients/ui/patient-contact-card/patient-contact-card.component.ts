import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ZardCardComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';
import { Patient } from '@portal/patient-data';

@Component({
  selector: 'app-patient-contact-card',
  imports: [ZardCardComponent, TranslatePipe],
  templateUrl: './patient-contact-card.component.html',
  styleUrl: './patient-contact-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientContactCardComponent {
  readonly patient = input.required<Patient>();
}
