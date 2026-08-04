import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';
import { Patient } from '@portal/patient-data';

@Component({
  selector: 'app-patient-profile-header',
  imports: [ZardButtonComponent, TranslatePipe],
  templateUrl: './patient-profile-header.component.html',
  styleUrl: './patient-profile-header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientProfileHeaderComponent {
  readonly patient = input.required<Patient>();

  readonly assignTaskRequested = output<void>();

  readonly editRequested = output<void>();
}
