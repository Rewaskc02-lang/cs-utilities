import { NextResponse } from 'next/server';
import { Internship } from '@/types';

export async function GET() {
  const internships: Internship[] = [];
  return NextResponse.json({ internships });
}
