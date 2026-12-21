export type ProjectCategory =
  | "AI & Agents"
  | "ML & Data"
  | "Cloud & Infra"
  | "Open Source";

export interface PortfolioLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ExperienceItem {
  org: string;
  shortOrg: string;
  role: string;
  period: string;
  location: string;
  context?: string;
  summary: string;
  highlights: { lead: string; body: string }[];
  people?: string[];
  tech?: string[];
  link?: PortfolioLink;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  statusTone: "live" | "progress" | "merged" | "shipped";
  description: string;
  bullets?: string[];
  tech: string[];
  links: PortfolioLink[];
  featured?: boolean;
  caseStudyHref?: string;
}

export const PROFILE = {
  name: "Arushdeep Singh",
  shortName: "Arush",
  rolesLine:
    "AI Engineer · AI Developer at ASIC · AI Engineering Intern at Bower Labs · AfterStrike (side project)",
  headline:
    "I build production AI, cloud and machine learning systems, and I like the problems where the hard part is working out the right question.",
  shortIntro:
    "Since March 2025 I’ve been an IT Cadet at ASIC, where I build AI and cloud systems that people across the organisation use, and report on them to the CTO and senior executives every week. I’m also a part-time AI Engineering Intern at Bower Labs, a Computing Science student at UTS majoring in AI and Data Analytics, and in my own time I built AfterStrike — a product that forecasts where lightning is likely to have started fires.",
  longerAbout: [
    "I read The Hitchhiker’s Guide to the Galaxy as a kid, and the idea that stuck with me was that the answer is useless if you don’t understand the question. That’s still how I work. Before building anything, I try to pin down what the people using it actually need, then build the simplest thing that does that well and test it properly.",
    "Most of my work sits where AI meets real systems: an AI coding platform rolling out to 120+ staff at a federal regulator, AI tools that answer from internal data, evaluation for an AI system that turns lab video into research records, and ML models trained on 16 years of lightning and weather data. I care about the parts that make AI usable in serious places, like security reviews, governance approval, evaluation and clear documentation.",
    "I graduate in June 2027.",
  ],
  location: "Sydney, NSW",
  contact: {
    email: "singh.arushdeep@gmail.com",
    linkedin: "https://linkedin.com/in/arushdeep-singh-59a9b2226",
    linkedinLabel: "linkedin.com/in/arushdeep-singh-59a9b2226",
    github: "https://github.com/ArushCreater",
    githubLabel: "github.com/ArushCreater",
    afterstrike: "https://afterstrike.com.au",
    afterstrikeLabel: "afterstrike.com.au",
    firebreak: "https://afterstrike.com.au/firebreak",
    firebreakLabel: "afterstrike.com.au/firebreak",
  },
};

export const HIGHLIGHTS = [
  {
    value: "120+",
    label: "staff on the ASIC AI coding platform I designed the backend for",
  },
  {
    value: "A$76k",
    label: "saved each year by automating AWS tagging at ASIC",
  },
  {
    value: "69–72%",
    label: "of lightning fires caught in the top tenth of AfterStrike’s flagged cells",
  },
  {
    value: "86.92",
    label: "WAM at UTS, Dean’s List 2026",
  },
];

