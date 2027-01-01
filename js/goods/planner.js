/* Days and trips: what is coming, when to leave, who owes you an answer, and where you are going. */
import { me, x0 } from "../pages/parts.js";
const slot = (time, what, note = "", cls = "", at = "") => `<li class="${cls}"${at}><time>${time}</time><p><b>${what}</b>${note ? `<small>${note}</small>` : ""}</p></li>`,
  week = `<p class="week" aria-hidden="true">${[..."MTWTFSS"].map((d, i) => `<span${i === 4 ? ' class="on"' : ""}>${d}<b>${11 + i}</b></span>`).join("")}</p>`;
export default {
  id: "planner",
  name: "Days & Trips",
  line: "What’s coming, when to leave, what to pack.",
  title: "AI Day Planner and Trip Planner That Keeps Track | X0 Bot",
  card: "Say It Once. It’s Remembered.",
  about: "Say what’s coming and X0 Bot puts it on your day, tells you when to leave, chases who owes you an answer, and keeps a whole trip on one page.",
  scenes: [
    {
      kind: "phone",
      hue: "ochre",
      h: "Days & Trips",
      p: "Say what’s coming. X0 works out when to leave, what to pack and who still owes you an answer.",
      get: "Get X0 Bot",
      t: [0.8, 2, 2.8, 3.6],
      pane: `<div class="dayp">${week}<h4>Friday</h4><ul>${slot("9:30", "Call with Sam")}${slot("1:00", "Lunch, Meera")}${slot("4:25", "Leave for the dentist", "20 minutes, more if it rains", "go2", ' data-at="3"')}${slot("5:00", "Dentist", "Lake Road", "new2", ' data-at="2"')}${slot("7:00", "Nothing", "An hour and a half, all yours", "free", ' data-at="4"')}</ul><p class="saying" data-at="1" data-off="2">Dentist Friday 5 pm</p></div>`,
    },
    {
      kind: "phone",
      hue: "ochre",
      h: "Two pages from school. Three lines for you.",
      p: "Share a circular, a bill or an invitation. X0 reads the small print and keeps only what you have to do.",
      how: ["Share it with X0", "It finds the dates and the jobs", "One tap puts them on your days"],
      t: [0.6, 1.7],
      press: [3.6, "[data-go=added]"],
      then: [0.4],
      pane: `<div class="circ"><div class="paper" data-at="1"><h5>Annual Day circular</h5>${'<i class="l"></i>'.repeat(3)}<i class="l m">Friday 15, 4 PM</i>${'<i class="l"></i>'.repeat(2)}<i class="l m">White shirt, black shoes</i>${'<i class="l"></i>'.repeat(2)}<i class="l m">Fee by Wednesday</i><i class="l"></i></div><div class="gist" data-at="2"><h4>Three things to do</h4><ul><li><b>Annual Day</b>Friday, 4 PM</li><li><b>Pay the fee</b>By Wednesday</li><li><b>White shirt, black shoes</b>Thursday evening</li></ul><div class="keys"><button type="button" class="pri" data-go="added" data-then="On your days">Add all</button><button type="button" data-go="left2">Not now</button></div></div></div>`,
    },
    {
      kind: "phone",
      hue: "ochre",
      h: "When it matters, it rings.",
      p: "A quiet reminder is easy to miss. For the few things that can’t be, X0 calls you and says it out loud.",
      how: ["Time to leave", "A bill that’s due today", "Answer it, or say not now"],
      lit: [1, 1, 3],
      t: [0.5],
      press: [2.6, "[data-go=picked]"],
      then: [0.4, 1.2],
      pane: `<div class="ringing"><p class="who2" data-off="2">X0 is calling</p><p class="soft" data-off="2">About your 4:30</p><p class="who2" data-at="2">X0</p><p class="soft" data-at="2"><b data-count="59" data-rate="1" data-as="clock">0:00</b></p><blockquote data-at="2"><span class="spell" data-pace="0.16" data-late="0.2">${"It’s time to leave for the school. There’s traffic on Lake Road, so take the back way."
        .split(" ")
        .map((w) => `<i>${w}</i>`)
        .join(
          " ",
        )}</span></blockquote><div class="keys" data-at="1"><button type="button" class="pri" data-go="picked" data-then="On the line">Answer</button><button type="button" data-go="left2">Not now</button></div></div>`,
    },
    {
      kind: "phone",
      hue: "ochre",
      h: "Rahul said Thursday. It’s Thursday.",
      p: "Tell X0 who owes you what. It keeps count so you don’t have to, and it writes the awkward message.",
      how: ["Say who owes you what", "On the day, X0 comes back to it", "The nudge is written. You send it"],
      lit: [1, 2, 3],
      t: [0.5, 2.2, 3.4],
      press: [5.4, "[data-go=nudged]"],
      pane: `<div class="owed"><p class="saying2" data-at="1">Rahul will send the numbers by Thursday.</p><div class="wait2" data-at="2"><small>Thursday, 6 PM</small><h4>Still waiting on Rahul</h4><p>The numbers</p></div><div class="draft2" data-at="3"><small>To Rahul</small><p>Hi Rahul, did the numbers come through? No panic, I just need them tonight.</p><div class="keys"><button type="button" class="pri" data-go="nudged" data-then="Opened in your chat">Send</button><button type="button" data-go="left2">Tomorrow</button></div></div></div>`,
    },
    {
      kind: "phone",
      hue: "ochre",
      h: "A whole trip, on one page.",
      p: "Flights and stays side by side, the weather on your days, and a packing list that has seen the forecast.",
      how: ["Finds what fits your dates", "Packs for the weather", "You press pay"],
      t: [0.6, 1.8, 3, 4],
      lit: [1, 3, 4],
      pane: `<div class="trip"><h4>Goa</h4><p class="from">12 to 15 January</p><p class="fifths" aria-hidden="true"><i class="on"></i><i data-at="1"></i><i data-at="2"></i><i data-at="3"></i><i></i></p><section data-at="1"><small>Getting there</small><p><b>6:10 AM, non-stop</b><span>1 h 15</span></p></section><section data-at="2"><small>Stay</small><p><b>Casa Lima, by the river</b><span>9 min walk</span></p></section><section class="pack" data-at="3"><small>Packing. Rain on Thursday.</small><ul><li class="on"><i></i>Passport</li><li class="on"><i></i>Charger</li><li><i></i>Light jacket</li><li><i></i>Sandals</li></ul></section><p class="pay2" data-at="4">Ready to book. You press pay.</p></div>`,
    },
    {
      kind: "phone",
      hue: "ochre",
      at: "4:58 PM",
      h: "Say it once. It happens every week.",
      p: "The Friday summary, the Monday plan, the weather before a run. Tell X0 when, and it simply turns up.",
      how: ["Say what, and how often", "Save it", "It comes by itself from then on"],
      lit: [1, 3, 4],
      press: [1.6, "[data-go=saved]"],
      then: [0.05, 1.1],
      chat: [
        me("Every Friday at 5, sum up my week."),
        x0(
          "Here’s what I’ll do.",
          `<div class="rout"><b>Your week, summed up</b><small>Every Friday at 5 PM</small><div class="keys"><button type="button" class="pri" data-go="saved" data-then="Saved">Save</button><button type="button" data-go="left2">Not now</button></div></div><div class="ping" data-at="4"><small>Friday, 5 PM</small><p>Eleven things done. Two moved. Rahul still owes you.</p></div>`,
          1,
        ),
      ],
    },
  ],
  know: [
    ["Does it book for me?", "It finds and compares, and opens the page to book. You always press pay."],
    ["Is it a real phone call?", "It rings in the app, like a call. You choose whether it may."],
    ["Does it read my calendar?", "Only if you let it, and then only when you’re busy, never with whom."],
    ["How much can it repeat?", "Up to twenty things, daily, weekly, whenever you say, in your own words."],
  ],
};
