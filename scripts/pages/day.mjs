// A day with X0: one working day of somebody who sells lamps, from the first question to the last. Each line follows from the one before it.
// When, what you say, what happened (one line), which page it is about, and its picture (drawn in scripts/designs/day.mjs; js/day.js shows it beside the lines).
import { art, tune, wipe } from "./kit.mjs";

const scene = (name, alt) => art(`day-${name}`, "full", alt);

export const DAY = {
  id: "day",
  name: "A day with X0",
  title: "A Day With X0 Bot: One Working Day, Morning To Night",
  h: "A day with X0.",
  p: "You sell lamps, and the big sale is on Saturday. Or so you think at seven in the morning.",
  hours: [
    [
      "7:10",
      "What’s today?",
      "Four things. The lamp goes first, while the light is good.",
      "planning",
      scene("morning", "X0 comes up over the roofs like the sun. Below it, the four things for today."),
    ],
    [
      "9:20",
      "Only the lamp. Lose the table.",
      "The photo is done before the coffee is.",
      "photo-editing",
      wipe("day-table", "day-clean", "A lamp on a table full of things, and the same lamp with everything else gone."),
    ],
    ["10:15", "Diwali sale. Saturday, 20% off.", "One sentence. Every size you need.", "posters", scene("sizes", "The same sale as a poster, a banner and a story on a phone.")],
    [
      "11:40",
      "Did anybody write?",
      "Eleven people. Nine have an answer. Two are about money, so they wait for you.",
      "mail",
      scene("letters", "Asha’s letter and its answer, and ten more envelopes. Two are black."),
    ],
    [
      "2:30",
      "Take notes.",
      "The boxes are late, so the sale moves to Sunday.",
      "meetings",
      scene("call", "What Dev said, and four days of the week with Saturday crossed out and Sunday ringed."),
    ],
    [
      "2:55",
      "Sunday, not Saturday. On everything.",
      "What took the morning takes a minute.",
      "make-it-again",
      scene("sunday", "The poster, the banner and the story again, and now they say Sunday."),
    ],
    [
      "4:30",
      "Checkout is slow. Fix it.",
      "Found, fixed and tested. You press merge.",
      "fix-code",
      scene("checkout", "9.1 seconds, one price at a time. 0.4 seconds, all at once."),
    ],
    [
      "6:45",
      "A street rap for the reel.",
      "Tabla, dhol, and your lamps all over the feed.",
      "songs",
      scene("speakers", "A wall of loudspeakers under a string of lamps, with X0 in the middle one."),
      tune("cover-street", "street", "Gali Mein", "Street rap"),
    ],
    [
      "11:20",
      "Did I forget anything?",
      "One thing, and it isn’t for tonight. Good night.",
      "talk",
      scene("night", "The same roofs under a moon. X0 is asleep, and all four things are ticked."),
    ],
  ],
};
