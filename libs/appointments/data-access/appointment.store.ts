import { computed, inject, Injectable, signal } from '@angular/core';
import { DemoApiService } from '@portal/core';
import { I18nService } from '@portal/core';
import { PatientAppointmentLookupService } from '@portal/patient-data';

import { Appointment } from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentStore {
  private readonly api = inject(DemoApiService);

  private readonly i18n = inject(I18nService);

  private readonly appointmentLookup = inject(PatientAppointmentLookupService);

  private readonly appointmentsState = signal<Appointment[]>([]);

  private readonly loadingState = signal(true);

  private readonly errorState = signal('');

  readonly appointments = this.appointmentsState.asReadonly();

  readonly loading = this.loadingState.asReadonly();

  readonly error = this.errorState.asReadonly();

  readonly upcoming = computed(() =>
    [...this.appointments()]
      .filter(
        (a) =>
          new Date(a.startsAt).getTime() > Date.now() &&
          a.status !== 'Cancelled' &&
          a.status !== 'Completed',
      )
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt)),
  );

  readonly completed = computed(() =>
    [...this.appointments()]
      .filter((appointment) => appointment.status === 'Completed')
      .sort((a, b) => b.startsAt.localeCompare(a.startsAt)),
  );

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    this.loadingState.set(true);
    this.errorState.set('');
    try {
      const appointments = await this.api.get<Appointment[]>('appointments');
      this.appointmentsState.set(appointments);
      this.appointmentLookup.replace(appointments);
    } catch {
      this.errorState.set(this.i18n.translate('appointments.loadError'));
    } finally {
      this.loadingState.set(false);
    }
  }

  add(a: Appointment): void {
    this.appointmentsState.update((items) =>
      [...items, a].sort((x, y) => x.startsAt.localeCompare(y.startsAt)),
    );
    this.appointmentLookup.upsert(a);
  }

  update(id: string, patch: Partial<Appointment>): void {
    this.appointmentsState.update((items) =>
      items.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    );
    const appointment = this.appointments().find((candidate) => candidate.id === id);
    if (appointment) this.appointmentLookup.upsert(appointment);
  }
}
