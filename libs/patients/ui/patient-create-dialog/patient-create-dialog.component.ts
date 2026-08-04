import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@portal/core';
import { Patient } from '@portal/patient-data';
import { EditorDialogComponent } from '@portal/ui-organisms';

import {
  PatientEditorDraft,
  PatientEditorFormComponent,
} from '../patient-editor-form/patient-editor-form.component';

export type { PatientEditorDraft } from '../patient-editor-form/patient-editor-form.component';

@Component({
  selector: 'app-patient-create-dialog',
  imports: [TranslatePipe, EditorDialogComponent, PatientEditorFormComponent],
  templateUrl: './patient-create-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientCreateDialogComponent {
  readonly patient = input<Patient | null>(null);

  readonly closed = output<void>();

  readonly saved = output<PatientEditorDraft>();
}
