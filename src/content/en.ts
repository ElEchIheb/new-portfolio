import { PROFILE } from "./site";
import { SKILLS } from "./skills";
import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  meta: {
    title: "Iheb El Ech | Full-stack, AI and DevSecOps engineer, Tunisia",
    description:
      "Iheb El Ech is a full-stack, AI and DevSecOps engineer in Tunisia and co-founder of Tunivance. Web, mobile and AI products, from the interface to the pipeline.",
  },
  nav: {
    label: "Main",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    items: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Work", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cv: "CV",
    switchTo: "FR",
    switchLabel: "Lire le site en français",
    home: "Iheb El Ech, home",
  },
  intro: { skip: "Skip intro" },
  hero: {
    role: "Full-stack, AI and DevSecOps engineer in Tunisia",
    groupLabel: "What Iheb does",
    verbs: [
      {
        verb: "builds",
        line: "Web, mobile and desktop products, from the interface to the API and the database.",
        portraitAlt: "Iheb El Ech smiling, in a white shirt on a white background",
      },
      {
        verb: "trains",
        line: "Applied AI: language models, semantic matching and agents that can explain their answers.",
        portraitAlt: "Iheb El Ech smiling, in a dark sweater on a grey background",
      },
      {
        verb: "secures",
        line: "Delivery: CI/CD pipelines, containers, cloud infrastructure and the checks that guard them.",
        portraitAlt: "Iheb El Ech smiling, in a black T-shirt on a dark background",
      },
      {
        verb: "leads",
        line: "Tunivance, as co-founder: working directly with clients from the first decision to launch.",
        portraitAlt: "Iheb El Ech smiling, in a black suit and tie on a black background",
      },
    ],
    work: "See the work",
    cv: "Download CV",
  },
  statement:
    "I take products from the first sketch to production: the interface, the API, the model behind it and the pipeline that keeps it running.",
  about: {
    title: "From an idea to a useful, polished product",
    paragraphs: [
      "I'm Iheb El Ech, a full-stack, AI and DevSecOps engineer based in Tunisia. I co-founded Tunivance, a Tunisian company building web, mobile, AI, cloud and security solutions, and I build the digital platform of Smash & Crunch, a halal smash-burger restaurant in San Francisco.",
      "I work with Angular, React, Next.js, Node.js, NestJS, FastAPI, Symfony, Laravel and Flutter. On the AI side: NLP, semantic matching and multi-agent systems. On delivery: Jenkins, Docker, Kubernetes, Terraform and SonarQube, with Prometheus and Grafana watching over it.",
      "I graduated from the Higher Institute of Computer Science of Kef with a professional master's in Intelligent Web Applications, highest distinction, after a bachelor's in software engineering and information systems. I bring rigor, curiosity and a proactive mindset, from interface design to deployment and iteration.",
    ],
    facts: [
      { label: "Based in", value: "Ben Arous, Tunisia" },
      { label: "Languages", value: "Arabic, French, English" },
      { label: "Company", value: "Co-founder of Tunivance" },
      { label: "Degree", value: "Professional master's, highest distinction" },
      { label: "Off the clock", value: "Gaming, game modding, hackathons, tech events" },
    ],
    photoAlt: "Portrait of Iheb El Ech in a dark sweater",
    cvEn: "CV in English",
    cvFr: "CV in French",
  },
  skills: {
    title: "What I work with",
    intro: "Everything here comes from my studies, internships and shipped projects.",
    hint: "Drag the pieces, throw them, or give them a shake.",
    touchHint: "Tap a piece to make it jump.",
    all: "All",
    filterHint: "You can filter from here",
    groupsLabel: "Skill sets",
    pit: "Play with them",
    list: "Read as a list",
    shake: "Shake",
    groups: [
      { name: "Front end", items: SKILLS.frontend },
      { name: "Back end", items: SKILLS.backend },
      { name: "AI", items: SKILLS.ai },
      { name: "Databases", items: SKILLS.data },
      { name: "DevOps and security", items: SKILLS.devops },
      { name: "Mobile and games", items: SKILLS.mobile },
      { name: "Tools", items: SKILLS.tools },
    ],
  },
  work: {
    title: "Selected work",
    intro: "Seven projects, from a studio in Tunisia to a restaurant in San Francisco.",
    open: "Read the case study",
    moreTitle: "More projects",
    all: "All repositories on GitHub",
    studio: {
      title: "See our work at Tunivance too",
      text: "Web, mobile and desktop projects from the studio I co-founded.",
      link: { label: "Visit the Tunivance portfolio", href: "https://tunivance.com/en/portfolio" },
    },
  },
  projects: [
    {
      slug: "tunivance",
      title: "Tunivance",
      kind: "Digital solutions studio",
      year: "2026",
      role: "Co-founder and co-manager, engineering and DevSecOps",
      summary: "The studio I co-founded in Tunisia: websites, apps, AI, secure cloud setups and brand identities.",
      stack: ["Next.js", "Full-stack web", "Mobile", "AI", "DevSecOps", "Branding"],
      links: [
        { label: "Visit tunivance.com", href: "https://tunivance.com/en" },
        { label: "See the Tunivance portfolio", href: "https://tunivance.com/en/portfolio" },
      ],
      shots: [
        { src: "tunivance", alt: "Tunivance home page: “From Tunisia. To everywhere.” beside the logo drawn in particles" },
        { src: "tunivance-2", alt: "Tunivance home page while the particles of the logo scatter around the pointer" },
        { src: "tunivance-3", alt: "Tunivance portfolio with showcases for a store, an animation studio, media and an interactive portfolio" },
        { src: "tunivance-4", alt: "Tunivance portfolio with showcases for fashion, lifestyle, technology and electric mobility" },
      ],
      story: [
        {
          title: "Three founders",
          body: [
            "I run Tunivance with Wajih Hassyaoui and Ahmed Bouhani. Wajih leads the company and builds full-stack platforms, Ahmed runs operations and client relations, and I lead engineering across web, mobile and AI and own DevSecOps.",
          ],
        },
        {
          title: "What we make",
          body: [
            "Web apps, mobile apps, desktop software, AI solutions, DevOps and cloud, cybersecurity and branding. Clients speak directly with the people who build their project, from the first sketch to launch.",
          ],
        },
        {
          title: "The website",
          body: [
            "Our own site is built with Next.js and speaks English, French and Arabic. The logo on the home page is made of particles that scatter and regroup around the pointer.",
          ],
        },
        {
          title: "The portfolio",
          body: [
            "The portfolio gathers 26 web and mobile showcases, presented with reimagined identities to protect our clients, next to products the founders built themselves.",
          ],
        },
      ],
    },
    {
      slug: "smash-and-crunch",
      title: "Smash & Crunch",
      kind: "Restaurant website and ordering platform",
      year: "2026",
      role: "Full-stack developer, remote",
      summary:
        "A comic-style website, an ordering API and a staff dashboard for a halal smash-burger restaurant in San Francisco.",
      stack: ["Next.js", "React", "TypeScript", "GSAP", "NestJS", "PostgreSQL", "Prisma", "Redis", "Stripe", "Socket.IO"],
      links: [{ label: "Visit smashndcrunch.com", href: "https://smashndcrunch.com" }],
      shots: [
        { src: "smash-crunch", alt: "Smash & Crunch home page: a crispy sandwich in front of giant comic-book lettering" },
      ],
      story: [
        {
          title: "The restaurant",
          body: [
            "Smash & Crunch serves halal smash burgers in San Francisco. Customers order and pay on the website, and the team runs the same orders from the counter and the kitchen.",
          ],
        },
        {
          title: "The website",
          body: ["An animated, comic-style menu with a cart and checkout, built with Next.js, React, TypeScript and GSAP."],
        },
        {
          title: "Orders in real time",
          body: [
            "A NestJS API on PostgreSQL, Prisma and Redis takes the orders. Stripe Checkout handles payment, and Socket.IO pushes every update to the people who need it.",
            "The staff dashboard covers incoming orders, the kitchen display, menu management and analytics.",
          ],
        },
        {
          title: "Inside the restaurant",
          body: ["The same identity continues offline. I produced the in-store TV menu boards, the printed wall menu and the DoorDash branding."],
        },
      ],
    },
    {
      slug: "jobtest",
      title: "JobTest",
      kind: "AI recruitment platform",
      year: "2026",
      role: "Master's final project at CyberCloud Solutions",
      summary: "Matches CVs to job descriptions, ranks the candidates and explains every score.",
      stack: ["Python", "FastAPI", "scikit-learn", "MiniLM", "Angular", "Express", "PostgreSQL", "Docker", "Azure"],
      links: [{ label: "JobTest on GitHub", href: "https://github.com/ElEchIheb/JobTest" }],
      shots: [{ src: "jobtest", alt: "JobTest sign-in page introducing the evaluation workspace" }],
      story: [
        {
          title: "Reading the documents",
          body: [
            "CVs and job descriptions arrive as PDF, DOCX or plain text. JobTest parses them and extracts skills, education, experience, entities and language, with fuzzy matching to normalise the way people write the same skill.",
          ],
        },
        {
          title: "Scoring a match",
          body: [
            "The engine mixes sentence embeddings (all-MiniLM-L6-v2) with structured signals, then trains and compares Logistic Regression, Random Forest and MLP models. A BERT classifier can be fine-tuned on CV and job pairs.",
          ],
        },
        {
          title: "Explaining the answer",
          body: [
            "A recruiter sees why a candidate ranks where they do: missing skills, similarity signals and feature importance. The platform also suggests how to improve the CV.",
          ],
        },
        {
          title: "Shipping it",
          body: [
            "An Angular interface, an Express API with JWT authentication, a FastAPI service for the models and PostgreSQL, packaged with Docker. It was deployed on Azure for the defence of my master's, which earned the highest distinction.",
          ],
        },
      ],
    },
    {
      slug: "ai-dev-factory",
      title: "AI Dev Factory",
      kind: "Multi-agent software engineering",
      year: "2026",
      role: "Creator",
      summary: "Several AI coding agents working as one team: one plans, others build in parallel, another one reviews.",
      stack: ["Python", "Git worktrees", "Claude Code", "Codex", "Antigravity", "OpenCode"],
      links: [],
      shots: [
        { src: "ai-dev-factory", alt: "AI Dev Factory team screen listing the architect, engineer and reviewer agents" },
        { src: "ai-dev-factory-2", alt: "AI Dev Factory dashboard with workflow activity and task distribution" },
        { src: "ai-dev-factory-3", alt: "AI Dev Factory task page with the recorded history of a workflow" },
      ],
      story: [
        {
          title: "One team of agents",
          body: [
            "Claude plans and delegates. Codex, Antigravity and OpenCode implement and review, each in its own Git worktree, so they work in parallel without touching each other's files.",
          ],
        },
        {
          title: "Checking the work",
          body: [
            "The factory doesn't take an agent's word for it. It reads the real diff, looks for secrets and changes outside the task, runs the test suite and hands the review to a different agent.",
          ],
        },
        {
          title: "Staying in control",
          body: [
            "Accepted work lands on a results branch. The dashboard shows every task, attempt and result, interrupted runs can be resumed, and a single command integrates the outcome into the project.",
          ],
        },
      ],
    },
    {
      slug: "chess-tn",
      title: "Chess.tn",
      kind: "Tunisian mobile chess game",
      year: "2026",
      role: "Designer and developer",
      summary: "Chess in Tunisian Arabic, offline, with a mode where both players build their army in secret.",
      stack: ["Flutter", "Dart", "Stockfish", "Local multiplayer"],
      links: [{ label: "Chess.tn on GitHub", href: "https://github.com/ElEchIheb/Chess.tn" }],
      shots: [
        { src: "chess-tn", alt: "Chess.tn Special Mode: home screen, secret army setup and the reveal" },
        { src: "chess-tn-2", alt: "Chess.tn classic mode in Tunisian Arabic, with the board during a game" },
      ],
      story: [
        {
          title: "Made in Tunisia",
          body: [
            "The game speaks Darija by default, with French and English a tap away. It needs no account and no internet, and its red, cream and gold table is Tunisian too.",
          ],
        },
        {
          title: "The hidden army",
          body: [
            "In Special Mode each player places a full army freely on their own four ranks, behind a red curtain and against the clock. Then the curtain opens and normal chess starts from that position.",
          ],
        },
        {
          title: "No peeking",
          body: [
            "Over Wi-Fi, saying “ready” sends only a SHA-256 hash of the army. The real positions travel once both players are locked, and each phone checks them against the hash, so nobody can look early or swap pieces.",
          ],
        },
        {
          title: "Five opponents",
          body: [
            "Five difficulty levels run on the device. Stockfish powers the top three; a small Dart engine plays the first two, because Stockfish at its weakest is still too strong for a beginner.",
          ],
        },
      ],
    },
    {
      slug: "houma-7",
      title: "HOUma 7",
      kind: "3D social adventure game",
      year: "2026",
      role: "Creator",
      summary: "Your mother sends you to buy bread. The football pitch, the scooter and the café are on the way.",
      stack: ["Godot 4.7", "GDScript", "Android"],
      links: [{ label: "HOUma 7 on GitHub", href: "https://github.com/ElEchIheb/houma-7" }],
      shots: [
        { src: "houma-7", alt: "HOUma 7: the player on the clock-tower square, following the mission to the bakery" },
        { src: "houma-7-2", alt: "HOUma 7 neighbourhood from above, with the square, shops and football pitch" },
        { src: "houma-7-3", alt: "HOUma 7 main menu in Tunisian Arabic" },
        { src: "houma-7-4", alt: "HOUma 7 at night, with a yellow taxi on the street" },
      ],
      story: [
        {
          title: "One living neighbourhood",
          body: [
            "The whole game happens in one dense Tunisian neighbourhood by the sea: 39 buildings, a clock-tower square, a café, a bakery, a grocery, a souk and a football pitch, all built from a data file.",
          ],
        },
        {
          title: "Things to do",
          body: [
            "Ten missions, 19 named characters with their own dialogue, three-a-side street football, a scooter and a taxi to drive, clothes to collect, an apartment to decorate and a day and night cycle.",
          ],
        },
        {
          title: "Made in code",
          body: [
            "Everything you see and hear is generated in code, with no third-party assets. It targets Android phones first and plays in Tunisian Arabic, French and English.",
          ],
        },
        {
          title: "Where it stands",
          body: [
            "Version 0.1.0 is a playable vertical slice. Three automated suites check the systems, a full playthrough and the edge cases, including a ten-minute soak test.",
          ],
        },
      ],
    },
    {
      slug: "jebel-ressas",
      title: "Jebel Ressas",
      kind: "Eco-tourism website",
      year: "2026",
      role: "Front-end developer",
      summary: "A bilingual scroll story about a mountain south of Tunis, in French and Arabic.",
      stack: ["React", "Vite", "GSAP", "Three.js"],
      links: [{ label: "Jebel Ressas on GitHub", href: "https://github.com/ElEchIheb/Jebal-Ressas" }],
      shots: [{ src: "jebel-ressas", alt: "Jebel Ressas home page with the mountain in the background" }],
      story: [
        {
          title: "The mountain first",
          body: [
            "Full-screen landscape photography opens the site, then the story unfolds as you scroll, with GSAP ScrollTrigger setting a calm pace.",
          ],
        },
        {
          title: "Two languages, two directions",
          body: ["French reads left to right and Arabic right to left. Switching the language mirrors the whole layout."],
        },
        {
          title: "Details",
          body: ["Organic greens, a paper-grain texture and a photo gallery with a lightbox and a credit for every source."],
        },
      ],
    },
  ],
  more: [
    { title: "NeuralHire", kind: "CV and job matching with explainable scores", stack: "FastAPI, Next.js, NLP", href: "https://github.com/ElEchIheb/Cv_Job_Similarity_ML" },
    { title: "ReqSmith", kind: "API client that runs in the browser", stack: "React, Vite, Zustand, CodeMirror", href: "https://github.com/ElEchIheb/ReqSmith" },
    { title: "ONE LIFE: 60 SECONDS", kind: "Time-loop mystery game", stack: "Flutter, Flame", href: "https://github.com/ElEchIheb/ONE-LIFE-60-SECONDS" },
    { title: "AI Interview Simulator", kind: "Practice interviews with feedback", stack: "FastAPI, React, PostgreSQL", href: "https://github.com/ElEchIheb/Job_Simulation" },
    { title: "Personality AI", kind: "Big Five prediction from text", stack: "Python, FastAPI, NLP", href: "https://github.com/ElEchIheb/Personality-AI" },
    { title: "DXC user management", kind: "Web and mobile platform with a chatbot", stack: "Angular, Ionic, Express", href: "https://github.com/ElEchIheb/pfe_dxc_web" },
    { title: "Recruitment process manager", kind: "Applications, screening and follow-up", stack: "Symfony, Doctrine, Twig", href: "https://github.com/ElEchIheb/pfa" },
    { title: "Fans Megastore", kind: "Sports store with sales prediction and loyalty points", stack: "Laravel", href: "https://github.com/ElEchIheb/Fans_Megastore" },
    { title: "ZYNTRA", kind: "Battle royale game", stack: "Game development" },
    { title: "PDF chatbot", kind: "Answers questions about scanned PDFs", stack: "Python, NLP" },
    { title: "Platform for autistic children", kind: "Learning website", stack: "HTML, CSS, JavaScript, PHP" },
    { title: "ISI Kef website", kind: "Simulation of the institute's site", stack: "Web" },
  ],
  experience: {
    title: "Experience",
    workTitle: "Work",
    educationTitle: "Education",
    roles: [
      {
        title: "Co-founder, full-stack and AI engineer",
        place: "Tunivance, Tunisia",
        start: "October 2026",
        end: "today",
        mark: "2026",
        points: [
          "Co-founded Tunivance with Wajih Hassyaoui and Ahmed Bouhani: a Tunisian company building web and mobile apps, desktop software, AI solutions, DevOps and cloud, cybersecurity and brand identities.",
          "Lead engineering across web, mobile and AI, and own DevSecOps: secure CI/CD pipelines and monitored infrastructure.",
          "Work directly with clients from the first product decision to launch.",
        ],
      },
      {
        title: "Full-stack developer",
        place: "Smash & Crunch, San Francisco (remote)",
        start: "November 2026",
        end: "today",
        mark: "2026",
        points: [
          "Built the customer website: an animated, comic-style menu with cart and checkout.",
          "Built the ordering and management platform: a NestJS API with PostgreSQL, Prisma, Redis, Stripe Checkout and Socket.IO, and a dashboard for orders, kitchen display, menu and analytics.",
          "Produced the TV menu boards, the printed wall menu and the DoorDash branding.",
        ],
      },
      {
        title: "AI web developer, master's final-project internship",
        place: "CyberCloud Solutions, Tunis (mostly remote)",
        start: "March 2026",
        end: "August 2026",
        mark: "2026",
        points: [
          "Developed JobTest, an AI platform that matches CVs to jobs by combining TF-IDF, semantic embeddings and skill matching.",
          "Worked on FastAPI, Streamlit, the database, explainability, evaluation and automated PDF reports.",
        ],
      },
      {
        title: "Full-stack developer, final-year internship",
        place: "DXC Technology Tunisia, El Ghazala",
        start: "February 2024",
        end: "April 2024",
        mark: "2024",
        points: [
          "Designed and developed a web and mobile platform to manage DXC users by role and department.",
          "Added an assistant chatbot, care-report workflows and email notifications with Angular, Ionic, Express.js and Gmail SMTP.",
        ],
      },
      {
        title: "Full-stack web developer, summer internship",
        place: "Smart Technology, El Manar",
        start: "August 2023",
        end: "August 2023",
        mark: "2023",
        points: ["Built a recruitment application with Symfony, front end and back end, from design to release."],
      },
    ],
    education: [
      {
        title: "Professional master's in Intelligent Web Applications",
        place: "Higher Institute of Computer Science of Kef",
        start: "September 2024",
        end: "October 2026",
        mark: "2026",
        points: ["Highest distinction (mention Très Bien) for JobTest, an AI recruitment platform deployed on Azure."],
      },
      {
        title: "Bachelor's in Computer Science, Software Engineering and Information Systems",
        place: "Higher Institute of Computer Science of Kef",
        start: "September 2021",
        end: "June 2024",
        mark: "2024",
        points: [],
      },
      {
        title: "Baccalaureate in Computer Science",
        place: "Lycée Aboulkacem Chebbi, Morneg",
        start: "September 2020",
        end: "June 2021",
        mark: "2021",
        points: [],
      },
    ],
  },
  certificates: {
    title: "Certificates",
    award: "2nd place",
    awardPlace: "ElHack.tn Hackathon",
    open: "View certificate",
    alt: "Certificate of Iheb El Ech",
    items: [
      { image: "14", title: "CDOSS Deep Learning", issuer: "CDOSS", date: "October 2025" },
      { image: "2", title: "Azure AI: Artificial Intelligence and Machine Learning", issuer: "LinkedIn Learning, Sylvain Labasse", date: "July 2025" },
      { image: "5", title: "Deploying an AI and Data Strategy for Industrial Digital Transformation", issuer: "LinkedIn Learning, Élodie Grasset", date: "July 2025" },
      { image: "12", title: "Red Hat Certified Engineer (EX294) Prep: Foundations of Ansible", issuer: "LinkedIn Learning", date: "August 2025" },
      { image: "1", title: "Become an Angular Developer", issuer: "LinkedIn Learning", date: "July 2025" },
      { image: "10", title: "React.js Essential Training", issuer: "LinkedIn Learning, Sandy Ludosky", date: "August 2025" },
      { image: "9", title: "Vue.js Essential Training", issuer: "LinkedIn Learning, Maheva Dessart", date: "July 2025" },
      { image: "11", title: "Node.js and Express: Building APIs", issuer: "LinkedIn Learning, Emmanuel Henri", date: "August 2025" },
      { image: "4", title: "Symfony 7 Essential Training", issuer: "LinkedIn Learning, Laurent N'Daw", date: "July 2025" },
      { image: "8", title: "ASP.NET: Advanced", issuer: "LinkedIn Learning, Christophe Gigax", date: "July 2025" },
      { image: "7", title: "Preparing for Certified ScrumMaster", issuer: "LinkedIn Learning, Kelley O'Connell", date: "July 2025" },
      { image: "13", title: "Scrum: Advanced", issuer: "LinkedIn Learning", date: "August 2025" },
      { image: "3", title: "Time Management Fundamentals", issuer: "LinkedIn Learning, Ludovic Girodon", date: "July 2025" },
      { title: "Web Application Pathway", issuer: "GDDC MENA, 30-day program", date: "2021" },
      { title: "Flutter Certification", issuer: "GDG Bizerte and 9antra.tn" },
      { title: "Certified HTML and CSS Training", issuer: "Unithink ISI Kef" },
      { title: "Certificate of Recognition", issuer: "University of Jendouba" },
    ],
  },
  contact: {
    title: "Let's build something useful",
    text: "I am always open to discussing a role, a collaboration or a challenging product idea. Send me a message and I will get back to you.",
    frames: [
      { label: "Email", value: PROFILE.email, action: "Write to me", href: `mailto:${PROFILE.email}`, portrait: "shirt" },
      { label: "Phone", value: PROFILE.phone, action: "Call me", href: PROFILE.phoneHref, portrait: "sweater" },
      { label: "GitHub", value: "ElEchIheb", action: "See my code", href: PROFILE.github, portrait: "tee" },
      { label: "LinkedIn", value: "iheb-el-ech", action: "Connect", href: PROFILE.linkedin, portrait: "suit" },
    ],
    elsewhere: "Elsewhere",
    links: [
      { label: "Tunivance", href: PROFILE.tunivance },
      { label: "Instagram", href: PROFILE.instagram },
      { label: "Facebook", href: PROFILE.facebook },
    ],
    top: "Back to top",
  },
  casePage: {
    back: "All work",
    role: "Role",
    year: "Year",
    stack: "Built with",
    links: "Links",
    gallery: "Screens",
    next: "Next project",
  },
  lightbox: { close: "Close", previous: "Previous image", next: "Next image", label: "Image viewer" },
  external: "opens in a new tab",
};