export const QUICK_FACTS = [
  { label: "Based in", value: "Sydney, NSW" },
  {
    label: "Studying",
    value: "Bachelor of Computing Science (AI and Data Analytics), UTS, graduating June 2027",
  },
  {
    label: "Currently",
    value:
      "AI Developer, IT Cadet at ASIC; AI Engineering Intern at Bower Labs; AfterStrike (side project)",
  },
  {
    label: "Main language",
    value: "Python, with TypeScript and JavaScript for web work",
  },
  {
    label: "Clearance",
    value: "Australian Government Baseline security clearance",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: "Australian Securities and Investments Commission (ASIC)",
    shortOrg: "ASIC",
    role: "AI Developer, IT Cadet",
    period: "Mar 2025 – Present",
    location: "Sydney",
    context: "Cloud operations team · Through the UTS IDeA Industry Cadetship",
    summary:
      "ASIC is Australia’s corporate, markets and financial services regulator. I work in the cloud operations team, so alongside building new AI systems I help keep ASIC’s cloud running day to day.",
    highlights: [
      {
        lead: "Internal AI coding platform.",
        body: "Sole backend designer, end to end. A secure platform that gives staff AI coding help, with guardrails and access control, now rolling out to 120+ staff across engineering, data and other teams. I’m now securing the CI/CD pipeline for code the AI writes.",
      },
      {
        lead: "Security and AI governance approval.",
        body: "Wrote the architecture, data-flow and access documentation that took the platform through ASIC’s cyber security review, and prepared the material for its AI governance approval under the Australian Government’s policy for the responsible use of AI in government.",
      },
      {
        lead: "AI assistants over internal data.",
        body: "Building AI assistants that use MCP servers and RAG search to answer from ASIC’s internal data.",
      },
      {
        lead: "AI observability dashboard.",
        body: "Engineering an AI dashboard that shows metrics, logs and alerts from across ASIC’s systems in one view, also using MCP and RAG.",
      },
      {
        lead: "Internal developer platform.",
        body: "Standing up ephemeral development environments on Kubernetes, managed through a frontend.",
      },
      {
        lead: "Emergency SMS system.",
        body: "Built backend and integration components for ASIC’s emergency SMS system, which is in production and used to alert staff.",
      },
      {
        lead: "Cloud cost attribution.",
        body: "Automated AWS resource tagging, giving finance per-team cloud spend for the first time and saving about A$76,000 (US$50,000) a year.",
      },
      {
        lead: "Post-quantum encryption.",
        body: "Rolling out post-quantum TLS 1.3 encryption on AWS.",
      },
      {
        lead: "Cloud operations.",
        body: "Resolving production cloud incidents, with a focus on stopping repeat incidents.",
      },
    ],
    people: [
      "Present weekly to the CTO and other Senior Executive Leaders.",
      "Run AI demo sessions of the coding platform and AI assistants for key stakeholders.",
      "Completed four work-integrated learning subjects through ASIC projects, which let me finish my degree early.",
    ],
    tech: [
      "Python",
      "AWS",
      "Bedrock",
      "AgentCore",
      "Lambda",
      "API Gateway",
      "ECS",
      "EKS",
      "DynamoDB",
      "Amplify",
      "CloudWatch",
      "Azure AI Foundry",
      "Entra",
      "Terraform",
      "Puppet",
      "MCP",
      "Next.js",
      "SolarWinds",
      "Microsoft Sentinel",
    ],
  },
  {
    org: "Bower Labs",
    shortOrg: "Bower Labs",
    role: "AI Engineering Intern (via CSIRO Generation STEM), part-time",
    period: "Dec 2026 – Present",
    location: "Sydney",
    summary:
      "Bower Labs is a pre-seed startup building multimodal ambient intelligence for research labs. Its founders come from Microsoft, Atlassian and Google.",
    highlights: [
      {
        lead: "Agentic evaluations.",
        body: "Designing agentic evals and improvements for an AI lab partner that turns lab bench video into trustworthy research records.",
      },
      {
        lead: "Pilot lab features.",
        body: "Working on AI features used by pilot research labs, across the agent harness, evals and open-weight model trials.",
      },
      {
        lead: "Vision-language model testing.",
        body: "Evaluating vision-language models on consented lab footage: frame sampling, prompt design and output-schema design.",
      },
    ],
    tech: [
      "Python",
      "Google Cloud",
      "Vision-language models",
      "Open-weight LLMs",
      "Evals",
    ],
  },
  {
    org: "AfterStrike",
    shortOrg: "AfterStrike",
    role: "Side project",
    period: "2026 – Present",
    location: "afterstrike.com.au",
    summary:
      "Forecasting where lightning has started fires, before anyone sees smoke.",
    highlights: [
      {
        lead: "Firebreak launch.",
        body: "Built and launched Firebreak, live since October 2026, which gives fire agencies, forestry, power networks and insurers a 9:30 am list of where overnight lightning likely started fires.",
      },
      {
        lead: "End-to-end modeling.",
        body: "Trained all of the ML models myself across 6,957 lightning-caused fires and 16 years of ECMWF weather, WWLLN lightning and SILO dryness data.",
      },
    ],
    link: {
      label: "Read the case study",
      href: "/projects/afterstrike",
    },
  },
  {
    org: "Baaz Homes Australia",
    shortOrg: "Baaz Homes",
    role: "Operations Lead",
    period: "2026 – Present",
    location: "Sydney",
    context: "Family construction and property business",
    summary:
      "Keeping real-world construction schedules, suppliers and budgets moving alongside software engineering.",
    highlights: [
      {
        lead: "Concurrent builds.",
        body: "Run day-to-day operations across two concurrent residential builds.",
      },
      {
        lead: "Commercial execution.",
        body: "Handle trade scheduling, supplier procurement and project financials.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    slug: "afterstrike",
    title: "AfterStrike & Firebreak",
    tagline: "Forecasting where lightning has started fires, before anyone sees smoke.",
    category: "ML & Data",
    status: "Live since Oct 2026",
    statusTone: "live",
    description:
      "After a storm, fire agencies and network operators need to know which of thousands of overnight lightning strikes are most likely to have started a fire. Back-tested on unseen storms: 69–72% of lightning fires in NSW, Tasmania and WA fell in the top tenth of flagged cells (vs 29–54% standard rule of thumb), and 62% across 50,293 North American fires.",
    bullets: [
      "Firebreak — the console delivering a ranked 9:30 am watch list since October 2026",
      "Thunderhead — forecasts lightning up to four days ahead",
      "Ignition — ranks every cell struck overnight by ignition probability",
      "Sightings — watches flagged cells in Himawari-9 imagery (~3.4 hrs before NASA FIRMS)",
    ],
    tech: ["Python", "ML", "ECMWF", "WWLLN", "SILO", "Himawari-9"],
    links: [
      { label: "Case study", href: "/projects/afterstrike" },
      { label: "afterstrike.com.au", href: "https://afterstrike.com.au", external: true },
      {
        label: "Firebreak",
        href: "https://afterstrike.com.au/firebreak",
        external: true,
      },
    ],
    featured: true,
    caseStudyHref: "/projects/afterstrike",
  },
  {
    index: "02",
    slug: "abeyance",
    title: "Abeyance",
    tagline: "Human-in-the-loop governance for AI agents.",
    category: "AI & Agents",
    status: "Shipped",
    statusTone: "shipped",
    description:
      "Checks every tool call an AI agent makes against written rules, then allows it, holds it for approval in Slack, or blocks it. Every decision goes into a tamper-evident audit log. Agents connect through TypeScript and Python SDKs or an MCP proxy.",
    tech: ["TypeScript", "Python", "MCP", "Slack"],
    links: [
      {
        label: "abeyance-iota.vercel.app",
        href: "https://abeyance-iota.vercel.app",
        external: true,
      },
    ],
  },
  {
    index: "03",
    slug: "cue",
    title: "Cue",
    tagline: "An AI assistant that lives in iMessage group chats.",
    category: "AI & Agents",
    status: "Shipped",
    statusTone: "shipped",
    description:
      "Plans outings by vote, splits bills, tracks tasks and finds meeting times, all inside the group chat. Built with a companion app that complements the chat experience.",
    tech: ["AI Agents", "TypeScript", "Companion App"],
    links: [
      {
        label: "cue-orcin-seven.vercel.app",
        href: "https://cue-orcin-seven.vercel.app",
        external: true,
      },
    ],
  },
  {
    index: "04",
    slug: "aws-nx-plugin",
    title: "Open source contribution to AWS",
    tagline: "A long-requested feature, merged into AWS’s Nx plugin.",
    category: "Open Source",
    status: "Merged Aug 2026",
    statusTone: "merged",
    description:
      "Shipped a feature into awslabs/nx-plugin-for-aws in TypeScript, merged upstream in August 2026.",
    tech: ["TypeScript", "Nx", "AWS"],
    links: [
      {
        label: "PR #997 on GitHub",
        href: "https://github.com/awslabs/nx-plugin-for-aws/pull/997",
        external: true,
      },
    ],
  },
  {
    index: "05",
    slug: "home-lab",
    title: "Home lab and self-hosted GPU server",
    tagline: "Running big models and my own infrastructure at home.",
    category: "Cloud & Infra",
    status: "Running",
    statusTone: "live",
    description:
      "Ran a 24B-parameter language model on a 10 GB RTX 3080 using quantisation and CPU offload, alongside a Proxmox server running pfSense and Home Assistant, and a home camera monitoring system built with AWS Kinesis Video Streams and Amazon Rekognition.",
    tech: [
      "Proxmox",
      "pfSense",
      "Home Assistant",
      "Linux",
      "AWS Kinesis Video Streams",
      "Rekognition",
    ],
    links: [
      {
        label: "Read notes",
        href: "/blog/running-a-24b-llm-on-a-10gb-rtx-3080",
      },
    ],
  },
  {
    index: "06",
    slug: "drone-detection",
    title: "Drone detection research",
    tagline: "Do drone detectors still work on footage they weren’t trained on?",
    category: "ML & Data",
    status: "In progress",
    statusTone: "progress",
    description:
      "Designed a cross-dataset evaluation for drone detectors: an N×N matrix that trains on each dataset and tests on every other, a harmonised label schema, several model architecture families, and recall at a fixed false-positive rate as the main metric instead of mAP, because false alarms are what make a detector unusable in practice. The experiments are next.",
    tech: ["Computer Vision", "PyTorch", "Model Evaluation"],
    links: [
      {
        label: "Evaluation essay",
        href: "/blog/evaluating-ai-systems-where-false-alarms-matter",
      },
    ],
  },
  {
    index: "07",
    slug: "capstone-advisor",
    title: "Capstone Advisor",
    tagline: "Matching UTS students to the right capstone project.",
    category: "AI & Agents",
    status: "Pitched",
    statusTone: "shipped",
    description:
      "An AI tool that matches students to capstone projects, evaluated against hand-written test cases. Pitched to the UTS FEIT Engagement team.",
    tech: ["Python", "LLMs", "Evaluation"],
    links: [],
  },
  {
    index: "08",
    slug: "loan-default-prediction",
    title: "Loan-default prediction",
    tagline: "A full ML pipeline on real loan data.",
    category: "ML & Data",
    status: "0.806 AUC",
    statusTone: "shipped",
    description:
      "Built a LightGBM pipeline on a Kaggle loan dataset, from cleaning through feature engineering to validation, scoring 0.806 AUC. Done for Introduction to Data Analytics at UTS.",
    tech: ["Python", "LightGBM", "pandas", "scikit-learn"],
    links: [],
  },
];

export const AFTERSTRIKE_CASE_STUDY = {
  title: "AfterStrike & Firebreak",
  tagline: "Forecasting where lightning has started fires, before anyone sees smoke.",
  problem:
    "After a storm, fire agencies and network operators need to know which of thousands of overnight lightning strikes are most likely to have started a fire, so they know where to look first.",
  systems: [
    {
      index: "01",
      name: "Firebreak",
      role: "The console",
      status: "Live since Oct 2026",
      description:
        "Gives fire agencies, forestry, power networks and insurers a ranked 9:30 am list of where overnight lightning likely started fires.",
    },
    {
      index: "02",
      name: "Thunderhead",
      role: "Lightning forecast",
      status: "4-day horizon",
      description: "Forecasts lightning activity up to four days ahead.",
    },
    {
      index: "03",
      name: "Ignition",
      role: "Risk ranking",
      status: "Cell-level score",
      description:
        "Ranks every cell struck overnight by how likely it is to have started a fire.",
    },
    {
      index: "04",
      name: "Sightings",
      role: "Satellite watch",
      status: "~3.4 hrs earlier",
      description:
        "Watches flagged cells in Himawari-9 satellite imagery and typically spots new fires about 3.4 hours before NASA’s FIRMS satellite detections.",
    },
  ],
  data: "6,957 lightning-caused fires and 16 years of ECMWF weather, WWLLN lightning and SILO dryness data. I trained all of the models myself.",
  resultsSummary:
    "Back-tested on storms the models never saw: 69–72% of lightning fires in NSW, Tasmania and WA fell in the top tenth of flagged cells, against 29–54% for the standard rule of thumb. Across 50,293 North American fires, the figure was 62%.",
  bars: [
    {
      label: "AfterStrike (NSW, TAS, WA)",
      detail: "Lightning fires caught in the top 10% of flagged cells",
      min: 69,
      max: 72,
      display: "69–72%",
      accent: true,
    },
    {
      label: "Standard rule of thumb",
      detail: "Baseline comparison on the same unseen Australian storms",
      min: 29,
      max: 54,
      display: "29–54%",
      accent: false,
    },
    {
      label: "North America validation",
      detail: "Tested across 50,293 North American lightning fires",
      min: 62,
      max: 62,
      display: "62%",
      accent: true,
    },
  ],
};

export const EDUCATION = {
  institution: "University of Technology Sydney",
  degree: "Bachelor of Computing Science (AI and Data Analytics)",
  period: "Feb 2025 – Jun 2027",
  bullets: [
    "WAM 86.92, GPA 6.58 out of 7.0.",
    "Dean’s List 2026.",
    "IDeA Industry Cadetship, one of about 25 students selected each year across NSW, which placed me at ASIC.",
    "Finishing early by completing four work-integrated learning subjects through projects at ASIC.",
    "Featured as one of six students on the UTS IT program website and in UTS FEIT’s “Meet Our Students”.",
  ],
};

export const TOP_MARKS = [
  { subject: "Database Fundamentals", mark: "98", score: 98 },
  { subject: "Programming 1", mark: "96", score: 96 },
  { subject: "Programming 2", mark: "95", score: 95 },
  { subject: "Network Fundamentals", mark: "95", score: 95 },
  { subject: "Data Structures and Algorithms", mark: "92", score: 92 },
  { subject: "Data Visualisation and Visual Analytics", mark: "90+", score: 91 },
  { subject: "Introduction to Data Analytics", mark: "89", score: 89 },
  { subject: "Design, Data, and Decisions", mark: "89", score: 89 },
];

export const SKILLS = [
  {
    group: "Languages",
    items: "Python (main), TypeScript, JavaScript, SQL, Java, C++, Bash, HTML/CSS",
  },
  {
    group: "Machine learning",
    items:
      "PyTorch, scikit-learn, LightGBM, pandas, NumPy, computer vision, time-series data, feature engineering, model evaluation",
  },
  {
    group: "LLMs and agents",
    items:
      "LLM agents, MCP, RAG, evals, human-in-the-loop controls, structured outputs, open-weight models, quantisation",
  },
  {
    group: "AI platforms",
    items:
      "Amazon Bedrock and AgentCore, Azure AI Foundry, Copilot Studio, OpenRouter, Pinecone",
  },
  {
    group: "Cloud and infrastructure",
    items:
      "AWS (Lambda, API Gateway, ECS, EKS, S3, DynamoDB, Amplify, Kinesis, Rekognition), Azure, Google Cloud, Terraform, Puppet, Docker, Kubernetes, Linux, CI/CD",
  },
  {
    group: "Data and web",
    items:
      "Data visualisation, PostgreSQL, MySQL, DynamoDB, REST APIs, React, Next.js, app development",
  },
  {
    group: "Security",
    items:
      "Post-quantum cryptography, CI/CD pipeline security, responsible AI governance, security reviews, blockchain",
  },
  {
    group: "Operations",
    items:
      "Observability (CloudWatch, SolarWinds, Microsoft Sentinel), incident response, Proxmox, pfSense, Git",
  },
  {
    group: "Working with people",
    items:
      "Executive reporting, stakeholder demos, technical documentation, governance approvals",
  },
];

export const COMMUNITY = [
  {
    title: "Max Potential Leadership Program",
    year: "2023",
    description:
      "A 12-month coach-mentored program. I led the community project AI4Oceans, using AI to support ocean cleanup.",
  },
  {
    title: "Startup community",
    year: "Ongoing",
    description:
      "Attended around seven startup events, including many UNSW startup events and UTS Startups.",
  },
  {
    title: "UN Youth Australia",
    year: "High school",
    description: "Took part in UN Youth Australia programs during high school.",
  },
];
