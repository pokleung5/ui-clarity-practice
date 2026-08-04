export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientInitials: string;
  startsAt: string;
  durationMinutes: number;
  type: string;
  location: string;
  status: AppointmentStatus;
  note?: string;
}
