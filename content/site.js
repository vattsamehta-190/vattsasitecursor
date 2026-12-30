// Everything that changes month to month lives here.

export const email = "VattsaMehta@gmail.com";

export const lifting = {
  goal: 495,
  source: "Best lifts from Lift Off NYC, 2026.",
  lifts: [
    { name: "Squat", pounds: 160 },
    { name: "Bench", pounds: 90 },
    { name: "Deadlift", pounds: 180 },
  ],
};

// "lie" is the position of the false claim, counting from 0.
export const quizRounds = [
  {
    claims: [
      "I took up adult gymnastics.",
      "I bench more than I squat.",
      "I went nine for nine at my lifting meet.",
    ],
    lie: 1,
  },
  {
    claims: [
      "I read ten books in October.",
      "I journaled on 18 days in October.",
      "I had one ice cream flavor all October.",
    ],
    lie: 0,
  },
  {
    claims: ["I swim on Sundays.", "I own a board game about birds.", "Everdell is my favorite board game."],
    lie: 2,
  },
];

// What comes out of the lever.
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
  days: {},
};

export const reading = [
  { title: "Super Nintendo", by: "Keza MacDonald", kind: "book" },
  { title: "They Can't Kill Us Until They Kill Us", by: "Hanif Abdurraqib", kind: "book" },
  { title: "Freakonomics Radio", by: "Stephen J. Dubner", kind: "podcast" },
  { title: "Right Answers Mostly", by: "Tess & Claire", kind: "podcast" },
];
