import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@portal/core';
import { PatientStore } from '@portal/patient-data';
import {
  ZardButtonComponent,
  ZardInputComponent,
  ZardSelectComponent,
  ZardSelectItemComponent,
  ZardTextareaComponent,
} from '@portal/ui-atoms';
import { EditorDialogComponent } from '@portal/ui-organisms';

import { Appointment, AppointmentStatus } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-editor-dialog',
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    EditorDialogComponent,
    ZardButtonComponent,
    ZardInputComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    ZardTextareaComponent,
  ],
  templateUrl: './appointment-editor-dialog.component.html',
  styleUrl: './appointment-editor-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentEditorDialogComponent {
  readonly appointment = input<Appointment | null>(null);

  readonly closed = output<void>();

  readonly saved = output<Appointment>();

  readonly patients = inject(PatientStore);

  readonly form = new FormGroup({
    patientId: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    startsAt: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    type: new FormControl('Individual therapy', { nonNullable: true }),
    durationMinutes: new FormControl('50', { nonNullable: true }),
    location: new FormControl('Virtual', { nonNullable: true }),
    status: new FormControl<AppointmentStatus>('Confirmed', { nonNullable: true }),
    note: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    effect(() => {
      const appointment = this.appointment();
      this.form.reset({
        patientId: appointment?.patientId ?? '',
        startsAt: appointment?.startsAt.slice(0, 16) ?? '',
        type: appointment?.type ?? 'Individual therapy',
        durationMinutes: (appointment?.durationMinutes ?? 50).toString(),
        location: appointment?.location ?? 'Virtual',
        status: appointment?.status ?? 'Confirmed',
        note: appointment?.note ?? '',
      });
    });
  }

  save(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const patient = this.patients.patients().find(({ id }) => id === value.patientId);
    if (!patient) return;

    this.saved.emit({
      ...value,
      note: value.note.trim() || undefined,
      durationMinutes: Number(value.durationMinutes),
      id: this.appointment()?.id ?? crypto.randomUUID(),
      patientName: patient.name,
      patientInitials: patient.initials,
      startsAt: new Date(value.startsAt).toISOString(),
    });
  }
}
