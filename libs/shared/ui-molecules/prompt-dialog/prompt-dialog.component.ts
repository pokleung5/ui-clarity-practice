import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ZardInputComponent } from '@portal/ui-atoms';
import { ZardTextareaComponent } from '@portal/ui-atoms';
import { injectDialogData } from '@portal/ui-atoms';

export interface PromptDialogData {
  title: string;
  label: string;
  initial?: string;
  multiline?: boolean;
}
@Component({
  selector: 'app-prompt-dialog',
  imports: [ReactiveFormsModule, ZardInputComponent, ZardTextareaComponent],
  template: `<div class="field">
    <span>{{ data.label }}</span>
    @if (data.multiline) {
      <textarea z-textarea rows="6" [attr.aria-label]="data.label" [formControl]="value"></textarea>
    } @else {
      <input z-input [attr.aria-label]="data.label" [formControl]="value" />
    }
  </div>`,
  styles: `
    :host {
      display: block;
    }
    .field {
      display: grid;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PromptDialogComponent {
  readonly data = injectDialogData<PromptDialogData>();

  readonly value = new FormControl('', { nonNullable: true, validators: [Validators.required] });

  constructor() {
    this.value.setValue(this.data.initial ?? '');
  }

  result(): string | false {
    const value = this.value.value.trim();
    return this.value.valid && value ? value : false;
  }
}
