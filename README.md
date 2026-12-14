# AI Ethics in Sports Medicine — short course series

Core Learning CPD series for physiotherapists and sports medicine clinicians.
Planned home: **aiethics.corelearning.co.za** (GitHub Pages + `CNAME`).

The series is **five stand-alone short courses**, not one course in modules. Each course
is bought, completed and certified separately, with no prerequisites.

| # | courseId | Title | Activity |
|---|----------|-------|----------|
| 1 | `aiuncertainty` | AI in Sports Medicine: Promise, Limits and Clinical Uncertainty | Read the risk score |
| 2 | `aidataethics` | Athlete Data Ethics: Bias, Privacy and Fairness | Audit a monitoring app + POPIA quick-fire |
| 3 | `aihumanloop` | The Human in the Loop: AI, Relationships and Professional Judgement | Branching chatbot scenario |
| 4 | `aipractice` | Using AI Responsibly in Clinical Practice (launch course) | Build your AI-use policy |
| 5 | `airesearch` | AI and Research Integrity in Sports Medicine (optional) | Spot the hallucination + TREGAI check |

## Structure

```
index.html            Series landing page (course cards built from assets/courses.js)
login.html            Sign up / log in / pay. ?course=<courseId> pre-selects the course;
                      the student can switch course on the payment step.
dashboard.html        "My courses" + "More courses in the series" (primer is reached from each course page)
course_N_quiz.html    End-of-course quiz + evaluation (built for Course 1 so far)
course-0N.html        Course hub: primer → guide → activity → quiz (one per course)
lessons/primer.html   Shared 15-min primer (opens for anyone who has paid for any course)
lessons/course-0N-content.html   Written guide + interactive activity for course N
assets/courses.js     SINGLE SOURCE OF TRUTH: ids, titles, prices, colours, icons
assets/firebase-config.js        Shared Firebase config + helpers
assets/lesson.js      Auth gate, reading progress bar, table of contents
assets/activities.js  All interactive activities (browser-only, nothing stored or sent)
assets/site.css, assets/lesson.css   Core Learning design system
terms.html, privacy.html          Adapted from running_gait
```

## Development mode (preview without login or payment)

Add `?dev=1` to any page URL, e.g. `dashboard.html?dev=1`. It is remembered in that browser,
every course shows as enrolled, and a "Development mode" banner appears on each page.
Turn it off with `?dev=0` or the banner's "Exit dev mode" link.

It only skips the front-end checks in your own browser; Firebase, payments and other users
are untouched. **Before go-live, set `DEV_ALLOWED = false` in `assets/devmode.js`.**

## How it fits the shared back end

Each short course is its **own courseId**, so nothing in the shared infrastructure needs
to change shape. Internally each course is a **one-module course**:

- `users/{uid}.courses.<courseId>.paid` unlocks that course only.
- The end-of-course quiz uses `moduleNumber = 1` and `isFinalModule = true` (HPCSA number +
  course evaluation + certificate on pass).
- Completion is read from `moduleProgress[1].completed` (also accepts `completed: true`
  or `moduleProgress.module01.completed`) — see `isCourseComplete()` in `assets/courses.js`.

## To do before go-live

1. **Confirm scope with Chris:** prices (all currently **R450 placeholders**), CEU value and level,
   presenter/creator credits (none shown yet — pending agreement with the original author).
2. **Payments:** add all five courseIds to `COURSE_PRICING` in `functions/index.js`, then
   `firebase deploy --only functions`. Checkout already uses the corelearning.co.za/pay.html hand-off.
3. **Signups web app:** add the five courseIds to `COURSES` + `welcomeEmail_` branches; redeploy as a
   new version of the same deployment.
4. **Quizzes:** one stand-alone quiz per course (25 questions: 3–5 from the primer, the rest from the
   guide; each course uses different primer questions). No series certificate: each course certifies on its own.
   - **Course 1 live:** `course_1_quiz.html`, linked from `course-01.html` and the end of the guide.
     Responses sheet "AI Ethics – Course 1 – Quiz Responses" (tab "Course 1 Quiz", answer-key row 2,
     right/wrong formatting). Bound Apps Script "AI Ethics Course 1 – Quiz grading" (a copy of the running
     gait script set up for `aiuncertainty`, 1 module) is deployed as a web app; its /exec URL is in
     `QUIZ_ENDPOINT_URL`. Certificates use "Certificate Template - Ai in Sports Med 1" and save to
     "Certificates – AI Ethics Course 1". When the answer key changes, update the quiz page, the script's
     QUIZ_CONFIGS (then Deploy → Manage deployments → Edit → New version) and row 2 of the sheet together.
   - The answer key and review file are kept out of this public repo.
   - Primer topics used so far: Course 1 = P.2 deep learning, P.2 risks of predictive AI, P.3 the "decides"
     level, P.5 humans remain accountable. Courses 2–5 should use other primer topics.
5. **Student Tracker:** SIGNUP_TABS, QUIZ_SOURCES, EXCLUDE_TABS (Course Evaluation), COURSE_COLOURS,
   CEU_COURSES for each courseId.
6. **Certificates:** one per course, issued by that course's quiz script on a pass. Not built yet.
7. **PDFs + podcasts:** Course 1 PDF built (`lessons/Course_1_Promise_Limits_and_Clinical_Uncertainty.pdf`,
   16 pages) with the workspace script build_pdf.py (Playwright print, Fraunces + Inter bundled, activity replaced
   by a note). Rebuild it whenever the guide changes and update the page count on the course page.
   Courses 2–5 PDFs and all podcasts still to do.
8. **Hub card** on hub.corelearning.co.za; DNS for the subdomain at GoDaddy.
9. **Switch off development mode:** `DEV_ALLOWED = false` in `assets/devmode.js`.
10. **CEU hours:** current content is roughly 30 min reading + 30 min activity + 30 min required reading
   + primer + quiz per course (about 2 hours). Adding a podcast and/or extra case material is likely
   needed to justify 3 CEUs.

## References to double-check before CPD submission

Most sources were checked online while writing (Dec 2026). Please confirm these against the originals:

- Sokol D. *Six rules for doctors using AI.* BMJ 2026;394:e100883 — the six habit headings follow the
  SASMA slide; confirm the exact wording of the rules.
- HPCSA Booklet 20 — the Course 4 summary table is based on Bowmans and Medical Protection commentary;
  check it against the booklet itself.
- Pedersen TA, Mori Y, et al. Endoscopy 2026;58(9):1003–1014 (Norwegian deskilling trial) — confirm citation.
- Mello MM, Char D, Xu SH. JAMA 2025 — add volume/pages.
- MASAI Lancet Digit Health 2025;7(3):e175–e183 — add first author.

## Opening courses one at a time (decided Dec 2026)

- Courses open to students one at a time as each is finished. Courses 2–4 are shown
  with an "In development" tag and a "Coming soon" button (`status: "development"` in
  `assets/courses.js`); delete that line to put a course on sale. The enrolment form only
  offers open courses. Only open courses are in
  `COURSES` in `assets/courses.js`; finished-but-closed ones sit in `PARKED_COURSES`
  and their pages in `_parked/` (not published).
- **Course 5 (Research Integrity) is parked.** No live page mentions it.
- **Don't tell students to start with Course 4** (no "Start here" badge, button or
  wording) until Course 4 is finished. Add it back then if wanted.
- Keep series wording count-free ("Short courses, one series", "Stand-alone courses")
  so nothing needs editing as courses open.
