import { NextResponse } from 'next/server';
import { initializeDatabase } from '@/lib/database';

export async function POST() {
  try {
    console.log('🚀 Initializing database...');
    await initializeDatabase();
    return NextResponse.json({ message: 'Database initialized successfully' });
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    return NextResponse.json(
      { error: 'Failed to initialize database' }, 
      { status: 500 }
    );
  }
}

export async function GET() {
  return POST();
}