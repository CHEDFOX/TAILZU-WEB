/* Where everything lives. The day is at /day; Around town and the contact form are screens of the home page, so theirs are /#town and /#contact. */
const PATH = { home: "", town: "#town", contact: "#contact" };
export const to = (id) => "/" + (PATH[id] ?? id);
/** Which page an address means: "home" for /, "town" for /#town, or the page's own name. */
const pageOf = (path, hash = "") => {
  const p = path.replace(/^\/|\/$|\.html$/g, ""),
    at = !p || p === "index" ? (Object.values(PATH).includes(hash) ? hash : "") : p;
  return Object.keys(PATH).find((id) => PATH[id] === at) ?? at;
};
export const here = () => pageOf(location.pathname, location.hash);
/** Go to a page without loading the site again. */
export const visit = (id) => history.pushState(null, "", to(id));
/** Tell us whenever the address changes: a link pressed here, back, forward. */
export function onTravel(known, arrive) {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
    const id = pageOf(a.pathname, a.hash);
    if (!known(id)) return; // the backend's pages (pricing, download …) load as pages do
    e.preventDefault();
    if (id !== here()) visit(id);
    arrive();
  });
  addEventListener("popstate", arrive);
}
/** A page the backend serves under this name. */
export const away = (path) => path;
export const MEDIA = "/media/";
