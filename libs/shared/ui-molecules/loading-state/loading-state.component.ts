import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ZardSkeletonComponent } from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-loading-state',
  imports: [ZardSkeletonComponent, TranslatePipe],
  template: `<div class="loading" [attr.aria-label]="'common.loading' | t" aria-busy="true">
    <div class="row">
      <z-skeleton class="h-10 w-10 rounded-xl" />
      <div><z-skeleton class="h-4 w-48" /><z-skeleton class="mt-2 h-3 w-32" /></div>
    </div>
    <z-skeleton class="mt-7 h-12 w-full rounded-xl" /><z-skeleton
      class="mt-3 h-12 w-full rounded-xl"
    /><z-skeleton class="mt-3 h-12 w-4/5 rounded-xl" />
  </div>`,
  styles: `
    .loading {
      padding: 28px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--card);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingStateComponent {}
