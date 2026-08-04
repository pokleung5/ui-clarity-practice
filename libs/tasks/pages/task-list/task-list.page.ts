import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardSelectComponent, ZardSelectItemComponent } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';
import { PatientStore } from '@portal/patient-data';
import { TranslatePipe } from '@portal/core';

import { TaskStore } from '../../data-access/task.store';
import { CareTask, CareTaskDraft } from '../../models/task.model';
import { TaskDialogComponent } from '../../ui/task-dialog/task-dialog.component';
import { TaskListSectionComponent } from '../../ui/task-list-section/task-list-section.component';

@Component({
  selector: 'app-task-list-page',
  imports: [
    ZardButtonComponent,
    FormsModule,
    ZardSelectComponent,
    ZardSelectItemComponent,
    LoadingStateComponent,
    PageHeaderComponent,
    TranslatePipe,
    TaskDialogComponent,
    TaskListSectionComponent,
  ],
  template: `<main class="page">
      <app-page-header
        [eyebrow]="'tasks.eyebrow' | t"
        [title]="'tasks.title' | t"
        [description]="'tasks.description' | t"
        ><button z-button (click)="openEditor()">{{ 'tasks.addTask' | t }}</button></app-page-header
      >
      @if (store.loading()) {
        <app-loading-state />
      } @else {
        <div class="filters">
          <div class="segment">
            <button
              z-button
              zType="ghost"
              [class]="taskType() === 'patient' ? 'active' : ''"
              zSize="sm"
              (click)="taskType.set('patient')"
            >
              {{ 'tasks.patientTasks' | t }}</button
            ><button
              z-button
              zType="ghost"
              [class]="taskType() === 'practice' ? 'active' : ''"
              zSize="sm"
              (click)="taskType.set('practice')"
            >
              {{ 'tasks.practiceTasks' | t }}
            </button>
          </div>
          <z-select
            class="status-filter"
            [zAriaLabel]="'tasks.statusFilter' | t"
            [ngModel]="statusFilter()"
            (ngModelChange)="statusFilter.set($event)"
          >
            <z-select-item zValue="open">{{ 'tasks.open' | t }}</z-select-item>
            <z-select-item zValue="completed">{{ 'tasks.completed' | t }}</z-select-item>
            <z-select-item zValue="all">{{ 'tasks.allStatuses' | t }}</z-select-item>
          </z-select>
        </div>
        <app-task-list-section
          [title]="(taskType() === 'patient' ? 'tasks.patientTasks' : 'tasks.practiceTasks') | t"
          [emptyMessage]="
            (taskType() === 'patient' ? 'tasks.noPatientTasks' : 'tasks.noPracticeTasks') | t
          "
          [tasks]="visibleTasks()"
          [showPatient]="taskType() === 'patient'"
          (toggleRequested)="store.toggle($event)"
          (editRequested)="openEditor($event)"
          (removeRequested)="store.remove($event)"
        />
      }
    </main>
    @if (editorOpen()) {
      <app-task-dialog
        [task]="editing()"
        [assignees]="assignees()"
        (closed)="closeEditor()"
        (saved)="save($event)"
      />
    }`,
  styles: `
    .filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .status-filter {
      width: 170px;
    }
    .segment {
      display: flex;
      gap: 3px;
      padding: 3px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--muted);
    }
    .segment button.active {
      color: var(--primary);
      background: color-mix(in oklab, var(--primary) 14%, var(--background));
      box-shadow:
        0 1px 2px oklch(0.2 0.02 160 / 8%),
        inset 0 0 0 1px color-mix(in oklab, var(--primary) 42%, transparent);
    }
    @media (max-width: 520px) {
      .filters {
        align-items: stretch;
        gap: 10px;
      }
      .status-filter {
        width: 145px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListPage {
  readonly store = inject(TaskStore);

  readonly patientStore = inject(PatientStore);

  readonly taskType = signal<'patient' | 'practice'>('patient');

  readonly statusFilter = signal<'open' | 'completed' | 'all'>('open');

  readonly editorOpen = signal(false);

  readonly editing = signal<CareTask | null>(null);

  readonly assignees = computed(() =>
    this.patientStore.patients().map(({ id, name }) => ({ id, name })),
  );

  readonly visibleTasks = computed(() =>
    this.store.tasks().filter((task) => {
      const matchesType = this.taskType() === 'patient' ? !!task.patientId : !task.patientId;
      const status = this.statusFilter();
      const matchesStatus =
        status === 'all' || (status === 'completed' ? task.completed : !task.completed);
      return matchesType && matchesStatus;
    }),
  );

  openEditor(task?: CareTask): void {
    this.editing.set(task ?? null);
    this.editorOpen.set(true);
  }

  closeEditor(): void {
    this.editorOpen.set(false);
  }

  save(draft: CareTaskDraft): void {
    const task = this.editing();
    if (task) this.store.update(task.id, draft);
    else this.store.add(draft);
    this.closeEditor();
  }
}
