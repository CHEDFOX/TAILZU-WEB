/* Every product, in the order the site shows them. Each has a page of its own (js/pages/goods.js) written in a file of its own here:
   scenes: what is on the screen, in the same shape as a day with X0 (js/pages/scenes.js); how: what happens, line by line, lit as it happens (lit: at which part);
   know: what people ask, and the plain answers. Only what the app does today belongs here. */
import writing from "./writing.js";
import mail from "./mail.js";
import code from "./code.js";
import studio from "./studio.js";
import meetings from "./meetings.js";
import computer from "./computer.js";
import planner from "./planner.js";
export const GOODS = [writing, mail, code, studio, meetings, computer, planner];
export const SHELF = {
  id: "products",
  name: "Products",
  title: "Everything X0 Bot Does: Writing, Mail, Code, Studio, Meetings, Computer, Trips",
  card: "One X0. Seven Ways To Use It.",
  about: "Seven things X0 Bot does, each on a page of its own: writing, business mail, code, pictures and films, meeting notes, your computer, and your days and trips.",
  head: "One X0. Seven ways to use it.",
};
