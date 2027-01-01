/* Meetings: you listen, X0 writes. */
import { cells, typed, win } from "../pages/parts.js";
const seat = (n, cls = "") => `<figure class="${cls}"><b>${n[0]}</b><figcaption>${n}</figcaption></figure>`,
  todo = (who, what, cls = "") => `<li class="${cls}"><i></i><p>${what}<small>${who}</small></p></li>`,
  wave = `<p class="hum2" aria-hidden="true">${cells(22)}</p>`;
/* the same note in three languages: [language, title, decided, to do] */
const NOTE = [
  ["English", "en", "Menu tasting", "Two desserts, not five.", "Kabir calls the baker by Friday."],
  ["हिन्दी", "hi", "मेन्यू चखना", "पाँच नहीं, दो मिठाइयाँ।", "Kabir शुक्रवार तक बेकर को फ़ोन करेगा।"],
  ["Español", "es", "Prueba del menú", "Dos postres, no cinco.", "Kabir llama al panadero antes del viernes."],
];
export default {
  id: "meetings",
  name: "Meetings",
  line: "You listen. It writes down who does what.",
  title: "AI Meeting Notes With Decisions and To-Dos | X0 Bot",
  card: "You Listen. X0 Writes.",
  about: "Say take notes and X0 Bot writes your meeting up: a summary, the decisions, and the to-dos with who owns each one. Any call, any room, nobody extra on the line.",
  scenes: [
    {
      kind: "desk",
      hue: "pine",
      app: "Call",
      time: "10:00",
      ask: "Take notes.",
      h: "Meetings",
      p: "Say take notes, then just listen. X0 writes down what was decided, and who said they’d do it.",
      get: "Get X0 Bot",
      t: [0.7, 1.7, 3, 4.3],
      html:
        `<div class="call">${seat("Meera", "s1")}${seat("Kabir", "s2")}${seat("Zoya", "s3")}${seat("You")}</div>` +
        win(
          "jot",
          "Notes",
          `<p class="live2" data-at="1">Listening<b data-count="2760" data-rate="520" data-as="clock">0:00</b></p><ul><li data-at="2">${typed("Two desserts, not five", 0.1, 0.1)}</li><li data-at="3">${typed("Kabir calls the baker", 0.1, 0.1)}</li><li data-at="4">${typed("Tasting moves to Tuesday", 0.1, 0.1)}</li></ul>`,
          ' data-at="1"',
        ),
    },
    {
      kind: "desk",
      hue: "pine",
      app: "Notes",
      time: "10:46",
      ask: "Stop notes.",
      h: "An hour of talk. One page.",
      p: "When the call ends the note is there: what it was about, what you agreed, and what happens next.",
      how: ["What it was about", "What was decided", "Who does what"],
      t: [0.9, 1.8, 2.7],
      html: win(
        "note3",
        "Menu tasting",
        `<p class="sum" data-at="1">The spring menu is nearly there. Fewer sweets, better bread, and one more tasting before it’s printed.</p><section data-at="2"><h4>Decided</h4><ol><li>Two desserts, not five</li><li>The tasting moves to Tuesday</li></ol></section><section data-at="3"><h4>To do</h4><ul>${todo("Kabir, by Friday", "Call the baker")}${todo("Zoya", "Print the new menu")}</ul></section>`,
      ),
    },
    {
      kind: "phone",
      hue: "pine",
      h: "Nobody can say “I thought you had it.”",
      p: "Every to-do comes with the name of whoever said yes to it. Put yours on your own list with one tap.",
      how: ["Who does what, by name", "Yours, on your own list", "Ticked off when it’s done"],
      t: [0.6],
      press: [2, "[data-go=mine2]"],
      then: [0.3, 1.5],
      pane: `<div class="duty"><h4>To do</h4><p class="from">From Menu tasting, this morning</p><ul data-at="1">${todo("Kabir, by Friday", "Call the baker")}${todo("Zoya", "Print the new menu")}${todo("You, by Monday", "Book the long table", "yours")}</ul><div class="keys" data-at="1"><button type="button" class="pri" data-go="mine2" data-then="On your list">Add mine to my list</button></div><div class="slot" data-at="2"><small>Monday</small><p><i></i>Book the long table</p></div></div>`,
    },
    {
      kind: "desk",
      hue: "pine",
      app: "Notes",
      time: "12:30",
      h: "Missed it? Read it in your language.",
      p: "Open any note in eighteen languages. Names, dates and amounts come through exactly as they were.",
      how: ["Pick a language", "The whole note changes", "What was really said stays as said"],
      t: [0.5, 2.3, 4.3],
      html: `<p class="tongues up">${NOTE.map(([n], i) => `<span data-at="${i + 1}"${i < 2 ? ` data-off="${i + 2}"` : ""}>${n}</span>`).join("")}</p>${NOTE.map(([, l, t, a, b], i) => `<article class="leaf asis" lang="${l}" data-at="${i + 1}"${i < 2 ? ` data-off="${i + 2}"` : ""}><h3>${t}</h3><p>${a}</p><p>${b}</p></article>`).join("")}`,
    },
    {
      kind: "desk",
      hue: "pine",
      app: "Notes",
      time: "18:00",
      h: "Any call. Any room.",
      p: "X0 listens on your computer, so no stranger joins the call, and it works just as well across a table.",
      how: ["A video call, in whatever app", "A lecture, from the back row", "Two people and a pot of tea"],
      t: [0.5, 2, 3.5],
      html: `<div class="rooms">${[
        ["Video call", "Four people, two cities"],
        ["Lecture", "Row nine, by the window"],
        ["Kitchen table", "Two people, one teapot"],
      ]
        .map(([n, t], i) => `<section data-at="${i + 1}"><h4>${n}</h4><p>${t}</p>${wave}</section>`)
        .join("")}</div>`,
    },
  ],
  know: [
    ["Does a bot join my call?", "No. X0 listens on your own computer, so nobody new appears. Do tell people you’re taking notes."],
    ["What’s in a note?", "A summary, the decisions, the to-dos with names, and everything that was said."],
    ["Where do I find them?", "Under Notes, on your computer and your phone, all searchable."],
    ["What does it run on?", "Windows, Mac and Linux take the notes. You can read them anywhere."],
  ],
};
