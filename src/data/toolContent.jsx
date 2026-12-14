import {
  BadgeCheck,
  FileSearch,
  Gauge,
  Images,
  Infinity as InfinityIcon,
  Layers,
  ListChecks,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Zap,
} from 'lucide-react';

export const TOOL_CONTENT = {
  bgremove: {
    seo: {
      title: 'Remove Background from Image Free – AI Background Remover | BreezeKit',
      description:
        'Remove the background from any photo in seconds. Free AI background remover with transparent PNG, white or custom color output. No upload, no sign-up, no watermark.',
    },
    h1: 'Free AI Background Remover',
    intro:
      'Cut out people, products and objects from any photo and get a transparent PNG in seconds. The AI runs inside your browser, so your pictures are never uploaded.',
    steps: [
      { title: 'Upload your photo', text: 'Drop a JPG, PNG or WebP image, click to browse, or paste a screenshot. You can add several photos at once.' },
      { title: 'Let the AI cut it out', text: 'The subject is detected automatically. The first run downloads the AI model once; after that it is cached by your browser.' },
      { title: 'Pick a background and download', text: 'Keep it transparent or switch to white, black or any color instantly, then download a PNG, WebP or JPG.' },
    ],
    features: [
      { icon: ShieldCheck, title: 'Photos never leave your device', text: 'The AI model runs locally in your browser. Nothing is uploaded, so ID photos and client work stay private.' },
      { icon: Sparkles, title: 'Clean AI cutouts', text: 'Handles people, pets, products and everyday objects, with smooth edges that are ready for stores and profile pictures.' },
      { icon: Layers, title: 'Transparent or colored', text: 'Export with a transparent background, or fill it with white, black or any custom color without re-running the AI.' },
      { icon: Zap, title: 'Fast after the first run', text: 'The model is downloaded once and cached. Later photos are processed in a few seconds on a typical computer.' },
      { icon: Gauge, title: 'Batch friendly', text: 'Add many photos and download everything as one ZIP when they are done.' },
      { icon: InfinityIcon, title: 'Free, no watermark', text: 'No account, no credits and no watermark. Remove as many backgrounds as you like.' },
    ],
    faqs: [
      { q: 'Is this background remover really free?', a: 'Yes. There is no sign-up, no credit system and no watermark on your results.' },
      { q: 'Are my photos uploaded to a server?', a: 'No. The AI model is downloaded to your browser and the cutout happens on your own device, so your photo is never sent to us or anyone else.' },
      { q: 'Why does the first photo take longer?', a: 'The first time, your browser downloads the AI model (about 45 MB). It is cached afterwards, so the next photos start much faster.' },
      { q: 'Which format should I download?', a: 'Use PNG for a transparent background with the best quality. WebP is smaller and also supports transparency. JPG does not support transparency, so it is only offered with a solid color background.' },
      { q: 'What kinds of photos work best?', a: 'Photos with a clearly visible main subject and good lighting give the cleanest edges. Very fine details such as loose hair against a similar-colored background can need a touch-up in an editor.' },
      { q: 'Can I use the results commercially?', a: 'Your results are your own images. Make sure you own or have the rights to the original photo.' },
    ],
    article: {
      title: 'Remove image backgrounds without uploading your photos',
      paragraphs: [
        'A clean cutout makes a product photo look professional, a profile picture look polished and a design easier to reuse. Traditionally that meant careful manual selection in an editor, or sending your photo to an online service that stores it on its servers.',
        'BreezeKit runs a compact AI segmentation model directly in your browser using WebAssembly. The model looks at your photo, separates the subject from the background and returns a transparent PNG. Because the processing is local, there is no upload, no waiting in a queue and no privacy trade-off.',
        'Once you have a cutout you can keep it transparent for use in presentations and online stores, or place it on a solid white background for marketplace listings and passport-style photos. Changing the background color is instant because the AI result is reused. For the best results, start with a sharp, well-lit photo and a subject that stands out from its surroundings.',
      ],
    },
  },
  cv: {
    seo: {
      title: 'Free CV & Resume Checker – ATS Score for Your Target Role | BreezeKit',
      description:
        'Free CV reviewer. Pick your desired role, upload your resume and get an ATS-style score, missing keywords and clear fixes. Private: your CV never leaves your browser.',
    },
    h1: 'Free CV & Resume Checker',
    intro:
      'Choose the role you want, upload your CV and get an instant ATS-style score with the keywords you are missing and the fixes that matter most.',
    steps: [
      { title: 'Choose your desired role', text: 'Pick the job you are aiming for and your experience level, or type your own role. The review is tailored to it.' },
      { title: 'Upload or paste your CV', text: 'Upload a PDF, DOCX or TXT file, or paste the text. Everything is read in your browser.' },
      { title: 'Fix what matters first', text: 'See your score, a breakdown by category, missing keywords and a ranked list of fixes. Edit and review again.' },
    ],
    features: [
      { icon: Target, title: 'Role-specific keywords', text: 'Your CV is checked against the skills and tools commonly expected for the role you choose.' },
      { icon: ListChecks, title: 'Clear, ranked fixes', text: 'Every issue comes with a concrete suggestion, sorted by how much it can improve your score.' },
      { icon: FileSearch, title: 'Instant ATS-style check', text: 'See how easily software and recruiters can read your CV: sections, contact details, dates and layout.' },
      { icon: ShieldCheck, title: 'Private by design', text: 'Your CV is read inside your browser. Nothing is uploaded, stored or shared.' },
      { icon: Gauge, title: 'Impact and writing checks', text: 'Checks for numbers, action verbs, weak phrases, buzzwords and overly long paragraphs.' },
      { icon: InfinityIcon, title: 'Free, no sign-up', text: 'Review as many versions of your CV as you like, as often as you like.' },
    ],
    faqs: [
      { q: 'Is this reviewer powered by AI?', a: 'No. It uses transparent, rule-based checks that mimic what ATS software and recruiters look for: contact details, sections, keywords, measurable results and writing quality. That keeps your CV on your device and the results consistent.' },
      { q: 'Is my CV uploaded or stored?', a: 'No. Your file is read in your browser and the review is calculated locally. Nothing is sent to a server.' },
      { q: 'What is an ATS score?', a: 'An Applicant Tracking System is software employers use to collect and filter CVs. Our score estimates how easy your CV is to parse and how well it matches the role. It is guidance, not a hiring decision.' },
      { q: 'Why does the tool ask for my desired role?', a: 'Different roles value different skills. A frontend developer CV needs terms like React and accessibility, while a finance CV needs reporting and budgeting terms. The role sets the keyword list and scoring.' },
      { q: 'Which file formats are supported?', a: 'PDF, DOCX and TXT. Scanned or image-only PDFs cannot be read, which is also a warning sign for ATS software. Export a text-based PDF instead.' },
      { q: 'Does a high score guarantee an interview?', a: 'No tool can promise that. A strong score means your CV is clear, keyword-rich and well structured, which gives you a better chance of passing the first screen.' },
      { q: 'Should I include my CNIC, date of birth or marital status?', a: 'Most employers do not need them, and they can add bias or identity-theft risk. The reviewer flags them so you can decide to remove them.' },
    ],
    article: {
      title: 'How to make your CV pass ATS screening and impress recruiters',
      paragraphs: [
        'Most companies use an applicant tracking system to collect CVs, and recruiters often spend only seconds on a first read. A CV that is easy to parse, uses the right keywords and shows measurable results has a real advantage in both stages.',
        'Start with structure. Use standard headings such as Experience, Education, Skills and Projects, put your contact details and target role at the top, and avoid tables, images and text boxes that parsers may skip. Then focus on impact: begin bullets with strong action verbs and add numbers wherever possible, such as users reached, time saved, accuracy gained or revenue grown.',
        'Finally, match the language of the role. Read job posts for your target role and mirror the exact tools and skills you genuinely have. Our reviewer checks all of this against the role you choose, ranks the fixes by impact and lets you re-check after each edit, so you can improve your CV step by step. Only claim skills you can discuss in an interview.',
      ],
    },
  },
  linkedin: {
    seo: {
      title: 'LinkedIn Profile Checker – Free Profile Review & Score | BreezeKit',
      description:
        'Free LinkedIn profile checker. Upload your profile PDF or paste your text to see your profile level, what is missing and what is already good for your target role. Private, no login.',
    },
    h1: 'Free LinkedIn Profile Checker',
    intro:
      'Add your profile link, copy your profile text once and get your profile level, what is missing and what is already working for the role you want.',
    steps: [
      { title: 'Add your profile link (optional)', text: 'Enter your linkedin.com/in/ link so we can check that your URL is clean and custom. If you upload the PDF, we can often find it there.' },
      { title: 'Upload your profile PDF or paste text', text: 'On LinkedIn choose Resources → Save to PDF and upload the file here, or press Ctrl+A then Ctrl+C on your profile and paste it. LinkedIn blocks other sites from reading profiles, so this is how we read yours privately.' },
      { title: 'Get your level and fixes', text: 'See your profile level, a score for each section, what is good, what is missing and headline templates.' },
    ],
    features: [
      { icon: Target, title: 'Role-aware review', text: 'Choose your desired role or let us detect it from your headline, About and skills.' },
      { icon: ListChecks, title: 'Level, gaps and strengths', text: 'A clear level from Beginner to All-Star, with what is weak and what is already good.' },
      { icon: Sparkles, title: 'Headline templates', text: 'Three ready-to-edit headline formats built from your role and skills.' },
      { icon: UserCheck, title: 'Recruiter search focus', text: 'Checks the places recruiters actually read: headline, first lines of About, skills and URL.' },
      { icon: ShieldCheck, title: 'No login, no upload', text: 'Everything runs in your browser. We never ask for your LinkedIn password.' },
      { icon: InfinityIcon, title: 'Free to use', text: 'No account and no limits. Review as many times as you like.' },
    ],
    faqs: [
      { q: 'Can you read my profile from the link alone?', a: 'No tool can do that reliably. LinkedIn requires login and blocks other websites from reading profiles. You download your profile as a PDF (Resources → Save to PDF) and upload it, or copy and paste your profile text once. The review runs privately in your browser.' },
      { q: 'Do I need to share my LinkedIn password?', a: 'Never. We do not ask for it and cannot access your account.' },
      { q: 'Is the review powered by AI?', a: 'No. It is a rule-based checker built on common LinkedIn best practices such as headline length, keywords, measurable results and a custom URL.' },
      { q: 'What do the profile levels mean?', a: 'Beginner, Intermediate, Advanced and All-Star are based on your score. They are our own guidance levels, not an official LinkedIn rating.' },
      { q: 'Why can some items show as missing?', a: 'If you copied only part of the page, sections such as Featured or Recommendations may not be in the pasted text. Scroll to the bottom and copy again.' },
      { q: 'Will this get me more profile views?', a: 'A complete, keyword-aware profile makes you easier to find, but results depend on your field, location and activity. Treat the score as guidance, not a guarantee.' },
    ],
    article: {
      title: 'How to optimize your LinkedIn profile for recruiters',
      paragraphs: [
        'Recruiters use LinkedIn search to find candidates by job title, skills and location. The sections that carry the most weight are your headline, the first lines of your About section, your experience and your top skills. If these do not mention the role you want, you are harder to find.',
        'Write a headline that names your target role and two or three core skills, and use the About section to show proof: what you build, the results you achieved and how people can contact you. Add numbers wherever possible and replace buzzwords such as "passionate" with evidence. Use a custom profile URL so your link looks clean on your CV.',
        'Then complete the basics that build trust: a clear photo, a Featured section with your best work, recommendations, education and certifications. Our checker scores each area for the role you choose, shows your profile level, lists what is missing and gives you headline templates to start from.',
      ],
    },
  },
  compress: {
    seo: {
      title: 'Compress Image Online – Reduce JPG, PNG & WebP Size Free | BreezeKit',
      description:
        'Compress images online for free. Reduce JPG, PNG and WebP file size by up to 90% without visible quality loss. 100% private — files never leave your browser.',
    },
    h1: 'Compress Images Online',
    intro:
      'Reduce the file size of your JPG, PNG and WebP images in seconds. Everything runs inside your browser, so your photos stay private.',
    steps: [
      {
        title: 'Add your images',
        text: 'Drag and drop files onto the upload area, click to browse, or paste a screenshot with Ctrl+V. You can add dozens of images at once.',
      },
      {
        title: 'Choose the quality',
        text: 'Use the quality slider and the optional maximum dimension to balance file size and sharpness. Around 75% is a great starting point for photos.',
      },
      {
        title: 'Download the result',
        text: 'Every image is compressed instantly. Download files one by one, or grab the whole batch in a single ZIP archive.',
      },
    ],
    features: [
      { icon: ShieldCheck, title: 'Private by design', text: 'Compression happens on your device. Your images are never uploaded to a server, so nobody else can see them.' },
      { icon: Layers, title: 'Batch processing', text: 'Compress many images at once and download them together as one ZIP file whenever you are ready.' },
      { icon: Gauge, title: 'Full quality control', text: 'Fine-tune quality and maximum dimensions, and see the exact before-and-after size for every single image.' },
      { icon: Sparkles, title: 'Modern WebP output', text: 'Switch the output to WebP to get files that are often far smaller than JPEG at the same visual quality.' },
      { icon: Zap, title: 'Instant results', text: 'There are no upload queues or server waits. Your own device does the work, so results appear in moments.' },
      { icon: InfinityIcon, title: 'Free, no limits', text: 'No sign-up, no watermarks and no daily caps. Compress as many images as you like, whenever you like.' },
    ],
    faqs: [
      {
        q: 'Is it safe to compress my photos here?',
        a: 'Yes. BreezeKit processes images entirely in your browser. Your files are never sent to our servers, so ID scans, receipts and client work stay on your own device.',
      },
      {
        q: 'How much can I reduce the file size?',
        a: 'Photos typically shrink by 50–90% at a quality of 70–80%, because JPEG and WebP discard detail the eye barely notices. Screenshots and flat-color graphics respond especially well to WebP.',
      },
      {
        q: 'Why did my PNG not get smaller?',
        a: 'PNG is a lossless format, so a quality slider cannot shrink it the way it does for JPEG or WebP. Choose WebP or JPEG as the output format for a much smaller file. Remember that JPEG does not support transparency.',
      },
      {
        q: 'Will compressing change the image dimensions?',
        a: 'Not unless you pick a maximum dimension. By default the resolution stays exactly the same and only the encoding quality changes.',
      },
      {
        q: 'Which quality setting should I use?',
        a: 'For website photos, 70–80% is a safe range. For small thumbnails 60% is usually fine, and for archives or print work stay at 90% or higher.',
      },
      {
        q: 'Does compression remove metadata such as GPS location?',
        a: 'Re-encoding an image normally strips EXIF metadata, including GPS coordinates. The exception is when an image is already optimized and BreezeKit keeps the original file untouched.',
      },
      {
        q: 'Is there a file size or quantity limit?',
        a: 'Each image can be up to 50 MB. There is no limit on how many images you add, although very large batches depend on the memory available on your device.',
      },
    ],
    article: {
      title: 'Why compress images?',
      paragraphs: [
        'Images are usually the heaviest part of a web page. Oversized photos slow down loading, burn through mobile data and hurt search rankings, because page speed is a ranking signal. They also fill up inboxes, cloud storage and messaging apps that limit attachment sizes. Compressing images before you upload or send them is the quickest way to fix all of that.',
        'BreezeKit uses lossy compression for JPEG and WebP: the encoder removes tiny details that are hard to notice and stores the rest more efficiently. Because you control the quality slider, you decide the trade-off yourself. For most photographs a quality between 70 and 80 percent cuts the file size dramatically while looking identical at normal viewing sizes. If you need even smaller files, set a maximum dimension — a 4000 pixel camera photo rarely needs to be that large on a website.',
        'Since everything runs locally, there is nothing to upload and nothing to wait for. Your device does the work, which also means sensitive images never leave your computer or phone.',
      ],
    },
  },

  resize: {
    seo: {
      title: 'Resize Image Online – Change Photo Size in Pixels Free | BreezeKit',
      description:
        'Resize images online by pixels or percentage. Keep the aspect ratio, process in bulk and download instantly. Free, private and runs entirely in your browser.',
    },
    h1: 'Resize Images Online',
    intro:
      'Set exact dimensions or scale by percentage. Resize one photo or a whole batch without uploading anything.',
    steps: [
      {
        title: 'Add your images',
        text: 'Drop one or more images into the upload area, browse for them, or paste a screenshot straight from your clipboard.',
      },
      {
        title: 'Set the new size',
        text: 'Enter a width, a height or both, or switch to percentage mode. Keep “Lock aspect ratio” enabled so nothing looks stretched.',
      },
      {
        title: 'Download',
        text: 'Resized images appear instantly with their new dimensions. Save them individually or download everything as a ZIP.',
      },
    ],
    features: [
      { icon: BadgeCheck, title: 'Exact pixel control', text: 'Type the precise width and height you need for a website, a profile photo, a document or an online form.' },
      { icon: Layers, title: 'Percentage scaling', text: 'Not sure about pixels? Scale every image to 50%, 25% or any percentage you like in one go.' },
      { icon: Lock, title: 'Aspect ratio lock', text: 'Enter only one side and BreezeKit calculates the other, so proportions always stay correct.' },
      { icon: Images, title: 'Bulk resizing', text: 'Resize an entire folder of photos using the same settings, then download the results together.' },
      { icon: Sparkles, title: 'Sharp scaling', text: 'High-quality smoothing keeps downsized photos crisp, with output as JPG, PNG or WebP at your chosen quality.' },
      { icon: ShieldCheck, title: 'Private and free', text: 'Images are resized on your device and never uploaded. There is no sign-up and no watermark.' },
    ],
    faqs: [
      {
        q: 'How do I resize an image without stretching it?',
        a: 'Keep “Lock aspect ratio” turned on and fill in only the width or only the height. BreezeKit calculates the other side automatically so the proportions stay intact.',
      },
      {
        q: 'What happens if I enter both a width and a height?',
        a: 'With the aspect ratio locked, the image is scaled to fit inside that box without distortion. With the lock off, the image is forced to the exact size you typed, which can stretch it.',
      },
      {
        q: 'Can I make an image bigger?',
        a: 'Yes, but enlarging cannot create detail that was never captured, so upscaled images look softer. Whenever possible, start from the largest original you have.',
      },
      {
        q: 'What size should I use for web and social media?',
        a: 'As rough guides: around 1920 pixels wide for full-width website banners, 800–1200 pixels for blog images, 1080 pixels wide for social posts and 1200×630 for link preview images.',
      },
      {
        q: 'Will resizing make the file smaller?',
        a: 'Usually, yes. Fewer pixels mean less data to store. For the smallest result, combine a smaller size with a lower quality setting or switch the output format to WebP.',
      },
      {
        q: 'Does resizing reduce image quality?',
        a: 'Making an image smaller normally looks fine. Each time a lossy format such as JPEG is re-saved it loses a little quality, so always resize from your original file rather than from an already resized copy.',
      },
      {
        q: 'Is there a size limit?',
        a: 'Each file can be up to 50 MB. Browsers also limit the maximum canvas size, so extremely large output dimensions may fail on some devices.',
      },
    ],
    article: {
      title: 'Resizing images the right way',
      paragraphs: [
        'Resizing is one of the most common image edits. Online forms ask for a photo that is exactly 600 pixels wide, a website theme needs a banner at a certain height, and chat apps downscale big pictures in ways you do not control. Resizing yourself gives you a predictable result and often a much smaller file.',
        'Pixels describe how many dots an image contains, not how large it prints or how big it looks on screen. A 4000×3000 pixel photo is 12 million pixels, far more than any website needs. Scaling it down to 1600 pixels wide keeps it sharp on almost every display while cutting its file size dramatically. Percentage mode is perfect when you simply want everything half the size, no matter what the original dimensions were.',
        'BreezeKit resizes with a canvas inside your browser. The image never leaves your device, there is no waiting for an upload, and you can try different sizes freely: change a setting and every file in the list is processed again automatically.',
      ],
    },
  },

  convert: {
    seo: {
      title: 'Image Converter – JPG to PNG, PNG to WebP Online Free | BreezeKit',
      description:
        'Convert images between JPG, PNG and WebP online for free. Batch conversion, quality control and background handling — all processed in your browser.',
    },
    h1: 'Convert Images Between JPG, PNG & WebP',
    intro:
      'Switch image formats in one click. Convert single files or whole batches, with quality control and no uploads.',
    steps: [
      {
        title: 'Add your images',
        text: 'Drag files in, browse for them or paste a screenshot. JPG, PNG, WebP, GIF, BMP and AVIF files can all be converted.',
      },
      {
        title: 'Pick a target format',
        text: 'Choose JPG, PNG or WebP. For JPG and WebP you can set the quality, and for JPG you can pick the background color for transparent areas.',
      },
      {
        title: 'Download',
        text: 'Converted files are ready immediately. Download them one at a time or all together as a ZIP archive.',
      },
    ],
    features: [
      { icon: Layers, title: 'Bulk conversion', text: 'Convert dozens of images at once. Change the format once and every file in the list is converted again.' },
      { icon: Gauge, title: 'Quality slider', text: 'Balance sharpness and file size for JPG and WebP output with a single, easy slider.' },
      { icon: Sparkles, title: 'Transparency handling', text: 'Converting PNG to JPG? Choose the background color that fills transparent areas instead of getting black.' },
      { icon: Images, title: 'Many input formats', text: 'Open JPG, PNG, WebP, GIF, BMP and AVIF files, depending on what your browser can decode.' },
      { icon: ShieldCheck, title: 'Nothing is uploaded', text: 'Conversion uses your browser and your device. Your images never touch our servers.' },
      { icon: InfinityIcon, title: 'Free and unlimited', text: 'No accounts, no watermarks and no daily conversion limits.' },
    ],
    faqs: [
      {
        q: 'Which format should I choose?',
        a: 'Pick JPG for photographs, PNG for graphics, logos and screenshots that need sharp edges or transparency, and WebP for websites, where it is usually smaller than both while looking just as good.',
      },
      {
        q: 'What happens to transparency when I convert to JPG?',
        a: 'JPG cannot store transparency, so transparent areas are filled with a solid color. The default is white, and you can choose any color you like before converting.',
      },
      {
        q: 'Does converting PNG to JPG reduce quality?',
        a: 'JPG is a lossy format, so a small amount of detail is lost. At a quality of 90% or higher the difference is very hard to see in photographs.',
      },
      {
        q: 'Can I convert JPG to PNG to improve quality?',
        a: 'No. Converting cannot bring back detail that has already been lost, and the PNG will usually be larger. It is only useful when another application requires PNG files.',
      },
      {
        q: 'Which input formats are supported?',
        a: 'JPG, PNG, WebP, GIF, BMP and AVIF, as far as your browser can read them. Animated GIFs are converted using their first frame only.',
      },
      {
        q: 'Why do I get an error when exporting to WebP?',
        a: 'Chrome, Edge and Firefox can export all three output formats. If a browser cannot encode a format, BreezeKit shows a clear message so you can pick JPG or PNG instead.',
      },
      {
        q: 'Are my files uploaded anywhere?',
        a: 'No. Every conversion runs locally in your browser, and files are never sent to a server.',
      },
    ],
    article: {
      title: 'Choosing the right image format',
      paragraphs: [
        'Every image format is a different trade-off between quality, file size and features. JPG, created for photographs, uses lossy compression to keep files small. PNG stores every pixel exactly and supports transparency, which makes it ideal for logos, icons and screenshots but heavy for photos. WebP, developed for the web, supports both lossy and lossless compression plus transparency, and is typically noticeably smaller than JPG or PNG.',
        'You usually need to convert for a practical reason: a website uploader only accepts JPG, a design tool exports PNG that is far too large for email, or you want to switch an entire gallery to WebP to speed up your pages. Doing that conversion locally means there is no upload and no waiting, and it keeps private pictures private.',
        'BreezeKit draws each image onto a canvas and re-encodes it in the format you choose. Change the format or quality at any time and the whole list is converted again, so you can compare results and keep whichever file size and sharpness suits you best.',
      ],
    },
  },

  pdf: {
    seo: {
      title: 'Image to PDF Converter – Combine JPG & PNG into One PDF Free | BreezeKit',
      description:
        'Convert images to PDF online for free. Combine JPG, PNG and WebP files into a single PDF with custom page size and margins. Private — runs in your browser.',
    },
    h1: 'Convert Images to PDF',
    intro:
      'Combine one or many images into a single PDF. Reorder pages, choose a paper size and download — all inside your browser.',
    steps: [
      {
        title: 'Add your images',
        text: 'Drop in the images you want in your PDF, or paste screenshots with Ctrl+V. Each image becomes one page.',
      },
      {
        title: 'Arrange and customize',
        text: 'Use the arrows to put pages in the right order, then choose a page size, orientation and margin that suit your document.',
      },
      {
        title: 'Create the PDF',
        text: 'Click “Create PDF” and your file downloads right away. Nothing is uploaded at any point.',
      },
    ],
    features: [
      { icon: Layers, title: 'Many images, one PDF', text: 'Merge a whole set of photos, scans or screenshots into a single, easy-to-share document.' },
      { icon: Images, title: 'Easy page ordering', text: 'Move any page up or down, or remove it, before you create the final file.' },
      { icon: BadgeCheck, title: 'A4, Letter or fit to image', text: 'Print-ready paper sizes, or pages that match each image exactly with no white borders.' },
      { icon: Gauge, title: 'Balanced file size', text: 'Images are embedded as high-quality JPEG, which keeps the PDF sharp without making it huge.' },
      { icon: ShieldCheck, title: 'Completely private', text: 'The PDF is generated on your device. Your pictures and documents are never uploaded.' },
      { icon: InfinityIcon, title: 'Free with no watermark', text: 'No sign-up, no page limits and nothing stamped onto your pages.' },
    ],
    faqs: [
      {
        q: 'How do I combine multiple images into one PDF?',
        a: 'Add all of your images, arrange them in the order you want using the up and down arrows, then click “Create PDF”. Each image becomes its own page.',
      },
      {
        q: 'Which page sizes are available?',
        a: 'You can choose A4, US Letter or “Fit to image”. Fit to image makes every page exactly the size of its picture, which avoids white borders.',
      },
      {
        q: 'Will the image quality drop inside the PDF?',
        a: 'Images are embedded as high-quality JPEG at 92%, and very large pictures are limited to a sensible resolution. The result stays sharp while keeping the PDF a reasonable size.',
      },
      {
        q: 'What happens to transparent PNG images?',
        a: 'Transparent areas are placed on a white background, since JPEG data inside the PDF does not support transparency.',
      },
      {
        q: 'Is there a limit on the number of pages?',
        a: 'There is no fixed limit, but very large batches of big photos use a lot of memory. If your browser slows down, split the images into several smaller PDFs.',
      },
      {
        q: 'Are my images uploaded to a server?',
        a: 'No. The PDF is created locally in your browser, so private documents and photos never leave your device.',
      },
    ],
    article: {
      title: 'Turning images into a PDF',
      paragraphs: [
        'PDF is the standard format for sharing documents because it looks the same on every device and prints predictably. Scanned pages, phone photos of paperwork, receipts and screenshots are often stored as separate image files, which are awkward to send, sign or submit. Combining them into one PDF makes them far easier to manage.',
        'Choosing the page size matters. A4 and US Letter suit documents that will be printed or uploaded to an office or government portal, while “Fit to image” is better for portfolios, comics and screenshots where you want each page to match its picture exactly. Margins give printed pages breathing room, and automatic orientation switches between portrait and landscape per image so nothing is cropped.',
        'BreezeKit builds the PDF directly in your browser. Each picture is prepared at a sensible resolution and placed on its own page, so nothing is uploaded, nothing is stored and nothing is watermarked.',
      ],
    },
  },
};

export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
