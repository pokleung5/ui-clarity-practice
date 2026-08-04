export type PatientStatus = 'Active' | 'On hold' | 'Discharged';
export interface PatientNote {
  id: string;
  createdAt: string;
  body: string;
}
export interface Patient {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  age: number;
  pronouns: string;
  status: PatientStatus;
  tags: string[];
  lastSession: string;
  nextAppointmentId?: string;
  careSummary: string;
  notes: PatientNote[];
}
