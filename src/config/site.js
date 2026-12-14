import {
  ArrowLeftRight,
  BriefcaseBusiness,
  FileText,
  FileUser,
  ImageDown,
  Scaling,
  WandSparkles,
} from 'lucide-react';
import cfg from '../../site.config.json';

export const SITE = {
  ...cfg,
  url: String(import.meta.env.VITE_SITE_URL || cfg.url).replace(/\/$/, ''),
};

export const TOOLS = [
  {
    key: 'bgremove',
    group: 'image',
    path: '/background-remover',
    name: 'Background Remover',
    nav: 'Background Remover',
    short: 'Remove the background from any photo with AI. Get a transparent PNG or a new color in seconds.',
    icon: WandSparkles,
  },
  {
    key: 'compress',
    group: 'image',
    path: '/compress-image',
    name: 'Image Compressor',
    nav: 'Compress Image',
    short: 'Shrink JPG, PNG and WebP files by up to 90% with almost no visible quality loss.',
    icon: ImageDown,
  },
  {
    key: 'resize',
    group: 'image',
    path: '/resize-image',
    name: 'Image Resizer',
    nav: 'Resize Image',
    short: 'Change image dimensions by pixels or percentage while keeping the aspect ratio.',
    icon: Scaling,
  },
  {
    key: 'convert',
    group: 'image',
    path: '/convert-image',
    name: 'Image Converter',
    nav: 'Convert Image',
    short: 'Convert between JPG, PNG and WebP instantly, in bulk, with quality control.',
    icon: ArrowLeftRight,
  },
  {
    key: 'pdf',
    group: 'image',
    path: '/image-to-pdf',
    name: 'Image to PDF',
    nav: 'Image to PDF',
    short: 'Combine one or many images into a single, neatly paged PDF document.',
    icon: FileText,
  },
  {
    key: 'cv',
    group: 'career',
    path: '/cv-reviewer',
    name: 'CV & Resume Reviewer',
    nav: 'CV Reviewer',
    short: 'Get an ATS-style score for your CV against the role you want, with clear fixes.',
    icon: FileUser,
  },
  {
    key: 'linkedin',
    group: 'career',
    path: '/linkedin-profile-reviewer',
    name: 'LinkedIn Profile Reviewer',
    nav: 'LinkedIn Reviewer',
    short: 'Upload your LinkedIn PDF or paste your profile to see your profile level, what is missing and what is good.',
    icon: BriefcaseBusiness,
  },
];

export const GROUPS = [
  { key: 'image', label: 'Image tools' },
  { key: 'career', label: 'Career tools' },
];
