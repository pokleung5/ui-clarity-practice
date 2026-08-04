import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ZardBadgeComponent } from '@portal/ui-atoms';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-patient-tags-card',
  imports: [ZardBadgeComponent, ZardButtonComponent, ZardCardComponent, TranslatePipe],
  templateUrl: './patient-tags-card.component.html',
  styleUrl: './patient-tags-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientTagsCardComponent {
  readonly tags = input.required<readonly string[]>();

  readonly addRequested = output<void>();

  readonly removeRequested = output<string>();
}
