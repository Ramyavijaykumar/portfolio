export const portfolioData = {
  identity: {
    name: "Ramyadevi Vijaykumar",
    firstName: "Ramyadevi",
    lastName: "Vijaykumar",
    title: "Senior Front-End Architect",
    subtitle: "UI Engineering Lead · UX-Focused Technical Leader",
    portfolioLabel: "Product Design & UI Engineering Portfolio",
    years: "10+",
    location: "Bangalore, India",
    email: "ramyasumi05@gmail.com",
    phone: "+91 8610460410",
    linkedin: "https://www.linkedin.com/in/RamyadeviVijaykumar",
    github: "https://github.com/Ramyavijaykumar",
    resumeFile: "/Ramyadevi_Vijaykumar_Resume.pdf",
  },
  chips: [
    "10+ Years Experience",
    "React / Angular",
    "Enterprise Applications",
    "Dashboard Design",
    "Design Systems",
    "Technical Leadership",
  ],
  about: {
    overline: "About",
    headline: "Architecting clarity into <em>complex</em> enterprise systems.",
    body: [
      "I am a Front-End Architecture and Engineering Leader with over 10 years of experience building enterprise applications, dashboards, workflow solutions, and scalable UI platforms.",
      "Throughout my career, I have worked closely with product teams, designers, and stakeholders to improve user experiences while delivering robust technical solutions — bringing both an architect's rigour and a designer's eye to high-stakes products.",
      "From healthcare interoperability and trading dashboards to real-time messaging at scale, my craft sits at the intersection of UI engineering, design thinking, and technical leadership.",
    ],
    facts: [
      { label: "Years Practising", value: "10+" },
      { label: "Industries", value: "FinTech · HealthTech · Fleet" },
      { label: "Education", value: "MSc, Coventry (Distinction)" },
      { label: "Based In", value: "Bangalore, India" },
    ],
  },
  caseStudies: [
    {
      id: "solera",
      number: "01",
      client: "Solera",
      title: "Intelligence Center Dashboard",
      tagline: "Enterprise analytics for fleet operations leadership.",
      role: "Lead Engineer — Frontend & UI Architecture",
      year: "2023 — Present",
      stack: ["React", "TypeScript", "Looker", "Tailwind", "Design Tokens"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGFzaGJvYXJkJTIwYWJzdHJhY3QlMjB1aXxlbnwwfHx8fDE3ODA3NzEzMjB8MA&ixlib=rb-4.1.0&q=85",
      problem: {
        title: "Enterprise Analytics Dashboard",
        challenge:
          "Operations, managers and executives juggled multiple data sources, complex reporting flows and poor visibility into KPIs across fleet and compliance systems.",
        users: ["Operations teams", "Managers", "Executives"],
      },
      approach: [
        "Requirements Gathering",
        "Information Architecture",
        "Dashboard Layout",
        "Reusable Components",
        "Development",
        "Feedback & Iteration",
      ],
      approachNarrative:
        "I led the team through a structured loop — interrogating KPIs with stakeholders, drawing tight information hierarchies, then translating those hierarchies into a reusable dashboard kit. Every chart, filter and table earned its place by mapping to a real decision a user had to make.",
      solution: [
        "Modular filter system with persisted segments and quick-pivots",
        "Charts and tables sharing a single data-source abstraction",
        "Drill-down from KPI tile → detail view → exportable record",
        "Looker dashboards embedded into the Intelligence Center for executive reporting",
      ],
      impact: [
        "Reduced navigation complexity across reporting screens",
        "Improved reporting visibility for executive stakeholders",
        "Reusable dashboard components adopted by adjacent teams",
        "Faster, more confident operational decision-making",
      ],
    },
    {
      id: "messaging",
      number: "02",
      client: "Solera · Internal Platform",
      title: "Enhanced Messaging Chat Application",
      tagline: "Real-time communication for internal operations at scale.",
      role: "Lead Engineer — Frontend",
      year: "2024",
      stack: ["React", "WebSocket", "Redux", "Node.js", "REST APIs"],
      image:
        "https://images.pexels.com/photos/27141317/pexels-photo-27141317.jpeg",
      problem: {
        title: "Real-time communication platform",
        challenge:
          "Internal teams and operations staff needed reliable, traceable communication — but the legacy flow struggled with message tracking, notification noise and scalability under load.",
        users: ["Internal teams", "Operations staff"],
      },
      approach: [
        "User Journey Mapping",
        "Notification Hierarchy",
        "Search Usability",
        "Message Grouping",
        "Real-time Architecture",
        "Error & Empty States",
      ],
      approachNarrative:
        "This was UX work — even though no one called it that. I mapped real workflows where a single missed message could escalate. We engineered the conversation list, search and notification hierarchy as a single, calm system, not a feature list.",
      solution: [
        "Threaded chat layout with calm read/unread visual rhythm",
        "Smart notification grouping, with priority surfaces",
        "Resilient real-time updates with optimistic UI",
        "Clear error handling and recovery surfaces for ops teams",
      ],
      impact: [
        "Faster operational response times across internal teams",
        "Notification volume tamed without losing critical signals",
        "Reusable real-time patterns adopted by other product squads",
      ],
    },
    {
      id: "trading",
      number: "03",
      client: "State Street Global Advisors",
      title: "Trading & Risk Dashboards",
      tagline: "Information-dense workstations for traders and analysts.",
      role: "UI Specialist — Emerging Leader",
      year: "2016 — 2020",
      stack: ["Angular", "React", "Redux", "RxJS", "Real-time Streams"],
      image:
        "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxtaW5pbWFsaXN0JTIwZGFzaGJvYXJkJTIwYWJzdHJhY3QlMjB1aXxlbnwwfHx8fDE3ODA3NzEzMjB8MA&ixlib=rb-4.1.0&q=85",
      problem: {
        title: "Large amounts of financial data",
        challenge:
          "Traders and analysts had to act on extremely dense, fast-moving data. The existing interface buckled under data density, real-time updates and performance demands.",
        users: ["Traders", "Analysts"],
      },
      approach: [
        "Domain Workshops with Traders",
        "Workflow Optimization",
        "Information Hierarchy",
        "Performance-First UI",
        "Reusable Trading Modules",
      ],
      approachNarrative:
        "I sat with traders, watched them work, and rebuilt the screen around the decisions they actually made. Reusable modules replaced bespoke pages — a quiet move that paid off in every release after.",
      solution: [
        "High-density tables with virtualised rendering and pinned summaries",
        "Real-time price and risk panels with deterministic refresh strategy",
        "Clear visual hierarchy separating exception data from baseline data",
        "Modernised legacy modules into a reusable trading component library",
      ],
      impact: [
        "Improved performance and scalability across trading screens",
        "Reusable modules accelerated downstream delivery",
        "Tighter alignment between UI and compliance / operational rules",
      ],
    },
  ],
  designSystems: {
    overline: "Section · 04",
    title: "Building Consistent User Experiences",
    intro:
      "Design systems are the quiet infrastructure behind every interface I've shipped. Even when the visual system originated with designers, my contribution has been to make it real — codified, accessible, scalable and adopted.",
    pillars: [
      {
        title: "Reusable Components",
        body: "Component libraries with token-driven theming, predictable APIs and documented usage patterns adopted across enterprise products.",
      },
      {
        title: "Common Patterns",
        body: "Layout, navigation, filtering and data visualisation patterns codified so every squad ships the same UX language without re-inventing it.",
      },
      {
        title: "Shared Styles",
        body: "Typography, spacing and colour systems expressed as tokens, wired into Tailwind and component primitives for consistency at scale.",
      },
      {
        title: "Accessibility",
        body: "Focus management, semantic structure and contrast baked in — not bolted on. Components that are accessible by default, not by exception.",
      },
      {
        title: "Responsive Design",
        body: "Layouts that scale gracefully across enterprise workstation, laptop and tablet — never a desktop-only afterthought.",
      },
    ],
  },
  leadership: {
    overline: "Section · 05",
    title: "Leading Cross-Functional Teams",
    intro:
      "Engineering leadership is, at its core, a translation craft — between product, design, architecture and engineering, between business intent and shipped reality.",
    columns: [
      {
        label: "Collaborate with",
        items: ["Product Managers", "Developers", "QA Engineers", "Architects", "UX Teams"],
      },
      {
        label: "Practices",
        items: [
          "Sprint planning & roadmap shaping",
          "Mentoring & technical 1:1s",
          "Architecture & code reviews",
          "Stakeholder & client communication",
          "Risk, escalation and conflict resolution",
        ],
      },
    ],
  },
  ai: {
    overline: "Section · 06",
    title: "AI & Automation",
    intro:
      "I build interfaces that respect the operator. AI and automation are most powerful when they disappear into a workflow — quietly removing friction, not adding noise.",
    points: [
      {
        title: "Automation Workflows",
        body: "Designed and shipped CI/CD automation, automated regression with Cypress and Selenium, and process-level automations that reduced release risk.",
      },
      {
        title: "Dashboard Automation",
        body: "KPI surfaces that update themselves: alerts, anomaly highlights and exception-first layouts that bring the user straight to what changed.",
      },
      {
        title: "AI-Assisted UX",
        body: "Exploring assistive UX patterns — suggestion surfaces, summarisation cards and natural-language filters — designed to augment, never replace, expert users.",
      },
      {
        title: "Productivity Lifts",
        body: "Composable templates, generation-aware components and developer ergonomics that compound across teams.",
      },
    ],
  },
  experience: [
    { company: "Solera", role: "Lead Engineer — Frontend & UI Architecture", period: "2023 — Present" },
    { company: "Accion Labs", role: "Principal Software Engineer", period: "2020 — 2023" },
    { company: "ING Australia · HCL", role: "Technical Leader", period: "2020" },
    { company: "State Street Global Advisors", role: "UI Specialist — Emerging Leader", period: "2016 — 2020" },
    { company: "Mphasis · Abbott Labs", role: "Web Developer", period: "2014 — 2016" },
    { company: "SPI Global", role: "Software Engineer", period: "2013" },
  ],
  closing: {
    overline: "Why GOC",
    headline: "A portfolio built for <em>scalable tools</em> and <em>operational</em> excellence.",
    body:
      "My background combines UI engineering, enterprise application design, technical leadership, dashboard development and user-focused problem solving. I am excited about opportunities to create scalable tools and automation solutions that improve operational efficiency and user experience.",
  },
};
