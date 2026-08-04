import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ZardBadgeComponent } from '@portal/ui-atoms';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardSelectComponent, ZardSelectItemComponent } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';
import { TranslatePipe } from '@portal/core';
import { PatientStore } from '@portal/patient-data';

import { AppointmentStore } from '../../data-access/appointment.store';
import { Appointment } from '../../models/appointment.model';
import { AppointmentEditorDialogComponent } from '../../ui/appointment-editor-dialog/appointment-editor-dialog.component';

interface AppointmentContext {
  labelKey: string;
  text: string;
  type: 'intake' | 'note' | 'summary';
}

@Component({
  selector: 'app-appointment-list-page',
  imports: [
    DatePipe,
    FormsModule,
    ZardBadgeComponent,
    ZardButtonComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    LoadingStateComponent,
    PageHeaderComponent,
    TranslatePipe,
    AppointmentEditorDialogComponent,
  ],
  templateUrl: './appointment-list.page.html',
  styleUrl: './appointment-list.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentListPage {
  readonly store = inject(AppointmentStore);

  readonly patients = inject(PatientStore);

  readonly view = signal<'upcoming' | 'completed' | 'all'>('upcoming');

  readonly locationFilter = signal('');

  readonly editing = signal<Appointment | null>(null);

  readonly editorOpen = signal(false);

  readonly visible = computed(() => {
    const appointments =
      this.view() === 'upcoming'
        ? this.store.upcoming()
        : this.view() === 'completed'
          ? this.store.completed()
          : this.store.appointments();
    const location = this.locationFilter();
    return location
      ? appointments.filter((appointment) => appointment.location === location)
      : appointments;
  });

  canModify(appointment: Appointment): boolean {
    return (
      new Date(appointment.startsAt).getTime() > Date.now() &&
      appointment.status !== 'Completed' &&
      appointment.status !== 'Cancelled'
    );
  }

  contextFor(appointment: Appointment): AppointmentContext {
    if (appointment.note?.trim()) {
      return {
        labelKey: 'appointments.context.appointmentNote',
        text: appointment.note,
        type: 'note',
      };
    }

    const patient = this.patients
      .patients()
      .find((candidate) => candidate.id === appointment.patientId);
    if (!patient) {
      return { labelKey: 'appointments.context.summary', text: '', type: 'summary' };
    }

    if (appointment.type === 'Intake session' || patient.notes.length === 0) {
      return {
        labelKey: 'appointments.context.concerns',
        text: patient.tags.join(' · ') || patient.careSummary,
        type: 'intake',
      };
    }

    const latestNote = [...patient.notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    if (latestNote) {
      return { labelKey: 'appointments.context.lastNote', text: latestNote.body, type: 'note' };
    }

    return {
      labelKey: 'appointments.context.summary',
      text: patient.careSummary,
      type: 'summary',
    };
  }

  open(a?: Appointment) {
    this.editing.set(a ?? null);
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
  }
}
