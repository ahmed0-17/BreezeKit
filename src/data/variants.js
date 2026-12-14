import { ArrowLeftRight, FileText, ImageDown } from 'lucide-react';
import { Gauge, Lock, ShieldCheck, Zap, Layers, Images } from 'lucide-react';

const F = {
  jpg: {
    name: 'JPG', mime: 'image/jpeg', ext: '.jpg',
    facts: 'JPG (JPEG) is a lossy format built for photographs. It gives small files and works everywhere, but it has no transparency and repeated saving slowly adds compression artifacts.',
    best: 'photos, social media posts, email attachments and web pages where file size matters',
  },
  png: {
    name: 'PNG', mime: 'image/png', ext: '.png',
    facts: 'PNG is a lossless format that keeps every pixel exactly as it was and supports transparency. That makes it ideal for logos, screenshots and graphics, but photos saved as PNG are often much larger.',
    best: 'logos, screenshots, icons, diagrams and anything that needs a transparent background',
  },
  webp: {
    name: 'WebP', mime: 'image/webp', ext: '.webp',
    facts: 'WebP is a modern format from Google. It supports both lossy and lossless compression plus transparency, and files are usually 25-35% smaller than the same JPG or PNG.',
    best: 'websites and apps where fast loading and a good Google PageSpeed score matter',
  },
};

const convertDef = (from, to) => {
  const a = F[from];
  const b = F[to];
  const key = `${from}-to-${to}`;
  const lossy = to !== 'png';
  const alpha = from !== 'jpg' && to === 'jpg';
  return {
    key,
    parent: 'convert',
    kind: 'convert',
    path: `/${key}`,
    from: a.mime,
    to: b.mime,
    name: `${a.name} to ${b.name} Converter`,
    nav: `${a.name} to ${b.name}`,
    short: `Convert ${a.name} images to ${b.name} online for free. Bulk, private and instant.`,
    content: {
      seo: {
        title: `${a.name} to ${b.name} Converter – Free Online, No Upload | BreezeKit`,
        description: `Convert ${a.name} to ${b.name} online in seconds. Free bulk ${a.name} to ${b.name} converter that runs in your browser: no upload, no sign-up, no watermark.`,
      },
      h1: `Convert ${a.name} to ${b.name} Online`,
      intro: `Turn ${a.name} files into ${b.name} right in your browser. Drop one image or a whole folder, adjust the quality if you like and download the result. Nothing is uploaded.`,
      steps: [
        { title: `Add your ${a.name} files`, text: `Drag ${a.name} images onto the box, click to browse or paste from the clipboard. You can add many files at once.` },
        { title: `Choose ${b.name} settings`, text: lossy ? `${b.name} is already selected. Use the quality slider to balance file size and sharpness.` : `${b.name} is already selected and stays lossless, so there is no quality setting to worry about.` },
        { title: `Download your ${b.name} files`, text: 'Save each image on its own or grab everything as one ZIP when the batch is done.' },
      ],
      features: [
        { icon: ShieldCheck, title: 'Private by design', text: `Your ${a.name} files are converted on your own device and never sent to a server.` },
        { icon: Layers, title: 'Bulk conversion', text: `Convert dozens of ${a.name} images at once and download them together as a ZIP.` },
        { icon: Gauge, title: lossy ? 'Quality control' : 'Lossless output', text: lossy ? `Pick the ${b.name} quality that fits your size budget and see the new file size instantly.` : 'PNG keeps every pixel exactly as it is, so the result has no extra compression loss.' },
        { icon: Zap, title: 'Instant results', text: 'Conversion uses your browser, so there is no upload or queue to wait for.' },
      ],
      faqs: [
        { q: `How do I convert ${a.name} to ${b.name}?`, a: `Add your ${a.name} image to the converter above, keep ${b.name} selected as the target and download the converted file. It takes a few seconds.` },
        { q: `Will converting ${a.name} to ${b.name} reduce quality?`, a: from === 'png' && to !== 'png' || from === 'webp' && to === 'jpg' ? `${b.name} is a lossy format, so a small amount of detail is traded for a smaller file. At quality 85-95 the difference is rarely visible.` : to === 'png' ? `${b.name} is lossless, so the conversion itself adds no quality loss. Note that detail already lost in the original ${a.name} cannot be recovered.` : `Both formats are lossy, so keep the quality slider high (85-95) to avoid visible artifacts.` },
        { q: `Is it safe to convert ${a.name} files here?`, a: 'Yes. Everything runs inside your browser. Your images are not uploaded, stored or seen by anyone.' },
        { q: `Is there a limit on ${a.name} file size or count?`, a: 'There is no upload limit because nothing is uploaded. Very large batches depend on your device memory, so split huge folders into smaller groups.' },
        alpha
          ? { q: 'What happens to transparent areas?', a: `${b.name} cannot store transparency, so transparent pixels are filled with a background color. White is the default and you can change it in the settings.` }
          : { q: `Why convert ${a.name} to ${b.name}?`, a: `${b.name} is best for ${b.best}.` },
      ],
      article: {
        title: `About ${a.name} and ${b.name}`,
        paragraphs: [
          a.facts,
          b.facts,
          `Converting ${a.name} to ${b.name} makes sense when you need ${b.best}. This converter uses the canvas built into your browser, so the work happens locally and your files stay private. For other formats use the main Image Converter, and if the result is still too large try the Image Compressor.`,
        ],
      },
    },
  };
};

