import { DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

type TranslationValue = string | TranslationTree;
interface TranslationTree {
  readonly [key: string]: TranslationValue;
}
export type TranslationParams = Readonly<Record<string, string | number>>;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private loadSequence = 0;

  private readonly http = inject(HttpClient);

  private readonly document = inject(DOCUMENT);

  private readonly messages = signal<TranslationTree>({});

  private readonly fallbackMessages = signal<TranslationTree>({});

  private readonly revisionState = signal(0);

  readonly locale = signal('en');

  readonly revision = this.revisionState.asReadonly();

  async load(locale: string): Promise<void> {
    const sequence = ++this.loadSequence;
    const fallbackPromise = firstValueFrom(this.http.get<TranslationTree>('/i18n/en.json'));
    const messagesPromise =
      locale === 'en'
        ? fallbackPromise
        : firstValueFrom(this.http.get<TranslationTree>(`/i18n/${locale}.json`));
    const [fallback, messages] = await Promise.all([fallbackPromise, messagesPromise]);
    if (sequence !== this.loadSequence) return;

    this.fallbackMessages.set(fallback);
    this.locale.set(locale);
    this.messages.set(messages);
    this.document.documentElement.lang = locale;
    this.revisionState.update((revision) => revision + 1);
  }

  translate(key: string, params: TranslationParams = {}): string {
    const value =
      this.findMessage(this.messages(), key) ?? this.findMessage(this.fallbackMessages(), key);
    if (typeof value !== 'string') return key;
    return value.replace(/{{\s*(\w+)\s*}}/g, (_, name: string) => String(params[name] ?? ''));
  }

  private findMessage(tree: TranslationTree, key: string): TranslationValue | undefined {
    return key
      .split('.')
      .reduce<TranslationValue | undefined>(
        (current, segment) =>
          current && typeof current !== 'string' ? current[segment] : undefined,
        tree,
      );
  }
}
