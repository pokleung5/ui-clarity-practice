import { computed, inject, Injectable, signal, Signal } from '@angular/core';
import { DemoApiService } from '@portal/core';
import { I18nService } from '@portal/core';

import { Patient } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientStore {
  private readonly api = inject(DemoApiService);

  private readonly i18n = inject(I18nService);

  private readonly patientsState = signal<Patient[]>([]);

  private readonly loadingState = signal(true);

  private readonly errorState = signal('');

  readonly patients = this.patientsState.asReadonly();

  readonly loading = this.loadingState.asReadonly();

  readonly error = this.errorState.asReadonly();

  readonly activeCount = computed(
    () => this.patients().filter((p) => p.status === 'Active').length,
  );

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    this.loadingState.set(true);
    this.errorState.set('');
    try {
      this.patientsState.set(await this.api.get<Patient[]>('patients'));
    } catch {
      this.errorState.set(this.i18n.translate('patients.loadError'));
    } finally {
      this.loadingState.set(false);
    }
  }

  byId(id: string): Signal<Patient | undefined> {
    return computed(() => this.patients().find((p) => p.id === id));
  }

  add(patient: Patient): void {
    this.patientsState.update((items) => [patient, ...items]);
  }

  update(id: string, patch: Partial<Patient>): void {
    this.patientsState.update((items) => items.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  addTag(id: string, tag: string): void {
    this.patientsState.update((items) =>
      items.map((p) =>
        p.id === id && !p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
          ? { ...p, tags: [...p.tags, tag] }
          : p,
      ),
    );
  }

  removeTag(id: string, tag: string): void {
    this.patientsState.update((items) =>
      items.map((p) => (p.id === id ? { ...p, tags: p.tags.filter((t) => t !== tag) } : p)),
    );
  }

  addNote(id: string, body: string): void {
    this.patientsState.update((items) =>
      items.map((p) =>
        p.id === id
          ? {
              ...p,
              notes: [
                { id: crypto.randomUUID(), createdAt: new Date().toISOString(), body },
                ...p.notes,
              ],
            }
          : p,
      ),
    );
  }
}
