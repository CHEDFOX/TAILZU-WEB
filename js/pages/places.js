import { GOODS, SHELF } from "../goods/index.js";
/* The pages. title and about are what the browser tab and search engines read, card is a shared link's title (scripts/pages.mjs writes them into the HTML). */
export const HOME = {
  id: "home",
  title: "X0 Bot — The AI Assistant That Does It",
  card: "Just Say It. X0 Does It.",
  about: "One AI assistant on your phone and your computer. Say what you need: X0 plans it, writes it, finds it and fixes it. Anything that matters waits for your yes.",
};
export const DAY = {
  id: "day",
  name: "A day with X0",
  line: "You say it. X0 does it. On your phone, then at your desk.",
  title: "A Day With X0 Bot: What One AI Assistant Can Do",
  card: "A Day With X0",
  about: "One day with an AI assistant, on your phone and at your desk: your day in order, a new song, a tidy desktop, fixed code and a short film, all done by X0.",
};
/* the products: js/goods/ */
export const PLACES = [HOME, DAY, SHELF, ...GOODS];
/* the home page's other screens, so they have no pages of their own */
export const TOWN = { id: "town", name: "Around town" };
export const CONTACT = { id: "contact", name: "Contact" };
