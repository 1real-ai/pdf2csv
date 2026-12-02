import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromPDF, parseCSVFromText } from '@/lib/pdfParser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files allowed' }, { status: 400 });
    }

    // Extract text from PDF
    const text = await extractTextFromPDF(file);

    // Parse text to CSV
    const csv = parseCSVFromText(text);

    if (csv.split('\n').length < 2) {
      return NextResponse.json(
        { error: 'Could not extract data from PDF. Try a different statement format.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ csv });
  } catch (error) {
    console.error('Conversion error:', error);
    return NextResponse.json({ error: 'Conversion failed' }, { status: 500 });
  }
}
