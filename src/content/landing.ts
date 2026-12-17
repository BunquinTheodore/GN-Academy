/**
 * The landing page is a sales page, not a shop front.
 *
 * The course catalogue lives behind the login, so nothing here links into it
 * and nothing here lists a course you could click. What it does instead is
 * describe the offer honestly enough that creating an account is an obvious
 * next step — the whole page argues one point, which is that a claim nobody
 * can check is worth nothing.
 *
 * Copy is data (§5). A non-developer edits this file.
 */

export const landing = {
  hero: {
    /** Small line above the headline: the offer in one breath. */
    badge: "Free account · 7 free courses · Self-paced",
    heading: "Learn the skill. Show the proof.",
    subheading:
      "Short, practical courses that end in a certificate any employer can verify in seconds.",
    // Enrolling starts with a free account; after sign-up the learner lands
    // on the course list. The landing page itself never links into the
    // gated catalogue (tests/e2e/public-pages.spec.ts).
    primary: { label: "Enroll now", href: "/signup?next=%2Fcertifications" },
    secondary: { label: "See the courses", href: "#courses" },
    note: "Free to join. You only pay for a professional certificate.",
    /** The message exchange over the hero photo: the product in two lines. */
    chat: {
      ask: "Can you actually use AI at work?",
      reply: "Yes. Verify it yourself.",
    },
  },

  /** Who the courses are written for, in the visitor's own words. */
  audience: {
    heading: "Who it's for",
    items: [
      {
        title: "Students",
        body: "Graduate with skills you can show, not just list.",
      },
      {
        title: "Virtual assistants",
        body: "Take on better clients by proving you use AI well.",
      },
      {
        title: "Freelancers",
        body: "Win proposals with a credential the client can check.",
      },
      {
        title: "Jobseekers",
        body: 'Stand out in a stack of CVs that all say "AI-savvy".',
      },
    ],
  },

  certificateReasons: {
    heading: "Proof that moves you forward",
    body: "A result another person can check, on your CV, portfolio or proposal.",
    items: ["Verified result", "Strengths and gaps", "Shareable code"],
    test: {
      heading: "Already good with AI?",
      body: "15 real work scenarios. About 10 minutes. Free.",
      cta: { label: "Check my AI readiness", href: "/ai-test" },
    },
  },

  /**
   * The catalogue, counted.
   *
   * These are real figures read from the database, and they are here instead
   * of the student counts and partner logos a template would put in this slot.
   * GN Academy has not run its first cohort, so there is no honest number of
   * learners to print, and printing a dishonest one on this page in particular
   * would refute the whole argument the page is making. Re-count before
   * editing: `npx tsx scripts/count-catalogue.ts`.
   */
  stats: {
    heading: "What is actually in there",
    items: [
      { value: "20", label: "Courses published" },
      { value: "212", label: "Lessons written" },
      { value: "651", label: "Assessment questions" },
      { value: "7", label: "Free from the start" },
    ],
  },

  ladder: {
    heading: "How it works",
    steps: [
      {
        title: "Sign up free",
        body: "One minute, no card. Your dashboard opens with the free AI Foundations course ready to start.",
      },
      {
        title: "Learn",
        body: "Short, practical, text-only lessons written for real work. No videos to sit through, and readable on a phone during a commute.",
      },
      {
        title: "Prove",
        body: "A quiz after every chapter, then a final assignment a person actually reads and decides on. Not a multiple-choice memory test.",
      },
      {
        title: "Get hired",
        body: "Your credential goes public and your profile enters the employer directory, inside a web3 community already full of people hiring.",
      },
    ],
  },

  /**
   * The subjects, as keyword pills.
   *
   * Nothing here is a link. The catalogue sits behind the login, and
   * `tests/e2e/public-pages.spec.ts` asserts this page never links into it:
   * listing a URL that answers with a redirect wastes the visitor's click and
   * the crawler's budget. The grid says what exists; the account is the door.
   *
   * `free` marks the subjects somebody can finish without paying, because that
   * is the single most useful thing a stranger reading this can learn.
   */
  tracks: {
    heading: "The Courses",
    body: "20 tracks for work people get paid for. 7 are free, certificate included.",
    items: [
      {
        title: "AI foundations",
        free: true,
      },
      {
        title: "Online safety",
        free: true,
      },
      {
        title: "Personal finance",
        free: true,
      },
      {
        title: "Freelancing",
        free: true,
      },
      {
        title: "Careers and job hunting",
        free: true,
      },
      {
        title: "Blockchain basics",
        free: true,
      },
      {
        title: "Virtual assistance and support",
        free: false,
      },
      {
        title: "Client communication",
        free: false,
      },
      {
        title: "Marketing and social",
        free: false,
      },
      {
        title: "Design and video",
        free: false,
      },
      {
        title: "Online selling",
        free: false,
      },
      {
        title: "Books and spreadsheets",
        free: false,
      },
    ],
  },

  /** The pages that used to sit in the header, linked from the home page. */
  explore: {
    heading: "Explore GN Academy",
    items: [
      {
        label: "Verify a credential",
        body: "Check any GN Academy code in seconds.",
        href: "/verify",
      },
      {
        label: "Questions",
        body: "Pricing, payment, timing and retakes.",
        href: "/faq",
      },
      {
        label: "Speaker booking",
        body: "Bring a GN Academy talk to your school or team.",
        href: "/speaker-booking",
      },
      {
        label: "For companies",
        body: "Hire verified talent or train your team.",
        href: "/companies",
      },
      { label: "Blog", body: "Practical notes on AI at work.", href: "/blog" },
      { label: "About", body: "Who runs GN Academy and why.", href: "/about" },
    ],
  },

  employers: {
    heading: "If you are hiring",
    body: "Ask for the code. Check it in five seconds, no account needed.",
    cta: { label: "See how verification works", href: "/verify" },
  },

  faq: [
    {
      q: "Why do I need an account to see the courses?",
      a: "Course material is the paid product, and the curriculum, pricing and assignments live inside it. Creating an account is free and takes about a minute, and you are not committing to anything by looking.",
    },
    {
      q: "Is anything free?",
      a: "Yes. The account is free, the AI Readiness Test is free, and there is a free certificate track. You only pay when you want a professional credential.",
    },
    {
      q: "How do I pay?",
      a: "GCash or Maya. You send the payment, enter the reference number, and we confirm it by hand, usually within 24 hours.",
    },
    {
      q: "Are there videos?",
      a: "No. Everything is written, which means it loads on any connection, costs almost nothing in mobile data, and you can re-read the one paragraph you needed instead of scrubbing a timeline.",
    },
    {
      q: "How long does a certification take?",
      a: "Self-paced. Most tracks are four chapters of three lessons, a quiz per chapter, and one final assignment. There is no deadline and no cohort to keep up with.",
    },
    {
      q: "What if I fail the assignment?",
      a: "You get written feedback saying what to change, and you resubmit. There is no limit on attempts and no extra charge.",
    },
  ],

  finalCta: {
    heading: "Turn the claim into something checkable",
    body: "Free account, free test, free starting course.",
    primary: { label: "Enroll now", href: "/signup?next=%2Fcertifications" },
    secondary: { label: "Log in", href: "/login" },
  },
} as const;
