import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n';
  }

  return fullText;
}

export function parseCSVFromText(text: string): string {
  // Simple parser: look for date | amount | description patterns
  // This is a placeholder; real implementation depends on PDF structure

  const lines = text.split('\n');
  const csv: string[] = ['Date,Description,Amount'];

  for (const line of lines) {
    // Simple regex: look for currency amounts
    const match = line.match(/(\d{1,2}\/\d{1,2}\/\d{2,4})\s+(.+?)\s+([\d,]+\.?\d{2})/);
    if (match) {
      const [, date, desc, amount] = match;
      csv.push(`${date},"${desc.trim()}",${amount}`);
    }
  }

  return csv.join('\n');
}