const pdfDef = (from) => {
  const a = F[from];
  const key = `${from}-to-pdf`;
  return {
    key,
    parent: 'pdf',
    kind: 'pdf',
    path: `/${key}`,
    accept: [a.mime],
    name: `${a.name} to PDF Converter`,
    nav: `${a.name} to PDF`,
    short: `Convert ${a.name} images to a PDF document online for free. Combine many into one file.`,
    content: {
      seo: {
        title: `${a.name} to PDF Converter – Free, Merge Many Images | BreezeKit`,
        description: `Convert ${a.name} to PDF online for free. Combine several ${a.name} images into one PDF with A4, Letter or fit-to-image pages. No upload, no watermark.`,
      },
      h1: `Convert ${a.name} to PDF Online`,
      intro: `Turn one or many ${a.name} images into a clean PDF. Reorder pages, choose the paper size and download. Your files stay on your device.`,
      steps: [
        { title: `Add ${a.name} images`, text: `Drop your ${a.name} files in, or click to browse. Each image becomes one page.` },
        { title: 'Arrange and set the page', text: 'Move pages up or down, then choose A4, Letter or fit-to-image size, orientation and margins.' },
        { title: 'Create and download the PDF', text: 'Press the button and your PDF is built instantly in the browser.' },
      ],
      features: [
        { icon: Images, title: 'Many images, one PDF', text: `Combine as many ${a.name} files as you like into a single document.` },
        { icon: Layers, title: 'Page layout options', text: 'A4, Letter or exact image size, with portrait, landscape and margin controls.' },
        { icon: Lock, title: 'Nothing is uploaded', text: 'The PDF is created locally, so scans and documents stay private.' },
        { icon: Zap, title: 'No watermark', text: 'Free, with no account and no branding added to your pages.' },
      ],
      faqs: [
        { q: `How do I convert ${a.name} to PDF?`, a: `Add your ${a.name} files above, order them, choose a page size and press the create button to download the PDF.` },
        { q: `Can I merge multiple ${a.name} files into one PDF?`, a: 'Yes. Every image you add becomes a page and you can reorder them before creating the PDF.' },
        { q: 'Will the image quality drop in the PDF?', a: `Images are placed at their original resolution, so ${a.name} quality is preserved. Large photos can make a large PDF; compress them first if you need a small file.` },
        { q: 'Is it free and private?', a: 'Yes. There is no sign-up, no watermark and no upload. The PDF is made inside your browser.' },
      ],
      article: {
        title: `Turning ${a.name} images into PDF`,
        paragraphs: [
          a.facts,
          `A PDF is the easiest way to send several images as one document: for scanned pages, receipts, assignments or portfolios it keeps the order and prints at a predictable size. ${a.name} images work well for this because they are best for ${a.best}.`,
          'Pick A4 or Letter for documents that will be printed, or Fit to keep each page exactly the size of its image. If the final PDF is too heavy for email, run the images through the Image Compressor first.',
        ],
      },
    },
  };
};

