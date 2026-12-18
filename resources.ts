import type { CategorySlug } from "./site";

export interface Resource {
  slug: string;
  title: string;
  category: CategorySlug;
  summary: string;
  level: "Beginner" | "Intermediate";
  duration: string;
}

/** The 24 resources of the Learning Hub — four per category. */
export const RESOURCES: Resource[] = [
  // Education
  {
    slug: "study-techniques",
    title: "Study Techniques",
    category: "education",
    summary:
      "Active recall, spaced repetition and practice testing — the three methods with the strongest evidence behind them, and how to combine them in one week.",
    level: "Beginner",
    duration: "9 min read",
  },
  {
    slug: "exam-preparation",
    title: "Exam Preparation",
    category: "education",
    summary:
      "A four-week countdown that turns a syllabus into a revision schedule, plus what to do in the final 48 hours before the paper.",
    level: "Beginner",
    duration: "11 min read",
  },
  {
    slug: "time-management-for-students",
    title: "Time Management for Students",
    category: "education",
    summary:
      "Block your week around energy, not obligation. A simple planning loop for deadlines that refuse to move.",
    level: "Beginner",
    duration: "8 min read",
  },
  {
    slug: "effective-note-taking",
    title: "Effective Note Taking",
    category: "education",
    summary:
      "Cornell notes, the two-minute summary and diagram method — so your notes are revised the moment you write them.",
    level: "Beginner",
    duration: "7 min read",
  },
  // Career
  {
    slug: "professional-cv-writing",
    title: "Professional CV Writing",
    category: "career",
    summary:
      "One page, measurable bullets, no photo. Build a CV that survives a six-second scan and an applicant tracking system.",
    level: "Beginner",
    duration: "12 min read",
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    category: "career",
    summary:
      "Prepare five stories, not fifty answers. A rehearsal method for common questions and the questions you should ask back.",
    level: "Beginner",
    duration: "10 min read",
  },
  {
    slug: "career-selection",
    title: "Career Selection",
    category: "career",
    summary:
      "Match skills, interest and demand instead of guessing. A short exercise for narrowing twenty options down to three.",
    level: "Beginner",
    duration: "9 min read",
  },
  {
    slug: "professional-communication",
    title: "Professional Communication",
    category: "career",
    summary:
      "Email structure, meeting etiquette and the follow-up that people remember — written for the first year at work.",
    level: "Intermediate",
    duration: "8 min read",
  },
  // Digital
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "digital",
    summary:
      "Hierarchy, spacing, type scale and colour contrast — the four rules that make anything you design look intentional.",
    level: "Beginner",
    duration: "13 min read",
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "digital",
    summary:
      "Start with semantic HTML and CSS you can reason about, then add JavaScript. A build order that avoids the usual detours.",
    level: "Beginner",
    duration: "15 min read",
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    category: "digital",
    summary:
      "Cut on motion, keep captions inside the safe area, and mix audio before you colour — a repeatable editing checklist.",
    level: "Beginner",
    duration: "10 min read",
  },
  {
    slug: "ai-tools",
    title: "AI Tools",
    category: "digital",
    summary:
      "Where AI genuinely saves students time, where it quietly costs them marks, and how to write a prompt that gives a usable draft.",
    level: "Intermediate",
    duration: "9 min read",
  },
  // Freelance
  {
    slug: "how-to-start-freelancing",
    title: "How to Start Freelancing",
    category: "freelance",
    summary:
      "Pick one offer, price it simply, and ship two practice projects before you charge anyone. The first thirty days, mapped.",
    level: "Beginner",
    duration: "12 min read",
  },
  {
    slug: "finding-clients",
    title: "Finding Clients",
    category: "freelance",
    summary:
      "Warm outreach, portfolio-led pitches and where beginners should actually spend their time instead of job boards.",
    level: "Beginner",
    duration: "10 min read",
  },
  {
    slug: "client-communication",
    title: "Client Communication",
    category: "freelance",
    summary:
      "Scope in writing, confirm in a paragraph, report progress weekly. The message templates that prevent scope creep.",
    level: "Intermediate",
    duration: "8 min read",
  },
  {
    slug: "building-a-portfolio",
    title: "Building a Portfolio",
    category: "freelance",
    summary:
      "Three strong case studies beat twenty screenshots. Structure each one as problem, process, result.",
    level: "Beginner",
    duration: "9 min read",
  },
  // Growth
  {
    slug: "time-management",
    title: "Time Management",
    category: "growth",
    summary:
      "Prioritise with a two-list method, protect one deep-work block a day, and let everything else queue.",
    level: "Beginner",
    duration: "7 min read",
  },
  {
    slug: "confidence-building",
    title: "Confidence Building",
    category: "growth",
    summary:
      "Confidence follows evidence. Collect small wins on purpose and rebuild the inner script that argues with you.",
    level: "Beginner",
    duration: "8 min read",
  },
  {
    slug: "communication-skills",
    title: "Communication Skills",
    category: "growth",
    summary:
      "Listen for the ask, answer with structure, then check you were understood. A framework you can use in any room.",
    level: "Beginner",
    duration: "9 min read",
  },
  {
    slug: "productivity",
    title: "Productivity",
    category: "growth",
    summary:
      "Fewer goals, shorter lists, visible progress. Why most productivity systems fail by week two — and one that does not.",
    level: "Beginner",
    duration: "8 min read",
  },
  // Finance
  {
    slug: "saving-money",
    title: "Saving Money",
    category: "finance",
    summary:
      "Pay yourself first on the day you get paid, automate the transfer, and spend from what is left.",
    level: "Beginner",
    duration: "7 min read",
  },
  {
    slug: "personal-budgeting",
    title: "Personal Budgeting",
    category: "finance",
    summary:
      "A zero-based budget in one spreadsheet: income minus needs, wants and savings equals zero, every month.",
    level: "Beginner",
    duration: "10 min read",
  },
  {
    slug: "financial-planning-basics",
    title: "Financial Planning Basics",
    category: "finance",
    summary:
      "Emergency fund first, then goals by date, then long-term investing explained without jargon or hype.",
    level: "Intermediate",
    duration: "11 min read",
  },
  {
    slug: "responsible-spending",
    title: "Responsible Spending",
    category: "finance",
    summary:
      "The 48-hour rule, subscription audits and the real cost of buy-now-pay-later — before the habit sets.",
    level: "Beginner",
    duration: "6 min read",
  },
];
