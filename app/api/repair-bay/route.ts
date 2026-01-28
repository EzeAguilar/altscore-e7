import { NextResponse } from 'next/server';

export async function GET() {
  // El código para engines es ENG-04 según la tabla
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Repair</title>
</head>
<body>
    <div class="anchor-point">ENG-04</div>
</body>
</html>`;

  return new NextResponse(htmlContent, {
    headers: { 'Content-Type': 'text/html' },
  });
}