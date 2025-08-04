export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  email: string;
  phone?: string;
  available_hours: Record<string, string[]>;
  created_at: Date;
}

export interface Patient {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth?: Date;
  address?: string;
  medical_history?: string;
  created_at: Date;
}

export interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: Date;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  reason?: string;
  notes?: string;
  created_at: Date;
  patient?: Patient;
  doctor?: Doctor;
  // Additional fields from JOIN queries
  first_name?: string;
  last_name?: string;
  patient_email?: string;
  patient_phone?: string;
  doctor_name?: string;
  doctor_specialty?: string;
}

export interface AppointmentRequest {
  patient_id?: number;
  doctor_id: number;
  appointment_date: string;
  reason?: string;
  patient_info?: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    date_of_birth?: string;
    address?: string;
  };
}