/* ============================================================
   AI ETHICS IN SPORTS MEDICINE — SHORT COURSE SERIES
   Single source of truth for every course in this repo.

   Each short course is a stand-alone product with its OWN courseId,
   so the existing back end (createYocoCheckout, yocoWebhook,
   quizWebhook, Signups web app, Student Tracker) treats it exactly
   like any other Core Learning course:
     users/{uid}.courses.<courseId>.paid
     users/{uid}.courses.<courseId>.unlockedModules   -> [1]
     users/{uid}.courses.<courseId>.moduleProgress    -> {1:{completed:true}}
   Internally every short course is a ONE-module course, so its single
   end-of-course quiz uses moduleNumber 1 and isFinalModule = true.

   Edit titles, prices and descriptions here only.
   PRICES ARE PLACEHOLDERS until Chris confirms them, and each courseId
   must be added to COURSE_PRICING in functions/index.js.
   ============================================================ */

export const SERIES = {
  title: "AI Ethics in Sports Medicine",
  subtitle: "Short CPD courses for physiotherapists and sports medicine clinicians",
  ceusPerCourse: 3,            // to be confirmed once accredited
  ceuLevel: "Ethics",          // ethics CEUs, to be confirmed
  sharedPrimer: "lessons/primer.html"
};

export const COURSES = [
  {
    n: 1,
    id: "aiuncertainty",
    slug: "course-01",
    title: "AI in Sports Medicine: Promise, Limits and Clinical Uncertainty",
    short: "Promise, limits & uncertainty",
    focus: "What AI can and can't do in clinical decision making.",
    desc: "Where AI is already used in sport, why it redistributes rather than removes clinical uncertainty, how to read a risk score, and what happens when AI gets it wrong.",
    activity: "Read the risk score",
    colour: "#3a8a8c",
    icon: "chart",
    thumb: "Assets/Images/c1-thumb.jpg",   // photo shown instead of the icon
    priceRands: 450
  },
  {
    n: 2,
    id: "aidataethics",
    slug: "course-02",
    title: "Athlete Data Ethics: Bias, Privacy and Fairness",
    short: "Bias, privacy & fairness",
    focus: "The data that sits underneath AI and athlete monitoring.",
    desc: "How bias gets into data, sensors and outcome targets; POPIA in practice for athlete and minor data; who owns athlete data; and the hidden costs of AI tools.",
    activity: "Audit a monitoring app",
    colour: "#d9764a",
    thumb: "Assets/Images/c2-thumb.jpg",   // photo shown instead of the icon
    icon: "shield",
    status: "development",   // not yet on sale: shows "Enrolment opens soon" instead of Enrol
    priceRands: 450
  },
  {
    n: 3,
    id: "aihumanloop",
    slug: "course-03",
    title: "The Human in the Loop: AI, Relationships and Professional Judgement",
    short: "Relationships & judgement",
    focus: "What AI does to care, trust and clinical skill.",
    desc: "Dehumanisation and autonomy, anthropomorphism and the ELIZA effect, AI companions and chatbots, accountability, and protecting clinical reasoning from skill erosion.",
    activity: "Branching chatbot scenario",
    colour: "#1b2a3a",
    thumb: "Assets/Images/c3-thumb.jpg",   // photo shown instead of the icon
    icon: "people",
    status: "development",   // not yet on sale: shows "Enrolment opens soon" instead of Enrol
    priceRands: 450
  },
  {
    n: 4,
    id: "aipractice",
    slug: "course-04",
    title: "Using AI Responsibly in Clinical Practice",
    short: "Responsible use in practice",
    focus: "The practical, legal and professional “how to”.",
    desc: "South African law and HPCSA Booklet 20, international frameworks, deciding whether a tool is worth using, and six practical habits for everyday clinical use of AI.",
    activity: "Build your AI-use policy",
    colour: "#2e6e70",
    thumb: "Assets/Images/c4-thumb.jpg",   // photo shown instead of the icon
    icon: "check",
    priceRands: 450
  }
];

/* PARKED: courses that are written but not yet open to students.
   Not shown on any page. To open one, move it back into COURSES above
   and move its pages back from _parked/ (see README, "Opening a course"). */
export const PARKED_COURSES = [
  {
    n: 5,
    id: "airesearch",
    slug: "course-05",
    title: "AI and Research Integrity in Sports Medicine",
    short: "Research integrity",
    focus: "For academics, postgraduate students and supervisors.",
    desc: "Hallucinated citations and other risks to research, the EC living guidelines and SA research ethics, TREGAI and chatbot evaluation, and generative AI in student learning.",
    activity: "Spot the hallucination",
    colour: "#bd5f37",
    icon: "book",
    priceRands: 450
  }
];

/* Icon box content: the course's photo if it has one, otherwise its SVG icon.
   Pages add the class "has-img" to the box when c.thumb is set. */
export function courseIconHtml(c){
  return c.thumb ? `<img src="${c.thumb}" alt="" loading="lazy">` : ICONS[c.icon];
}

/* Open = on sale. Courses with status "development" show
   "Enrolment opens soon" instead of an Enrol button and can't be bought yet. Remove the status line
   from a course when it is finished and ready to sell. */
export function isOpen(c){ return c.status !== "development"; }
export const OPEN_COURSES = COURSES.filter(isOpen);

export function courseById(id){
  return COURSES.find(c => c.id === id) || null;
}

export function courseByNumber(n){
  return COURSES.find(c => c.n === Number(n)) || null;
}

/* A course is complete when its single quiz has been passed.
   Accept the shapes quizWebhook has used across courses. */
export function isCourseComplete(courseData){
  if (!courseData) return false;
  if (courseData.completed === true) return true;
  const mp = courseData.moduleProgress || {};
  return !!((mp[1] && mp[1].completed) || (mp["1"] && mp["1"].completed) || (mp.module01 && mp.module01.completed));
}

export const ICONS = {
  chart: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 19V5M4 19H20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M7 15L11 10L14 13L19 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3L20 6.5V11C20 16 16.5 19.7 12 21C7.5 19.7 4 16 4 11V6.5L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  people: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 19C4 15.8 6.2 14 9 14C11.8 14 14 15.8 14.5 19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="17" cy="9" r="2.4" stroke="currentColor" stroke-width="1.6"/><path d="M16 14.2C18.6 14.2 20.2 15.8 20.6 18.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  check: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M8 12.5L11 15.5L16.5 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11V19H5.5C4.7 19 4 19.7 4 20.5V5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M20 5.5C20 4.7 19.3 4 18.5 4H13V19H18.5C19.3 19 20 19.7 20 20.5V5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
};
