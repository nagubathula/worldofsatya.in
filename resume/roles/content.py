"""Shared, verified facts for Satya's role resumes, plus what each role shows.

Every claim here comes from the master resume, the Pulse resume, the
founder's-office resume, the portfolio case studies or the repos checked on
Dec 14 2026. Keep it that way: add facts here, never in the templates.
"""

SITE = "https://worldofsatya.in"

CONTACT = {
    "name": "Nagubathula Satya Sai",
    "location": "Hyderabad, India (open to remote and relocation)",
    "email": "nagubathula.satyasai@gmail.com",
    "phone": "+91 84998 88133",
    "phone_href": "tel:+918499888133",
    "links": [
        ("worldofsatya.in", SITE),
        ("github.com/nagubathula", "https://github.com/nagubathula"),
        ("linkedin.com/in/satyasainagubathula", "https://www.linkedin.com/in/satyasainagubathula"),
    ],
}


def link(text, path):
    url = path if path.startswith("http") else SITE + path
    return f'<a href="{url}">{text}</a>'


# Bullets: (bold label, sentence). Sentences may hold <b> and <a> tags.
B = {
    # NxtWave, Generative AI Engineer
    "nx_editor": ("AI video editor",
        "Designed and built an AI video editor that automates video editing end to end, and lead 3 engineers on it. "
        "I own the <b>React and TypeScript</b> front end from prompt to timeline to <b>review</b>, where editors check, "
        "correct and approve the model's output, and work directly with VPs and heads of department."),
    "nx_editor_product": ("AI video editor",
        "Own an AI video editor end to end, from the product flows to the <b>React and TypeScript</b> interface and the "
        "generation pipelines behind it; lead 3 engineers and set priorities directly with VPs and heads of department."),
    "nx_editor_design": ("AI video editor",
        "Lead the product design of an AI video editor that automates editing end to end: the flows from prompt to "
        "timeline to a <b>review step</b> where editors check, correct and approve the model's output. I build the "
        "<b>React and TypeScript</b> interface myself, lead 3 engineers and work directly with VPs and heads of "
        "department."),
    "nx_nexus": ("Analytics",
        f"Built {link('<b>Content Nexus</b>', '/works/content-nexus')}, a <b>REST service and analytics dashboard</b> "
        "tracking team performance, model usage and pipeline reliability."),
    "nx_ds": ("Design systems for people and AI",
        "Built bots that generate design systems (tokens and components) for <b>5 apps on web, Android and iOS</b>, "
        "so AI-generated screens follow the same rules as hand-written ones and teams rely less on shadcn/ui."),
    "nx_sites": ("21 websites",
        "Design and develop <b>21 websites</b> for the NxtWave brand, built for <b>SEO, GEO and AEO</b>, where load "
        "speed and semantic markup decide ranking and lead generation."),
    "nx_apps": ("10+ AI applications",
        "Shipped <b>10+ full-stack applications</b> in Python and JavaScript on <b>LLMs, RAG pipelines and AI agents</b>, "
        "each from Figma prototype to production."),
    "nx_auto": ("Batch automation",
        "Python and structured-JSON automation runs thousands of batch requests across video models (Veo 3, Wan 2.2) "
        "and cut task completion time by <b>90%</b>."),

    # NxtWave, Gen AI Creator
    "gc_cf": ("ContentFlow",
        f"Designed and built {link('<b>ContentFlow</b>', '/works/contentflow')}, a <b>Next.js PWA</b> that replaced "
        "spreadsheets and chat threads for a media team: an 8-stage pipeline from script to posted across 5 languages, "
        "<b>30+ role-based dashboards</b>, and YouTube analytics with click-through tracking and view-velocity alerts "
        "across <b>2,000+ videos</b>."),
    "gc_cf_fs": ("ContentFlow",
        f"Built {link('<b>ContentFlow</b>', '/works/contentflow')} end to end, a <b>Next.js PWA</b> running a media "
        "team's production: an 8-stage pipeline across 5 languages, <b>30+ role-based dashboards</b> with access scoped "
        "by role, language and region, and YouTube analytics across <b>2,000+ videos</b>."),
    "gc_cf_design": ("ContentFlow",
        f"Designed {link('<b>ContentFlow</b>', '/works/contentflow')} to replace a media team's spreadsheets and chat "
        "threads: an 8-stage pipeline from script to posted across 5 languages and <b>30+ role-based dashboards</b>, "
        "so each role sees only what it needs; it now runs <b>2,000+ videos</b>."),
    "gc_qa": ("A QA step from real failures",
        "Late rejections for audio dips, chart-contrast bugs and missing footage kept piling up at final review, so I "
        "added a technical review stage with tagged issues before admin sign-off."),
    "gc_zero": ("Zero-cost automation stack",
        "Chrome extensions queue jobs into <b>Supabase</b>, Colab workers run the models, and real-time channels update "
        "the UI; it ran <b>5,000+ tasks in its first month</b> and replaced about $300 a month of SaaS."),
    "gc_autoedit": ("AutoEdit",
        f"Built {link('<b>AutoEdit</b>', '/works/autoedit')}, a browser studio that renders animated typography at "
        "<b>60 fps</b> in SVG and Canvas from Whisper word timings, with no manual keyframes."),
    "gc_figma": ("Figma as a CMS",
        "Private Figma plugins publish designs as live webpages."),
    "gc_channels": ("Content at scale",
        "Built the auto video editor and AI avatar tooling behind <b>14 channels grown from 0 to 100K+ followers</b>."),

    # Billjot
    "bj_core": ("0 to 1, INR 2M in revenue",
        f"Researched, designed and built {link('<b>Billjot</b>', '/works/billjot')}, an <b>offline-first POS</b>: first "
        "a Next.js PWA served from a Raspberry Pi in each restaurant (INR 6,200 per unit), then an <b>Electron</b> "
        "client on <b>Supabase</b>; it runs on <b>500+ terminals in 584 restaurants</b>."),
    "bj_core_design": ("0 to 1, INR 2M in revenue",
        f"Owned the research, design, build and launch of {link('<b>Billjot</b>', '/works/billjot')}, an "
        "offline-first restaurant POS, from the first survey to <b>500+ terminals in 584 restaurants</b>."),
    "bj_features": ("Restaurant ERP",
        "KOT routing to kitchen screens, QR table ordering, live inventory alerts, sales analytics and a multi-outlet "
        "console."),
    "bj_stack": ("Changing the stack as it grew",
        "Moved from a MERN PWA for local billing to Supabase and an Electron client as restaurants and outlets grew."),
    "bj_hw": ("Custom hardware",
        "Shipped the Electron client on custom POS hardware running a headless Ubuntu 22.04 OS."),
    "bj_research": ("Research first",
        "Surveyed <b>168 restaurants</b> in 5 towns and interviewed <b>24</b> in depth; cost, staff fear of complex "
        "systems and inertia kept owners on old machines, so I designed for low cost and short flows."),
    "bj_pivot": ("Changed course from testing",
        "The phone view was failing, so the waiter's phone became the main flow (pick a table, add items, send the "
        "bill); after launch I tracked feature use across the first 8 restaurants and saw the payment gateway go "
        "unused because owners already had UPI."),

    # APSPCL
    "ap": ("Government web platform",
        f"Designed and shipped the public {link('<b>APSPCL website</b>', 'https://apspcl.ap.gov.in')}, 2 responsive web "
        "apps, admin dashboards, a <b>design system</b> and a CRM for the state solar power corporation."),

    "ap_design": ("Government web platform",
        f"Designed the public {link('<b>APSPCL website</b>', 'https://apspcl.ap.gov.in')} around what vendors, citizens "
        "and officials come to do, and shipped its <b>design system</b>, admin dashboards and CRM."),

    # Traboda
    "tr_chaya":("Chaya UI",
        f"Core contributor to {link('<b>Chaya UI</b>', '/works/chaya')}, an open-source React design system (40+ "
        "components and hooks, TypeScript, Radix, Tailwind, theming, Storybook); authored components used in 3 "
        "products."),
    "tr_pine": ("WiFi Pineapple console",
        "Built the web console for Traboda's WiFi Pineapple, a wireless security-auditing device, in <b>Next.js and "
        "TypeScript</b>: a live <b>WebSocket</b> feed of the URLs, cookies, form posts and images each connected device "
        "sends, in searchable, filterable data tables, plus per-device app usage."),
    "tr_pine_fs": ("WiFi Pineapple console",
        "Built the web console for Traboda's WiFi Pineapple in <b>Next.js and TypeScript</b>: a live <b>WebSocket</b> "
        "feed of captured traffic per device in filterable data tables, REST-backed device and app-usage views, and a "
        "release workflow that builds a Docker image and pushes it to AWS ECR."),

    # Redantio
    "rd": ("CompatrIoT",
        "Key designer of CompatrIoT, a hardware-security trainer with 20 gamified labs; built a LoRa signal-detection "
        "interface that identifies signals in <b>800 ms</b>; tutored Figma."),

    # Freelance
    "fl": ("30+ clients",
        "Brand, web, UI and print work, including the BSides Kochi conference site and the RWDY store revamp."),
}

