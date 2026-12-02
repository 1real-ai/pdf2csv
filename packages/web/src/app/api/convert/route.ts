import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // TODO: Implement actual PDF to CSV conversion using pdfjs or similar
    // For now, return sample CSV
    const sampleCSV = `Date,Description,Amount
2026-12-01,Purchase,100.50
2026-12-02,Refund,-50.00
2026-12-03,Purchase,75.25`;

    return NextResponse.json({ csv: sampleCSV });
  } catch (error) {
    console.error('Conversion error:', error);
    return NextResponse.json({ error: 'Conversion failed' }, { status: 500 });
  }
}
