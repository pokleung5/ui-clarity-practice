export interface CareTask {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  due: string;
  dueMode?: 'date' | 'nextAppointment';
  completed: boolean;
  priority: 'Routine' | 'Important';
}

export type CareTaskDraft = Pick<
  CareTask,
  'title' | 'patientId' | 'patientName' | 'due' | 'dueMode' | 'priority'
>;

export interface TaskAssignee {
  id: string;
  name: string;
}
