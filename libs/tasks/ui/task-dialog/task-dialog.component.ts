import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ZardButtonComponent,
  ZardCheckboxComponent,
  ZardInputComponent,
  ZardSelectComponent,
  ZardSelectItemComponent,
} from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';
import { EditorDialogComponent } from '@portal/ui-organisms';

import { CareTask, CareTaskDraft, TaskAssignee } from '../../models/task.model';

@Component({
  selector: 'app-task-dialog',
  imports: [
    FormsModule,
    DatePipe,
    ZardButtonComponent,
    ZardCheckboxComponent,
    ZardInputComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    TranslatePipe,
    EditorDialogComponent,
  ],
  templateUrl: './task-dialog.component.html',
  styleUrl: './task-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskDialogComponent implements OnInit {
  readonly task = input<CareTask | null>(null);

  readonly assignees = input.required<readonly TaskAssignee[]>();

  readonly defaultPatientId = input('');

  readonly nextAppointmentStartsAt = input<string | null>(null);

  readonly closed = output<void>();

  readonly saved = output<CareTaskDraft>();

  title = '';

  patientId = '';

  due = '';

  dueAtNextAppointment = false;

  priority: CareTask['priority'] = 'Routine';

  readonly lockedAssigneeName = computed(() => {
    const patientId = this.defaultPatientId();
    return this.assignees().find((patient) => patient.id === patientId)?.name ?? '';
  });

  ngOnInit(): void {
    const task = this.task();
    this.title = task?.title ?? '';
    this.patientId = task?.patientId ?? this.defaultPatientId();
    this.due = task?.due.slice(0, 10) ?? this.defaultDueDate();
    this.dueAtNextAppointment = task?.dueMode === 'nextAppointment';
    this.priority = task?.priority ?? 'Routine';
  }

  save(): void {
    const title = this.title.trim();
    if (!title || (!this.dueAtNextAppointment && !this.due)) return;

    const patientId = this.defaultPatientId() || this.patientId;
    const patient = this.assignees().find((candidate) => candidate.id === patientId);
    this.saved.emit({
      title,
      patientId: patient?.id ?? '',
      patientName: patient?.name ?? 'Practice',
      due: new Date(`${this.due}T12:00:00`).toISOString(),
      dueMode: this.dueAtNextAppointment ? 'nextAppointment' : 'date',
      priority: this.priority,
    });
  }

  private defaultDueDate(): string {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return this.toDateInputValue(date);
  }

  private toDateInputValue(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate(),
    ).padStart(2, '0')}`;
  }
}
