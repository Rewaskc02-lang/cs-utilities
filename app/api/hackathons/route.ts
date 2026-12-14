import { NextResponse } from 'next/server';
import { Hackathon } from '@/types';

export async function GET() {
  const hackathons: Hackathon[] = [];
  return NextResponse.json({ hackathons });
}
