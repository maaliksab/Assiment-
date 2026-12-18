import type { CategorySlug } from "./site";

/** Per-resource outlines shown when a Learning Hub card is expanded. */
export const OUTLINES: Record<string, string[]> = {
  // Education
  "study-techniques": [
    "Why re-reading feels productive but fails under exam pressure",
    "How to turn a chapter into fifteen recall questions",
    "A weekly spacing schedule you can copy into any planner",
  ],
  "exam-preparation": [
    "Audit the syllabus and rate every topic solid, shaky or missing",
    "Build a four-week countdown around the shaky topics first",
    "The final 48 hours: what to revise and what to stop doing",
  ],
  "time-management-for-students": [
    "Block the week around energy levels instead of to-do lists",
    "Handle deadlines that will not move without dropping everything",
    "A two-minute evening reset that keeps tomorrow honest",
  ],
  "effective-note-taking": [
    "Three note systems and when each one actually helps",
    "The two-minute summary that forces understanding while writing",
    "How to turn raw notes into revision material in one pass",
  ],
  // Career
  "professional-cv-writing": [
    "The one-page structure that survives a six-second scan",
    "Turning responsibility bullets into measurable results",
    "Applicant-tracking-friendly formatting without looking robotic",
  ],
  "interview-preparation": [
    "Prepare five reusable stories instead of fifty canned answers",
    "A rehearsal method that works without a partner",
    "The three questions to ask that make you memorable",
  ],
  "career-selection": [
    "Score options on skill, interest and demand — not hype",
    "Narrow twenty possibilities down to three realistic paths",
    "How to test a choice cheaply before committing years to it",
  ],
  "professional-communication": [
    "An email structure that gets answered the first time",
    "Meeting etiquette for someone still new in the room",
    "The follow-up note people remember you by",
  ],
  // Digital
  "graphic-design": [
    "Hierarchy, alignment, contrast and repetition in practice",
    "Building a one-font, two-colour layout that still works",
    "Checking contrast ratios before anything ships",
  ],
  "web-development": [
    "A build order: semantic HTML, then CSS, then JavaScript",
    "Layouts that hold up from 320px to ultrawide",
    "The debugging loop that saves hours of guessing",
  ],
  "video-editing": [
    "Cut on motion and keep captions inside the safe area",
    "Audio mix before colour — and why the order matters",
    "A repeatable checklist for finishing a short explainer",
  ],
  "ai-tools": [
    "Where AI genuinely saves study time, and where it costs marks",
    "A prompt pattern that returns a usable first draft",
    "Checking output so you can defend every line of it",
  ],
  // Freelance
  "how-to-start-freelancing": [
    "Choose one offer you can deliver reliably",
    "Ship two demonstration projects before charging anyone",
    "The first thirty days, week by week",
  ],
  "finding-clients": [
    "Why warm introductions beat cold applications for beginners",
    "A pitch built around the buyer's problem, not your skills",
    "Where to spend outreach time — and what to ignore",
  ],
  "client-communication": [
    "Scope it in writing before any work begins",
    "Weekly progress reports that prevent surprises",
    "Message templates for revisions and delays",
  ],
  "building-a-portfolio": [
    "Three strong case studies beat twenty loose screenshots",
    "The problem, process, result structure for each piece",
    "What to leave out so the work stays legible",
  ],
  // Growth
  "time-management": [
    "The two-list method for deciding what is actually next",
    "Protecting one deep-work block every day",
    "A shutdown ritual that stops work following you home",
  ],
  "confidence-building": [
    "Collecting small wins deliberately, so evidence accumulates",
    "Rewriting the inner script that argues you down",
    "Rehearsal techniques that reduce first-time nerves",
  ],
  "communication-skills": [
    "Leading with the point instead of building to it",
    "Listening for the question underneath the words",
    "A two-minute explanation structure you can reuse anywhere",
  ],
  "productivity": [
    "Why most systems fail by week two",
    "Fewer goals, shorter lists, visible progress",
    "A review loop that survives a bad week",
  ],
  // Finance
  "saving-money": [
    "Paying yourself first on the day money arrives",
    "Automating the transfer so willpower is not required",
    "Spending comfortably from what is actually left",
  ],
  "personal-budgeting": [
    "Setting up a zero-based budget in one spreadsheet",
    "Splitting income across needs, wants and savings",
    "The two-minute daily check that keeps it accurate",
  ],
  "financial-planning-basics": [
    "Emergency fund first, goals by date second",
    "Long-term investing explained without jargon",
    "How to tell a plan from a product pitch",
  ],
  "responsible-spending": [
    "The 48-hour rule for anything you did not plan to buy",
    "Auditing subscriptions in under fifteen minutes",
    "The real cost of buy-now-pay-later, in plain numbers",
  ],
};
