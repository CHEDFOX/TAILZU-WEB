// The feature pages (mail.html, code.html, studio.html): what they share, and the one script each page has of its own.
// The page says which in data-page on <main>; its script is loaded here, after Blip's renderer, so it can draw him.
import { blip } from "./blip/kit.js";

// Blip's renderer is a classic script that puts itself on window.TailzuBlip. It is added from here, not written into the
// pages, so every feature page gets him the same way; a page that never draws him never pays for him.
export function loadBlip() {
  if (window.TailzuBlip) return Promise.resolve(blip());
  return new Promise((done) => {
    const s = document.createElement("script");
    s.src = "/js/blip/blip.js";
    s.onload = () => done(blip());
    s.onerror = () => done(null);
    document.head.appendChild(s);
  });
}

// His colours here: black, white and greys only. The renderer's own are warm paper tones and one amber for "listening",
// and this site has neither. (The amber is never lit: nothing here calls live().)
export const GREY = { pale: [236, 236, 236], ink: "rgba(17,17,17,.94)", dot: "#ECECEC", sticker: "#111111", glow: "#8A8A8A" };

const page = document.querySelector("main[data-page]");
if (page) {
  const name = page.dataset.page;
  import("./" + name + ".js").catch((e) => console.error("feature page " + name + " failed to load", e));
}
