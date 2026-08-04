import { inject, Injectable, signal } from '@angular/core';
import { DemoApiService } from '@portal/core';

export interface PatientAppointmentReference {
  id?: string;
  patientId: string;
  startsAt: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class PatientAppointmentLookupService {
  private readonly api = inject(DemoApiService);

  private readonly appointments = signal<readonly PatientAppointmentReference[]>([]);

  constructor() {
    void this.load();
  }

  nextAppointmentFor(patientId: string): string | null {
    const now = Date.now();
    return (
      this.appointments()
        .filter(
          (appointment) =>
            appointment.patientId === patientId &&
            !['Cancelled', 'Completed'].includes(appointment.status) &&
            new Date(appointment.startsAt).getTime() > now,
        )
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0]?.startsAt ?? null
    );
  }

  replace(appointments: readonly PatientAppointmentReference[]): void {
    this.appointments.set(appointments);
  }

  upsert(appointment: PatientAppointmentReference): void {
    this.appointments.update((appointments) => {
      const existingIndex = appointment.id
        ? appointments.findIndex(({ id }) => id === appointment.id)
        : -1;
      if (existingIndex < 0) return [...appointments, appointment];
      return appointments.map((existing, index) =>
        index === existingIndex ? appointment : existing,
      );
    });
  }

  private async load(): Promise<void> {
    try {
      this.appointments.set(await this.api.get<PatientAppointmentReference[]>('appointments'));
    } catch {
      this.appointments.set([]);
    }
  }
}
