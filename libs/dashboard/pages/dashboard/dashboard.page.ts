import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppointmentStore } from '@portal/appointments';
import { PatientStore } from '@portal/patient-data';
import { TaskStore } from '@portal/tasks';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    DatePipe,
    RouterLink,
    ZardButtonComponent,
    ZardCardComponent,
    LoadingStateComponent,
    PageHeaderComponent,
    TranslatePipe,
  ],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {
  readonly patients = inject(PatientStore);

  readonly appointments = inject(AppointmentStore);

  readonly tasks = inject(TaskStore);
}