const compressDef = (from) => {
  const a = F[from];
  const key = `compress-${from}`;
  return {
    key,
    parent: 'compress',
    kind: 'compress',
    path: `/${key}`,
    accept: [a.mime],
    name: `${a.name} Compressor`,
    nav: `Compress ${a.name}`,
    short: `Reduce ${a.name} file size by up to 90% without visible quality loss.`,
    content: {
      seo: {
        title: `Compress ${a.name} Images Online – Reduce Size Free | BreezeKit`,
        description: `Compress ${a.name} images online and cut file size by up to 90%. Free bulk ${a.name} compressor that runs in your browser with no upload and no watermark.`,
      },
      h1: `Compress ${a.name} Images Online`,
      intro: `Make your ${a.name} files much smaller while keeping them sharp. Compression happens in your browser, so nothing is uploaded.`,
      steps: [
        { title: `Add ${a.name} files`, text: `Drag in one or many ${a.name} images, or click to browse.` },
        { title: 'Set quality and size', text: 'Use the quality slider and optional maximum dimension. The new size is shown for every file.' },
        { title: 'Download smaller images', text: 'Save files one by one or all together as a ZIP.' },
      ],
      features: [
        { icon: ImageDown, title: `Up to 90% smaller ${a.name}`, text: 'Smart compression removes data you cannot see.' },
        { icon: Lock, title: 'Private', text: 'Files are compressed on your device and never uploaded.' },
        { icon: Layers, title: 'Bulk friendly', text: 'Compress a whole folder at once and download a ZIP.' },
        { icon: Gauge, title: 'Live size preview', text: 'See before and after sizes so you can stop at the right quality.' },
      ],
      faqs: [
        { q: `How do I compress a ${a.name} image?`, a: `Add the ${a.name} file above, leave quality around 75 and download the smaller version. Lower the slider for a smaller file.` },
        { q: `How much can ${a.name} files be reduced?`, a: from === 'png' ? 'Screenshots and graphics often shrink 50-80%. Photos saved as PNG can shrink even more if you switch the output to WebP or JPG.' : 'Photos commonly shrink 60-90% with little visible change, especially large camera images.' },
        { q: 'Does compressing reduce quality?', a: 'A little detail is removed, but at quality 70-80 the difference is hard to see. You can compare sizes live and adjust.' },
        { q: 'Is it private?', a: 'Yes. Compression runs locally in your browser and your files are never uploaded.' },
      ],
      article: {
        title: `Why compress ${a.name} files`,
        paragraphs: [
          a.facts,
          `Smaller ${a.name} files load faster, use less mobile data and fit within email and form upload limits. They also improve Core Web Vitals, which helps your website rank better in search.`,
          `A good starting point is quality 75 with a maximum width of 1920 px. For websites, switching the output to WebP usually gives the smallest result. Need a different size? Use the Image Resizer.`,
        ],
      },
    },
  };
};

export const VARIANTS = [
  convertDef('jpg', 'png'),
  convertDef('png', 'jpg'),
  convertDef('png', 'webp'),
  convertDef('jpg', 'webp'),
  convertDef('webp', 'jpg'),
  convertDef('webp', 'png'),
  pdfDef('jpg'),
  pdfDef('png'),
  compressDef('jpg'),
  compressDef('png'),
];

export const VARIANT_ICONS = { convert: ArrowLeftRight, pdf: FileText, compress: ImageDown };
export const variantByKey = (k) => VARIANTS.find((v) => v.key === k);
