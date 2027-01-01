// Everything X0 does, by category, in the order the site shows it. Each category is a file beside this one; hue is the colour X0 has there.
// Only what the app does today belongs in them: what each page says was read from the app's own code and checked against the live service.
import code from "./code.mjs";
import computer from "./computer.mjs";
import out from "./out.mjs";
import pictures from "./pictures.mjs";
import sound from "./sound.mjs";
import withYou from "./with-you.mjs";
import work from "./work.mjs";
import writing from "./writing.mjs";
import yourDay from "./your-day.mjs";

export const GROUPS = [withYou, yourDay, out, writing, work, pictures, sound, computer, code];
export const SHELF = {
  id: "products",
  name: "Products",
  title: "Everything X0 Bot Does, From Writing To Films",
  h: "Everything X0 does.",
  p: "One assistant, on your phone and your computer. Choose what you’d hand over first.",
};