# Experience skeleton. Each role names which bullets it can show.
EXPERIENCE = [
    {"company": "NxtWave Disruptive Technologies", "where": "Hyderabad, India", "dates": "May 2025 - Present",
     "roles": [
         {"key": "nx", "title": "Generative AI Engineer (promoted)", "dates": "May 2026 - Present"},
         {"key": "gc", "title": "Gen AI Creator", "dates": "May 2025 - May 2026"},
     ]},
    {"company": "Billjot", "where": "Hyderabad, India", "dates": "Nov 2024 - Mar 2025",
     "roles": [{"key": "bj", "title": "Founding Engineer and Designer", "dates": None}]},
    {"company": "Andhra Pradesh Solar Power Corporation", "where": "Andhra Pradesh, India", "dates": "Jul 2024 - Oct 2024",
     "roles": [{"key": "ap", "title": "Product and Design Engineer (Consultant)", "dates": None}]},
    {"company": "Traboda CyberLabs", "where": "Remote", "dates": "Aug 2023 - Jul 2024",
     "roles": [{"key": "tr", "title": "Product Engineer Intern", "dates": None}]},
    {"company": "Redantio", "where": "Andhra Pradesh, India", "dates": "Jan 2022 - Feb 2023",
     "roles": [{"key": "rd", "title": "Design and Development Engineer Intern", "dates": None}]},
    {"company": "Freelance", "where": "India", "dates": "2020 - 2022",
     "roles": [{"key": "fl", "title": "Independent Designer", "dates": None}]},
]

