import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { ZardBadgeComponent } from '@portal/ui-atoms';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { ZardCheckboxComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';
import { PatientAppointmentLookupService } from '@portal/patient-data';

import { CareTask } from '../../models/task.model';

@Component({
  selector: 'app-patient-task-card',
  imports: [
    DatePipe,
    FormsModule,
    NgIcon,
    ZardBadgeComponent,
    ZardButtonComponent,
    ZardCardComponent,
    ZardCheckboxComponent,
    TranslatePipe,
  ],
  templateUrl: './patient-task-card.component.html',
  styleUrl: './patient-task-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideX })],
})
export class PatientTaskCardComponent {
  private readonly appointmentLookup = inject(PatientAppointmentLookupService);

  readonly tasks = input.required<readonly CareTask[]>();

  readonly assignRequested = output<void>();

  readonly toggleRequested = output<string>();

  readonly removeRequested = output<string>();

  dueFor(task: CareTask): string {
    return task.dueMode === 'nextAppointment'
      ? (this.appointmentLookup.nextAppointmentFor(task.patientId) ?? task.due)
      : task.due;
  }
}
