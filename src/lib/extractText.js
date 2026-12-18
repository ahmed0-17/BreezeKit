const MAX_BYTES = 10 * 1024 * 1024;
const MAX_PDF_PAGES = 8;
const PDF_TIMEOUT_MS = 30000;

let enginePromise = null;

function loadPdfEngine() {
  if (!enginePromise) {
    enginePromise = Promise.all([
      import('pdfjs-dist/legacy/build/pdf.min.mjs'),
      import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
    ])
      .then(([pdfjs, worker]) => {
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        return pdfjs;
      })
      .catch((e) => {
        enginePromise = null;
        throw e;
      });
  }
  return enginePromise;
}

export function prefetchPdfEngine() {
  if (typeof window === 'undefined') return;
  const run = () => loadPdfEngine().catch(() => {});
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 800);
}

const formatMb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;

function friendlyPdfError(e) {
  const name = e?.name || '';
  const msg = String(e?.message || '');
  if (name === 'PasswordException' || /password/i.test(msg)) return 'This PDF is password protected. Remove the password, save a copy and upload it again.';
  if (name === 'InvalidPDFException' || /invalid pdf|corrupt|xref|stream/i.test(msg)) return 'This PDF looks damaged or is not a real PDF. Re-export it from the original app and try again.';
  if (name === 'MissingPDFException') return 'The PDF could not be opened. Please select the file again.';
  if (/timed out/i.test(msg)) return 'Reading the PDF took too long. Try a smaller or simpler PDF.';
  if (/Failed to fetch dynamically|Importing a module script failed|error loading dynamically/i.test(msg)) return 'The PDF reader could not load. Check your internet connection and try again.';
  return 'Could not read this PDF. Try exporting it again, or use a DOCX file.';
}

async function fromPdf(file, maxPages) {
  const header = new TextDecoder().decode(await file.slice(0, 1024).arrayBuffer());
  if (!header.includes('%PDF-')) throw new Error('This file is not a valid PDF. Please export a real PDF and try again.');

  const [pdfjs, buffer] = await Promise.all([loadPdfEngine(), file.arrayBuffer()]);
  const task = pdfjs.getDocument({
    data: new Uint8Array(buffer),
    disableFontFace: true,
    useSystemFonts: true,
    isEvalSupported: false,
    disableAutoFetch: true,
    disableStream: true,
    verbosity: 0,
  });
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      task.destroy();
      reject(new Error('PDF timed out'));
    }, PDF_TIMEOUT_MS);
  });

  try {
    const doc = await Promise.race([task.promise, timeout]);
    try {
      const count = Math.min(doc.numPages, maxPages);
      const pages = await Promise.race([
        Promise.all(
          Array.from({ length: count }, async (_, i) => {
            const page = await doc.getPage(i + 1);
            const content = await page.getTextContent();
            let out = '';
            let line = '';
            for (const item of content.items) {
              if (typeof item.str !== 'string') continue;
              line += item.str;
              if (item.hasEOL) {
                out += `${line}\n`;
                line = '';
              }
            }
            page.cleanup();
            return `${out}${line}\n`;
          })
        ),
        timeout,
      ]);
      return { text: pages.join(''), pages: doc.numPages, truncated: doc.numPages > count };
    } finally {
      doc.destroy();
    }
  } catch (e) {
    throw new Error(friendlyPdfError(e));
  } finally {
    clearTimeout(timer);
  }
}

async function fromDocx(file) {
  try {
    const mod = await import('mammoth/mammoth.browser.js');
    const mammoth = mod.default || mod;
    const { value } = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return value;
  } catch (e) {
    throw new Error('Could not read this DOCX file. It may be damaged. Re-save it as DOCX or PDF and try again.');
  }
}

export async function extractTextFromFile(file, { maxPages = MAX_PDF_PAGES, pdfOnly = false } = {}) {
  if (!file) throw new Error('No file selected.');
  if (file.size === 0) throw new Error('This file is empty (0 KB). Please choose another file.');
  if (file.size > MAX_BYTES) throw new Error(`This file is ${formatMb(file.size)}. The limit is 10 MB. Try a smaller or compressed PDF.`);
  const name = file.name.toLowerCase();
  const isPdf = name.endsWith('.pdf') || file.type === 'application/pdf';

  if (pdfOnly && !isPdf) throw new Error('Please upload a PDF file. On LinkedIn use Resources → Save to PDF.');

  let text = '';
  if (isPdf) {
    text = (await fromPdf(file, maxPages)).text;
  } else if (name.endsWith('.txt') || file.type === 'text/plain') text = await file.text();
  else if (name.endsWith('.docx')) text = await fromDocx(file);
  else if (name.endsWith('.doc')) throw new Error('Old .doc files are not supported. Save the file as .docx or PDF and try again.');
  else throw new Error('Unsupported file type. Upload a PDF, DOCX or TXT file, or paste your text.');

  const clean = text.replace(/\u0000/g, '').trim();
  if (clean.length < 40) {
    throw new Error(
      isPdf
        ? 'No readable text was found. This looks like a scanned or image-only PDF. Export a text-based PDF from Word, Google Docs or LinkedIn and try again.'
        : 'No readable text was found in this file.'
    );
  }
  return clean;
}
