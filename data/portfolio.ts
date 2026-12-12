export type ProjectCategory =
  | "PLM"
  | "Software"
  | "AI"
  | "Product management";

export type Project = {
  title: string;
  category: ProjectCategory;
  relatedCategories?: ProjectCategory[];
  label: string;
  summary: string;
  technologies: string[];
  focus: string[];
  notes: string;
};

export const portfolio = {
  name: "Nishtha Monga",
  headline: "Computer Science Engineer | PLM & Technology Enthusiast",
  introduction:
    "Passionate about bridging technology, business processes and product innovation through practical engineering solutions, enterprise systems and effective project delivery.",
  education: {
    institution: "Chitkara University, Punjab",
    degree: "B.Tech in Computer Science and Engineering",
    dates: "2023–2027",
    cgpa: "8.16/10",
    specialization: "Product Lifecycle Management — Siemens Teamcenter",
  },
  contact: {
    email: "ADD_YOUR_EMAIL",
    linkedin: "ADD_LINKEDIN_URL",
    github: "ADD_GITHUB_URL",
    location: "Punjab, India",
  },
  experience: [
    {
      role: "UI Developer Intern",
      organization: "Dolchi",
      dates: "Oct 2025 – Nov 2025",
      detail:
        "Collaborated with engineering teams on a SaaS administration dashboard using Next.js. Integrated REST APIs, implemented role-based access control and refined usability through iterative Agile feedback.",
    },
    {
      role: "Software Engineer Intern",
      organization: "SDTN IT Solution Pvt. Ltd.",
      dates: "Jan 2025 – Jun 2025",
      detail:
        "Joined requirement discussions and sprint planning; developed, tested and integrated frontend and backend modules. Analyzed technical requirements, resolved software issues and supported application performance improvements.",
    },
    {
      role: "Open Source Contributor",
      organization: "GirlScript Summer of Code",
      dates: "Oct 2024 – Dec 2024",
      detail:
        "Collaborated with maintainers on feature enhancements and software issues, using Git and GitHub for version control, code reviews and distributed teamwork.",
    },
  ],
  projects: [
    {
      title: "Honda Hybrid Bike",
      category: "PLM",
      relatedCategories: ["Product management"],
      label: "New product development",
      summary:
        "A new product development project for a hybrid bike, modeled with Siemens Teamcenter.",
      technologies: ["Siemens Teamcenter", "Product lifecycle management"],
      focus: [
        "Product structure and BOM",
        "Teamcenter configuration areas to confirm",
      ],
      notes:
        "Add the verified lifecycle, business objects, BMIDE configuration, workflows and project outcomes. Confirm which configuration topics apply before publishing them as project deliverables.",
    },
    {
      title: "Automobile Variant-Based Component Management System",
      category: "PLM",
      relatedCategories: ["Product management"],
      label: "Variant management",
      summary:
        "A Teamcenter-focused system concept for organizing automobile components across product variants.",
      technologies: ["Siemens Teamcenter", "Variant-based component management"],
      focus: [
        "Variant and component structure",
        "Configuration rules to confirm",
      ],
      notes:
        "Add verified business objects, naming and ID rules, LOVs, GRM/deep-copy/display rules, BOM behavior and access controls that were implemented.",
    },
    {
      title: "AI-powered Teamcenter using MCP",
      category: "AI",
      label: "AI + enterprise PLM",
      summary:
        "An AI and Model Context Protocol concept connected to the Teamcenter domain.",
      technologies: ["AI", "Model Context Protocol", "Siemens Teamcenter"],
      focus: ["MCP integration", "Teamcenter use case to document"],
      notes:
        "Add the verified MCP server/client setup, tools or resources, user workflow, safeguards, implementation details and measured outcome.",
    },
    {
      title: "LogisticsFlow",
      category: "Product management",
      label: "Driver & operations management",
      summary:
        "A management case study defining requirements and a six-week implementation roadmap for a driver and operations management system.",
      technologies: ["Agile", "Project planning", "Business analysis"],
      focus: [
        "Receipt submissions, approvals and notifications",
        "Prioritization, dependencies and risk mitigation",
      ],
      notes:
        "The case study defines scope and functional features, then maps a six-week roadmap with delivery milestones. Add the source report or presentation if available.",
    },
    {
      title: "Talking Rabbitt AI",
      category: "AI",
      label: "Conversational AI integration",
      summary:
        "An AI-powered conversational application focused on functional requirements, user experience and API integration.",
      technologies: ["Python", "Streamlit", "REST APIs"],
      focus: ["Conversational application workflow", "Usability & product review"],
      notes:
        "Application workflows were evaluated to identify opportunities for usability and product improvements. Add the verified API, model and implementation details.",
    },
    {
      title: "Dolchi Admin Dashboard",
      category: "Software",
      label: "Admin dashboard",
      summary:
        "A SaaS administration dashboard developed with the engineering team during the Dolchi UI Developer internship.",
      technologies: ["Next.js", "REST APIs", "Role-based access control", "Agile"],
      focus: ["API integration", "Role-based access control"],
      notes:
        "Collaborated on the dashboard, integrated REST APIs, implemented role-based access control and incorporated feedback through iterative Agile development.",
    },
    {
      title: "Semewz",
      category: "Software",
      label: "E-commerce platform",
      summary:
        "An e-commerce platform project. Add the confirmed audience and product workflow.",
      technologies: ["Technologies to add"],
      focus: ["Commerce workflow to document"],
      notes:
        "Add verified features, implementation details, integrations and project outcomes.",
    },
    {
      title: "VisionOfSamm",
      category: "Software",
      label: "Project details to add",
      summary:
        "Project title supplied. Add a short, verified description before publishing.",
      technologies: ["Technologies to add"],
      focus: ["Project scope to confirm"],
      notes:
        "Add the problem statement, objectives, methodology, implementation and verified outcome.",
    },
    {
      title: "Foodlet",
      category: "Software",
      label: "Project details to add",
      summary:
        "Project title supplied. Add a short, verified description before publishing.",
      technologies: ["Technologies to add"],
      focus: ["Project scope to confirm"],
      notes:
        "Add the problem statement, objectives, methodology, implementation and verified outcome.",
    },
    {
      title: "Breasty",
      category: "Software",
      label: "Project details to add",
      summary:
        "Project title supplied. Add a short, verified description before publishing.",
      technologies: ["Technologies to add"],
      focus: ["Project scope to confirm"],
      notes:
        "Add the problem statement, objectives, methodology, implementation and verified outcome.",
    },
  ] satisfies Project[],
  skills: [
    {
      title: "Business & product",
      items: [
        "Requirement gathering",
        "Business analysis",
        "Product lifecycle management",
        "Project planning & coordination",
        "Technical documentation",
        "Process improvement",
      ],
    },
    {
      title: "PLM & delivery",
      items: [
        "Siemens Teamcenter",
        "BMIDE",
        "Agile & Scrum",
        "SDLC",
        "REST APIs & system integration",
      ],
    },
    {
      title: "Development & tools",
      items: [
        "Python",
        "SQL",
        "JavaScript",
        "Java",
        "C++",
        "React",
        "Next.js",
        "Node.js",
        "Streamlit",
        "MySQL",
        "MongoDB",
        "Git & GitHub",
        "Postman",
        "Docker",
      ],
    },
    {
      title: "Ways of working",
      items: [
        "Leadership",
        "Communication",
        "Analytical thinking",
        "Problem-solving",
        "Collaboration",
      ],
    },
  ],
  certifications: [
    {
      name: "Siemens Teamcenter training modules",
      issuer: "Siemens Teamcenter",
      detail: "Add exact module names, completion dates and certificate images.",
    },
    {
      name: "Postman API Fundamentals Student Expert",
      issuer: "University of Alberta · Coursera",
      detail: "Completed in 2024. Add the certificate image when available.",
    },
    {
      name: "Client Needs and Software Requirements",
      issuer: "Coursera",
      detail: "Add the verified completion date and certificate image.",
    },
    {
      name: "Software Processes and Agile Practices",
      issuer: "Coursera",
      detail: "Add the verified completion date and certificate image.",
    },
    {
      name: "Agile Planning for Software Products",
      issuer: "Coursera",
      detail: "Add the verified completion date and certificate image.",
    },
    {
      name: "Reviews and Metrics for Client Needs",
      issuer: "Coursera",
      detail: "Add the verified completion date and certificate image.",
    },
  ],
  leadership: [
    ["Marketing Team Head · Aug 2024–Present", "Google Club, Chitkara University"],
    ["Web Team Lead", "GDSC Chitkara"],
    ["Development Team Member", "ACM"],
    ["Media Team Member", "GeeksforGeeks"],
  ],
  publication: {
    title:
      "Approximate Solution for Non-Linear PDEs by Homotopy Perturbation Method",
    journal:
      "Journal of Mechanics of Continua and Mathematical Sciences",
    date: "August 2025",
    role: "First Author",
    link: "https://www.journalimcms.org/special_issue/approximate-solution-for-non-linear-partial-differential-equations-by-homotopy-perturbation-based-technique/",
  },
} as const;

export const projectFilters = [
  "All",
  "PLM",
  "Software",
  "AI",
  "Product management",
] as const;
