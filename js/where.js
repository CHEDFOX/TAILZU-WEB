/* Where everything lives. Every page has its own address: /day, /email …
   Around town is the home page's second screen, so its address is /#town. Languages is at /speak, because /languages is the list of languages you can type in, which the backend serves. */
const PATH = { home: "", town: "#town", languages: "speak" };
export const to = (id) => "/" + (PATH[id] ?? id);
/** Which page an address means: "home" for /, "town" for /#town, or the page's own name. */
const pageOf = (path, hash = "") => {
  const p = path.replace(/^\/|\/$|\.html$/g, ""),
    at = !p || p === "index" ? (hash === "#town" ? hash : "") : p;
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
