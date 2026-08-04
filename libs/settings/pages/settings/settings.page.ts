import { DOCUMENT, NgComponentOutlet } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@portal/core';
import { PageHeaderComponent } from '@portal/ui-molecules';

import { SettingsSectionRegistryService } from '../../config/settings-section-registry.service';

@Component({
  selector: 'app-settings-page',
  imports: [TranslatePipe, PageHeaderComponent, NgComponentOutlet],
  templateUrl: './settings.page.html',
  styleUrl: './settings.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  private readonly document = inject(DOCUMENT);

  readonly sections = inject(SettingsSectionRegistryService).sections;

  readonly activeSection = signal('appearance');

  readonly selectedSection = computed(() => {
    const active = this.activeSection();
    return this.sections().some((section) => section.id === active)
      ? active
      : this.sections()[0]?.id;
  });

  constructor() {
    const requestedSection = inject(ActivatedRoute).snapshot.fragment;
    if (requestedSection) {
      this.activeSection.set(requestedSection);
      afterNextRender(() => this.scrollToSection(requestedSection, 'auto'));
    }
  }

  selectSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    this.scrollToSection(sectionId, 'smooth');
  }

  private scrollToSection(sectionId: string, behavior: ScrollBehavior): void {
    this.document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' });
  }
}
