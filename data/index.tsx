import {
  SiAngular,
  SiAstro,
  SiClaude,
  SiCloudflare,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiGit,
  SiGithub,
  SiHono,
  SiJenkins,
  SiMongodb,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiReactrouter,
  SiRedis,
  SiRender,
  SiSlack,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaAws, FaDigitalOcean, FaNodeJs } from "react-icons/fa6";
import {
  TbBrandCSharp,
  TbBrandJavascript,
  TbBrandPython,
  TbBrandReactNative,
} from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { RiFirebaseFill } from "react-icons/ri";
import { IPost, IProfile } from "@/types";
import { BriefcaseBusiness, Database } from "lucide-react";
import { ReactNode } from "react";

export interface IStack {
  label: string;
  icon: ReactNode;
  tags: string[];
}
export interface IStackGroup {
  name: string;
  items: IStack[];
}
const currentStack: IStackGroup[] = [
  {
    name: "Languages & Frameworks",
    items: [
      {
        label: "JavaScript",
        icon: <TbBrandJavascript />,
        tags: ["general"],
      },
      { label: "TypeScript", icon: <SiTypescript />, tags: ["general"] },
      { label: "C#", icon: <TbBrandCSharp />, tags: ["gtbank"] },
      {
        label: "Python",
        icon: <TbBrandPython />,
        tags: ["viuhealth", "pensehealth"],
      },
      {
        label: "React",
        icon: <SiReact />,
        tags: ["all", "gtbank", "mova", "mallyhealth", "origosoftware"],
      },
      {
        label: "Next.js",
        icon: <SiNextdotjs />,
        tags: ["mova", "mallyhealth"],
      },
      {
        label: "Angular",
        icon: <SiAngular />,
        tags: ["viuhealth", "pensehealth"],
      },
      { label: "Astro", icon: <SiAstro />, tags: [] },
      {
        label: "React Router",
        icon: <SiReactrouter />,
        tags: ["origosoftware"],
      },
      { label: "React Native", icon: <TbBrandReactNative />, tags: ["gtbank"] },
      { label: "Expo", icon: <SiExpo />, tags: ["gtbank"] },
      {
        label: "Tailwind CSS",
        icon: <SiTailwindcss />,
        tags: ["gtbank", "mova", "mallyhealth"],
      },
      {
        label: "Node.js",
        icon: <FaNodeJs />,
        tags: [
          "viuhealth",
          "pensehealth",
          "origosoftware",
          "mova",
          "mallyhealth",
        ],
      },
      {
        label: "Express",
        icon: <SiExpress />,
        tags: [
          "viuhealth",
          "pensehealth",
          "origosoftware",
          "mova",
          "mallyhealth",
        ],
      },
      {
        label: "MongoDB",
        icon: <SiMongodb />,
        tags: [
          "viuhealth",
          "pensehealth",
          "origosoftware",
          "mova",
          "mallyhealth",
        ],
      },
      {
        label: "Firebase",
        icon: <RiFirebaseFill />,
        tags: [
          "viuhealth",
          "pensehealth",
          "origosoftware",
          "mova",
          "mallyhealth",
        ],
      },
      { label: "Supabase", icon: <SiSupabase />, tags: [] },
      { label: "Hono", icon: <SiHono />, tags: ["pensehealth"] },
      { label: ".NET", icon: <SiDotnet />, tags: ["gtbank"] },
    ],
  },
  {
    name: "Tools & Others",
    items: [
      { label: "Git", icon: <SiGit />, tags: ["general"] },
      { label: "GitHub", icon: <SiGithub />, tags: ["general"] },
      {
        label: "Slack",
        icon: <SiSlack />,
        tags: ["mova", "mallyhealth", "viuhealth", "pensehealth"],
      },
      {
        label: "Redis",
        icon: <SiRedis />,
        tags: ["mova", "mallyhealth", "viuhealth", "pensehealth"],
      },
      {
        label: "Docker",
        icon: <SiDocker />,
        tags: ["origosoftware", "viuhealth", "pensehealth"],
      },
      { label: "AWS", icon: <FaAws />, tags: ["viuhealth", "pensehealth"] },
      { label: "Cloudflare", icon: <SiCloudflare />, tags: ["pensehealth"] },
      { label: "Claude", icon: <SiClaude />, tags: ["pensehealth"] },
      { label: "Dexie", icon: <Database size={16} />, tags: ["pensehealth"] },
      {
        label: "DigitalOcean",
        icon: <FaDigitalOcean />,
        tags: ["mova", "mallyhealth"],
      },
      { label: "Vercel", icon: <SiVercel />, tags: ["mova", "mallyhealth"] },
      { label: "Render", icon: <SiRender />, tags: ["mallyhealth"] },
      { label: "Jenkins", icon: <SiJenkins />, tags: ["origosoftware"] },
    ],
  },
];

