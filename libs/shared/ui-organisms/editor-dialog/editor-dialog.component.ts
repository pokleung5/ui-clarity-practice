import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@portal/core';
import { ZardButtonComponent } from '@portal/ui-atoms';

@Component({
  selector: 'app-editor-dialog',
  imports: [TranslatePipe, ZardButtonComponent],
  templateUrl: './editor-dialog.component.html',
  styleUrl: './editor-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditorDialogComponent {
  readonly eyebrow = input.required<string>();

  readonly title = input.required<string>();

  readonly description = input.required<string>();

  readonly closed = output<void>();
}
