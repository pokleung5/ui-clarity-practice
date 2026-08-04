import { Patient } from './patient.model';

describe('Patient model fixtures', () => {
  it('supports the minimum patient profile used by the feature', () => {
    const patient: Patient = {
      id: 'patient-1',
      name: 'Taylor Example',
      initials: 'TE',
      email: 'taylor@example.com',
      phone: '555-0100',
      age: 30,
      pronouns: 'they/them',
      status: 'Active',
      tags: [],
      lastSession: 'No sessions yet',
      careSummary: '',
      notes: [],
    };

    expect(patient.status).toBe('Active');
    expect(patient.notes).toEqual([]);
  });
});
