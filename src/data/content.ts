export const profile = {
  name: "Joshua Mendoza",
  role: "Software QA Engineer",
  location: "Rizal, Philippines",
  status: "Available for opportunities",
  email: "joshua.mendoza0824@gmail.com",
  phone: "+63 969 469 1687",
  phoneHref: "tel:+639694691687",
  linkedin: "https://www.linkedin.com/in/joshua-mendoza-softwareqaengineer",
  resume: "/Joshua-Mendoza-QA-CV.pdf",
  resumeName: "Joshua Mendoza QA CV.pdf",
  tagline: "I don't just find bugs.",
  headline: "I help prevent defects from ever reaching your users.",
  summary:
    "Software QA Engineer with over 4 years of experience ensuring release quality across fintech, enterprise, and mobile platforms.",
};

export const nav = [
  { id: "intro", label: "Intro" },
  { id: "toolkit", label: "Toolkit" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Domains" },
  { id: "automation", label: "Automation" },
  { id: "philosophy", label: "Philosophy" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  {
    title: "Automation",
    index: "01",
    items: ["Playwright", "TypeScript", "JavaScript", "Robot Framework", "Selenium WebDriver", "Java", "Regression testing"],
  },
  {
    title: "Manual testing",
    index: "02",
    items: ["Test planning", "Defect reporting", "SIT & UAT", "Mobile & web testing", "API testing", "Cross-platform testing"],
  },
  {
    title: "Tools & platforms",
    index: "03",
    items: ["Postman", "SQL", "ClickUp", "Git", "VS Code / Eclipse", "Agile / Scrum"],
  },
];

export const experience = [
  {
    company: "TraxionTech",
    role: "Software QA Engineer",
    period: "Mar 2024 — Present",
    points: [
      "Designed and executed 100+ test cases per release for web and mobile applications.",
      "Built and maintained automation with Playwright and TypeScript, alongside Robot Framework.",
      "Designed end-to-end and regression tests for digital banking platforms.",
      "Worked with developers and stakeholders in Agile sprints.",
      "Mentored junior testers and helped improve QA processes.",
    ],
    badges: ["Rising Star – Outstanding Newcomer · 2025", "Innovation and Improvement Award · 2026"],
  },
  {
    company: "Stratpoint Technologies",
    role: "Software QA Engineer (UAT)",
    period: "Jun 2022 — Oct 2023",
    points: [
      "Executed functional and user acceptance testing.",
      "Wrote and maintained test cases from requirements.",
      "Logged and tracked defects with clear documentation.",
      "Performed regression testing to protect system stability.",
    ],
    badges: [] as string[],
  },
];

export const domains = [
  {
    index: "01",
    title: "Fintech & digital banking",
    summary: "Payment gateways, cooperative and rural banking platforms, and a savings and loan mobile app.",
    focus: ["Payment gateway flows", "Regression & functional testing", "Authentication", "Financial data accuracy", "Weak-network reliability", "Privacy compliance"],
  },
  {
    index: "02",
    title: "E-wallets & payments",
    summary: "Wallet and micro-transaction apps, validated end to end and across user roles.",
    focus: ["Micro-transaction flows", "API integrations", "High-volume edge cases", "User-role validation", "Defect reporting"],
  },
  {
    index: "03",
    title: "Web & enterprise",
    summary: "Recruitment and talent management platforms, tested through UAT and functional testing.",
    focus: ["User acceptance testing", "Recruitment workflows", "Application tracking", "Data validation", "UX consistency"],
  },
];

// Client and product names are left out for confidentiality.
export type CaseStudy = {
  slug: string;
  name: string;
  index: string;
  company: string;
  domain: string;
  summary: string;
  role: string;
  outcome: string;
  tags: string[];
  focus: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "payment-gateway",
    name: "Payment gateway",
    index: "01",
    company: "TraxionTech",
    domain: "Fintech / Web",
    summary: "End-to-end automation for payment gateway flows.",
    role: "Automated the end-to-end payment gateway flows and brought down regression cycle time.",
    outcome: "Cut regression cycle time by 40% and caught critical transaction bugs before production.",
    tags: ["Fintech", "Automation", "Web"],
    focus: ["Payment gateway flows", "End-to-end automation", "Regression cycle time"],
  },
  {
    slug: "digital-banking",
    name: "Digital banking",
    index: "02",
    company: "TraxionTech",
    domain: "Fintech / Web / Mobile",
    summary: "Full regression and functional coverage for a cooperative digital banking platform.",
    role: "Delivered full regression and functional coverage for the platform ahead of launch.",
    outcome: "Reported zero critical defects at launch.",
    tags: ["Fintech", "Web", "Mobile"],
    focus: ["Regression testing", "Functional testing", "Digital banking"],
  },
  {
    slug: "e-wallet",
    name: "E-wallet",
    index: "03",
    company: "TraxionTech",
    domain: "Fintech / E-wallet",
    summary: "Validated micro-transaction flows and API integrations.",
    role: "Validated micro-transaction flows and API integrations, using Postman for API checks.",
    outcome: "Found and resolved edge-case failures in high-volume scenarios.",
    tags: ["Fintech", "API Testing", "Postman"],
    focus: ["Micro-transaction flows", "API integrations", "High-volume edge cases"],
  },
  {
    slug: "super-app",
    name: "Super app",
    index: "04",
    company: "TraxionTech",
    domain: "Mobile / UAT",
    summary: "Cross-platform mobile testing for a multi-service app.",
    role: "Ran cross-platform mobile testing and set up the structured UAT process.",
    outcome: "Set up a structured UAT process that significantly reduced post-release defects.",
    tags: ["Mobile", "UAT", "Regression"],
    focus: ["Cross-platform mobile testing", "Structured UAT process", "Regression"],
  },
];

export const stats = [
  { value: "4+", label: "Years in QA" },
  { value: String(domains.length), label: "Domains tested" },
  { value: "2", label: "Companies" },
  { value: "2", label: "Awards" },
];

export const philosophy = [
  {
    title: "Prevent, don't just detect",
    body: "The goal is to stop defects from reaching users, not only to find them after the fact.",
  },
  {
    title: "Document with clarity",
    body: "Defects are logged and tracked with clear documentation so developers can act on them quickly.",
  },
  {
    title: "Protect stability",
    body: "Regression testing keeps every release from breaking what already works.",
  },
  {
    title: "Quality is a team sport",
    body: "Working with developers and stakeholders in Agile sprints, and mentoring junior testers, raises the bar for everyone.",
  },
];

export const awards = [
  { year: "2026", title: "Innovation and Improvement Award", org: "TraxionTech" },
  { year: "2025", title: "Rising Star – Outstanding Newcomer", org: "TraxionTech" },
];

export const certifications = [
  {
    year: "2026",
    title: "Playwright JS/TS Automation Testing from Scratch & Framework",
    issuer: "Udemy · Rahul Shetty Academy",
    detail: "28.5 hours",
    url: "https://www.udemy.com/certificate/UC-8f32b724-eb9b-47d4-b3f2-824e715dcf57/",
    image: "/playwright-certificate.png",
    imageAlt: "Udemy certificate of completion for Joshua Mendoza: Playwright JS/TS Automation Testing from Scratch & Framework",
  },
];

export const aboutParagraphs = [
  "I'm Joshua Mendoza, a Software QA Engineer based in Rizal, Philippines, with over 4 years of experience ensuring release quality across fintech, enterprise, and mobile platforms.",
  "I started in UAT at Stratpoint Technologies, writing test cases from requirements and tracking defects. At TraxionTech I've grown into automation, writing end-to-end and regression tests with Playwright and TypeScript alongside Robot Framework, and mentoring junior testers.",
  "I keep building on that focus: in 2026 I completed Rahul Shetty Academy's Playwright JS/TS automation course on Udemy, and I practice what I learn in an open-source automation project.",
];

export const automationProjects = [
  {
    slug: "eventhub-automation",
    name: "EventHub Test Automation",
    summary:
      "An open-source test automation framework for EventHub, the practice web app from Rahul Shetty Academy, covering both the UI and the API.",
    stack: ["Playwright", "TypeScript", "GitHub Actions"],
    covers: ["UI tests", "API tests", "Page Object Model", "Data-driven tests", "Test reporting", "CI on GitHub Actions"],
    // Add the GitHub URL here once the repo is published; the button appears automatically.
    repo: "" as string,
  },
];
