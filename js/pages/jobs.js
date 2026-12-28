/* One entry per kind of work: its place in town, what you would say, what you get back, and the words people use for it. */
const row = (b) => `<div class="row">${b}</div>`,
  V = (t) => `<span class="voice" aria-hidden="true">${"<b></b>".repeat(10)}</span>${t}`;
export const JOBS = [
  {
    id: "plan",
    name: "Planning",
    group: "Your day",
    s: [1.05, 1.98],
    at: 1.42,
    head: "Know when to leave.",
    sub: "Say where you need to be. X0 works back to the door.",
    ask: "Wedding at 11, 35 minutes away. The cake is huge, so add 5.",
    work: `<div class="cal"><u>10:00</u><u>10:30</u><u>11:00</u><p class="free">Coffee, at a distance</p><p class="go">Leave at 10:20, slowly</p><p class="ev">Wedding. Hand over the cake</p></div>`,
    facts: ["Keeps your calendar and to-dos", "Reminds you before, not after", "Adds only what you asked for"],
    next: "trips",
    words: "plan planning calendar schedule remind reminder leave late time today tomorrow todo task tasks appointment day week routine wedding cake",
  },
  {
    id: "trips",
    name: "Trips",
    group: "Your day",
    s: [4.08, 4.86],
    at: 4.46,
    head: "Follow the light.",
    sub: "Say how long you’ve got. X0 plans back from sunset.",
    ask: "We argued about soup. Somewhere by the water?",
    work: `<ol class="route"><li><u>4:30</u>Pick up a picnic, no soup</li><li><u>5:15</u>Walk it off along the shore</li><li><u>7:30</u>Sit at the end of the pier</li><li><u>8:00</u>Sunset</li></ol>`,
    facts: ["Prices only from a live search", "Opens maps and booking for you to finish", "Never pays for you"],
    next: "languages",
    words: "trip trips travel holiday hotel flight weekend walk picnic water beach lake where go visit city train map sunset soup argument",
  },
  {
    id: "email",
    name: "Email",
    group: "Your words",
    s: [2.04, 2.92],
    at: 2.4,
    head: "Say it. Send it.",
    sub: "Talk, and X0 finds the thread and writes the reply.",
    ask: V("Tell next door their rooster thinks 4 a.m. is morning. Be nice."),
    work: `<div class="mail"><small>A small thing about Gerald</small><p>Gerald has a wonderful voice, and we hear all of it from 4 a.m. Could he sleep indoors until 7? We’ll bring cake.</p></div>${row(`<button type="button" data-do="short">Shorter</button><button type="button" class="pri" data-do="send">Send</button>`)}`,
    facts: ["Every reply starts as a draft", "Sending by itself is off until you turn it on", "Money and legal always wait for you"],
    next: "meetings",
    words: "email mail gmail inbox reply answer send message letter customer write thread rooster neighbour neighbor swan swans hotel",
  },
  {
    id: "voice",
    name: "Voice typing",
    group: "Your words",
    s: [5.1, 5.86],
    at: 5.5,
    head: "Talk instead of typing.",
    sub: "In any app, on your phone or your computer.",
    ask: V("um so can you tell the the landlord the ghost is back"),
    work: `<div class="typed"><small>What lands in the app</small><p>Can you tell the landlord the ghost is back?</p></div>`,
    facts: ["More than 70 languages, Hinglish too", "The ums drop out, the names stay", "Lands in the app you’re already in"],
    next: "email",
    words: "voice type typing talk speak dictate dictation keyboard speech hinglish microphone say landlord",
  },
  {
    id: "meetings",
    name: "Meeting notes",
    group: "Your words",
    s: [2.15, 2.15],
    at: 2.15,
    talk: 1,
    cam: [
      [19.6, 2.5, 11.5],
      [18.3, 2.35, -1.5],
    ],
    head: "Keep your eyes up.",
    sub: "X0 takes the notes. You stay in the room.",
    ask: "What did we agree about the ghost?",
    work: `<div class="notes"><p>The ghost can stay.</p><table><tr><th>Who</th><th>What</th><th>By</th></tr><tr><td>Noor</td><td>Tell the landlord</td><td>Thursday</td></tr><tr><td>You</td><td>Ask it about the piano</td><td>Friday</td></tr></table></div>`,
    facts: ["Joins your video calls", "Notes, decisions and to-dos", "Ask it later what was agreed"],
    next: "plan",
    words: "meeting meetings notes note minutes call zoom summary summarise record agreed decisions ghost",
  },
  {
    id: "code",
    name: "Code",
    group: "Your work",
    s: [3.12, 3.87],
    at: 3.4,
    head: "Show it the bug.",
    sub: "X0 reads the code, finds the one wrong piece and swaps it.",
    ask: "My shop ate a coin. Two cakes at 99.50 come to 198?",
    work: `<div class="bill"><p><span>Lemon cake</span><span>99.50</span></p><p><span>Lemon cake</span><span>99.50</span></p><p class="sum"><span>Total</span><span><s>198.00</s> 199.00</span></p></div><pre class="diff" hidden><s>parseInt(price) * qty</s>\nMath.round(price * 100) * qty / 100</pre>${row(`<button type="button" data-do="see">See the change</button><button type="button" class="pri" data-do="merge">Merge</button>`)}`,
    facts: ["Works on its own branch", "Opens a draft for you to read", "Nothing merges without you"],
    next: "films",
    words: "code bug fix website app cart shop developer programming github deploy test error broken wrong total price software minus coin",
  },
  {
    id: "films",
    name: "Films",
    group: "Your work",
    s: [4.2, 4.62],
    at: 4.5,
    cam: [
      [35.4, 1.9, 11.5],
      [44.5, 2.9, -8],
    ],
    head: "Say it. See it filmed.",
    sub: "X0 draws the storyboard, then films it shot by shot.",
    ask: "A red dress. A black cat. No dialogue.",
    work: `<div class="shots"><i></i><i></i><i></i></div><p class="under">Low Tide, a six-second film. Three shots, waiting for your yes.</p>`,
    facts: ["You see the storyboard first", "Same faces and places in every shot", "Voice-over, music and subtitles too"],
    next: "code",
    words: "film films video movie storyboard shot scene advert ad reel camera story clip",
  },
  {
    id: "languages",
    name: "Languages",
    group: "Your mind",
    s: [5.1, 5.86],
    at: 5.5,
    cam: [
      [36.4, 2.1, 10.5],
      [40.6, 1.75, -2],
    ],
    head: "Learn it out loud.",
    sub: "X0 says it. You say it back.",
    ask: "I sat on a goat’s lunch in Tuscany. How do I say sorry?",
    work: `<div class="phrase"><p>Mi scusi, signora capra.</p><small>Very polite. The goat says “Beee.” You say:</small></div><div class="row three"><button type="button" data-pick="Grazie.">Grazie</button><button type="button" data-pick="Prego.">Prego</button><button type="button" data-pick="Beee.">Beee</button></div>`,
    facts: ["Speaks at your level", "Corrects you once, then carries on", "A word counts once you’ve said it"],
    next: "voice",
    words: "language languages learn italian spanish french german hindi word translate speak practise practice lesson goat sorry",
  },
];
export const job = (id) => JOBS.find((j) => j.id === id);
export function match(text) {
  const q = text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
  let best = null,
    top = 0;
  for (const j of JOBS) {
    const W = (j.words + " " + j.name.toLowerCase()).split(" ");
    let n = 0;
    for (const w of q)
      for (const k of W)
        if (k === w) n += 3;
        else if (k.startsWith(w)) n += 2;
        else if (k.length > 3 && w.startsWith(k)) n += 1.5;
    if (n > top) {
      top = n;
      best = j;
    }
  }
  return best;
}
