import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardSeparatorComponent } from '@portal/ui-atoms';
import { FeatureFlagsService, TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ZardButtonComponent,
    ZardSeparatorComponent,
    TranslatePipe,
  ],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShellComponent {
  readonly settingsEnabled = inject(FeatureFlagsService).enabled('settings');

  readonly menuOpen = signal(false);

  closeMenu() {
    this.menuOpen.set(false);
  }
}
