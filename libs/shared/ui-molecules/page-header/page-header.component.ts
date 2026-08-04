import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `
    <header>
      <div>
        <p>{{ eyebrow() }}</p>
        <h1>{{ title() }}</h1>
        <span>{{ description() }}</span>
      </div>
      <ng-content />
    </header>
  `,
  styles: `
    header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
      margin-bottom: 28px;
    }
    p {
      margin: 0 0 7px;
      color: var(--primary);
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }
    h1 {
      margin: 0 0 8px;
      font: 700 clamp(26px, 4vw, 34px)/1.15 var(--font-sans);
      letter-spacing: -1px;
    }
    span {
      color: var(--muted-foreground);
      font-size: 13px;
    }
    @media (max-width: 600px) {
      header {
        flex-direction: column;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeaderComponent {
  readonly eyebrow = input.required<string>();

  readonly title = input.required<string>();

  readonly description = input.required<string>();
}
