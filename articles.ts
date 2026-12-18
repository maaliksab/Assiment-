import type { CategorySlug } from "./site";

export interface Article {
  slug: string;
  title: string;
  category: CategorySlug;
  catLabel: string;
  date: string;
  iso: string;
  read: number;
  excerpt: string;
  image?: string;
  featured?: boolean;
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "how-to-improve-your-english",
    title: "How to Improve Your English?",
    category: "education",
    catLabel: "Education",
    date: "12 January 2026",
    iso: "2026-01-12",
    read: 8,
    featured: true,
    image: "/images/art-english.jpg",
    excerpt:
      "Fluency is not built by memorising lists. It is built by meeting the same words often enough that your brain stops translating them.",
    body: [
      "Most students treat English as a subject to be revised and then sat. It is closer to a muscle: it improves with use, in small amounts, every day. The learners who progress fastest are rarely the ones with the biggest vocabulary lists — they are the ones who read twenty minutes a day and speak badly on purpose until speaking stops feeling like a performance.",
      "Start with input you would actually choose for yourself. If news bores you, read fiction. If fiction bores you, read the documentation of a tool you use. The topic matters less than the consistency, because the goal is to give your brain repeated, meaningful encounters with the same structures.",
      "Then add output, and accept that it will be imperfect. Write three sentences in a notebook each night about your day. Say one sentence out loud that you would normally only think. Record yourself for thirty seconds and listen back once — not to judge, but to notice one sound you keep getting wrong.",
      "Three habits worth keeping: keep a running word list of words you met this week and reuse them in your own sentences; learn phrases rather than single words, because phrases carry tone; and reread one thing you enjoyed last month, because the second reading is where comprehension turns into recall.",
      "Give it eight weeks of honest effort before you judge the results. Language change is slow, visible mostly in retrospect — you will notice first that you understood a song, then that you replied without pausing, and only later that you stopped reaching for a translation.",
    ],
  },
  {
    slug: "how-to-prepare-for-exams",
    title: "How to Prepare for Exams?",
    category: "education",
    catLabel: "Education",
    date: "8 January 2026",
    iso: "2026-01-08",
    read: 9,
    image: "/images/hub.jpg",
    excerpt:
      "Four weeks of planned revision beats four nights of panic. Here is a countdown that turns a syllabus into a schedule.",
    body: [
      "Exam preparation fails for a predictable reason: students reread until the page feels familiar, then mistake familiarity for knowledge. Recognition is not recall. The only reliable test of whether you know something is whether you can produce it on a blank page without the book open.",
      "Week one is an audit. List every topic on the syllabus and rate each one honestly — solid, shaky, or missing. That single list does more for your grade than any technique, because it tells you where the marks actually are.",
      "Weeks two and three are for the shaky and missing topics, in that order, using active recall: close the book, write what you remember, then check and mark the gaps in red. Repeat each topic after one day, then three days, then a week. Spacing feels slower and works dramatically better.",
      "Week four is past papers under real conditions — timed, phone in another room, no pausing. Mark your own paper harshly and write one line about why each mark was lost. Those lines are your revision list for the final days.",
      "In the last 48 hours, stop learning new material. Review your red-marked gaps, sleep properly, and prepare the logistics: route, documents, pens, water. An exam is won as much by arriving calm as by knowing more.",
    ],
  },
  {
    slug: "how-to-create-a-professional-cv",
    title: "How to Create a Professional CV?",
    category: "career",
    catLabel: "Career Guidance",
    date: "3 January 2026",
    iso: "2026-01-03",
    read: 10,
    excerpt:
      "One page, measurable bullets, and a structure a machine can read. The CV template that survives a six-second scan.",
    body: [
      "A recruiter spends about six seconds on the first pass. They are not reading — they are looking for a reason to keep you in the pile. Your job is to make that reason obvious in the top third: who you are, what you do, and what you have actually delivered.",
      "Keep it to one page until you have more than eight years of experience. Use a single column, standard headings, and a font you would happily read in an email. Applicant tracking systems parse in reading order, and clever two-column layouts frequently scramble.",
      "Write bullets that start with a verb and end with a result. Compare: ‘Responsible for social media’ against ‘Grew the student society account from 300 to 1,400 followers in one term by posting three times a week’. The second one is checkable, specific and memorable.",
      "If you have little formal experience, use projects, volunteering, coursework and societies — and describe them the same way, with scope and outcome. A finished personal project with a link beats a job title with no detail every single time.",
      "Finish with a final pass for consistency: same tense, same date format, same punctuation on every bullet, no photo, no ‘references available on request’. Then export as PDF and name the file firstname-lastname-cv.pdf, because hiring teams do sort by filename.",
    ],
  },
  {
    slug: "best-free-ai-tools-for-students",
    title: "Best Free AI Tools for Students.",
    category: "digital",
    catLabel: "Digital Skills",
    date: "28 December 2025",
    iso: "2025-12-28",
    read: 7,
    image: "/images/art-ai.jpg",
    excerpt:
      "Used well, AI is a patient tutor that never gets tired of your questions. Used carelessly, it is a shortcut that costs you marks.",
    body: [
      "The useful way to think about AI as a student is as a sparring partner rather than a ghostwriter. It is excellent at explaining a concept three different ways, generating practice questions, and pointing out what your paragraph is missing. It is poor at knowing whether you understood the answer.",
      "For explanation, paste the sentence you did not understand and ask for it simpler, then simpler again, then for an analogy. For practice, ask for ten questions on one topic with answers hidden until you have tried. For writing, ask it to critique your draft — what is unclear, what is unsupported — rather than to write it.",
      "Free tiers cover almost everything a student needs: chat assistants for tutoring, note-transcription tools for lectures, diagram generators for revision maps, and grammar checkers for final passes. You do not need a paid plan to get the value.",
      "Two rules keep you safe. Never paste personal data, exam questions in progress, or unpublished research into a tool that may retain your input — read the retention setting first. And never submit text you cannot explain line by line, because the first person to test your understanding will be your examiner.",
    ],
  },
  {
    slug: "how-to-start-freelancing",
    title: "How to Start Freelancing?",
    category: "freelance",
    catLabel: "Freelancing",
    date: "21 December 2025",
    iso: "2025-12-21",
    read: 9,
    image: "/images/art-freelance.jpg",
    excerpt:
      "One clear offer, two practice projects, and a first client found through people who already know your work.",
    body: [
      "The mistake beginners make is starting with a job title — ‘I do design and writing and video’ — which sounds like a way to get more work and behaves like a way to get none. Pick one offer you can deliver reliably and describe it in terms of the outcome the buyer gets.",
      "Before you charge anyone, build two demonstration projects from a brief you wrote yourself. Treat them as real: defined scope, defined deadline, a finished deliverable. Two strong pieces are enough to open conversations; twenty half-finished ones are not.",
      "Then find your first client where reputation already exists — in your college, a local business you actually use, a community group, a former colleague. A warm introduction converts far better than a cold application, and beginners who rely only on job boards usually learn that lesson slowly.",
      "Price simply at the start: a flat fee per defined deliverable, quoted in writing before work begins. Hourly rates punish you for getting faster; fixed scope teaches you to estimate, which is the skill that eventually determines your income.",
      "Deliver early, communicate weekly, and ask for a short testimonial at the end. Your first three projects are not primarily about money — they are about building the evidence that makes the fourth client easy to find.",
    ],
  },
  {
    slug: "how-to-learn-graphic-design",
    title: "How to Learn Graphic Design?",
    category: "digital",
    catLabel: "Digital Skills",
    date: "15 December 2025",
    iso: "2025-12-15",
    read: 11,
    excerpt:
      "Software is the easy part. Hierarchy, spacing and contrast are the actual craft — and they can be practised on paper.",
    body: [
      "Design software changes every few years; the principles underneath do not. Learn hierarchy, alignment, contrast, repetition and proximity first, and any tool you open afterwards will feel like a keyboard rather than a mystery.",
      "Start with type. Set the same sentence at three sizes, then decide which one should be seen first and why. Do this twenty times and you will have developed judgement that no tutorial can hand you.",
      "Then work with constraints: one font, two colours, a fixed grid. Limitation is what forces decisions, and decisions are what make a layout look designed instead of decorated. Rebuild a poster you admire, element by element, and write down the grid you think they used.",
      "Colour is mostly restraint. Pick one anchoring hue, one accent you spend rarely, and neutral tones that carry a slight tint rather than pure grey. Check contrast ratios before you ship anything — a beautiful palette that fails accessibility is not beautiful.",
      "Finally, learn to critique. Show your work and ask a specific question — ‘is the title clearly first?’ — rather than ‘do you like it?’. Feedback on a specific decision improves the next piece; feedback on taste improves nothing.",
    ],
  },
  {
    slug: "how-to-manage-your-time",
    title: "How to Manage Your Time?",
    category: "growth",
    catLabel: "Personal Growth",
    date: "9 December 2025",
    iso: "2025-12-09",
    read: 7,
    excerpt:
      "You do not need a more complicated system. You need a shorter list and one protected hour.",
    body: [
      "Time management is rarely a scheduling problem. It is a prioritisation problem wearing a calendar as a disguise. If everything is on the list, nothing is, and the day gets spent on whichever task is easiest to start.",
      "Use two lists. The first holds everything you could possibly do — dump it, do not organise it. The second holds the three things that would make today count if nothing else happened. Only the second list gets time blocks.",
      "Protect one deep-work block of sixty to ninety minutes for the hardest item, placed where your energy is naturally highest. Put it in the calendar as a real appointment, because appointments survive; intentions do not.",
      "Then build a shutdown ritual: two minutes to move unfinished tasks to tomorrow's list and write the first action for each. This is what stops work following you into the evening — your brain stops rehearsing because it trusts the list to remember.",
      "Expect to lose the block sometimes. The measure of the system is not whether every day goes to plan, but whether you can restart tomorrow without a week of guilt first.",
    ],
  },
  {
    slug: "how-to-improve-communication-skills",
    title: "How to Improve Communication Skills?",
    category: "growth",
    catLabel: "Personal Growth",
    date: "2 December 2025",
    iso: "2025-12-02",
    read: 8,
    excerpt:
      "Structure is what makes you sound clear. Listening is what makes you sound worth listening to.",
    body: [
      "Clear communication is mostly structure. Lead with the point, give one reason, then the ask. People who sound articulate are usually just front-loading their conclusion instead of building up to it.",
      "In conversation, listen for the actual question underneath the words. Most misunderstandings happen because two people answered different questions politely and neither checked.",
      "Writing follows the same rule: short paragraphs, one idea each, verbs that do work. Read your message aloud — anything you stumble over, the reader stumbles over too.",
      "Practice is specific. Record a two-minute explanation of something you know well, listen once, and rewrite the opening line. Do that for a month and your first sentence in any room will improve.",
      "Finally, leave space. Silence after a question is not awkwardness, it is the other person thinking — and the people who wait get better answers than the ones who fill the gap.",
    ],
  },
  {
    slug: "how-to-stay-safe-online",
    title: "How to Stay Safe Online?",
    category: "digital",
    catLabel: "Digital Skills",
    date: "25 November 2025",
    iso: "2025-11-25",
    read: 6,
    excerpt:
      "Most online attacks rely on urgency rather than cleverness. Four habits remove almost all of the risk.",
    body: [
      "The overwhelming majority of account takeovers do not use sophisticated hacking — they use a convincing message, a countdown timer, and a person who is moving quickly. Slowing down is your strongest defence.",
      "Use a unique password for every account, stored in a password manager rather than in your head or a notebook photo. Two-factor authentication on email and banking closes the door even if a password leaks.",
      "Check before you click: the display name is not the sender address, and a URL that reads almost-right is the point. Type important addresses yourself instead of following links in messages.",
      "Share less than you think is normal. Location tags, timetables and travel photos tell people when a home is empty; oversharing in a bio gives security questions their answers.",
      "Finally, keep devices updated and back up anything you would be sorry to lose. Recovery is boring and cheap; recovery after losing everything is neither.",
    ],
  },
  {
    slug: "how-to-create-a-monthly-budget",
    title: "How to Create a Monthly Budget?",
    category: "finance",
    catLabel: "Financial Literacy",
    date: "18 November 2025",
    iso: "2025-11-18",
    read: 8,
    excerpt:
      "Income minus needs, wants and savings equals zero. The whole budget fits on one line — the discipline is in the tracking.",
    body: [
      "A budget is not a restriction, it is a decision made in advance so you do not have to make it eleven times during the month. The simplest working version is zero-based: every unit of income is assigned a job before it arrives.",
      "Start with money in — scholarship, part-time work, allowance, whatever is reliable — then subtract fixed costs: rent, transport, phone, subscriptions you genuinely use. What remains gets split between needs, wants and savings. If the split does not work, the numbers tell you exactly which cost to renegotiate.",
      "Track in one place, updated daily for two minutes. A spreadsheet, a notes app, an envelope of cash — the tool matters far less than the habit of looking at it.",
      "Build a small emergency buffer before anything ambitious: one month of essential costs, held somewhere boring and accessible. It is the difference between a surprise and a crisis.",
      "Review on the same date every month. Ask three questions only: what did I spend more on than I planned, what did I spend nothing on that I expected to, and what would I change next month? Three questions, ten minutes, done.",
    ],
  },
];

export const ARTICLE_BY_SLUG = Object.fromEntries(
  ARTICLES.map((a) => [a.slug, a]),
) as Record<string, Article>;

export const BLOG_CATEGORIES = [
  { slug: "all", label: "All Posts" },
  { slug: "education", label: "Education" },
  { slug: "career", label: "Career Guidance" },
  { slug: "digital", label: "Digital Skills" },
  { slug: "freelance", label: "Freelancing" },
  { slug: "growth", label: "Personal Growth" },
  { slug: "finance", label: "Financial Literacy" },
] as const;
