// Patient Module Types
export type ReportStatus = 'Normal' | 'Abnormal' | 'Pending';

export interface Report {
  id: string;
  title: string;
  date: string;
  source: string;
  status: ReportStatus;
  fileName?: string;
  fileSize?: string;
}

// Doctor Module Types
export type AppointmentStatus = 'Scheduled' | 'Checked-in' | 'Completed';

export type Gender = 'Male' | 'Female' | 'Other';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  phone: string;
}

export interface Appointment {
  id: string;
  patient: Patient;
  date: string;
  timeSlot: string;
  status: AppointmentStatus;
  reason?: string;
}

export interface PatientHistoryEntry {
  id: string;
  patientId: string;
  date: string;
  complaint: string;
  notes: string;
  vitals: {
    bp: string;
    pulse: string;
    temp: string;
  };
}

export interface BookAppointmentForm {
  patientName: string;
  phone: string;
  age: string;
  gender: Gender;
  date: string;
  timeSlot: string;
  reason: string;
}
