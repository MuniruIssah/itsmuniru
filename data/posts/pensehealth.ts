import { IPost } from "@/types";
import { profiles } from "../profiles";
import { replyFactory } from "@/utils/replyFactory";

const PENSE_PROFILE = profiles.filter(
  (item) => item.handle === "pensehealth"
)[0];

const penseAbout: IPost = {
  id: "pensehealth",
  tags: ["pensehealth"],
  profile: PENSE_PROFILE,
  content: `Pense Health simplifies clinical trial enrollment for sponsors, sites, and patients — streamlining referrals, accelerating timelines, and maximizing ROI with HIPAA-compliant tools.`,
  images: [
    {
      src: "/images/pensehealth-logo.png",
      alt: "PenseHealth",
      link: "https://www.pensehealth.com",
    },
  ],
  pinned: false,
};

export const penseAboutThread = [penseAbout];

const penseDashboard: IPost = {
  id: "pensehealth_my_dashboard",
  tags: ["pensehealth"],
  profile: PENSE_PROFILE,
  content: `🧪 My PenseHealth — the client dashboard.
  As Senior Software Engineer, I owned this product end to end: development, delivery and day-to-day management.
  In this thread I'll walk through what it does and what I was responsible for.
  (A thread 👇)`,
  pinned: false,
};

const dashboard_replies: { content: string; images?: string[] }[] = [
  {
    content: `🙋 What My PenseHealth is:

    A client-facing dashboard for people who want to take part in a clinical trial.
    A prospective participant fills in their details, joins a trial, and from then on the dashboard is where their whole trial journey lives.`,
  },
  {
    content: `📦 Core Features:

    - Self-service enrollment — participants fill in their details and join a trial
    - Trial progress tracking — participants follow where they are in the trial at every stage
    - Health records management — participants keep their medical information in one place
    - Trial opt-in — participants who weren't matched to a trial can opt in for other trials instead of hitting a dead end`,
  },
  {
    content: `🔁 Why the opt-in flow matters:

    Not everyone who applies gets accepted into the trial they applied for — eligibility criteria are strict.
    Rather than losing those participants, the dashboard lets them opt in for other trials, keeping them in the funnel and giving sponsors a warmer pool of candidates to draw from.`,
  },
  {
    content: `👨‍💻 My Role as Senior Software Engineer:

    - Owned development and management of My PenseHealth
    - Built the participant enrollment, progress tracking and health records experiences
    - Integrated the dashboard with the backend services powering trial matching and enrollment
    - Handled builds and releases for both the frontend and the backend services`,
  },
  {
    content: `☁️ Deployment Setup:

    - Backend: Node.js services hosted on an Amazon EC2 instance
    - Frontend: built and pushed to an Amazon S3 bucket, then distributed through CloudFront`,
  },
  {
    content: `Stack Used:

        - Languages, Markup, Styling: Javascript, Typescript, HTML, CSS, SCSS
        - Framework: Angular
        - Backend: NodeJS
        - Deployment & Collaboration: Git, Github, AWS EC2, AWS S3, AWS CloudFront`,
  },
];

const penseDashboardReplies = dashboard_replies.map((item, index) =>
  replyFactory(
    `pensehealth_dashboard_${index}`,
    penseDashboard,
    PENSE_PROFILE,
    item.content,
    ["pensehealth"],
    item.images
  )
);

export const penseDashboardThread = [...penseDashboardReplies, penseDashboard];

const penseAdmin: IPost = {
  id: "pensehealth_admin",
  tags: ["pensehealth"],
  profile: PENSE_PROFILE,
  content: `🏥 PenseHealth Admin — the core product.
  This is what PenseHealth's main clients (facilities) and internal administrators actually work in.
  I was responsible for developing new features and managing it.
  In this thread I'll walk through the workflow it runs, and the part I owned.
  (A thread 👇)`,
  images: [
    {
      src: "/images/pense-admin-participants.png",
      alt: "PenseHealth admin — participants referred to a site",
    },
  ],
  pinned: false,
};

const admin_replies: { content: string; images?: string[] }[] = [
  {
    content: `👥 Who uses it:

    - Partner facilities — PenseHealth's main clients
    - Internal administrators at PenseHealth

    Everything below is the workflow that runs between those two groups.`,
  },
  {
    content: `🧭 The workflow, end to end:

    1. An admin adds a supported clinical trial
    2. The admin onboards a partner facility
    3. The facility's patients are onboarded in bulk, for that trial
    4. Those patient records are turned into a knowledge base for the facility
    5. The clinical trial matching algorithm runs against that knowledge base as a RAG pipeline
    6. Patients who aren't eligible to enroll or continue are eliminated automatically`,
    images: ["/images/pense-admin-clinical-trials.png"],
  },
  {
    content: `🧠 Why the knowledge base matters:

    Turning a facility's patient records into a knowledge base is what makes the matching algorithm possible.
    Instead of a human reading every record against the trial's eligibility criteria, the algorithm retrieves against the facility's own data and rules out the patients who don't qualify — removing a huge amount of manual screening work for facility staff.`,
  },
  {
    content: `📤 Bulk onboarding & uploads:

    Patient onboarding happens in bulk, so the upload path had to hold up under large batches.
    Uploads go straight to S3 via presigned URLs, and Dexie on top of IndexedDB keeps the queue persisted offline — so an interrupted or resumed session doesn't lose an in-flight batch.`,
    images: ["/images/pense-admin-participant-details.png"],
  },
  {
    content: `🤖 The RAG setup:

    - AWS Knowledge Base backs the retrieval layer, built per facility from that facility's patient records
    - Claude Sonnet handles the summarisation of eligibility, turning the retrieved records and the trial's criteria into a clear eligibility read`,
  },
  {
    content: `👨‍💻 My Role as Senior Software Engineer:

    - Developed new features on PenseHealth Admin and managed the product day to day
    - Built the trial, facility and bulk patient onboarding flows
    - Built the upload pipeline on S3 presigned URLs with Dexie + IndexedDB for offline persistence
    - Worked on the knowledge base and RAG setup that powers trial matching
    - Owned making these processes run in relatively faster times — this was the core of the job, since the whole point of the product is taking screening work off facility staff`,
    images: [
      "/images/pense-admin-sponsor-dashboard.png",
      "/images/pense-admin-demographics.png",
    ],
  },
  {
    content: `Stack Used:

        - Languages, Markup, Styling: Javascript, Typescript, HTML, CSS, SCSS
        - Framework: Angular
        - Backend: NodeJS
        - Uploads & Offline Persistence: AWS S3 presigned URLs, Dexie, IndexedDB
        - Retrieval (RAG): AWS Knowledge Base
        - Eligibility Summarisation: Claude Sonnet
        - Deployment & Collaboration: Git, Github, AWS`,
  },
];

const penseAdminReplies = admin_replies.map((item, index) =>
  replyFactory(
    `pensehealth_admin_${index}`,
    penseAdmin,
    PENSE_PROFILE,
    item.content,
    ["pensehealth"],
    item.images
  )
);

export const penseAdminThread = [...penseAdminReplies, penseAdmin];
