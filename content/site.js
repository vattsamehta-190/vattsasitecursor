// Everything that changes month to month lives here.

export const email = "VattsaMehta@gmail.com";

// Shown at the top of the site until the phone sends a city.
export const homeCity = "New York";

// The words that roll through "I am a ..." at the bottom.
export const whoWords = ["consultant", "creator", "builder", "podcast host", "lifter", "board game person"];

export const latestUpdate = {
  month: "November 2026",
  href: "/journal/november-2026",
  quote: "Wanting to be stronger is a mood.",
  quoteEnd: "Signing up is a plan.",
  about:
    "I registered for a lifting meet before I felt ready. I write one of these on the first of every month: what worked, what didn't, what I'm trying next.",
};

export const lifting = {
  goal: 495,
  source: "Best lifts from Lift Off NYC, 2026.",
  lifts: [
    { name: "Squat", pounds: 160 },
    { name: "Bench", pounds: 90 },
    { name: "Deadlift", pounds: 180 },
  ],
};

// Five rounds of two truths and a lie. "lie" is the position of the false claim, counting
// from 0. "truth" is what shows once someone has picked.
export const quizRounds = [
  {
    claims: [
      "I took up adult gymnastics.",
      "I bench more than I squat.",
      "I went nine for nine at my lifting meet.",
    ],
    lie: 1,
    truth: "I squat 160 and bench 90. It isn't close.",
  },
  {
    claims: [
      "I read ten books in October.",
      "I journaled on 18 days in October.",
      "I had one ice cream flavor all October.",
    ],
    lie: 0,
    truth: "I finished one book.",
  },
  {
    claims: [
      "I trained 16 times in November.",
      "I missed 90 on the bench ten days before my meet.",
      "I averaged 12,000 steps a day in November.",
    ],
    lie: 2,
    truth: "It was 6,170. The lifting was real, the walking less so.",
  },
  {
    claims: [
      "I swim on Sundays.",
      "Everdell is my favorite board game.",
      "I own a board game about birds.",
    ],
    lie: 1,
    truth: "Everdell is beautiful and slow. Wingspan is the one about birds.",
  },
  {
    claims: [
      "My three best lifts add up to 500 pounds.",
      "I took four flights in September and finished zero books.",
      "I'm still thinking about a dinner in Philadelphia.",
    ],
    lie: 0,
    truth: "430 so far. I'm working on it.",
  },
];

// What comes out of the lever. The lever is off the homepage for now (components/Lever.js).
export const moments = [
  { when: "April 2026", text: "Manager at 10am. Gymnast by 6pm." },
  { when: "March 2026", text: "69 workout minutes a day, and four flavors of ice cream. Balance." },
  { when: "October 2026", text: "Shut the laptop on a warm evening and biked to dinner." },
  { when: "April 2026", text: "Ate at Kalaya in Philadelphia. Bomb food. Still thinking about it." },
  {
    when: "December 2026",
    text: "Missed 90 on the bench ten days before the meet. Made it when it counted.",
  },
  { when: "September 2026", text: "Four flights. Zero books finished." },
];

export const monthly = {
  previousMonth: "Oct",
  currentMonth: "Nov",
  caption: "November 2026, next to October. A dash means I'm still counting.",
  rows: [
    { label: "Workout minutes a day", previous: "37", current: "28" },
    { label: "Steps a day", previous: "6,565", current: "6,170" },
    { label: "Days journaled", previous: "18", current: "–" },
    { label: "Books finished", previous: "1", current: "–" },
    { label: "Ice cream flavors", aside: "under investigation", previous: "1", current: "–" },
  ],
};

// Strava plus the hand-kept Lift Swim Repeat log, with sessions in both counted once.
export const training = {
  since: "September",
  summary:
    "31 lifting sessions, 5 swims (about 2.3 miles), 1 yoga class and 1 Pilates class. The watch caught some of them. The rest I wrote down like it's 1995.",
  months: [
    { name: "September", workouts: 8 },
    { name: "October", workouts: 8 },
    { name: "November", workouts: 16, aside: "meet prep" },
    { name: "December", workouts: 6, aside: "so far" },
  ],
};

// One fun thing a day. Kinds: mile, lift, swim, fun. The note is optional, for example:
// 1: { kind: "fun", note: "Tried pistachio." },
export const funCalendar = {
  year: 2027,
  month: 1,
  startNote: "Starts January 1",
  days: {
    1: { kind: "fun", note: "Flew somewhere sunny and hung out with family." },
  },
};

export const reading = [
  { title: "Super Nintendo", by: "Keza MacDonald", kind: "book" },
  { title: "They Can't Kill Us Until They Kill Us", by: "Hanif Abdurraqib", kind: "book" },
  { title: "Freakonomics Radio", by: "Stephen J. Dubner", kind: "podcast" },
  { title: "Right Answers Mostly", by: "Tess & Claire", kind: "podcast" },
];
