/* Our second Meta pixel, on every page of the site itself. The backend's pages get it from the Google tag they carry; the tag here cannot run it (the CSP lets no
   inline script in, README "Meta's pixel"). It rides on the first one's loader, /site-events.js: where that holds back (Europe, or a browser that asks not to be
   tracked) there is no fbq, and this one stays quiet too. Once it is here, what the first reports afterwards (a press on a store) reaches both. */
const ID = "1727731381617176";
const first = document.querySelector('script[src="/site-events.js"]');
const go = () => {
  if (!window.fbq) return;
  window.fbq("init", ID);
  window.fbq("trackSingle", ID, "PageView");
};
if (window.fbq) go();
else first?.addEventListener("load", go, { once: true });