const experience = [
  {
    company: "PenseHealth",
    role: "Senior Software Engineer",
    duration: "Apr 2025 - May 2026",
    description:
      "Responsible for two products. On PenseHealth Admin — the core product used by partner facilities and internal administrators — I developed new features and managed the platform: adding supported clinical trials, onboarding facilities and their patients in bulk, and turning those patient records into a per-facility knowledge base the trial matching algorithm runs against as a RAG pipeline to rule out ineligible patients, with AWS Knowledge Base for retrieval and Claude Sonnet for eligibility summarisation. On My PenseHealth — the client dashboard — participants enroll into trials, track their progress, manage their health records, and opt in for other trials when they aren't matched. Angular frontends against Node.js services, with the backend on Amazon EC2 and frontends built to S3 and distributed via CloudFront.",
    technologies: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Hono", icon: <SiHono /> },
      { label: "AWS", icon: <FaAws /> },
      { label: "Claude", icon: <SiClaude /> },
      { label: "Cloudflare", icon: <SiCloudflare /> },
    ],
  },
  {
    company: "Viuhealth",
    role: "Software Engineering Consultant",
    duration: "Aug 2023 - Jan 2025",
    description:
      "Collaborated with the team to restructure key applications for improved efficiency and scalability. Built internal component and icon libraries for reuse across projects. Contributed new features while supporting the mobile team with backend integration. Managed and maintained the company’s CI/CD pipeline.",
    technologies: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb /> },
      { label: "Firebase", icon: <RiFirebaseFill /> },
      { label: "AWS", icon: <FaAws /> },
    ],
  },
  {
    company: "GTBank Ghana",
    role: "Applications Developer",
    duration: "Mar 2022 - Aug 2023",
    description:
      "As a utility developer, I was responsible for developing and maintaining over six applications — ranging from internal tools that streamlined operations to customer-facing platforms that generated revenue for the bank.",
    technologies: [
      { label: "React", icon: <SiReact /> },
      { label: "React Native", icon: <TbBrandReactNative /> },
      { label: "Tailwind CSS", icon: <SiTailwindcss /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "C#", icon: <TbBrandCSharp /> },
      { label: ".NET", icon: <SiDotnet /> },
      { label: "Redis", icon: <SiRedis /> },
      { label: "Azure", icon: <VscAzure /> },
    ],
  },
  {
    company: "Origo Software",
    role: "Full Stack Developer",
    duration: "Aug 2021 - Feb 2022",
    description:
      "Collaborated with the team to develop and maintain the company’s dashboards and backend services, ensuring reliability and performance across core systems.",
    technologies: [
      { label: "React", icon: <SiReact /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb /> },
      { label: "Docker", icon: <SiDocker /> },
    ],
  },
];

