import { computed, inject, Injectable, signal } from '@angular/core';
import { DemoApiService } from '@portal/core';
import { I18nService } from '@portal/core';

import { CareTask, CareTaskDraft } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly api = inject(DemoApiService);

  private readonly i18n = inject(I18nService);

  private readonly tasksState = signal<CareTask[]>([]);

  private readonly loadingState = signal(true);

  private readonly errorState = signal('');

  readonly tasks = this.tasksState.asReadonly();

  readonly loading = this.loadingState.asReadonly();

  readonly error = this.errorState.asReadonly();

  readonly open = computed(() => this.tasks().filter((t) => !t.completed));

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    this.loadingState.set(true);
    this.errorState.set('');
    try {
      this.tasksState.set(await this.api.get<CareTask[]>('tasks'));
    } catch {
      this.errorState.set(this.i18n.translate('tasks.loadError'));
    } finally {
      this.loadingState.set(false);
    }
  }

  toggle(id: string): void {
    this.tasksState.update((items) =>
      items.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  remove(id: string): void {
    this.tasksState.update((items) => items.filter((task) => task.id !== id));
  }

  add(draft: CareTaskDraft): void {
    this.tasksState.update((items) => [
      {
        ...draft,
        id: crypto.randomUUID(),
        completed: false,
      },
      ...items,
    ]);
  }

  update(id: string, draft: CareTaskDraft): void {
    this.tasksState.update((items) =>
      items.map((task) => (task.id === id ? { ...task, ...draft } : task)),
    );
  }
}
