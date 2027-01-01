/* Studio: pictures, songs and films, made by saying so and changed the same way. */
import { me, pic, tune, win, x0 } from "../pages/parts.js";
const poster = (src, name, off, at) =>
    `<figure class="poster" data-at="${at}">${pic(src)}<figcaption><b>${name}</b><span>${off}</span><small>All week at Marigold</small></figcaption></figure>`,
  made = (at) =>
    `<div class="made" data-at="${at}"><button type="button" data-go="edit" data-then="Say it">Edit</button><button type="button" data-go="kept" data-then="Saved">Save</button><button type="button" class="again" data-go="again">Reuse</button></div>`;
const TONGUES = [
  ["English", "Hold on tight!", "en"],
  ["हिन्दी", "कसकर पकड़ना!", "hi"],
  ["Español", "¡Agárrate fuerte!", "es"],
  ["日本語", "しっかりつかまって！", "ja"],
];
export default {
  id: "studio",
  name: "Studio",
  line: "Pictures, songs and films, made by saying so.",
  title: "AI Pictures, Songs and Films From a Sentence | X0 Bot Studio",
  card: "Say It. See It. Change It.",
  about: "Make posters, product photos, songs and short films with X0 Bot by saying what you want, then change them the same way. Subtitles in 35 languages.",
  scenes: [
    {
      kind: "phone",
      hue: "plum",
      h: "Studio",
      p: "Pictures, songs and films. Say it, see it, then say what to change.",
      get: "Get X0 Bot",
      t: [0.7, 2.4],
      pane: `<div class="wallp"><p class="you2">A Diwali poster. 30% off.</p>${poster("goods/lamps", "Diwali", "30% off", 1)}${made(2)}</div>`,
    },
    {
      kind: "phone",
      hue: "plum",
      h: "Next festival? Two words.",
      p: "Anything you made can be made again. The look stays yours, and only the words you change are changed.",
      how: ["Tap Reuse on something you made", "Say what’s different this time", "Same look, new occasion"],
      lit: [1, 1, 2],
      press: [1.3, ".again"],
      then: [0.35, 1.2],
      pane: `<div class="wallp"><p class="you2" data-at="1">For Holi. 20% off.</p>${poster("goods/lamps", "Diwali", "30% off", 0)}${poster("goods/powder", "Holi", "20% off", 2)}${made(0)}</div>`,
    },
    {
      kind: "phone",
      hue: "plum",
      at: "8:30 PM",
      spill: "strings",
      h: "Any song you can describe.",
      p: "A rap for a birthday, a tune for the shop, something slow for the train. Sung or not, up to five minutes long.",
      how: ["Say the style and the mood", "Press play", "Ask for another, or a longer one"],
      lit: [1, 2, 2],
      song: 1,
      chat: [me("Rain on a train window. No words."), x0("Close your eyes for this one.", tune("rain"), 1)],
    },
    {
      kind: "cine",
      dark: 1,
      hue: "plum",
      spill: "rain",
      ask: "A rickshaw racing the monsoon. Make it a film.",
      h: "See the film before it’s filmed.",
      p: "X0 writes the script and draws every shot first. Change what you don’t like, then let it roll.",
      how: ["The shots, drawn for you", "Filmed when you say so", "Cut, scored, and up to three minutes long"],
      t: [1.4, 4.4, 6.2],
    },
    {
      kind: "desk",
      hue: "plum",
      app: "Studio",
      time: "16:05",
      ask: "Take the background out.",
      h: "Clear the table. Keep the jug.",
      p: "Send a photo and say what should change. Every version is kept, so you can always go back.",
      how: ["Say the change", "Only that changes", "Undo brings anything back"],
      t: [1, 3.2, 5],
      lit: [1, 1, 2],
      html:
        win("photo", "Jug, for the shop", `<div class="sheet2">${pic("goods/jug", "full")}${pic("goods/jug-cut", "cutout")}<i class="sweep"></i></div>`) +
        `<p class="tools2" aria-hidden="true"><span>Undo</span><span>Redo</span><span>Brighter</span><span>Save</span></p>`,
    },
    {
      kind: "desk",
      hue: "plum",
      app: "Studio",
      time: "17:30",
      h: "Understood in 35 languages.",
      p: "Give X0 a video and pick a language. You get it back with subtitles, timed to every word.",
      how: ["Pick the video", "Pick the language", "Keep the subtitles, or the finished video"],
      t: [0.6, 1.8, 3.4, 5],
      lit: [1, 2, 4],
      html: `<div class="subs">${pic("day/shot-1")}${TONGUES.map(([, t, l], i) => `<p lang="${l}" data-at="${i + 1}"${i < 3 ? ` data-off="${i + 2}"` : ""}>${t}</p>`).join("")}</div><p class="tongues">${TONGUES.map(([n], i) => `<span data-at="${i + 1}"${i < 3 ? ` data-off="${i + 2}"` : ""}>${n}</span>`).join("")}</p>`,
    },
  ],
  know: [
    ["How long can a film be?", "From five seconds to three minutes, with a voice, music and subtitles if you want them."],
    ["Can I change it after?", "As often as you like. Say the change. Every version is kept."],
    ["Which shapes?", "Wide, tall or square, and one film can be cut again into another shape."],
    ["What won’t it make?", "Fakes of real people, and anything made to hurt someone."],
  ],
};
