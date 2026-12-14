import { NextResponse } from 'next/server';
import { mockCompanies } from '@/data/mockData';
import { Company } from '@/types';

export async function GET() {
  try {
    const companies: Company[] = mockCompanies;
    return NextResponse.json({ companies });
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json({ companies: [] as Company[] }, { status: 500 });
  }
}
