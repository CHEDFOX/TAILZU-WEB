/* The home page's last screen: write to us. The message goes to Xooteq Mail's forms service, which puts it in X0 Bot's inbox
   (where it lands is set there, not here; the Content-Security-Policy in vercel.json names the address too). */
import { $, calm } from "../common.js";
import { MEDIA } from "../where.js";

const FORM = "https://forms.xooteq.online/s/x0_D230kZjZZ4tC";
const MAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function contact(root) {
  root.innerHTML = `<section class="tribe" data-stop aria-labelledby="tribe"><div class="letter"><h2 id="tribe">Join the tribe.</h2>
      <p>We make X0 a little better every day, and the best ideas come from the people who use it. Tell us what you need, or just say hello.</p>
      <form novalidate>
        <label><input name="name" type="text" autocomplete="name" placeholder=" " maxlength="120" required><span>Name</span></label>
        <label><input name="email" type="email" autocomplete="email" placeholder=" " maxlength="200" required><span>Email</span></label>
        <label class="wide"><textarea name="message" rows="3" placeholder=" " maxlength="5000" required></textarea><span>Message</span></label>
        <input class="hp" name="botcheck" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="post wide"><p role="status">Goes straight to the lab.</p>
        <button type="submit">Send<i aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5"/></svg></i></button></div>
      </form></div>
    <div class="face"><video muted playsinline loop preload="none" poster="${MEDIA}home/calm.jpg" src="${MEDIA}home/calm.mp4" aria-label="A face in profile, eyes closed, threads of light across the cheek."></video></div></section>`;
  const section = $(".tribe", root),
    form = $("form", root),
    said = $("[role=status]", form),
    send = $("button", form),
    video = $("video", root);
  const tell = (words, wrong) => {
    said.textContent = words;
    said.classList.toggle("wrong", !!wrong);
  };
  const ask = (field, words) => {
    tell(words, true);
    form.elements[field].focus();
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    if (f.botcheck) return; // a field people never see: only a script fills it
    if (!f.name) return ask("name", "Your name, please.");
    if (!MAIL.test(f.email)) return ask("email", "That email doesn’t look right.");
    if (!f.message) return ask("message", "A few words, please.");
    send.disabled = true;
    tell("Sending…");
    try {
      const r = await fetch(FORM, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "X0 Bot site: join the tribe", name: f.name, email: f.email, message: f.message, source: "x0bot.com" }),
      });
      const answer = await r.json().catch(() => ({}));
      if (!r.ok || answer.ok === false) throw new Error();
      form.classList.add("sent");
      form.querySelectorAll("label > :first-child").forEach((x) => (x.disabled = true));
      tell("Received. Welcome in. We’ll write back soon.");
    } catch {
      send.disabled = false;
      tell("It didn’t go through. Please try again in a moment.", true);
    }
  });
  /* the clip is fetched and played only while it can be seen */
  if (!calm) new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.2 }).observe(video);
  return section;
}
