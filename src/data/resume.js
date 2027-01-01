// The /resume page. Keep it in step with public/satya-sai-nagubathula-resume.pdf:
// the same facts, in the same order. Links inside text are [label](href).

export const RESUME_PDF = "/satya-sai-nagubathula-resume.pdf";

export const RESUME = {
  title: "Gen AI & Full Stack Engineer (Frontend Focused)",
  summary:
    "Gen AI and full stack engineer with a frontend focus: I build the interface, the APIs and the data behind it, and wire in the AI that makes it useful. I've shipped 10+ full-stack applications on LLMs, RAG and AI agents at NxtWave, a Supabase automation stack that ran 5,000+ tasks in its first month, and an offline-first POS on Electron and Supabase with 500+ installations.",
  links: [
    { label: "nagubathula.satyasai@gmail.com", href: "mailto:nagubathula.satyasai@gmail.com" },
    { label: "github.com/nagubathula", href: "https://github.com/nagubathula" },
    { label: "linkedin.com/in/satyasainagubathula", href: "https://www.linkedin.com/in/satyasainagubathula" },
  ],
  experience: [
    {
      role: "Generative AI Engineer (promoted)",
      company: "NxtWave Disruptive Technologies",
      place: "Hyderabad, India",
      dates: "May 2026 - Present",
      points: [
        { label: "10+ AI applications", text: "Shipped 10+ full-stack applications in Python and JavaScript on LLMs, RAG pipelines and AI agents, each from Figma prototype to production." },
        { label: "Batch automation", text: "Python and structured-JSON automation runs thousands of batch requests across video models (Veo 3, Wan 2.2) and cut task completion time by 90%." },
        { label: "AI video editor", text: "Designed and built an AI video editor that automates video editing end to end, and lead 3 engineers on it. I own the React and TypeScript front end from prompt to timeline to review, where editors check, correct and approve the model's output, and work directly with VPs and heads of department." },
        { label: "21 websites", text: "Design and develop 21 websites for the NxtWave brand, built for SEO, GEO and AEO, where load speed and semantic markup decide ranking and lead generation." },
      ],
    },
    {
      role: "Gen AI Creator",
      company: "NxtWave Disruptive Technologies",
      place: "Hyderabad, India",
      dates: "May 2025 - May 2026",
      points: [
        { label: "ContentFlow", text: "Built [ContentFlow](/works/contentflow) end to end, a React and TypeScript PWA running a media team's production: an 8-stage pipeline across 5 languages, 30+ role-based dashboards with access scoped by role, language and region, and a REST service and analytics on team performance, model usage, pipeline reliability and YouTube results across 2,000+ videos." },
        { label: "Zero-cost automation stack", text: "Chrome extensions queue jobs into Supabase, Colab workers run the models, and real-time channels update the UI; it ran 5,000+ tasks in its first month and replaced about $300 a month of SaaS." },
        { label: "A QA step from real failures", text: "Late rejections for audio dips, chart-contrast bugs and missing footage kept piling up at final review, so I added a technical review stage with tagged issues before admin sign-off." },
      ],
    },
    {
      role: "Founding Engineer and Designer",
      company: "Billjot",
      place: "Hyderabad, India",
      dates: "Nov 2024 - Mar 2025",
      points: [
        { label: "0 to 1, INR 2.2M in revenue", text: "Researched, designed and built [Billjot](/works/billjot), an offline-first POS: first a Next.js PWA served from a Raspberry Pi in each restaurant (INR 6,200 per unit), then an Electron client on Supabase; it reached 500+ installations." },
        { label: "Changing the stack as it grew", text: "Moved from a Next.js and Node.js PWA for local billing to Supabase and an Electron client as restaurants and outlets grew, and worked in React Native for mobile." },
        { label: "Restaurant ERP", text: "KOT routing to kitchen screens, QR table ordering, live inventory alerts, sales analytics and a multi-outlet console." },
        { label: "Custom hardware", text: "Shipped the Electron client on custom POS hardware running a headless Ubuntu 22.04 OS." },
      ],
    },
    {
      role: "Product and Design Engineer (Consultant)",
      company: "Andhra Pradesh Solar Power Corporation",
      place: "Andhra Pradesh, India",
      dates: "Jul 2024 - Oct 2024",
      points: [
        { label: "Government web platform", text: "Designed and shipped the public [APSPCL website](https://apspcl.ap.gov.in), 2 responsive web apps, admin dashboards, a design system and a CRM for the state solar power corporation." },
      ],
    },
    {
      role: "Product Engineer Intern",
      company: "Traboda CyberLabs",
      place: "Remote",
      dates: "Aug 2023 - Jul 2024",
      points: [
        { label: "Full-stack development", text: "Wrote back-end code in Django, FastAPI and GraphQL and front ends in Next.js, React and TypeScript for products running on Kubernetes and Rancher; set up a CI/CD release workflow in GitHub Actions that builds a Docker image and pushes it to AWS (ECR)." },
        { label: "WiFi Pineapple console", text: "Built the web console for Traboda's WiFi Pineapple in Next.js and TypeScript: a live WebSocket feed of captured traffic per device in filterable data tables, plus app-usage views." },
        { label: "Chaya UI", text: "Core contributor to [Chaya UI](https://chaya.traboda.com), an open-source React design system (40+ components and hooks, TypeScript, Radix, Tailwind, theming, Storybook); authored components used in 3 products." },
      ],
    },
    {
      role: "Design and Development Engineer Intern",
      company: "Redantio",
      place: "Andhra Pradesh, India",
      dates: "Jan 2022 - Feb 2023",
      points: [
        { label: "CompatrIoT", text: "Key designer of CompatrIoT, a hardware-security trainer with 20 gamified labs; built a LoRa signal-detection interface that identifies signals in 800 ms; tutored Figma." },
        { label: "Kavach 2023 runner-up", text: "Led the team to runner-up at the Kavach Cybersecurity Hackathon 2023." },
      ],
    },
  ],
  skills: [
    { label: "Front end", text: "React, TypeScript, JavaScript, Next.js, HTML, CSS, Tailwind CSS, Radix, shadcn/ui, Storybook, Framer Motion, PWA" },
    { label: "Back end and data", text: "Node.js, Express, Python, Django, FastAPI, GraphQL, REST APIs, WebSockets, Supabase, PostgreSQL, SQL" },
    { label: "AI", text: "LLMs, RAG, AI agents, Model Context Protocol (MCP), prompt engineering, generative video (Veo 3, Wan 2.2)" },
    { label: "Tooling", text: "Linux (Ubuntu), Git, GitHub Actions, CI/CD, Docker image builds" },
    { label: "Quality and accessibility", text: "Jest, React Testing Library, Playwright, WCAG 2.1, ARIA, keyboard navigation, Lighthouse, Core Web Vitals" },
    { label: "Apps and platforms", text: "Electron, React Native, Flutter and Dart (Android, iOS, desktop), Tauri, offline-first PWAs, Raspberry Pi" },
  ],
  projects: [
    { name: "AutoEdit (internal tool at NxtWave)", href: "/works/autoedit", stack: "Python, React, Whisper, Gemini", text: "Turns a voiceover into animated typography: Whisper times every word, Gemini picks the ones worth highlighting, and the browser studio renders them in SVG and Canvas at 60 fps, with no manual keyframes and one-click export to the video editor." },
    { name: "OpenWeave", href: "/works/openweave", stack: "React, Next.js, TypeScript, Skia (CanvasKit WASM), Electron", text: "My fork of OpenPencil, an open-source design editor that reads and writes Figma files: migrated the app and SDK from Vue to React and Next.js, moved desktop from Tauri to Electron for a working cross-platform clipboard and Node APIs, and designed and built a motion timeline, prototypes on device frames, Dev Mode, live shader layers and one-click sharing of a local file." },
    { name: "NotBad", href: "/works/notbad", stack: "Flutter, Dart", text: "Markdown writer for every desktop. Per-line span caching restyles one line per keystroke instead of the whole document: about 1 s cold start and 3.5k lines of Dart replacing ~42k upstream; the command palette was redesigned from user feedback." },
  ],
  education: {
    degree: "B.Tech, Electronics and Communication Engineering, 8.6 (GPA)",
    schools: [
      { name: "K L University, Vijayawada (2024-2025)" },
      { name: "Amrita Vishwa Vidyapeetham (2021-2024)", note: "Actively participated in the bi0s hardware club" },
    ],
    certificate: {
      name: "Google UX Design Professional Certificate",
      href: "https://www.coursera.org/account/accomplishments/professional-cert/V642VTZ5CNEY",
      detail: "Google on Coursera, 2024",
    },
  },
  achievements: [
    "Google Summer of Code 2024 (qualified)",
    "NASA Space Apps Galactic Impact Award 2023",
    "14 hackathon wins; Smart India Hackathon 2022 finalist and Kavach 2023 runner-up",
    "Runner-up, Nullcon Hardware Security Hackathon, Goa 2022",
  ],
  volunteering: [
    "Founded Engineerudu, Andhra Pradesh's first open-source community; trained 36 students in design and engineering",
    "Write about design and code on Medium (published in Design Bootcamp)",
  ],
};
