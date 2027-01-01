/* Writing: talk, and it is typed for you, in any app. */
import { cells, typed, win } from "../pages/parts.js";
const ROWS = ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
/* the phone's own keyboard, as the app draws it: the mic, the words, the voice it writes in, and the keys */
const board = (tone) =>
  `<div class="board" aria-hidden="true"><p class="bar1"><i class="ear">${cells(5)}</i><span>${cells(3)}</span><b>${tone}</b></p>${ROWS.map((r) => `<p>${[...r].map((c) => `<i>${c}</i>`).join("")}</p>`).join("")}<p class="low"><i></i><i class="space"></i><i></i></p></div>`;
/* all sixteen, the one in use in black: [the part it comes in] */
const ALL = [
  "Zu",
  "Professional",
  "Friendly",
  "Witty",
  "Concise",
  "Gentle",
  "Playful",
  "Romantic",
  "Executive",
  "Explainer",
  "Hype",
  "Poetic",
  "Shakespeare",
  "Pirate",
  "Movie Trailer",
  "Noir",
];
/* what you say, with the words that will not make it crossed out */
const raw = (l) =>
  `<p class="raw spell" data-at="1" data-off="3" data-pace="0.13" data-late="0.1">${l
    .map(([t, out]) =>
      t
        .split(" ")
        .map((w) => `<i${out ? ' class="cut"' : ""}>${w}</i>`)
        .join(" "),
    )
    .join(" ")}</p>`;
const VOICES = [
  ["Professional", "Your cake is running late. Thank you for your patience."],
  ["Pirate", "Arrr, the cake be late, matey."],
  ["Noir", "The cake was late. In this town, it always is."],
  ["Shakespeare", "Alas, the cake doth tarry still."],
];
export default {
  id: "writing",
  name: "Writing",
  line: "Say it messy. It’s typed clean, in any app.",
  title: "AI Voice Typing and Keyboard That Writes What You Mean | X0 Bot",
  card: "Say It Messy. Send It Clean.",
  about: "Talk in any app and X0 Bot types what you meant: no ums, the right commas, names spelled your way, in 70+ languages. On iPhone, Android, Windows, Mac and Linux.",
  scenes: [
    {
      kind: "phone",
      hue: "clay",
      h: "Writing",
      p: "Say it messy. X0 types what you meant, in any app on your phone or computer.",
      get: "Get X0 Bot",
      t: [0.9, 3.2, 4.3, 5.7, 7.1],
      pane: `<div class="thread"><header>Priya</header><p class="them">Coffee this week?</p><p class="ours" data-at="4">Let’s meet Wednesday at four.</p><p class="them" data-at="5">Perfect. You’re buying.</p></div>${raw([["um so", 1], ["let’s meet"], ["Tuesday, no wait,", 1], ["Wednesday,"], ["like,", 1], ["at four"]])}<div class="entry"><span data-at="3" data-off="4">Let’s meet Wednesday at four.</span></div>${board("Friendly")}`,
    },
    {
      kind: "desk",
      hue: "clay",
      app: "Notes",
      time: "9:20",
      ask: "Shorter.",
      h: "Too long? Say shorter.",
      p: "Kinder, clearer, as a list, in Spanish. Say what it should be and it turns into that.",
      how: ["Select any words, in any window", "Hold your key and say the change", "They’re rewritten where they stand"],
      t: [0.5, 1.5, 2.6],
      html: win(
        "letter1",
        "Letter to the landlord",
        `<h3>Dear Mr Rao</h3><p class="long" data-off="3">I am writing to you today in order to let you know that the tap in the kitchen has, as of last week, unfortunately begun to leak, that it has been getting steadily worse since, and that I would be most grateful if somebody could come and have a look at it at some point.</p><p class="short" data-at="3">The kitchen tap has leaked since last week, and it’s getting worse. Could someone look at it?</p>`,
      ),
    },
    {
      kind: "phone",
      hue: "clay",
      h: "Think in two languages. Send in one.",
      p: "Mix them the way you talk. X0 knows 70 and more, and writes in the one you ask for.",
      how: ["Say it the way it comes out", "Pick how it should sound", "It lands ready to send"],
      t: [0.8, 2.6, 3.6],
      pane: `<div class="thread mailto"><header>New mail</header><p><b>To</b>The bank</p><p><b>About</b>Our 10:30 call</p><p class="out3" data-at="3">I’m running about 10 minutes late. Please go ahead and start.</p></div>${raw([["main 10 min late hoon, shuru karo"]])}<div class="entry none"></div>${board("Clear and polite")}`,
    },
    {
      kind: "phone",
      hue: "clay",
      h: "One sentence. Sixteen voices.",
      p: "Pick a voice and everything you say is written in it. Or teach X0 your own.",
      how: ["Professional, when it counts", "Pirate, when it really doesn’t", "Yours, the rest of the time"],
      lit: [1, 2, 5],
      t: [0.5, 2.3, 4.1, 5.9, 7.7],
      pane: `<div class="tones"><small>You said</small><p>The cake is late.</p>${VOICES.map(([n, t], i) => `<blockquote data-at="${i + 1}" data-off="${i + 2}"><b>${n}</b>${typed(t, 0.06, 0.15)}</blockquote>`).join("")}<blockquote data-at="5"><b>You</b>${typed("Cake’s late. Don’t cut the candles in half again.", 0.06, 0.15)}</blockquote><p class="all16">${ALL.map(
        (n) => {
          const i = VOICES.findIndex(([q]) => q === n) + 1;
          return `<span${i ? ` data-at="${i}" data-off="${i + 1}"` : ""}>${n}</span>`;
        },
      ).join(" ")}</p></div>`,
    },
    {
      kind: "phone",
      hue: "clay",
      h: "Aanya. Not On Ya.",
      p: "Names, streets, the shop on the corner. Teach X0 a word once and it’s right from then on.",
      how: ["Add a name, once", "Or let it learn from what you fix", "Spelled your way, in every app"],
      t: [0.6, 2, 3.4],
      pane: `<div class="mywords"><h4>Your words</h4><p class="chips1"><b>All</b><span>Learned from you</span><span>Added</span></p><ul><li data-at="1"><s>On ya</s><b>Aanya</b></li><li data-at="2"><s>Kora mangala</s><b>Koramangala</b><small>Learned</small></li><li><s>Cheer’s</s><b>Cheers</b></li><li><s>Zo Mato</s><b>Zomato</b></li></ul><div class="try1" data-at="3"><small>You say: on ya’s at the door</small><p>Aanya’s at the door.</p></div></div>`,
    },
  ],
  know: [
    ["How do I start?", "On a computer, hold the right Ctrl key, or right Command on a Mac, and talk. On a phone, switch on the X0 keyboard and tap its key."],
    ["Does it change what I mean?", "No. The ums go and the commas come. Your meaning, names and numbers stay."],
    ["Does it keep my voice?", "No. The sound is deleted once it’s written, unless you turn on history."],
    ["What should I know?", "It needs the internet, it stays out of password boxes, and it never presses send for you."],
  ],
};
