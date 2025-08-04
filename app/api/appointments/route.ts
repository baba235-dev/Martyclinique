import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';
import { AppointmentRequest, Appointment } from '@/lib/types';
import { OkPacket } from 'mysql2/promise';

interface PatientInfo {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth?: string;
  address?: string;
}

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  available_hours: Record<string, [string, string]>;
}

export async function GET() {
  try {
    console.log('📋 Fetching appointments...');
    const connection = await getConnection();
    
    const [rows] = await connection.execute(`
      SELECT 
        a.*,
        p.first_name, p.last_name, p.email as patient_email, p.phone as patient_phone,
        d.name as doctor_name, d.specialty as doctor_specialty
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN doctors d ON a.doctor_id = d.id
      ORDER BY a.appointment_date DESC
    `);
    
    console.log(`✅ Found ${Array.isArray(rows) ? rows.length : 0} appointments`);
    return NextResponse.json(rows);
  } catch (error) {
    console.error('❌ Error fetching appointments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch appointments' }, 
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    console.log('📝 Creating new appointment...');
    const body: AppointmentRequest = await request.json();
    console.log('Appointment request data:', JSON.stringify(body, null, 2));
    
    console.log('Attempting to get database connection...');
    const connection = await getConnection();
    console.log('Database connection successful');
    
    // Vérifier si le médecin existe
    const [doctor] = await connection.execute('SELECT id FROM doctors WHERE id = ?', [body.doctor_id]);
    if (Array.isArray(doctor) && doctor.length === 0) {
      console.log('Doctor not found:', body.doctor_id);
      return NextResponse.json(
        { error: 'Doctor not found' }, 
        { status: 404 }
      );
    }
    
    // Vérifier si le patient existe déjà
    let patientId = body.patient_id;
    if (!patientId && body.patient_info) {
      console.log('👤 Creating new patient...');
      const [patientResult] = await connection.execute(
        `SELECT id FROM patients WHERE email = ?`,
        [body.patient_info.email]
      );
      if (Array.isArray(patientResult) && patientResult.length > 0) {
        patientId = patientResult[0].id;
        console.log('Existing patient found:', patientId);
      } else {
        const [insertResult] = await connection.execute<OkPacket>(
          `INSERT INTO patients (first_name, last_name, email, phone, date_of_birth, address) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          [
            body.patient_info.first_name,
            body.patient_info.last_name,
            body.patient_info.email,
            body.patient_info.phone,
            body.patient_info.date_of_birth || null,
            body.patient_info.address || null
          ]
        );
        patientId = insertResult.insertId;
        console.log('New patient created:', patientId);
      }
    }
    
    if (!patientId) {
      console.log('No patient ID found');
      return NextResponse.json(
        { error: 'Patient information required' }, 
        { status: 400 }
      );
    }

    try {
      // Créer le rendez-vous
      console.log('📅 Creating appointment...');
      const [appointmentResult] = await connection.execute<OkPacket>(
        `INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason, status) 
         VALUES (?, ?, ?, ?, 'scheduled')`,
        [
          patientId,
          body.doctor_id,
          body.appointment_date,
          body.reason || null
        ]
      );

      const appointmentId = appointmentResult.insertId;
      console.log(`✅ Appointment created with ID: ${appointmentId}`);

      // Récupérer le rendez-vous créé avec les détails
      const [rows] = await connection.execute(
        `SELECT 
          a.*, p.first_name, p.last_name, p.email as patient_email, p.phone as patient_phone,
          d.name as doctor_name, d.specialty as doctor_specialty
        FROM appointments a
        JOIN patients p ON a.patient_id = p.id
        JOIN doctors d ON a.doctor_id = d.id
        WHERE a.id = ?`,
        [appointmentId]
      );

      if (Array.isArray(rows) && rows.length > 0) {
        return NextResponse.json(rows[0]);
      } else {
        console.error('Failed to fetch created appointment');
        return NextResponse.json(
          { error: 'Failed to fetch created appointment' }, 
          { status: 500 }
        );
      }
    } catch (error) {
      console.error('❌ Error creating appointment:', error);
      return NextResponse.json(
        { error: 'Failed to create appointment' }, 
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('❌ Error creating appointment:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment' }, 
      { status: 500 }
    );
  }
}