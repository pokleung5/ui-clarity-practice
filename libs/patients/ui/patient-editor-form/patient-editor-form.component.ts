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

const MAX_PATIENT_AGE = 120;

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
  readonly maxPatientAge = MAX_PATIENT_AGE;

  readonly pronounOptions = [
    { value: 'she/her', labelKey: 'patients.editor.pronounOptions.sheHer' },
    { value: 'he/him', labelKey: 'patients.editor.pronounOptions.heHim' },
    { value: 'they/them', labelKey: 'patients.editor.pronounOptions.theyThem' },
    { value: 'she/they', labelKey: 'patients.editor.pronounOptions.sheThey' },
    { value: 'he/they', labelKey: 'patients.editor.pronounOptions.heThey' },
    { value: 'prefer not to say', labelKey: 'patients.editor.pronounOptions.preferNotToSay' },
  ] as const;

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
    if (this.canSave()) this.saved.emit(this.draft);
  }

  canSave(): boolean {
    return (
      Boolean(this.draft.name.trim()) &&
      Boolean(this.draft.email.trim()) &&
      Number.isInteger(this.draft.age) &&
      this.draft.age >= 0 &&
      this.draft.age <= MAX_PATIENT_AGE
    );
  }

  updatePhone(value: string): void {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) {
      this.draft.phone = digits;
    } else if (digits.length <= 6) {
      this.draft.phone = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else {
      this.draft.phone = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
  }

  private emptyDraft(): PatientEditorDraft {
    return { name: '', email: '', phone: '', age: 18, pronouns: '', status: 'Active' };
  }
}
