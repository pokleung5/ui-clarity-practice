import { Pipe, PipeTransform, inject } from '@angular/core';

import { I18nService, TranslationParams } from './i18n.service';

@Pipe({ name: 't', standalone: true, pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  private previousKey?: string;

  private previousParams?: TranslationParams;

  private previousRevision = -1;

  private previousResult = '';

  transform(key: string, params?: TranslationParams): string {
    const revision = this.i18n.revision();
    if (
      key !== this.previousKey ||
      params !== this.previousParams ||
      revision !== this.previousRevision
    ) {
      this.previousKey = key;
      this.previousParams = params;
      this.previousRevision = revision;
      this.previousResult = this.i18n.translate(key, params);
    }

    return this.previousResult;
  }
}
