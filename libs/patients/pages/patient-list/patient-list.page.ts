import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZardBadgeComponent } from '@portal/ui-atoms';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardTableImports } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';
import {
  DataListFiltersComponent,
  ListFilterChange,
  ListFilterDefinition,
} from '@portal/ui-molecules';
import { DataListPaginationComponent } from '@portal/ui-molecules';
import { TranslatePipe } from '@portal/core';
import { I18nService } from '@portal/core';
import { PatientStore } from '@portal/patient-data';
import { Patient } from '@portal/patient-data';

import {
  PatientEditorDraft,
  PatientCreateDialogComponent,
} from '../../ui/patient-create-dialog/patient-create-dialog.component';

@Component({
  selector: 'app-patient-list-page',
  imports: [
    RouterLink,
    ZardBadgeComponent,
    ZardButtonComponent,
    ZardTableImports,
    PageHeaderComponent,
    LoadingStateComponent,
    DataListFiltersComponent,
    DataListPaginationComponent,
    TranslatePipe,
    PatientCreateDialogComponent,
  ],
  templateUrl: './patient-list.page.html',
  styleUrl: './patient-list.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientListPage {
  readonly store = inject(PatientStore);

  private readonly i18n = inject(I18nService);

  readonly search = signal('');

  readonly statusFilter = signal<Patient['status'] | ''>('');

  readonly filterDefinitions: readonly ListFilterDefinition[] = [
    {
      key: 'status',
      label: this.i18n.translate('common.status'),
      allLabel: this.i18n.translate('patients.allStatuses'),
      options: [
        { label: this.i18n.translate('patients.active'), value: 'Active' },
        { label: this.i18n.translate('patients.onHold'), value: 'On hold' },
        { label: this.i18n.translate('patients.discharged'), value: 'Discharged' },
      ],
    },
  ];

  readonly filterValues = computed(() => ({ status: this.statusFilter() }));

  readonly currentPage = signal(1);

  readonly pageSize = signal(3);

  readonly pageSizeOptions = [3, 5, 10] as const;

  readonly panelOpen = signal(false);

  readonly editing = signal<Patient | null>(null);

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const phoneQuery = q.replace(/\D/g, '');
    const status = this.statusFilter();
    return this.store.patients().filter((patient) => {
      const matchesSearch =
        !q ||
        [patient.name, patient.email, patient.phone, ...patient.tags].some((value) =>
          value.toLowerCase().includes(q),
        ) ||
        (!!phoneQuery && patient.phone.replace(/\D/g, '').includes(phoneQuery));
      const matchesStatus = !status || patient.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  readonly paginated = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  resetFilters() {
    this.search.set('');
    this.statusFilter.set('');
    this.currentPage.set(1);
  }

  applyFilter(change: ListFilterChange) {
    if (change.key === 'status') this.statusFilter.set(change.value as Patient['status'] | '');
    this.currentPage.set(1);
  }

  updateSearch(query: string) {
    this.search.set(query);
    this.currentPage.set(1);
  }

  updatePageSize(pageSize: number) {
    this.pageSize.set(pageSize);
    this.currentPage.set(1);
  }

  openForm() {
    this.editing.set(null);
    this.panelOpen.set(true);
  }

  closePanel() {
    this.panelOpen.set(false);
  }

  savePatient(draft: PatientEditorDraft) {
    const name = draft.name.trim();
    const email = draft.email.trim();
    if (!name || !email) return;

    const current = this.editing();
    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
    const patient: Patient = {
      ...draft,
      name,
      email,
      id: current?.id ?? crypto.randomUUID(),
      initials,
      tags: current?.tags ?? [],
      lastSession: current?.lastSession ?? this.i18n.translate('patients.noSessions'),
      careSummary: current?.careSummary ?? this.i18n.translate('patients.newCareSummary'),
      notes: current?.notes ?? [],
    };

    if (current) this.store.update(current.id, patient);
    else this.store.add(patient);
    this.closePanel();
  }
}
