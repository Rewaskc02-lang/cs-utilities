import { NextResponse } from 'next/server';
import { mockUniversities } from '@/data/mockData';
import { University } from '@/types';

export async function GET() {
  try {
    const universities: University[] = mockUniversities;
    return NextResponse.json({ universities });
  } catch (error) {
    console.error('Error fetching universities:', error);
    return NextResponse.json({ universities: [] as University[] }, { status: 500 });
  }
}