PROJECTS = {
    # Fork of OpenPencil: its MCP server, JSX/Tailwind export and P2P collaboration are
    # upstream work (checked in the repo, Dec 17 2026). Don't claim them.
    "openweave": ("OpenWeave", "/works/openweave",
        "React, Next.js, TypeScript, Skia (CanvasKit WASM), Electron",
        "My fork of OpenPencil, an open-source design editor that reads and writes Figma files: <b>migrated the app and "
        "SDK from Vue to React and Next.js</b>, moved desktop from Tauri to Electron for a working cross-platform "
        "clipboard and Node APIs, and designed and built a <b>motion timeline</b>, prototypes on device frames, Dev "
        "Mode, live shader layers and one-click sharing of a local file."),
    "notbad": ("NotBad", "/works/notbad", "Flutter, Dart",
        "Markdown writer for every desktop. Per-line span caching restyles one line per keystroke instead of the whole "
        "document: <b>about 1 s cold start</b> and <b>3.5k lines of Dart replacing ~42k</b> upstream; the command "
        "palette was redesigned from user feedback."),
    "uilab": ("UI Lab", "/ui", "React, SVG, Framer Motion",
        "15 interactive components I designed and built, including a <b>telemetry chart</b> (monotone spline so curves "
        "never overshoot the data, a crosshair you scrub with pointer, touch or arrow keys) and <b>forms with inline "
        "validation</b> and no layout shift."),
    "tailus": ("Tailus", "/works/tailus", "Figma, Tailwind",
        "Figma UI kit on Tailwind tokens, shaped by <b>4 rounds of interviews with 65+ people</b> and tested from paper "
        "to clickable prototypes; cut development time by <b>10%</b>."),
    "toothpaste": ("Toothpaste", None, "Adobe CEP extension for Premiere Pro and After Effects",
        "Paste an image, file or YouTube, X or Reddit link and it lands on the timeline at the playhead; built for "
        "video editors and shipped as a one-click install."),
    "klupas": ("KLU PAS", None, "Product design, research, hardware",
        "Interviewed hostel wardens, then designed a radio-like UI and desk hardware for the campus public address "
        "system: <b>100% first-try task completion</b> and onboarding in under 5 minutes."),
    "rwdy": ("RWDY", None, "E-commerce, Figma",
        "Redesigned a fashion storefront as six sections, each answering one shopper question, from the brand to the "
        "purchase."),
}

