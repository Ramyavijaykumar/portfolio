export const portfolioData = {
  identity: {
    name: "Ramyadevi Vijaykumar",
    firstName: "Ramyadevi",
    lastName: "Vijaykumar",
    title: "I build enterprise interfaces.",
    subtitle:
      "Senior Front-End Architect & UI Engineering Lead crafting scalable dashboards, design systems and real-time experiences for global teams.",
    portfolioLabel: "Product Design & UI Engineering Portfolio",
    years: "10+",
    location: "Bangalore, India",
    email: "ramyasumi05@gmail.com",
    phone: "+91 8610460410",
    linkedin: "https://www.linkedin.com/in/RamyadeviVijaykumar",
    github: "https://github.com/Ramyavijaykumar",
    resumeFile: "/Ramyadevi_Vijaykumar_Resume.pdf",
  },

  about: {
    intro: "Hello! I'm Ramyadevi,",
    paragraphs: [
      "a Front-End Architecture and Engineering Leader with over a decade of experience designing and shipping enterprise applications, dashboards, workflow tools and scalable UI platforms.",
      "My focus has been at the intersection of UI engineering, design thinking and technical leadership — working closely with product, design and architecture teams to translate complex domains (fleet operations, financial trading, healthcare interoperability) into interfaces people actually trust.",
      "I currently lead front-end architecture at <strong>Solera</strong>, where I direct the Intelligence Center dashboard, the Enhanced Messaging chat application and the SmartDrive UI uplift. Previously I shipped trading and risk dashboards at <strong>State Street Global Advisors</strong>, KYC compliance dashboards at <strong>ING Australia</strong> via HCL, and healthcare analytics platforms at <strong>Accion Labs</strong>.",
      "Outside roles, I recently completed an <strong>MSc in Computer Science at Coventry University</strong> — graduating with Distinction and the Course Tutor's Prize.",
    ],
    skills: [
      "React.js",
      "TypeScript",
      "Angular",
      "Node.js",
      "Java / Spring Boot",
      "Design Systems",
      "Tailwind / CSS",
      "REST & GraphQL",
      "WebSocket / Real-time",
      "Cypress / Selenium",
    ],
  },

  experience: [
    {
      id: "solera",
      company: "Solera",
      role: "Lead Engineer — Frontend & UI Architecture",
      period: "2023 — Present",
      url: "https://www.solera.com",
      bullets: [
        "Lead delivery of multiple high-impact projects across Solera's Fleet & Compliance Solutions portfolio, balancing scalability, security and client alignment.",
        "Direct the Intelligence Center dashboard and embedded Looker reporting that powers executive-level visibility across the business.",
        "Set the front-end direction for real-time products such as the Enhanced Messaging Chat App and the FedEx Tracking App, and led the SmartDrive UI uplift for design consistency and long-term maintainability.",
        "Run sprint planning, risk reviews and stakeholder demos, mentor engineers, and champion the Solera UX (SUX) design system across teams.",
      ],
    },
    {
      id: "accion",
      company: "Accion Labs",
      role: "Principal Software Engineer",
      period: "2020 — 2023",
      url: "https://www.accionlabs.com",
      bullets: [
        "Delivered healthcare analytics and integration platforms for hospital and laboratory clients, meeting strict performance and security standards while collaborating closely with healthcare stakeholders to align delivery with interoperability standards such as HL7, EHR and PM workflows. I designed and managed API integrations with Java services to support data-driven workflows across client systems, and embedded Cypress and Selenium automated tests into the CI/CD pipeline to materially reduce release risk and raise QA quality.",
      ],
    },
    {
      id: "ing",
      company: "ING Australia · HCL",
      role: "Technical Leader",
      period: "2020",
      url: "https://www.ing.com.au",
      bullets: [
        "Managed delivery of a React-based KYC compliance dashboard for ING Australia, adhering to the bank's architectural patterns and regulatory frameworks.",
        "Coordinated sprint planning, project tracking and technical reviews to keep delivery aligned with stakeholder expectations.",
        "Facilitated peer code reviews and architecture discussions that lifted the team's overall development quality.",
      ],
    },
    {
      id: "statestreet",
      company: "State Street Global Advisors",
      role: "UI Specialist — Emerging Leader",
      period: "2016 — 2020",
      url: "https://www.ssga.com",
      bullets: [
        "Delivered trading and risk dashboards in Angular and React for State Street Global Advisors, supporting real-time decision-making for global financial stakeholders.",
        "Led the modernisation of legacy applications, introducing reusable modules that improved performance, scalability and maintainability.",
        "Worked closely with business analysts and product owners to align technical delivery with compliance and operational requirements.",
      ],
    },
    {
      id: "mphasis",
      company: "Mphasis · Abbott Labs",
      role: "Web Developer",
      period: "2014 — 2016",
      url: "https://www.mphasis.com",
      bullets: [
        "Developed healthcare dashboards and reporting applications for Abbott Laboratories, supporting laboratory and hospital workflows.",
        "Migrated Oracle Forms into modern, secure web UIs that improved usability for clinical and operational staff.",
        "Gained early exposure to healthcare interoperability concepts including HL7 standards and EHR / PM workflows.",
      ],
    },
  ],

  featuredProjects: [
    {
      id: "solera-ic",
      title: "Solera Intelligence Center",
      tagline: "Enterprise Analytics Dashboard",
      description:
        "A unified analytics surface for Fleet & Compliance Solutions — collapsing multiple data sources into one operational view. Operations teams, managers and executives use it to track KPIs, drill into incidents and run executive reporting through embedded Looker dashboards. I led the information architecture, the reusable component layer and the cross-team rollout.",
      tech: ["React", "TypeScript", "Looker", "Tailwind", "Design Tokens"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGFzaGJvYXJkJTIwYWJzdHJhY3QlMjB1aXxlbnwwfHx8fDE3ODA3NzEzMjB8MA&ixlib=rb-4.1.0&q=85",
      links: [],
      year: "2023 — Present",
    },
    {
      id: "messaging",
      title: "Enhanced Messaging Chat",
      tagline: "Real-time communication at scale",
      description:
        "A real-time messaging platform for internal teams and operations staff at Solera. The legacy flow struggled with message tracking, notification noise and scalability under load. I led the UX-engineering work — calm notification hierarchy, threaded conversations, resilient real-time updates with optimistic UI, and recoverable error states for high-stakes ops workflows.",
      tech: ["React", "Redux", "WebSocket", "Node.js", "REST"],
      image:
        "https://images.pexels.com/photos/27141317/pexels-photo-27141317.jpeg",
      links: [],
      year: "2024",
    },
    {
      id: "statestreet-trading",
      title: "Trading & Risk Dashboards",
      tagline: "Information-dense workstations for traders",
      description:
        "Trading and risk dashboards for State Street Global Advisors — built for traders and analysts who needed to act on extremely dense, fast-moving financial data. I sat with traders, watched them work, and rebuilt the screen around the decisions they actually made: virtualised tables, deterministic real-time refresh, hierarchy that separates exceptions from baseline, and a reusable trading component library that powered downstream releases.",
      tech: ["Angular", "React", "Redux", "RxJS", "Real-time Streams"],
      image:
        "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxtaW5pbWFsaXN0JTIwZGFzaGJvYXJkJTIwYWJzdHJhY3QlMjB1aXxlbnwwfHx8fDE3ODA3NzEzMjB8MA&ixlib=rb-4.1.0&q=85",
      links: [],
      year: "2016 — 2020",
    },
  ],

  otherProjects: [
    {
      title: "ING KYC Compliance Dashboard",
      description:
        "React-based KYC dashboard for ING Australia, aligned to internal architectural patterns and regulatory frameworks.",
      tech: ["React", "Redux", "TypeScript"],
    },
    {
      title: "Healthcare Analytics Platforms",
      description:
        "Hospital & laboratory analytics platforms with HL7 / EHR exposure; designed Java API integrations and CI-driven test coverage.",
      tech: ["React", "Java", "Cypress", "Selenium"],
    },
    {
      title: "Abbott Labs Reporting Suite",
      description:
        "Migrated Oracle Forms into modern, secure web UIs for clinical and operational staff at Abbott Laboratories.",
      tech: ["JavaScript", "HTML5", "Web UI"],
    },
    {
      title: "FedEx Tracking Application",
      description:
        "Real-time tracking application within the Solera ecosystem, integrating external carrier APIs with operational UI.",
      tech: ["React", "REST APIs", "Real-time"],
    },
    {
      title: "SmartDrive UI Uplift",
      description:
        "Design-system led modernisation of the SmartDrive front-end — consistency, reusability and long-term maintainability.",
      tech: ["React", "Design Tokens", "Tailwind"],
    },
    {
      title: "Trading Component Library",
      description:
        "Reusable trading component library at State Street — virtualised tables, charts and risk panels adopted by multiple squads.",
      tech: ["Angular", "RxJS", "Modules"],
    },
  ],
};
