export type CategorySlug =
  | "education"
  | "career"
  | "digital"
  | "freelance"
  | "growth"
  | "finance";

export interface Category {
  slug: CategorySlug;
  index: string;
  name: string;
  short: string;
  description: string;
  topics: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "education",
    index: "01",
    name: "Education",
    short: "Study smarter, not longer",
    description:
      "Improve your academic performance with effective study methods and learning strategies.",
    topics: [
      "Study Techniques",
      "Exam Preparation",
      "Time Management for Students",
      "Effective Note Taking",
    ],
  },
  {
    slug: "career",
    index: "02",
    name: "Career Guidance",
    short: "Plan the next step",
    description:
      "Explore career opportunities and prepare yourself for professional success.",
    topics: [
      "Professional CV Writing",
      "Interview Preparation",
      "Career Selection",
      "Professional Communication",
    ],
  },
  {
    slug: "digital",
    index: "03",
    name: "Digital Skills",
    short: "Tools that employers ask for",
    description:
      "Learn graphic design, web development, video editing, and modern digital tools.",
    topics: ["Graphic Design", "Web Development", "Video Editing", "AI Tools"],
  },
  {
    slug: "freelance",
    index: "04",
    name: "Freelancing",
    short: "Earn while you learn",
    description:
      "Discover how to start freelancing, find clients, and build your professional portfolio.",
    topics: [
      "How to Start Freelancing",
      "Finding Clients",
      "Client Communication",
      "Building a Portfolio",
    ],
  },
  {
    slug: "growth",
    index: "05",
    name: "Personal Growth",
    short: "Habits that compound",
    description:
      "Develop confidence, communication skills, productivity, and positive habits.",
    topics: [
      "Time Management",
      "Confidence Building",
      "Communication Skills",
      "Productivity",
    ],
  },
  {
    slug: "finance",
    index: "06",
    name: "Financial Literacy",
    short: "Money basics, clearly explained",
    description: "Learn budgeting, saving money, and basic financial planning.",
    topics: [
      "Saving Money",
      "Personal Budgeting",
      "Financial Planning Basics",
      "Responsible Spending",
    ],
  },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export const WHY = [
  {
    index: "01",
    title: "Easy Learning",
    body: "Every resource is broken into short, plain-language steps so you can start today — no prior experience assumed.",
  },
  {
    index: "02",
    title: "Practical Knowledge",
    body: "Templates, checklists and worked examples you can apply to a real assignment, CV or client project immediately.",
  },
  {
    index: "03",
    title: "Beginner Friendly",
    body: "Written for people at the beginning of the journey. Jargon is explained the first time it appears, never before.",
  },
  {
    index: "04",
    title: "Free Educational Resources",
    body: "Every guide, article and study aid on Smart Student Hub is available without payment or subscription.",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "What is Smart Student Hub?",
    a: "Smart Student Hub is an educational knowledge platform and personal portfolio. It collects practical, beginner-friendly resources on studying, careers, digital skills, freelancing, personal growth and money — all written in plain English so you can act on them straight away. The tagline says it: Learn Better. Grow Smarter.",
  },
  {
    q: "Is the website free to use?",
    a: "Yes. Every article, guide and learning resource on Smart Student Hub is free to read and free to share. There is no paid tier, no subscription and no account required. If that ever changes, it will be stated clearly on this page before anything is charged.",
  },
  {
    q: "Who can use this website?",
    a: "School, college and university students, complete beginners, young professionals, freelancers and anyone who wants to build practical digital skills. You do not need a specific qualification or background — the material assumes you are starting from zero.",
  },
  {
    q: "What topics are covered?",
    a: "Six learning categories: Education (study techniques, exam preparation, time management, note taking), Career Guidance (CV writing, interviews, career selection, professional communication), Digital Skills (graphic design, web development, video editing, AI tools), Freelancing (starting out, finding clients, communication, portfolios), Personal Growth (confidence, communication, productivity) and Financial Literacy (saving, budgeting, planning, responsible spending).",
  },
  {
    q: "Can I contact the website creator?",
    a: "Yes — use the Contact Us page and your message is delivered straight to the inbox behind this site. Questions about a resource, a correction to an article, or a request to explain something more clearly are all genuinely welcome.",
  },
  {
    q: "Can I suggest a new topic?",
    a: "Absolutely, and suggestions shape the roadmap. Send your topic idea through the contact form with the subject line “Topic suggestion”, and include who it is for and what problem it should solve. Popular requests get written up first and credited in the article.",
  },
];