EDUCATION = ("B.E., Electronics and Communication Engineering", "Koneru Lakshmaiah University", "GPA 8.6/10", "2025")

ACHIEVEMENTS = [
    "Google Summer of Code 2024 (qualified); NASA Space Apps Galactic Impact Award 2023; Smart India Hackathon 2022 "
    "finalist; Kavach 2023 runner-up; Nullcon Goa 2022 top 5; 14 hackathon wins.",
    "Founded Engineerudu, Andhra Pradesh's first open-source community; trained 36 students in design and engineering; "
    "write about design and code on Medium (published in Design Bootcamp).",
]

SK = {
    "frontend": ("Front end", "React, TypeScript, JavaScript, Next.js, HTML, CSS, Tailwind CSS, Radix, shadcn/ui, "
                 "Storybook, Framer Motion, PWA"),
    "design": ("Design", "Figma, prototyping, user research and interviews, usability testing, interaction design, "
               "design systems and tokens, information architecture, motion, product copy"),
    "viz": ("Data visualization", "Chart.js, custom SVG and Canvas charts, analytics dashboards, data tables"),
    "quality": ("Quality and accessibility", "Jest, React Testing Library, Playwright, WCAG 2.1, ARIA, keyboard "
                "navigation, Lighthouse, Core Web Vitals"),
    "perf": ("Performance and rendering", "Canvas, SVG, Skia (CanvasKit WASM), Core Web Vitals, Lighthouse, "
             "offline-first caching"),
    "backend": ("Back end and data", "Node.js, Express, REST APIs, WebSockets, Supabase, PostgreSQL, SQL, MongoDB, "
                "Python"),
    "ai": ("AI", "LLMs, RAG, AI agents, Model Context Protocol (MCP), prompt engineering, generative video (Veo 3, "
           "Wan 2.2)"),
    "devops": ("Tooling", "Git, GitHub Actions, CI/CD, Docker image builds"),
    "apps": ("Apps and platforms", "Flutter and Dart (Android, iOS, desktop), Electron, Tauri, offline-first PWAs, "
             "Raspberry Pi"),
    "ext": ("Extensions and plugins", "Chrome extensions, Figma plugins, Adobe CEP extensions"),
    "proto": ("Prototyping in code", "React, Next.js, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Flutter"),
    "design_ai": ("AI in design", "AI-assisted exploration and prototyping, AI-generated design systems, LLMs, "
                  "AI agents, generative image and video"),
    "product": ("Product","User research, interviews, usability testing, feature analytics, 0 to 1 launches, working "
                "with leadership, trade-off docs"),
}

