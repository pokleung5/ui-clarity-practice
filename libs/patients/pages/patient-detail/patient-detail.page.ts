import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PromptDialogComponent } from '@portal/ui-molecules';
import { TranslatePipe } from '@portal/core';
import { I18nService } from '@portal/core';
import { TaskStore } from '@portal/tasks';
import { CareTaskDraft } from '@portal/tasks';
import { PatientTaskCardComponent } from '@portal/tasks';
import { TaskDialogComponent } from '@portal/tasks';
import { PatientAppointmentLookupService, PatientStore } from '@portal/patient-data';
import { ZardDialogService } from '@portal/ui-atoms';

import { PatientCareSummaryCardComponent } from '../../ui/patient-care-summary-card/patient-care-summary-card.component';
import { PatientContactCardComponent } from '../../ui/patient-contact-card/patient-contact-card.component';
import { PatientNotesCardComponent } from '../../ui/patient-notes-card/patient-notes-card.component';
import { PatientProfileHeaderComponent } from '../../ui/patient-profile-header/patient-profile-header.component';
import { PatientTagsCardComponent } from '../../ui/patient-tags-card/patient-tags-card.component';

@Component({
  selector: 'app-patient-detail-page',
  imports: [
    RouterLink,
    LoadingStateComponent,
    PatientTaskCardComponent,
    PatientCareSummaryCardComponent,
    PatientContactCardComponent,
    PatientNotesCardComponent,
    PatientProfileHeaderComponent,
    PatientTagsCardComponent,
    TaskDialogComponent,
    TranslatePipe,
  ],
  templateUrl: './patient-detail.page.html',
  styleUrl: './patient-detail.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientDetailPage {
  readonly id = input.required<string>();

  readonly store = inject(PatientStore);

  readonly taskStore = inject(TaskStore);

  private readonly appointmentLookup = inject(PatientAppointmentLookupService);

  private readonly dialog = inject(ZardDialogService);

  private readonly i18n = inject(I18nService);

  private readonly router = inject(Router);

  readonly patient = computed(() => this.store.patients().find((p) => p.id === this.id()));

  readonly assignedTasks = computed(() =>
    this.taskStore.tasks().filter((task) => task.patientId === this.id()),
  );

  readonly assignees = computed(() => this.store.patients().map(({ id, name }) => ({ id, name })));

  readonly taskEditorOpen = signal(false);

  readonly nextAppointmentStartsAt = computed(() =>
    this.appointmentLookup.nextAppointmentFor(this.id()),
  );

  assignTask(): void {
    this.taskEditorOpen.set(true);
  }

  saveTask(draft: CareTaskDraft): void {
    this.taskStore.add(draft);
    this.taskEditorOpen.set(false);
  }

  async addTag(): Promise<void> {
    const value = await this.dialog
      .create<PromptDialogComponent, string>({
        zContent: PromptDialogComponent,
        zTitle: this.i18n.translate('patients.profile.addTag'),
        zData: {
          title: this.i18n.translate('patients.profile.addTag'),
          label: this.i18n.translate('patients.profile.tags'),
        },
        zWidth: '500px',
        zCancelText: this.i18n.translate('common.cancel'),
        zOkText: this.i18n.translate('dialogs.save'),
        zOnOk: (component) => component.result(),
      })
      .afterClosed();
    if (value) this.store.addTag(this.id(), value);
  }

  async addNote(): Promise<void> {
    const value = await this.dialog
      .create<PromptDialogComponent, string>({
        zContent: PromptDialogComponent,
        zTitle: this.i18n.translate('patients.profile.addNote'),
        zData: {
          title: this.i18n.translate('patients.profile.addNote'),
          label: this.i18n.translate('patients.profile.notes'),
          multiline: true,
        },
        zWidth: '560px',
        zCancelText: this.i18n.translate('common.cancel'),
        zOkText: this.i18n.translate('dialogs.save'),
        zOnOk: (component) => component.result(),
      })
      .afterClosed();
    if (value) this.store.addNote(this.id(), value);
  }

  async editSummary(): Promise<void> {
    const p = this.patient();
    if (!p) return;
    const value = await this.dialog
      .create<PromptDialogComponent, string>({
        zContent: PromptDialogComponent,
        zTitle: this.i18n.translate('patients.profile.editSummary'),
        zData: {
          title: this.i18n.translate('patients.profile.editSummary'),
          label: this.i18n.translate('patients.profile.careSummary'),
          initial: p.careSummary,
          multiline: true,
        },
        zWidth: '560px',
        zCancelText: this.i18n.translate('common.cancel'),
        zOkText: this.i18n.translate('dialogs.save'),
        zOnOk: (component) => component.result(),
      })
      .afterClosed();
    if (value) this.store.update(p.id, { careSummary: value });
  }

  edit(): void {
    if (this.patient()) void this.router.navigate(['/patients', this.id(), 'edit']);
  }
}
