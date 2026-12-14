const MAX_BYTES = 10 * 1024 * 1024;
const MAX_PDF_PAGES = 12;

async function fromPdf(file) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.min.mjs');
  const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  try {
    const pages = Math.min(doc.numPages, MAX_PDF_PAGES);
    let out = '';
    for (let i = 1; i <= pages; i += 1) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      let line = '';
      for (const item of content.items) {
        if (typeof item.str !== 'string') continue;
        line += item.str;
        if (item.hasEOL) {
          out += `${line}\n`;
          line = '';
        }
      }
      out += `${line}\n`;
    }
    return out;
  } finally {
    doc.destroy();
  }
}

async function fromDocx(file) {
  const mod = await import('mammoth/mammoth.browser.js');
  const mammoth = mod.default || mod;
  const { value } = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return value;
}

export async function extractTextFromFile(file) {
  if (!file) throw new Error('No file selected');
  if (file.size > MAX_BYTES) throw new Error('This file is larger than 10 MB.');
  const name = file.name.toLowerCase();

  let text = '';
  if (name.endsWith('.txt') || file.type === 'text/plain') text = await file.text();
  else if (name.endsWith('.pdf') || file.type === 'application/pdf') text = await fromPdf(file);
  else if (name.endsWith('.docx')) text = await fromDocx(file);
  else if (name.endsWith('.doc')) throw new Error('Old .doc files are not supported. Save the file as .docx or PDF and try again.');
  else throw new Error('Unsupported file type. Upload a PDF, DOCX or TXT file, or paste your text.');

  const clean = text.replace(/\u0000/g, '').trim();
  if (clean.length < 40) {
    throw new Error(
      'No readable text was found. If this is a scanned or image-only PDF, ATS software cannot read it either. Export a text-based PDF or paste your text.'
    );
  }
  return clean;
}
