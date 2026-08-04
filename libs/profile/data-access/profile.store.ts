import { inject, Injectable, signal } from '@angular/core';
import { DemoApiService, I18nService } from '@portal/core';

import { PsychologistProfile } from '../models/profile.model';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private readonly api = inject(DemoApiService);

  private readonly i18n = inject(I18nService);

  private readonly profileState = signal<PsychologistProfile | null>(null);

  private readonly loadingState = signal(true);

  private readonly errorState = signal('');

  readonly profile = this.profileState.asReadonly();

  readonly loading = this.loadingState.asReadonly();

  readonly error = this.errorState.asReadonly();

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    this.loadingState.set(true);
    this.errorState.set('');
    try {
      this.profileState.set(await this.api.get<PsychologistProfile>('profile'));
    } catch {
      this.errorState.set(this.i18n.translate('profile.loadError'));
    } finally {
      this.loadingState.set(false);
    }
  }

  update(profile: PsychologistProfile): void {
    this.profileState.set(profile);
  }
}