export interface Skill {
  index: string;
  name: string;
  level: number;
  blurb: string;
  tools: string[];
  projects: string[];
}

export const SKILLS: Skill[] = [
  {
    index: "01",
    name: "Graphic Design",
    level: 88,
    blurb:
      "Layout, hierarchy and colour — building posters, social templates and brand marks that stay readable at any size.",
    tools: ["Figma", "Illustrator", "Canva", "Colour theory"],
    projects: [
      "Study-planner poster series built on a strict 8-column grid",
      "Learning-category icon set drawn as single-weight line art",
    ],
  },
  {
    index: "02",
    name: "Web Development",
    level: 82,
    blurb:
      "Semantic HTML, modern CSS and React — turning a design into fast, accessible, responsive interfaces.",
    tools: ["HTML5", "CSS3", "JavaScript", "React", "Next.js"],
    projects: [
      "This site: eight responsive pages with a sticky header and dark mode",
      "Resource-library front end with live filtering and URL-driven search",
    ],
  },
  {
    index: "03",
    name: "Video Editing",
    level: 74,
    blurb:
      "Short-form editing with clean cuts, readable captions and pacing that respects the viewer's attention.",
    tools: ["Premiere Pro", "CapCut", "DaVinci Resolve", "Sound design"],
    projects: [
      "60-second explainer cuts for study-technique topics",
      "Captioned tutorial reels sized for three platform ratios",
    ],
  },
  {
    index: "04",
    name: "Communication",
    level: 90,
    blurb:
      "Writing and speaking so the point lands first time — structure, plain language and confident delivery.",
    tools: ["Public speaking", "Technical writing", "Active listening"],
    projects: [
      "Plain-language rewrite of dense study guides",
      "Workshop outline on introducing yourself in an interview",
    ],
  },
  {
    index: "05",
    name: "Problem Solving",
    level: 86,
    blurb:
      "Breaking a vague problem into parts, testing the cheapest fix first, and documenting what actually worked.",
    tools: ["Debugging", "Root-cause analysis", "Planning"],
    projects: [
      "Responsive layout audit fixing overflow across four breakpoints",
      "Content model for 24 resources across six categories",
    ],
  },
];

export interface PortfolioItem {
  index: string;
  title: string;
  kind: string;
  note: string;
  tint: "navy" | "teal" | "blue";
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    index: "A",
    title: "Smart Study Planner",
    kind: "Print / Poster",
    note: "A one-page revision timetable built on a strict grid so a full week fits without crowding.",
    tint: "navy",
  },
  {
    index: "B",
    title: "Learning Category Icons",
    kind: "Icon set",
    note: "Six single-weight line marks — one per category — drawn to stay legible at 20px.",
    tint: "teal",
  },
  {
    index: "C",
    title: "Resource Library UI",
    kind: "Web interface",
    note: "Filterable card field with sticky category rail, live search and empty states.",
    tint: "blue",
  },
  {
    index: "D",
    title: "Explainer Reel Series",
    kind: "Video",
    note: "Captioned 60-second cuts with a consistent lower-third and colour grade.",
    tint: "navy",
  },
  {
    index: "E",
    title: "CV Template Kit",
    kind: "Document",
    note: "A single-column CV layout with ATS-friendly spacing and a matching cover note.",
    tint: "teal",
  },
  {
    index: "F",
    title: "Monthly Budget Sheet",
    kind: "Spreadsheet",
    note: "Income, needs, wants and savings split with a running balance that updates itself.",
    tint: "blue",
  },
];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/learning-hub", label: "Learning Hub" },
  { href: "/blog", label: "Blog" },
  { href: "/skills", label: "My Skills" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
];

export const SITE = {
  name: "Smart Student Hub",
  tagline: "Learn Better. Grow Smarter.",
  email: "hello@smartstudenthub.com",
  description:
    "Smart Student Hub is a learning platform created to make useful knowledge accessible and easy to understand.",
};
