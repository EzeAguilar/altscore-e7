import { NextResponse } from 'next/server';

export async function GET() {
  // Elegimos "engines" como nuestro sistema averiado fijo
  return NextResponse.json({
    damaged_system: "engines"
  });
}