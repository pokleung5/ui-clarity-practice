import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CalendarPreferencesService, FeatureFlagsService, TranslatePipe } from '@portal/core';
import { PatientStore } from '@portal/patient-data';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';

import { AppointmentStore } from '../../data-access/appointment.store';
import { Appointment } from '../../models/appointment.model';
import { AppointmentCalendarComponent } from '../../ui/appointment-calendar/appointment-calendar.component';
import { AppointmentDetailsDialogComponent } from '../../ui/appointment-details-dialog/appointment-details-dialog.component';
import { AppointmentEditorDialogComponent } from '../../ui/appointment-editor-dialog/appointment-editor-dialog.component';

@Component({
  selector: 'app-calendar-page',
  imports: [
    ZardButtonComponent,
    LoadingStateComponent,
    PageHeaderComponent,
    TranslatePipe,
    AppointmentCalendarComponent,
    AppointmentDetailsDialogComponent,
    AppointmentEditorDialogComponent,
  ],
  templateUrl: './calendar.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarPage {
  readonly store = inject(AppointmentStore);

  readonly patients = inject(PatientStore);

  private readonly router = inject(Router);

  readonly calendarPreferences = inject(CalendarPreferencesService);

  private readonly featureFlags = inject(FeatureFlagsService);

  readonly settingsEnabled =
    this.featureFlags.enabled('settings') && this.featureFlags.enabled('calendarPreferences');

  readonly editing = signal<Appointment | null>(null);

  readonly editorOpen = signal(false);

  readonly detailsAppointment = signal<Appointment | null>(null);

  open(appointment?: Appointment): void {
    this.editing.set(appointment ?? null);
    this.editorOpen.set(true);
  }

  closeEditor(): void {
    this.editorOpen.set(false);
  }

  saveAppointment(appointment: Appointment): void {
    const current = this.editing();
    if (current) this.store.update(current.id, appointment);
    else this.store.add(appointment);
    this.closeEditor();
    this.detailsAppointment.set(appointment);
  }

  openSettings(): void {
    void this.router.navigate(['/settings'], { fragment: 'calendar' });
  }

  selectAppointment(appointment: Appointment): void {
    this.detailsAppointment.set(appointment);
  }

  closeDetails(): void {
    this.detailsAppointment.set(null);
  }

  modifyFromDetails(): void {
    const appointment = this.detailsAppointment();
    if (!appointment || !this.canModify(appointment)) return;
    this.closeDetails();
    this.open(appointment);
  }

  canModify(appointment: Appointment): boolean {
    return (
      new Date(appointment.startsAt).getTime() > Date.now() &&
      appointment.status !== 'Completed' &&
      appointment.status !== 'Cancelled'
    );
  }
}
