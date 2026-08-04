import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { TranslatePipe } from '@portal/core';
import { PatientAppointmentLookupService } from '@portal/patient-data';
import { ZardBadgeComponent, ZardButtonComponent, ZardCheckboxComponent } from '@portal/ui-atoms';

import { CareTask } from '../../models/task.model';

@Component({
  selector: 'app-task-list-section',
  imports: [
    DatePipe,
    FormsModule,
    RouterLink,
    NgIcon,
    TranslatePipe,
    ZardBadgeComponent,
    ZardButtonComponent,
    ZardCheckboxComponent,
  ],
  templateUrl: './task-list-section.component.html',
  styleUrl: './task-list-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideX })],
})
export class TaskListSectionComponent {
  private readonly appointmentLookup = inject(PatientAppointmentLookupService);

  readonly title = input.required<string>();

  readonly emptyMessage = input.required<string>();

  readonly tasks = input.required<readonly CareTask[]>();

  readonly showPatient = input(false);

  readonly toggleRequested = output<string>();

  readonly editRequested = output<CareTask>();

  readonly removeRequested = output<string>();

  dueFor(task: CareTask): string {
    return task.dueMode === 'nextAppointment'
      ? (this.appointmentLookup.nextAppointmentFor(task.patientId) ?? task.due)
      : task.due;
  }
}
