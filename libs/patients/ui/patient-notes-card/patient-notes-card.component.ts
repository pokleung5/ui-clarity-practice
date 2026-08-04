import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';
import { PatientNote } from '@portal/patient-data';

@Component({
  selector: 'app-patient-notes-card',
  imports: [DatePipe, ZardButtonComponent, ZardCardComponent, TranslatePipe],
  templateUrl: './patient-notes-card.component.html',
  styleUrl: './patient-notes-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientNotesCardComponent {
  readonly notes = input.required<readonly PatientNote[]>();

  readonly addRequested = output<void>();
}