const projects = [
  {
    company: "PenseHealth",
    title: "PenseHealth Admin",
    stack: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "AWS", icon: <FaAws /> },
      { label: "Claude", icon: <SiClaude /> },
    ],
    description:
      "The core PenseHealth product — used by partner facilities and internal administrators. Admins add a supported clinical trial, onboard a partner facility and its patients in bulk, and the facility's patient records become a knowledge base the clinical trial matching algorithm runs against as a RAG pipeline, automatically eliminating patients who aren't eligible to enroll or continue.",
    roles: [
      "Developed new features on PenseHealth Admin and managed the product day to day.",
      "Built the flows for adding supported clinical trials, onboarding partner facilities, and onboarding their patients in bulk.",
      "Built the bulk upload pipeline on S3 presigned URLs, with Dexie and IndexedDB for offline persistence so in-flight batches survive interrupted sessions.",
      "Worked on the AWS Knowledge Base setup that turns each facility's patient records into a retrievable knowledge base.",
      "Integrated Claude Sonnet to summarise eligibility from the retrieved records against each trial's criteria.",
      "Owned the performance of these processes end to end — keeping trial matching fast is what removes the manual screening burden from users.",
    ],
  },
  {
    company: "PenseHealth",
    title: "My PenseHealth",
    stack: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "AWS", icon: <FaAws /> },
    ],
    description:
      "The PenseHealth client dashboard — where people who want to take part in a clinical trial fill in their details and enroll, follow their progress through the trial, manage their health records, and opt in for other trials if they aren't accepted into the one they applied for.",
    roles: [
      "Owned development and management of My PenseHealth end to end.",
      "Built the self-service enrollment flow, allowing participants to fill in their details and join a trial directly.",
      "Implemented trial progress tracking so participants can follow where they are at every stage.",
      "Built health records management into the dashboard, giving participants one place for their medical information.",
      "Added an opt-in flow for other trials, so participants who weren't matched to their original trial stay in the funnel instead of hitting a dead end.",
      "Deployed the Node.js backend services to an Amazon EC2 instance, and built and pushed the frontend to S3 for distribution via CloudFront.",
    ],
  },
  {
    company: "Viuhealth",
    title: "Viuhealth WebApps",
    stack: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb /> },
      { label: "Firebase", icon: <RiFirebaseFill /> },
      { label: "AWS", icon: <FaAws /> },
    ],
    description:
      "A suite of web applications designed to support the management of patients with chronic conditions. This included a patient onboarding portal, an admin dashboard, a clinical trial site, and a sponsor portal.",
    roles: [
      "Consolidated all applications into a single monorepo to improve development efficiency and reduce maintenance overhead.",
      "Configured CI/CD pipelines to automate builds and deployments, with workflows triggered by changes within each application's folder.",
      "Developed a shared components and icon library to establish a consistent design system across all applications.",
      "Conducted code reviews to maintain code quality, enforce standards, and ensure consistency across the team.",
      "Acted as the development team representative in weekly product meetings, providing updates on application status and aligning on roadmap priorities.",
    ],
  },
  {
    company: "Viuhealth",
    title: "TrialViu",
    stack: [
      { label: "Angular", icon: <SiAngular /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb /> },
      { label: "AWS", icon: <FaAws /> },
    ],
    description:
      "TrialViu is a HIPAA-compliant platform powered by Viuhealth and plays a critical role in connecting people living with autoimmune conditions to relevant clinical trials.",
    roles: [
      "Architected and developed the entire TrialViu platform, including a patient onboarding portal, sponsor portal, clinical trial site member portal, and admin dashboard.",
      "Reused and extended components from the existing ViuHealth WebApps monorepo to maintain consistency and speed up development.",
      "Configured CI/CD pipelines to automate builds and deployments of the backend services to an AWS EC2 instance.",
      "Integrated the platform with ViuHealth's backend services to ensure seamless data flow and functionality.",
      "Digitized the clinical trial workflow for sites, enabling patients to participate more efficiently.",
      "Implemented performance dashboards for sponsors to monitor site metrics and trial progress.",
    ],
  },

  {
    company: "Viuhealth",
    title: "Clinical Trial Matching Algorithm (MAE)",
    stack: [
      { label: "Python", icon: <SiPython /> },
      { label: "AWS", icon: <FaAws /> },
      { label: "Node.js", icon: <FaNodeJs /> },
      { label: "Docker", icon: <SiDocker /> },
    ],
    description:
      "The team at Viuhealth collaborated with LOKA, to build an extraction and matching algorithm, which leveraged the power of LLMs to automatically assess the likelihood of a specific patient being accepted to a clinical trial based on the trial's eligibility criteria.",
    roles: [
      "Contributed to the setup and maintenance of the algorithm on the ViuHealth AWS account.",
      "Made pull requests to the shared codebase while enforcing clear and consistent commit standards.",
      "Built backend endpoints to enable the algorithm's interaction with ViuHealth's services.",
      "Implemented a CI/CD pipeline to automate deployment for manual algorithm runs.",
      "Set up and deployed the algorithm in the production environment.",
      "Integrated the algorithm into the frontend application, enabling it to be triggered directly from the UI.",
    ],
  },
  {
    company: "GTBank Ghana",
    title: "Myghpay Tickets Infrastructure",
    stack: [
      { label: "React", icon: <SiReact /> },
      { label: "ASP.NET", icon: <SiDotnet /> },
    ],
    description:
      "An events ecosystem that enables organizers to create and manage events, while end users can pay through a client-facing web application, embeddable widget, or USSD long code. It also includes an internal administrative portal for managing event organizers.",
    roles: [
      "Independently designed and implemented the entire frontend and backend infrastructure.",
      "Built a client-facing web application for browsing and purchasing event tickets.",
      "Developed an embeddable payment widget for event organizers to embed in their websites for seamless event checkout experiences.",
      "Integrated USSD support for event ticket payments via long codes.",
      "Created an internal administrative portal for managing event organizers.",
    ],
  },

  {
    company: "GTBank Ghana",
    title: "Myghpay Mobile App",
    stack: [
      { label: "React Native", icon: <TbBrandReactNative /> },
      { label: "Expo", icon: <SiExpo /> },
    ],
    description:
      "Myghpay is the safest and most robust online payment and collections platform designed to enable individuals, businesses and institutions to make or receive payments online, from the comfort of their homes, offices and on-the-go.",
    roles: [
      "Integrated the Ghana Revenue Authority's E-Levy service into the mobile application.",
      "Redesigned the payment flow to enhance transparency for customers.",
      "Implemented quick payment features, allowing users to purchase airtime and send mobile money instantly.",
    ],
  },
  {
    company: "GTBank Ghana",
    title: "Paperless Banking",
    stack: [
      { label: "React Native", icon: <TbBrandReactNative /> },
      { label: "Expo", icon: <SiExpo /> },
    ],
    description:
      "Paperless Banking is a customer-centric initiative that provides safe, secure, and swift transactions. This initiative involves using state-of-the-art user-friendly computers in their branches to facilitate various services such as money transfers, account management, and more, all available at the click of a button.",
    roles: [
      "Collaborated on the design and development of a frontend web application for customers to perform banking transactions.",
      "Contributed to the development of a backend application to store and support processing of customer requests by banking officers.",
      "Helped build a frontend application for banking officers to manage and process transactions.",
      "Integrated the customer-facing application with Wacom signature pads to capture digital signatures.",
      "Worked on a frontend application for internal auditors to review transactions and access banking analytics.",
    ],
  },
  {
    company: "GTBank Ghana",
    title: "Internet Banking Self Onboarding",
    stack: [
      { label: "React", icon: <SiReact /> },
      { label: "C#", icon: <TbBrandCSharp /> },
      { label: ".NET", icon: <SiDotnet /> },
    ],
    description:
      "The Internet Banking Self Onboarding is an application that allows customers to onboard to the bank's internet banking service by themselves.",
    roles: [
      "Designed and developed the entire application from scratch, both the frontend and backend.",
      "Integrated with the core banking system to validate customer details before completing the onboarding process.",
    ],
  },
  {
    company: "GTBank Ghana",
    title: "Myghpay Checkout",
    stack: [
      { label: "React", icon: <SiReact /> },
      { label: "C#", icon: <TbBrandCSharp /> },
      { label: ".NET", icon: <SiDotnet /> },
    ],
    description:
      "Myghpay Checkout is a payment gateway for merchants to accept payments from their customers.",
    roles: [
      "Designed and developed a customer checkout interface for the checkout API.",
      "Implemented payment status polling to update the customer on the status of their payment.",
      "Collaborated with the team to build the checkout API.",
    ],
  },
];

