import { NextResponse } from 'next/server';

export async function POST() {
  // Retornamos el estado 418 I'm a teapot
  return new NextResponse("I'm a teapot", { status: 418 });
}