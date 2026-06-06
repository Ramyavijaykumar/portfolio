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
      period: "Nov 2023 — Present",
      url: "https://www.solera.com",
      bullets: [
        "Lead delivery of multiple high-impact projects within Fleet & Compliance Solutions, ensuring scalability, security and alignment with client expectations.",
        "Directed the Enhanced Messaging Chat App and FedEx Tracking App — real-time apps integrating external APIs and backend systems.",
        "Oversaw design and implementation of the Intelligence Center dashboard, including embedded Looker reporting for executive-level visibility.",
        "Led the SmartDrive UI uplift — modernising design consistency, reusability and long-term maintainability.",
        "Mentor engineers, run sprint planning, risk reviews and stakeholder demos; champion the Solera UX (SUX) design system across teams.",
      ],
    },
    {
      id: "accion",
      company: "Accion Labs",
      role: "Principal Software Engineer",
      period: "Dec 2020 — Apr 2023",
      url: "https://www.accionlabs.com",
      bullets: [
        "Delivered healthcare analytics and integration platforms for hospital and laboratory clients, meeting performance and security standards.",
        "Designed and managed API integrations with Java services supporting data-driven workflows across client systems.",
        "Collaborated with healthcare stakeholders to align delivery with interoperability standards — HL7 / EHR / PM workflows.",
        "Integrated Cypress and Selenium automated testing into CI/CD pipelines, reducing release risk and lifting QA quality.",
      ],
    },
    {
      id: "ing",
      company: "ING Australia · HCL",
      role: "Technical Leader",
      period: "Apr 2020 — Oct 2020",
      url: "https://www.ing.com.au",
      bullets: [
        "Managed delivery of a React-based KYC compliance dashboard, adhering to ING's architectural patterns and regulatory frameworks.",
        "Coordinated sprint planning, project tracking and technical reviews to keep delivery aligned with stakeholder expectations.",
        "Facilitated peer code reviews and architecture discussions, improving overall development quality.",
      ],
    },
    {
      id: "statestreet",
      company: "State Street Global Advisors",
      role: "UI Specialist — Emerging Leader",
      period: "Mar 2016 — Mar 2020",
      url: "https://www.ssga.com",
      bullets: [
        "Delivered trading and risk dashboards using Angular and React, supporting real-time decision-making for financial stakeholders.",
        "Led modernisation of legacy applications, introducing reusable modules and improving performance, scalability and maintainability.",
        "Coordinated with business analysts and product owners to align technical delivery with compliance and operational requirements.",
      ],
    },
    {
      id: "mphasis",
      company: "Mphasis · Abbott Labs",
      role: "Web Developer",
      period: "Jan 2014 — Jan 2016",
      url: "https://www.mphasis.com",
      bullets: [
        "Developed healthcare dashboards and reporting applications for Abbott Laboratories, supporting laboratory and hospital workflows.",
        "Migrated Oracle Forms into modern, secure Web UIs — improving usability for clinical and operational staff.",
        "Exposure to healthcare interoperability concepts (HL7 standards, EHR / PM workflows).",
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
