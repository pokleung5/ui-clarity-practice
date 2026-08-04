import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@portal/core';
import { Patient } from '@portal/patient-data';
import {
  ZardButtonComponent,
  ZardInputComponent,
  ZardSelectComponent,
  ZardSelectItemComponent,
} from '@portal/ui-atoms';

export type PatientEditorDraft = Pick<
  Patient,
  'name' | 'email' | 'phone' | 'age' | 'pronouns' | 'status'
>;

@Component({
  selector: 'app-patient-editor-form',
  imports: [
    FormsModule,
    TranslatePipe,
    ZardButtonComponent,
    ZardInputComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
  ],
  templateUrl: './patient-editor-form.component.html',
  styleUrl: './patient-editor-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientEditorFormComponent {
  readonly patient = input<Patient | null>(null);

  readonly canceled = output<void>();

  readonly saved = output<PatientEditorDraft>();

  draft: PatientEditorDraft = this.emptyDraft();

  constructor() {
    effect(() => {
      const patient = this.patient();
      this.draft = patient
        ? {
            name: patient.name,
            email: patient.email,
            phone: patient.phone,
            age: patient.age,
            pronouns: patient.pronouns,
            status: patient.status,
          }
        : this.emptyDraft();
    });
  }

  save(): void {
    if (this.draft.name.trim() && this.draft.email.trim()) this.saved.emit(this.draft);
  }

  private emptyDraft(): PatientEditorDraft {
    return { name: '', email: '', phone: '', age: 18, pronouns: '', status: 'Active' };
  }
}
