import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/database';

export async function GET() {
  try {
    console.log('📋 Fetching doctors list...');
    const connection = await getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM doctors ORDER BY name ASC'
    );
    
    const doctors = Array.isArray(rows) ? rows.map((row: any) => ({
      ...row,
      available_hours: typeof row.available_hours === 'string' 
        ? JSON.parse(row.available_hours) 
        : row.available_hours
    })) : [];
    
    console.log(`✅ Found ${doctors.length} doctors`);
    return NextResponse.json(doctors);
  } catch (error) {
    console.error('❌ Error fetching doctors:', error);
    return NextResponse.json(
      { error: 'Failed to fetch doctors' }, 
      { status: 500 }
    );
  }
}