export interface IRole {
  title: string;
  /** Omitted where the dates aren't confirmed. */
  duration?: string;
  summary: string;
  highlights: string[];
}

/** Keyed by profile handle — drives the Role tab on each company page. */
const roles: Record<string, IRole> = {
  pensehealth: {
    title: "Senior Software Engineer",
    duration: "Apr 2025 — May 2026",
    summary:
      "Two products on PenseHealth's clinical trial enrollment platform: the admin platform partner facilities and internal staff run enrollment in, and the participant-facing dashboard.",
    highlights: [
      "Owned PenseHealth Admin, the core product — adding supported clinical trials, onboarding partner facilities, and onboarding their patient populations in bulk.",
      "Built the RAG eligibility pipeline: a per-facility knowledge base on AWS Knowledge Base, with Claude Sonnet summarising eligibility against trial criteria to screen out ineligible patients automatically.",
      "Engineered bulk patient onboarding on S3 presigned URLs with Dexie and IndexedDB offline persistence, supporting hundreds of records per batch without failed or restarted transfers.",
      "Owned performance of the matching and onboarding path — the product's value to facility staff is measured directly in screening time removed.",
      "Developed and managed My PenseHealth, the participant dashboard for enrollment, progress tracking, health records, and re-matching into other trials.",
    ],
  },
  viuhealth: {
    title: "Software Engineering Consultant",
    duration: "Aug 2023 — Jan 2025",
    summary:
      "Restructured and scaled ViuHealth's autoimmune care platform, then took on backend ownership after a colleague left the team.",
    highlights: [
      "Consolidated three separate Angular applications into a single monorepo, simplifying dependency management and the development workflow.",
      "Configured per-project CI/CD with GitHub Actions, deploying each project independently to its own S3 bucket on pushes to that project's folder.",
      "Built shared component and icon libraries, establishing a consistent design system across every application.",
      "Architected and developed TrialViu end to end — a HIPAA-compliant platform with a patient onboarding portal, sponsor portal, site member portal and admin dashboard.",
      "Took on backend development after a colleague left, and led the migration from Bull and Redis queues to Agenda.js for a better fit with the MongoDB infrastructure.",
      "Contributed to the LOKA collaboration on an LLM-powered clinical trial matching algorithm, building its backend endpoints, deployment pipeline and frontend integration.",
      "Represented the development team in weekly product meetings, and ran code reviews to hold standards across the team.",
    ],
  },
  gtbank: {
    title: "Applications Developer",
    duration: "Mar 2022 — Aug 2023",
    summary:
      "Utility developer responsible for over six applications, from internal tools that streamlined bank operations to customer-facing platforms that generated revenue.",
    highlights: [
      "Independently designed and built the Myghpay Tickets ecosystem end to end — a client-facing web app, an embeddable payment widget, USSD long-code payments, and an admin portal for event organisers.",
      "Designed and developed Internet Banking Self Onboarding from scratch, frontend and backend, integrating with the bank's core banking system to validate customers and remove the need for a branch visit.",
      "Integrated the Ghana Revenue Authority's E-Levy service into the Myghpay mobile app, and added quick payments for airtime and mobile money.",
      "Built the Myghpay Checkout customer interface with payment status polling, and contributed to the checkout API.",
      "Worked across the Paperless Banking suite — customer and banking-officer frontends, backend request processing, Wacom signature pad integration, and an auditor analytics application.",
    ],
  },
  mova: {
    title: "Senior Fullstack Engineer",
    summary:
      "On-demand moving and delivery platform. Built the admin portal and the backend systems behind it.",
    highlights: [
      "Designed and developed the entire Admin Dashboard from the ground up, covering CRUD across platform operations, bulk notification broadcasting, and real-time analytics.",
      "Built all admin APIs powering the dashboard.",
      "Designed and implemented the delayed ride scheduling system, which drove 80% of the company's revenue.",
      "Enhanced WebSocket communication for smoother real-time interactions between users and drivers.",
      "Implemented queue-based alerts with Bull, notifying admins at every stage of the ride ordering process.",
      "Led QA ahead of launch, contributing to over 500 users in the first month.",
    ],
  },
  mallyhealth: {
    title: "Senior Fullstack Engineer",
    summary:
      "Care management platform. Architected the backend and built every dashboard screen across three user roles.",
    highlights: [
      "Designed and architected the entire backend system, taking technical decisions that reduced project costs by 90%.",
      "Built every dashboard screen from scratch for patients, care members and specialists, and integrated them with the backend APIs.",
      "Integrated the platform's core services — notifications, chat, email, background queues and Google Calendar events.",
      "Set up CI/CD to a DigitalOcean droplet, with SSL via Certbot and NGINX on a secured custom domain.",
      "Implemented daily API key rotation to harden the API against unauthorized access.",
      "Integrated Paystack for subscription and service billing.",
    ],
  },
  origosoftware: {
    title: "Full Stack Developer",
    duration: "Aug 2021 — Feb 2022",
    summary:
      "Two products — one in logistics, one in healthcare — with closely mirrored roles across both.",
    highlights: [
      "Built CRUD pages for all core entities across both products, and integrated each with its API endpoints.",
      "Contributed to the company's dashboards and backend services, keeping core systems reliable.",
      "Set coding standards for readability and maintainability, and reviewed teammates' code daily.",
      "Attended daily stand-ups for ticket sharing and coordination across the team.",
    ],
  },
};

