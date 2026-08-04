import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { PageHeaderComponent } from '@portal/ui-molecules';
import { I18nService } from '@portal/core';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-feature-stub-page',
  imports: [ZardButtonComponent, PageHeaderComponent, TranslatePipe],
  template: `<main class="page">
    <app-page-header
      [eyebrow]="data.eyebrow | t"
      [title]="data.title | t"
      [description]="data.description | t"
    />
    <section class="surface">
      <span>✦</span>
      <p>{{ 'stub.eyebrow' | t }}</p>
      <h2>{{ 'stub.ready' | t: { title: (data.title | t) } }}</h2>
      <p class="description">{{ data.todo | t }}</p>
      <button z-button (click)="prompt()">
        {{ 'stub.try' | t: { action: (data.action | t) } }}
      </button>
    </section>
  </main>`,
  styles: `
    section {
      display: grid;
      justify-items: center;
      padding: 70px 30px;
      text-align: center;
    }
    section > span {
      display: grid;
      place-items: center;
      width: 68px;
      height: 68px;
      margin-bottom: 18px;
      border-radius: 20px;
      color: var(--primary);
      background: var(--accent);
      font-size: 25px;
    }
    section > p:first-of-type {
      color: var(--primary);
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 1.4px;
    }
    h2 {
      max-width: 550px;
      margin: 5px 0 10px;
      font: 600 24px var(--font-display);
    }
    .description {
      max-width: 580px;
      margin-bottom: 24px;
      color: var(--muted-foreground);
      font-size: 12px;
      line-height: 1.6;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureStubPage {
  private readonly route = inject(ActivatedRoute);

  private readonly i18n = inject(I18nService);

  readonly data = this.route.snapshot.data as {
    eyebrow: string;
    title: string;
    description: string;
    todo: string;
    action: string;
  };

  prompt() {
    window.alert(
      this.i18n.translate('stub.alert', {
        title: this.i18n.translate(this.data.title),
        action: this.i18n.translate(this.data.action),
        todo: this.i18n.translate(this.data.todo),
      }),
    );
  }
}
