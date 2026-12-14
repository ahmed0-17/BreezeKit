export const ARTICLES = [
  {
    slug: 'how-to-compress-images-without-losing-quality',
    title: 'How to Compress Images Without Losing Quality',
    description: 'Learn how image compression works, which quality setting to use, and how to shrink JPG, PNG and WebP files by up to 90% without visible loss.',
    category: 'Images',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/compress-image', label: 'Compress images free' },
    intro: 'Large images slow down websites, fill up phone storage and get rejected by upload forms that only accept a few megabytes. The good news is that most photos can be made five to ten times smaller with a difference that almost nobody can see. This guide explains how compression works and which settings to use.',
    sections: [
      {
        h: 'Lossy and lossless compression',
        p: [
          'Lossless compression rewrites a file in a more efficient way without changing a single pixel. PNG works like this. The result is perfect, but the savings are limited, usually 10 to 30 percent for photos.',
          'Lossy compression removes details that the human eye hardly notices, such as tiny color differences in a blue sky. JPG and WebP use it. Because the removed data is gone for good, the file can become dramatically smaller, but pushing the setting too far causes blocky patches and blurry edges.',
        ],
      },
      {
        h: 'The quality setting that works for most photos',
        p: [
          'For photographs, a quality value between 70 and 80 is the sweet spot. At this level the file is often 60 to 80 percent smaller than the original, and the difference is invisible at normal viewing size. Below 60 you start to see artifacts around text and sharp edges. Above 90 the file grows quickly while looking identical.',
          'A good habit is to compress once, compare the result with the original at 100 percent zoom, and lower the quality only if you cannot spot a difference.',
        ],
      },
      {
        h: 'Resize first, then compress',
        p: [
          'A modern phone camera produces images that are 4000 pixels wide or more, but a blog post rarely displays an image wider than 1200 pixels. Shrinking the dimensions removes millions of pixels you never needed, and it saves far more space than quality settings alone. Resizing a 4000 pixel photo to 1920 pixels typically cuts the file size by about 75 percent before any compression is applied.',
        ],
      },
      {
        h: 'Choose the right format',
        p: ['The format matters as much as the quality value.'],
        list: [
          'Photos: use JPG or WebP. WebP is usually 25 to 35 percent smaller at the same visual quality.',
          'Screenshots, logos and graphics with flat colors: use PNG, or WebP in lossless mode.',
          'Images that need a transparent background: use PNG or WebP, never JPG.',
        ],
      },
      {
        h: 'Compress many images at once',
        p: [
          'If you have a whole folder, compress it as a batch so every file gets the same settings. BreezeKit lets you add many images together, shows the size before and after for each one, and downloads everything as a single ZIP file.',
          'Because the tool runs inside your browser, your pictures are not uploaded anywhere. That matters for personal photos, client work and documents such as ID cards.',
        ],
      },
      {
        h: 'A simple checklist',
        p: ['Follow these steps for reliable results every time.'],
        list: [
          'Resize to the largest size you will actually display.',
          'Pick WebP or JPG for photos.',
          'Start at quality 75 and check the preview.',
          'Keep the original file in case you need to edit it again later.',
          'Never compress an already compressed file repeatedly, because quality drops with each pass.',
        ],
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    title: 'JPG vs PNG vs WebP: Which Image Format Should You Use?',
    description: 'A clear comparison of JPG, PNG and WebP: file size, quality, transparency, browser support and when to use each format.',
    category: 'Images',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/convert-image', label: 'Convert image formats' },
    intro: 'Choosing the wrong image format can make a website slow or a logo look blurry. JPG, PNG and WebP each have a clear job. Once you know what they are good at, the choice becomes easy.',
    sections: [
      {
        h: 'JPG: the standard for photographs',
        p: [
          'JPG (also written JPEG) has been the default photo format for decades. It uses lossy compression, which discards fine detail to keep files small. Photos with gradients and natural colors compress very well, so a 5 MB camera image can become 500 KB with little visible change.',
          'JPG cannot store transparency, and text or sharp lines can look fuzzy at low quality. Saving a JPG again and again slowly degrades it.',
        ],
      },
      {
        h: 'PNG: lossless and transparent',
        p: [
          'PNG keeps every pixel exactly as it is and supports transparent backgrounds. That makes it ideal for logos, icons, screenshots, charts and anything with text. The price is file size: a photo saved as PNG can be five to ten times larger than the same photo as JPG.',
        ],
      },
      {
        h: 'WebP: the modern all-rounder',
        p: [
          'WebP was created by Google to replace both JPG and PNG on the web. It supports lossy and lossless compression, transparency and even animation. In most tests a WebP file is 25 to 35 percent smaller than a JPG or PNG with the same visible quality.',
          'Every current browser supports WebP, including Chrome, Edge, Firefox and Safari. The main downside is older software: some desktop editors, email clients and print services still do not accept it.',
        ],
      },
      {
        h: 'Quick comparison',
        p: ['Here is how the three formats compare at a glance.'],
        list: [
          'Best for photos: WebP, then JPG.',
          'Best for logos and screenshots: PNG or lossless WebP.',
          'Transparency: PNG and WebP yes, JPG no.',
          'Smallest files: WebP.',
          'Widest compatibility: JPG, then PNG.',
        ],
      },
      {
        h: 'Which one should you pick?',
        p: [
          'For a website, use WebP for almost everything and keep PNG only where an older tool requires it. For emailing photos or sending them to a printer, JPG is the safe choice. For a logo you plan to place on different backgrounds, use PNG with a transparent background.',
          'If you already have files in the wrong format, you can convert them for free. Converting from a lossy format such as JPG to PNG will not bring back lost detail, but it is useful when an application demands PNG.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-remove-background-from-a-photo',
    title: 'How to Remove the Background From a Photo (Free, No Software)',
    description: 'Step-by-step guide to removing a photo background online for free, with tips for clean edges on products, portraits and profile pictures.',
    category: 'Images',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/background-remover', label: 'Remove a background' },
    intro: 'Product photos on a white background, passport-style portraits and transparent logos all start with the same step: cutting the subject out of its surroundings. A few years ago that meant hours in Photoshop. Today an AI model can do it in seconds, and it can run entirely in your browser.',
    sections: [
      {
        h: 'How AI background removal works',
        p: [
          'The model looks at the whole picture and decides, pixel by pixel, which parts belong to the main subject and which parts are background. The result is a mask that is applied to the image, leaving the subject on a transparent layer. Modern models handle hair, fur and soft edges far better than the old magic wand tool.',
        ],
      },
      {
        h: 'Step-by-step',
        p: ['The process is the same for portraits, products and pets.'],
        list: [
          'Open the Background Remover and drop in your photo.',
          'Wait a few seconds while the subject is detected. The first run downloads the AI model once, and later runs are faster.',
          'Choose transparent, white, black or a custom color.',
          'Download the result as PNG to keep transparency, or JPG for a solid background.',
        ],
      },
      {
        h: 'Tips for cleaner cutouts',
        p: ['The quality of the input photo decides the quality of the result.'],
        list: [
          'Use a sharp photo where the subject is clearly separated from the background.',
          'Good, even lighting avoids dark shadows that the model may treat as part of the subject.',
          'Avoid backgrounds with the same color as the subject, such as a white shirt on a white wall.',
          'Use the highest resolution you have. Small images give rough edges.',
        ],
      },
      {
        h: 'Common uses',
        p: [
          'Online sellers use white backgrounds to meet marketplace rules for product listings. Job seekers place a plain color behind a profile photo. Designers export transparent PNGs to drop people and objects into posters and presentations. Students use cutouts for school projects.',
        ],
      },
      {
        h: 'Privacy matters with photos',
        p: [
          'Many online background removers upload your picture to a server. BreezeKit runs the AI model on your own device, so personal photos, ID pictures and client images never leave your computer or phone. You can even keep working after the page has loaded if your connection drops.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-resize-an-image-without-losing-quality',
    title: 'How to Resize an Image Without Losing Quality',
    description: 'Learn how to change image size in pixels or percent while keeping it sharp, plus the right dimensions for common uses.',
    category: 'Images',
    date: '2026-12-10',
    read: 5,
    tool: { path: '/resize-image', label: 'Resize images free' },
    intro: 'Resizing is one of the most common image tasks and one of the easiest to get wrong. Stretched faces, blurry photos and huge files usually come from a few simple mistakes. Here is how to do it properly.',
    sections: [
      {
        h: 'Making an image smaller is safe, making it bigger is not',
        p: [
          'When you shrink an image, the software combines several pixels into one and the result stays sharp. When you enlarge it, the software has to invent pixels that were never captured, and the picture becomes soft or blocky. As a rule, only scale images down. If you need a larger image, start from the original at a higher resolution.',
        ],
      },
      {
        h: 'Keep the aspect ratio',
        p: [
          'The aspect ratio is the relationship between width and height. If you change only one value without locking the ratio, the picture is squeezed or stretched. Always resize with the ratio locked and set either the width or the height, then let the other value follow. If a form needs an exact size such as 600 by 600 pixels, crop first and resize afterwards.',
        ],
      },
      {
        h: 'Pixels or percent?',
        p: [
          'Use pixels when you know the exact size required, for example a 1200 pixel wide blog image. Use percent when you just want everything smaller, such as 50 percent of the original, especially with a batch of files that have different dimensions.',
        ],
      },
      {
        h: 'Sizes people often need',
        p: ['These are common targets.'],
        list: [
          'Blog or article image: 1200 to 1600 pixels wide.',
          'Full-screen website banner: 1920 pixels wide.',
          'Email attachments: 1280 pixels on the long side.',
          'Profile picture: 400 by 400 pixels.',
          'Thumbnails: 300 to 400 pixels wide.',
        ],
      },
      {
        h: 'Resize in bulk',
        p: [
          'You can resize many pictures in one go. Add the files, choose a width or a percentage, and download the results as a ZIP. Everything is processed in your browser, so nothing is uploaded and there is no limit on how many images you can handle.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-images-to-pdf',
    title: 'How to Convert Images to PDF (Single or Multiple Pages)',
    description: 'Combine JPG and PNG images into one PDF online, choose A4 or Letter, set margins and keep the file size small.',
    category: 'Images',
    date: '2026-12-10',
    read: 5,
    tool: { path: '/image-to-pdf', label: 'Convert images to PDF' },
    intro: 'Scanned assignments, receipts, ID cards and portfolio pages are much easier to send as a single PDF than as a pile of photos. Here is how to turn pictures into a clean PDF in a minute.',
    sections: [
      {
        h: 'Why use a PDF instead of images?',
        p: [
          'A PDF keeps pages in order, looks the same on every device and prints at a predictable size. Many universities, banks and government portals only accept PDF uploads. Sending ten separate images by email is messy; one file is simple.',
        ],
      },
      {
        h: 'Steps to create the PDF',
        p: ['It takes only a few clicks.'],
        list: [
          'Open the Image to PDF tool and add your JPG or PNG files.',
          'Drag or use the arrows to put the pages in the right order.',
          'Choose the page size: A4 for most of the world, Letter for the US, or Fit to keep each page the size of its image.',
          'Set orientation and margins, then create and download the PDF.',
        ],
      },
      {
        h: 'Keeping the PDF small',
        p: [
          'Phone photos are big, and a PDF made from ten of them can reach 30 MB. If a portal has a size limit, compress or resize the images first. Reducing each picture to about 1600 pixels on the long side is plenty for reading and printing at A4.',
        ],
      },
      {
        h: 'Tips for scanned documents',
        p: ['Better photos make better PDFs.'],
        list: [
          'Photograph the page flat, in daylight, from directly above.',
          'Crop away the table or floor around the paper.',
          'Rotate pictures so every page is upright before converting.',
          'Use A4 with small margins so text stays readable when printed.',
        ],
      },
      {
        h: 'Privacy',
        p: [
          'Documents such as ID cards and bank slips are sensitive. BreezeKit builds the PDF locally in your browser, so the images are never uploaded to a server.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-write-an-ats-friendly-cv',
    title: 'How to Write an ATS-Friendly CV That Gets Past the Robots',
    description: 'What an Applicant Tracking System is, how it reads your CV and 10 practical rules for a CV that gets seen by recruiters.',
    category: 'Career',
    date: '2026-12-10',
    read: 7,
    tool: { path: '/cv-reviewer', label: 'Check your CV' },
    intro: 'Many companies use an Applicant Tracking System, or ATS, to collect and filter applications before a person reads them. A CV that looks beautiful but confuses the software may never reach a recruiter. These rules help you pass the software and impress the human.',
    sections: [
      {
        h: 'What an ATS actually does',
        p: [
          'An ATS extracts text from your CV, sorts it into fields such as name, experience, education and skills, and lets recruiters search for keywords. It does not decide who is hired. It makes your CV easy to find, but only if the text can be read correctly.',
        ],
      },
      {
        h: 'Ten rules for an ATS-friendly CV',
        p: ['Follow these and most parsing problems disappear.'],
        list: [
          'Use a simple one-column layout. Tables, text boxes and multi-column designs can scramble the reading order.',
          'Use standard headings: Summary, Experience, Education, Skills, Projects.',
          'Save as PDF unless the employer asks for DOCX, and make sure the text can be selected.',
          'Put your name, email, phone and LinkedIn at the top as plain text, not inside an image or header.',
          'Use a common font such as Arial, Calibri or Helvetica at 10 to 12 points.',
          'Write dates consistently, for example Jan 2024 – Present.',
          'Avoid icons, photos, charts and skill bars. Software cannot read them.',
          'Use simple round bullets rather than decorative symbols.',
          'Name your file clearly, such as Ahmed-Khan-CV.pdf.',
          'Keep it to one page for students and early career, two pages at most for experienced candidates.',
        ],
      },
      {
        h: 'Keywords: match the role, honestly',
        p: [
          'Recruiters search for skills such as React, SQL, project management or Google Analytics. Read the job post and use the same words for skills you really have, in your Skills section and inside your bullet points. Listing a skill without showing where you used it looks weak, so back every important keyword with a project or result.',
        ],
      },
      {
        h: 'Write bullets that show results',
        p: [
          'Start each bullet with a strong verb and add a number when you can. Compare "Responsible for the website" with "Built a React website that reached 2,000 monthly visitors in three months". The second shows what you did and what changed.',
        ],
      },
      {
        h: 'Check your CV before you send it',
        p: [
          'You can test your own CV with the free CV Reviewer. It checks the sections, contact details, bullet quality, keywords for your target role and common ATS risks, and tells you what to fix first. The review runs in your browser, so your CV stays private.',
        ],
      },
    ],
  },
  {
    slug: 'cv-mistakes-that-get-resumes-rejected',
    title: '12 CV Mistakes That Get Resumes Rejected (And How to Fix Them)',
    description: 'The most common CV and resume mistakes recruiters see, from typos and weak bullets to missing links, with a simple fix for each.',
    category: 'Career',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/cv-reviewer', label: 'Review my CV' },
    intro: 'A recruiter spends only a few seconds on the first look at a CV. Small mistakes decide whether you move forward. These twelve problems come up again and again, and every one of them is fixable in minutes.',
    sections: [
      {
        h: 'Content mistakes',
        p: ['These hurt the most because they hide your value.'],
        list: [
          'Describing duties instead of results. "Responsible for social media" says nothing. "Grew Instagram followers from 800 to 5,000 in six months" does.',
          'No numbers at all. Add users, percentages, money, time saved or team size.',
          'One CV for every job. Adjust your summary and skills to match each role.',
          'Missing keywords from the job description, so search filters skip you.',
          'Vague skills such as "good communication" with no proof.',
        ],
      },
      {
        h: 'Writing mistakes',
        p: ['Polish shows care.'],
        list: [
          'Typos and spelling errors. Read the CV aloud and run a spell check. Watch for tool names such as JavaScript, GitHub and PostgreSQL.',
          'Clichés such as "hard worker", "team player" and "passionate". Show these traits through what you did.',
          'Using "I" and "my" in bullet points. Start with a verb instead.',
          'Mixed tenses. Use past tense for finished jobs and present tense only for your current one.',
        ],
      },
      {
        h: 'Format mistakes',
        p: ['These make the CV hard to read or hard for software to parse.'],
        list: [
          'Dense paragraphs. Use short bullets of one or two lines.',
          'Fancy two-column templates with icons and skill bars.',
          'Wrong length. Students and freshers should aim for one page.',
        ],
      },
      {
        h: 'Details people forget',
        p: [
          'Include a professional email address, a phone number with country code, and a custom LinkedIn link. For technical roles add your GitHub profile and one or two live projects. Remove personal details that are not needed, such as ID numbers, and keep the focus on skills and results.',
          'Finally, test yourself. The free CV Reviewer scores your CV for the role you want and lists the weakest lines with suggestions, so you know exactly what to improve first.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-optimize-your-linkedin-profile',
    title: 'How to Optimize Your LinkedIn Profile to Get Found by Recruiters',
    description: 'A section-by-section guide to a stronger LinkedIn profile: headline, About, experience, skills, photo, URL and activity.',
    category: 'Career',
    date: '2026-12-10',
    read: 7,
    tool: { path: '/linkedin-profile-reviewer', label: 'Review my LinkedIn profile' },
    intro: 'Recruiters search LinkedIn by job title, skills and location. If your profile does not contain the words they type, you will not appear, however good you are. This guide goes through each part of your profile and shows what to improve.',
    sections: [
      {
        h: 'Headline: your most important line',
        p: [
          'By default LinkedIn writes something like "Student at University". That wastes the best space on your profile. Use up to 220 characters to state your target role, two or three key skills and the value you offer, for example "Full-Stack Developer | React · Node.js · MongoDB | Building fast web apps".',
        ],
      },
      {
        h: 'About: win the first 200 characters',
        p: [
          'Only the first two or three lines show before "see more", so open with your role, your focus and one achievement. Then add a short paragraph on your skills, a paragraph of proof with numbers, and finish with how to contact you. Avoid generic phrases like "passionate professional". Aim for 600 to 2,000 characters and short paragraphs that are easy to read on a phone.',
        ],
      },
      {
        h: 'Experience and projects',
        p: [
          'Treat each role like a mini case study. Write two to four bullets that start with an action verb and include a result. If you are a student, add projects, internships and freelance work as experience, with the tools you used and the outcome.',
        ],
      },
      {
        h: 'Skills: put the right three on top',
        p: [
          'Recruiters filter by skills, and LinkedIn shows your top three first. Add 15 to 30 skills that match your target role and pin the most important ones. Mention the same skills in your About and experience so the profile shows proof.',
        ],
      },
      {
        h: 'The profile basics most people skip',
        p: ['Complete these for a noticeable boost.'],
        list: [
          'A clear, friendly profile photo with your face filling most of the frame.',
          'A custom URL such as linkedin.com/in/your-name.',
          'Your location and industry, so local searches find you.',
          'A Featured section with your best project, article or portfolio link.',
          'Two or three recommendations from teachers, managers or clients.',
          'Education, certifications and volunteering for extra proof.',
        ],
      },
      {
        h: 'Stay active',
        p: [
          'Profiles that post or comment regularly get more views. You do not need to write essays: sharing what you built or learned once a week is enough.',
          'When you finish your edits, run your profile through the free LinkedIn Profile Reviewer. Upload your profile PDF, and it shows your profile level, what is missing and what is already strong, all inside your browser.',
        ],
      },
    ],
  },
  {
    slug: 'linkedin-headline-examples',
    title: '30 LinkedIn Headline Examples and a Formula That Works',
    description: 'A simple formula for a strong LinkedIn headline plus examples for developers, designers, marketers, analysts and students.',
    category: 'Career',
    date: '2026-12-10',
    read: 5,
    tool: { path: '/linkedin-profile-reviewer', label: 'Get headline ideas' },
    intro: 'Your headline appears next to your name in search results, comments and connection requests. It is the first thing people read and one of the strongest signals LinkedIn uses to rank profiles. Here is a formula you can copy, with examples.',
    sections: [
      {
        h: 'The formula',
        p: [
          'Role | Key skills | Value or proof. For example: "Frontend Developer | React · TypeScript · Tailwind | Building fast, accessible interfaces". The role matches what recruiters search for, the skills add searchable keywords, and the value tells people why you are worth contacting.',
        ],
      },
      {
        h: 'Examples for technical roles',
        p: ['Replace the details with your own real skills.'],
        list: [
          'Software Engineer | Python · Java · SQL | Building reliable backend systems',
          'Full-Stack Developer | React · Node.js · MongoDB | Shipping complete web products',
          'AI / ML Engineer | PyTorch · NLP · LLMs | Turning models into working products',
          'Data Analyst | SQL · Power BI · Excel | Turning data into decisions',
          'DevOps Engineer | Docker · AWS · CI/CD | Faster, safer deployments',
          'Mobile Developer | Flutter · Kotlin · Firebase | Apps with 10k+ downloads',
        ],
      },
      {
        h: 'Examples for creative and business roles',
        p: ['The same pattern works outside tech.'],
        list: [
          'UI/UX Designer | Figma · User Research · Prototyping | Designing simple, usable products',
          'Digital Marketer | SEO · Google Ads · Analytics | Growing traffic and leads',
          'Content Writer | SEO · Blogs · Copywriting | Words that rank and convert',
          'HR Executive | Recruitment · Onboarding | Hiring and keeping great teams',
          'Sales Executive | B2B · CRM · Negotiation | Exceeded quota by 120%',
        ],
      },
      {
        h: 'Examples for students and freshers',
        p: [
          'You do not need a job title to be specific. Use your target role and mention your education or focus.',
        ],
        list: [
          'Software Engineering Student | React · Node.js | Seeking frontend internships',
          'BS Computer Science | Machine Learning · Python | Building AI projects',
          'Aspiring Data Analyst | SQL · Excel · Power BI | Open to entry-level roles',
        ],
      },
      {
        h: 'Mistakes to avoid',
        p: [
          'Do not write only "Student at University" or "Looking for opportunities". Avoid buzzwords without proof, and never claim skills you do not have. Keep the most important words in the first 60 characters, because mobile screens cut long headlines.',
          'The free LinkedIn Profile Reviewer also suggests headline templates built from your role and skills, which you can copy and edit.',
        ],
      },
    ],
  },
  {
    slug: 'cv-for-freshers-with-no-experience',
    title: 'How to Write a CV With No Experience (Student and Fresher Guide)',
    description: 'No job history? Learn how to build a strong one-page CV from projects, education, skills and volunteering, with a simple template.',
    category: 'Career',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/cv-reviewer', label: 'Check my fresher CV' },
    intro: 'Every employer asks for experience, and every student wonders how to get it. The answer is that experience is not only jobs. Projects, internships, freelance work and campus activities all count if you present them well.',
    sections: [
      {
        h: 'Start with the right structure',
        p: ['For a fresher, the order below works best on one page.'],
        list: [
          'Name and contact details, including LinkedIn and GitHub or portfolio.',
          'A two-line summary naming your target role and strongest skills.',
          'Skills grouped by type, such as Languages, Frameworks and Tools.',
          'Projects with results.',
          'Education with degree, university, years and relevant coursework.',
          'Certifications, achievements and volunteering.',
        ],
      },
      {
        h: 'Turn projects into experience',
        p: [
          'Treat each project like a job: a title, the technologies you used, and two or three bullets about what you built and what happened. "Built a task manager with React and Firebase used by 40 classmates" is much stronger than "made a project in React". If a project is online, add the live link and the GitHub repository.',
        ],
      },
      {
        h: 'Use the summary to aim your CV',
        p: [
          'A good fresher summary looks like this: "Software engineering student with hands-on experience in React and Node.js, seeking a frontend internship. Built three full-stack projects and a tools website with 2,000 visitors." It states the target and gives proof immediately.',
        ],
      },
      {
        h: 'Other things that count',
        p: ['Add anything that shows skill, responsibility or initiative.'],
        list: [
          'Freelance or part-time work, even small gigs.',
          'Hackathons, competitions and coding contests.',
          'Online courses with certificates or finished projects.',
          'Society roles and event organizing, which show teamwork and leadership.',
          'Open source contributions or technical blog posts.',
        ],
      },
      {
        h: 'What to leave out',
        p: [
          'Skip the photo, date of birth, religion and ID numbers unless the employer asks. Do not pad the CV with skill bars or school results from many years ago. One clean page with real projects beats two pages of filler.',
          'When your draft is ready, run it through the CV Reviewer and select the Student level. It points out missing sections, weak bullets and keywords you should add for your target role.',
        ],
      },
    ],
  },
  {
    slug: 'image-size-guide-for-social-media-and-websites',
    title: 'Image Size Guide: Correct Dimensions for Social Media and Websites',
    description: 'A handy reference of recommended image sizes for Instagram, Facebook, LinkedIn, YouTube, X and websites, with tips to avoid blurry uploads.',
    category: 'Images',
    date: '2026-12-10',
    read: 5,
    tool: { path: '/resize-image', label: 'Resize to any size' },
    intro: 'Uploading the wrong size makes images blurry, cropped or slow to load. Platforms change their layouts from time to time, so treat these numbers as reliable starting points and check the platform if something looks off.',
    sections: [
      {
        h: 'Social media sizes',
        p: ['Recommended pixel dimensions, width by height.'],
        list: [
          'Instagram square post: 1080 × 1080. Portrait post: 1080 × 1350. Story or Reel: 1080 × 1920.',
          'Facebook shared link or post image: 1200 × 630. Cover photo: about 820 × 312 on desktop.',
          'LinkedIn profile photo: 400 × 400. Banner: 1584 × 396. Shared post image: 1200 × 627.',
          'YouTube thumbnail: 1280 × 720 under 2 MB. Channel banner: 2560 × 1440.',
          'X (Twitter) post image: 1600 × 900. Header: 1500 × 500.',
          'WhatsApp profile picture: 500 × 500 or larger, square.',
        ],
      },
      {
        h: 'Website sizes',
        p: ['These work for most themes and layouts.'],
        list: [
          'Full-width hero image: 1920 × 1080, compressed under 300 KB if possible.',
          'Blog post feature image: 1200 × 630, which also works as a social sharing image.',
          'Content images inside articles: 800 to 1200 pixels wide.',
          'Thumbnails and cards: 400 × 300.',
          'Favicon: 512 × 512 PNG, plus a 32 × 32 version.',
        ],
      },
      {
        h: 'How to avoid blurry results',
        p: [
          'Start from an image at least as large as the target. Scaling a small image up always looks soft. Keep the aspect ratio, crop instead of stretching, and avoid repeated re-saving. For websites, aim for twice the displayed width if you want sharp pictures on high-density phone screens, then compress the file.',
        ],
      },
      {
        h: 'Quick workflow',
        p: [
          'Crop to the right ratio, resize to the exact pixels, then compress. All three steps are available as free tools on BreezeKit and run in your browser without uploading your files.',
        ],
      },
    ],
  },
  {
    slug: 'image-optimization-for-faster-websites',
    title: 'Image Optimization for Faster Websites and Better SEO',
    description: 'How images affect page speed, Core Web Vitals and Google rankings, and a practical checklist to optimize them.',
    category: 'SEO',
    date: '2026-12-10',
    read: 6,
    tool: { path: '/compress-image', label: 'Compress website images' },
    intro: 'On most websites, images are the heaviest part of the page. They decide how quickly a visitor sees content, and Google measures that speed as part of its ranking signals. Optimizing images is often the cheapest speed improvement you can make.',
    sections: [
      {
        h: 'Why image size affects SEO',
        p: [
          'Google uses Core Web Vitals to judge page experience. One of them, Largest Contentful Paint (LCP), measures how long the biggest element takes to appear, and that element is usually an image. A 3 MB hero photo on a mobile connection can easily push LCP past the recommended 2.5 seconds. Slow pages also lose visitors before they read anything.',
        ],
      },
      {
        h: 'A practical checklist',
        p: ['Work through these in order for the biggest gains.'],
        list: [
          'Resize images to the size they are displayed at, not the size the camera produced.',
          'Use WebP for photos and graphics. It is typically about 30 percent smaller than JPG.',
          'Compress to quality 70 to 80 and compare visually.',
          'Add width and height attributes so the layout does not jump while loading.',
          'Lazy-load images below the fold, but never the main hero image.',
          'Use descriptive file names like jpg-to-png-converter.png instead of IMG_2045.png.',
          'Write short, accurate alt text for every meaningful image.',
        ],
      },
      {
        h: 'File names and alt text help rankings',
        p: [
          'Search engines cannot see pictures, so they read the file name, the alt text and the surrounding text. Descriptive names and alt attributes help your images appear in Google Images and make the page accessible to screen reader users. Describe what is in the image plainly and avoid stuffing keywords.',
        ],
      },
      {
        h: 'Measure the result',
        p: [
          'Run your page through Google PageSpeed Insights before and after. Look at LCP and the "Properly size images" and "Serve images in next-gen formats" suggestions. Most sites see a clear score improvement after resizing and converting only the largest few images.',
        ],
      },
    ],
  },
  {
    slug: 'are-online-image-tools-safe',
    title: 'Are Online Image and CV Tools Safe? What Happens to Your Files',
    description: 'How online tools handle your files, why uploads are risky for private photos and CVs, and how browser-based tools keep data on your device.',
    category: 'Privacy',
    date: '2026-12-10',
    read: 5,
    tool: { path: '/', label: 'Browse private tools' },
    intro: 'Photos of ID cards, family pictures and CVs full of personal details all pass through online tools every day. Many people never ask where those files go. Understanding how a tool works helps you choose a safe one.',
    sections: [
      {
        h: 'The two ways online tools work',
        p: [
          'Server-based tools upload your file to the company\'s computer, process it there and send the result back. Your file exists on someone else\'s server, at least for a while, and you have to trust their deletion policy.',
          'Browser-based tools download the program to your browser and do the work on your own device. The file is read by the page you have open but is never sent anywhere. Modern browsers can resize images, build PDFs and even run AI models locally.',
        ],
      },
      {
        h: 'Risks of uploading private files',
        p: ['Think twice before uploading these to a server-based tool.'],
        list: [
          'ID cards, passports and bank documents, which can be misused if leaked.',
          'CVs with phone numbers, addresses and work history.',
          'Client or company images covered by a confidentiality agreement.',
          'Personal photos of family members and children.',
        ],
      },
      {
        h: 'How to check whether a tool uploads your files',
        p: [
          'Open your browser\'s developer tools, go to the Network tab, and process a file. If you see a large upload request carrying your image, the tool sends it to a server. A privacy policy that clearly says files are processed locally is another good sign. You can also test by turning off your internet after the page loads: a truly local tool keeps working.',
        ],
      },
      {
        h: 'How BreezeKit handles your files',
        p: [
          'BreezeKit tools run inside your browser. Images, CVs and LinkedIn text are processed on your device and are not uploaded, stored or shared. Even the AI model for background removal is hosted on the site itself and runs locally. There is no account to create and no watermark.',
          'No tool can promise perfection, so for highly sensitive documents it is still wise to work on a device you trust and keep your browser up to date.',
        ],
      },
    ],
  },
];

export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug);

export const articleWords = (a) =>
  [a.intro, ...a.sections.flatMap((s) => [...s.p, ...(s.list || [])])].join(' ').split(/\s+/).length;
