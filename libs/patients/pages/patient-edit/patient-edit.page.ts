import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@portal/core';
import { PatientStore } from '@portal/patient-data';
import { LoadingStateComponent, PageHeaderComponent } from '@portal/ui-molecules';

import {
  PatientEditorDraft,
  PatientEditorFormComponent,
} from '../../ui/patient-editor-form/patient-editor-form.component';

@Component({
  selector: 'app-patient-edit-page',
  imports: [TranslatePipe, LoadingStateComponent, PageHeaderComponent, PatientEditorFormComponent],
  templateUrl: './patient-edit.page.html',
  styleUrl: './patient-edit.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientEditPage {
  readonly id = input.required<string>();

  readonly store = inject(PatientStore);

  private readonly router = inject(Router);

  readonly patient = computed(() => this.store.patients().find(({ id }) => id === this.id()));

  cancel(): void {
    void this.router.navigate(['/patients', this.id()]);
  }

  save(draft: PatientEditorDraft): void {
    const patient = this.patient();
    if (!patient) return;
    this.store.update(patient.id, draft);
    void this.router.navigate(['/patients', patient.id]);
  }
}
