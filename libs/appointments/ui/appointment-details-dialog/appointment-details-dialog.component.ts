import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@portal/core';
import { ZardBadgeComponent, ZardButtonComponent } from '@portal/ui-atoms';
import { EditorDialogComponent } from '@portal/ui-organisms';

import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-details-dialog',
  imports: [
    DatePipe,
    RouterLink,
    TranslatePipe,
    ZardBadgeComponent,
    ZardButtonComponent,
    EditorDialogComponent,
  ],
  templateUrl: './appointment-details-dialog.component.html',
  styleUrl: './appointment-details-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentDetailsDialogComponent {
  readonly appointment = input.required<Appointment>();

  readonly editable = input(false);

  readonly closed = output<void>();

  readonly modifyRequested = output<void>();
}