ROLES = {
    "Design_Engineer": {
        "title": "Design Engineer",
        "headline": "Design Engineer | React, TypeScript, Design Systems, Prototyping",
        "summary": (
            "Design engineer who has designed interfaces since 16 and has shipped <b>React and TypeScript</b> products "
            "since 2023. I take features <b>from Figma to production</b> myself: the research, the flows, the "
            "components, the motion and the copy. At NxtWave I design and build an <b>AI video editor</b> and the "
            "design systems that both engineers and AI agents build against; before that I was the <b>founding "
            "engineer and designer at Billjot</b>, a restaurant POS that reached INR 2M in revenue."),
        "bullets": {"nx": ["nx_editor", "nx_ds", "nx_nexus", "nx_sites", "nx_apps"],
                    "gc": ["gc_cf", "gc_qa", "gc_autoedit", "gc_figma"],
                    "bj": ["bj_core", "bj_research", "bj_pivot"],
                    "ap": ["ap"], "tr": ["tr_chaya", "tr_pine"], "rd": ["rd"], "fl": ["fl"]},
        "projects": ["uilab", "openweave", "tailus", "notbad"],
        "skills": ["frontend", "design", "viz", "quality", "ai"],
        "stats": [("INR 2M", "revenue at Billjot"), ("40+", "Chaya UI components"),
                  ("30+", "role-based dashboards"), ("5", "apps on AI-generated design systems")],
    },
    "Frontend_Engineer": {
        "title": "Frontend Engineer",
        "headline": "Frontend Engineer | React, TypeScript, Next.js, Performance, Accessibility",
        "summary": (
            "Frontend engineer who has shipped <b>React and TypeScript</b> products since 2023, and a designer since "
            "16, so I care about how the interface feels as much as how the code holds up. I work on component "
            "systems, rendering performance and real-time UIs: an <b>AI video editor</b> and 21 brand websites at "
            "NxtWave, an offline-first POS running in <b>584 restaurants</b>, and a design editor I migrated from Vue "
            "to React."),
        "bullets": {"nx": ["nx_editor", "nx_sites", "nx_ds", "nx_nexus", "nx_apps"],
                    "gc": ["gc_cf", "gc_autoedit", "gc_zero"],
                    "bj": ["bj_core", "bj_features"],
                    "ap": ["ap"], "tr": ["tr_chaya", "tr_pine"], "rd": ["rd"], "fl": []},
        "projects": ["openweave", "notbad", "uilab"],
        "skills": ["frontend", "perf", "quality", "viz", "backend", "ai"],
        "stats": [("60 fps", "animated typography in AutoEdit"), ("~1 s", "NotBad cold start"),
                  ("21", "SEO, GEO and AEO websites"), ("40+", "Chaya UI components")],
    },
    "Full_Stack_Engineer": {
        "title": "Full-Stack Engineer",
        "headline": "Full-Stack Engineer | React, Next.js, Node.js, Supabase, PostgreSQL, AI",
        "summary": (
            "Full-stack engineer with a frontend focus: I build the interface, the APIs and the data behind it, and "
            "wire in the AI that makes it useful. I've shipped <b>10+ full-stack applications</b> on LLMs, RAG and AI "
            "agents at NxtWave, a <b>Supabase</b> automation stack that ran 5,000+ tasks in its first month, and an "
            "offline-first POS on <b>Electron and Supabase</b> that runs in 584 restaurants."),
        "bullets": {"nx": ["nx_apps", "nx_auto", "nx_nexus", "nx_editor", "nx_sites"],
                    "gc": ["gc_cf_fs", "gc_zero", "gc_qa"],
                    "bj": ["bj_core", "bj_stack", "bj_features", "bj_hw"],
                    "ap": ["ap"], "tr": ["tr_pine_fs", "tr_chaya"], "rd": ["rd"], "fl": []},
        "projects": ["openweave", "notbad"],
        "skills": ["frontend", "backend", "ai", "devops", "quality", "apps"],
        "stats": [("10+", "full-stack AI apps shipped"), ("5,000+", "tasks in month one, zero infra cost"),
                  ("90%", "less task completion time"), ("584", "restaurants on the POS")],
    },
    "App_Engineer": {
        "title": "App Engineer",
        "headline": "App Engineer | Flutter, React, Electron, PWA | Web, Android, iOS and Desktop",
        "summary": (
            "App engineer who builds for wherever people work: <b>Flutter</b> apps on Android, iOS and desktop, "
            "<b>Electron</b> clients on custom hardware, offline-first PWAs, and extensions and plugins for Chrome, "
            "Figma and Adobe. My POS app runs on <b>500+ terminals in 584 restaurants</b>, and at NxtWave <b>5 apps "
            "on web, Android and iOS</b> run on design systems generated by bots I built."),
        "bullets": {"nx": ["nx_ds", "nx_editor", "nx_apps", "nx_sites"],
                    "gc": ["gc_cf", "gc_zero", "gc_figma"],
                    "bj": ["bj_core", "bj_hw", "bj_features", "bj_stack"],
                    "ap": ["ap"], "tr": ["tr_pine", "tr_chaya"], "rd": ["rd"], "fl": []},
        "projects": ["notbad", "openweave", "toothpaste"],
        "skills": ["apps", "ext", "frontend", "backend", "ai", "quality"],
        "stats": [("500+", "POS terminals running my app"), ("5", "apps on web, Android and iOS"),
                  ("~1 s", "NotBad cold start in Flutter"), ("3.5k", "lines of Dart replacing ~42k")],
    },
    "Product_Engineer": {
        "title": "Product Engineer",
        "headline": "Product Engineer | 0 to 1 Products, User Research to Shipped Code, AI",
        "summary": (
            "Product engineer who takes a problem from user research to shipped code and then checks whether it "
            "worked. As founding engineer and designer at <b>Billjot</b> I surveyed 168 restaurants, built the POS "
            "and reached <b>INR 2M in revenue</b>; at NxtWave I own an <b>AI video editor</b> end to end and replaced "
            "a media team's spreadsheets with a platform behind <b>2,000+ videos</b>, working directly with VPs and "
            "heads of department."),
        "bullets": {"nx": ["nx_editor_product", "nx_nexus", "nx_apps", "nx_auto", "nx_sites"],
                    "gc": ["gc_cf", "gc_qa", "gc_zero", "gc_channels"],
                    "bj": ["bj_core", "bj_research", "bj_pivot", "bj_features"],
                    "ap": ["ap"], "tr": ["tr_chaya", "tr_pine"], "rd": ["rd"], "fl": ["fl"]},
        "projects": ["openweave", "tailus", "klupas"],
        "skills": ["product", "frontend", "backend", "ai", "design"],
        "stats": [("168", "restaurants surveyed before building"), ("INR 2M", "revenue at Billjot"),
                  ("2,000+", "videos run through ContentFlow"), ("90%", "less task completion time")],
    },
    "Product_Designer": {
        "title": "Product Designer",
        "headline": "Product Designer | User Research, Interaction Design, Design Systems, Prototyping in Code",
        "summary": (
            "Product designer who has designed interfaces since 16 and takes ideas from <b>user research</b> to shipped "
            "product. At <b>Billjot</b> I surveyed 168 restaurants, interviewed 24, changed the main flow when testing "
            "showed it failing, and reached <b>INR 2M in revenue</b>. At NxtWave I lead the design of an <b>AI video "
            "editor</b> and the design systems that both people and AI agents build against. I prototype in code, so "
            "what I hand over is what ships."),
        "bullets": {"nx": ["nx_editor_design", "nx_ds", "nx_sites"],
                    "gc": ["gc_cf_design", "gc_qa", "gc_figma"],
                    "bj": ["bj_core_design", "bj_research", "bj_pivot"],
                    "ap": ["ap_design"], "tr": ["tr_chaya"], "rd": ["rd"], "fl": ["fl"]},
        "projects": ["tailus", "klupas", "rwdy", "uilab", "openweave"],
        "skills": ["design", "product", "proto", "design_ai"],
        "stats": [("168", "restaurants surveyed, 24 interviewed"), ("65+", "people interviewed for Tailus"),
                  ("100%", "first-try task completion, KLU PAS"), ("INR 2M", "revenue at Billjot")],
    },
}
