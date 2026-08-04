export interface PsychologistProfile {
  id: string;
  name: string;
  credentials: string;
  email: string;
  phone: string;
  bio: string;
  specialties: string[];
  sessionLength: number;
  virtualCare: boolean;
  officeLocation: string;
}