export interface ISideProject {
  name: string;
  /** Eyebrow line — what kind of thing this is, not a job title. */
  kind: string;
  /** Optional, shown after the kind. */
  period?: string;
  description: string;
  link?: string;
}

// TODO: descriptions for Suufii, HealthTech Ghana and Emmoa are placeholders.
const sideProjects: ISideProject[] = [
  {
    name: "Suufii Ecosystem",
    kind: "Building",
    description: "Ruuh and the rest of the Suufii ecosystem",
  },
  {
    name: "Mova",
    kind: "Product",
    period: "2025 – 2026",
    description: "On-demand moving and delivery platform",
    link: "https://www.movanow.co/",
  },
  {
    name: "Mally Health",
    kind: "Product",
    period: "2025 – 2026",
    description: "Care management platform",
    link: "https://www.mallyhealth.com/",
  },
  {
    name: "HealthTech Ghana",
    kind: "Community",
    description: "Health technology work in Ghana",
  },
  {
    name: "Emmoa Foundation",
    kind: "Non-profit",
    description: "Foundation work",
  },
];

const tempProfile: IProfile = {
  name: "Issah Muniru",
  coverGradient:"",
  handle: "ningen_dewa_nai",
  avatarUrl: "/images/issah.jpg",
  description:
    "A Fullstack Applications Developer with 7 years of experience building healthcare and banking products — recently at PenseHealth.",
  infoOrLink: [
    {
      icon: <BriefcaseBusiness size={18} />,
      label: "Applications Developer",
    },
  ],
  stats: [
    { value: 7, label: "Years of Experience" },
    { value: 4, label: "Companies" },
  ],
  tabs: ["all", "projects", "stack"],
};

const tempPost: IPost = {
  id: "3",
  content:
    "Designed and developed a customer checkout interface for the checkout API.",
  profile: tempProfile,
  pinned: true,
};

export { currentStack, experience, projects, roles, sideProjects, tempPost };
