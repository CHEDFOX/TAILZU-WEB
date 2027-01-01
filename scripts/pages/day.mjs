// A day with X0: when, what you say, which page it is about (js/day.js shows its picture beside the lines).
import { card, clip, files, keys, note, peek, rows, sound, todo, x0, you } from "./kit.mjs";

const over = (face, inner) => `<div class="lift">${face}${inner}</div>`;
export const DAY = {
  id: "day",
  name: "A day with X0",
  title: "A Day With X0 Bot: Seven Things, Said Out Loud",
  h: "A day with X0.",
  p: "Seven things, said out loud. Press one.",
  hours: [
    [
      "7:40",
      "What needs me today?",
      "planning",
      over(
        peek("ochre", "a"),
        card(
          "Three things",
          rows([
            ["Dentist", "11:00"],
            ["Rent, due today", "Ready to pay"],
            ["Dinner at Maa’s", "8:00"],
          ]),
        ),
      ),
    ],
    ["8:30", "Make me a street rap.", "songs", over(peek("plum", "l"), sound("street", "Gali Meri", "Tabla, dhol, and a lot of attitude"))],
    [
      "10:10",
      "Tidy my desktop.",
      "files",
      over(
        peek("ash", "r"),
        card(
          "18 files, 3 folders",
          files([
            ["Photos", "9"],
            ["Home", "4"],
            ["Work", "5"],
          ]),
          keys("Keep it", "Undo"),
        ),
      ),
    ],
    [
      "11:30",
      "Checkout is slow. Fix it.",
      "fix-code",
      over(
        peek("moss", "a"),
        card(
          "9.1 seconds, now 0.4",
          todo([
            [1, "Load prices together"],
            [1, "All 212 tests pass"],
          ]),
          keys("Merge", "Ask for a change"),
        ),
      ),
    ],
    ["4:15", "Tell her yes, but after six.", "rewrite", over(peek("sea", "l"), card("", "<p>Yes, happy to! Could we make it after six?</p>", keys("Send", "Change it")))],
    ["7:00", "Film a rickshaw in the rain.", "films", over(peek("red", "r"), clip("day/film", "day/shot-1", "Hear it"))],
    [
      "11:40",
      "You up?",
      "talk",
      x0("Always. What happened?"),
      you("I waved at someone who wasn’t waving at me."),
      over(peek("red", "a", "l"), sound("talk", "There you are. Now sleep.", "Half a minute, out loud")),
    ],
  ],
};
