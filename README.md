# x0bot.com

No build, no framework. Plain HTML, CSS and ES modules, one page for each address, and the API behind it for the
backend's pages and the downloads. The one library is three.js, cut down to the parts used and kept in the repo
(`js/vendor/`); it loads after the page is up.

```
index.html            the home page, and the mould the other pages are made from
day.html, say.html, plan.html, trips.html, email.html, voice.html, meetings.html, code.html, films.html, speak.html
                      written by scripts/pages.mjs, never by hand: the same page with its own title, summary and words
css/site.css          everything the site looks like; css/nojs.css is for a browser without JavaScript
js/                   the site: app.js decides which page shows, pages/ holds one file for each (archi.md has the whole map)
media/                pictures, the pen's clip and the typeface
scripts/pages.mjs     writes the pages above, the list of modules to fetch early, and pages.xml
api/                  Meta's pixel as Vercel served it; unused on the VPS (see Meta's pixel)
vercel.json           rewrites to the API, redirects, headers, the CSP, caching: the one place they are written
csp.mjs               writes the inline hashes into the CSP, then remakes deploy/nginx/
deploy/               the VPS: nginx.mjs (vercel.json → nginx config), nginx/ (its output), ship.sh, check.sh
.github/workflows/    deploy.yml: a push to main checks, then ships to the VPS
robots.txt, pages.xml (the site's own pages for search engines), og.png, <key>.txt (IndexNow)
favicon.*, apple-touch-icon.png, icon-*.png, site.webmanifest
                      the app icon, cut from the brand's master picture (favicon.svg carries the same picture, for the backend's head)
```

## The pages

Black and white, mostly white. X0 keeps its colours: its visor changes with the kind of work. One turn of the wheel, one
swipe or one arrow key goes to the next whole screen.

- **Home** (`/`). Two screens. First one block, *A day with X0*: a phone turns into a computer with X0 riding on its edge,
  beside a hand that turns a pen. The whole block is the way in, and grows into the page behind it. One scroll down is
  *Around town* (`/#town`): a small mystery in a 3D town. Forty cakes were sent and thirty-nine arrived; five questions
  later you know who ate the other one. Each answer leads to the next question, large blocks in the town turn to show it,
  and what was found is kept in a row under the words. Then *Case closed*: the same five things on an ordinary day, each
  leading to its page.
- **A day with X0** (`/day`). Eleven moments of one day on one screen that turns from phone to computer and back. At ten
  past twelve X0 tidies a desktop: scroll through the five things you say, press one, or just watch. It stops and asks before
  anything that matters.
- **Your say** (`/say`). What X0 asks before it does, and what it keeps.
- **One page for each kind of work**: `/plan`, `/trips`, `/email`, `/voice`, `/meetings`, `/code`, `/films`, `/speak`
  (languages; `/languages` itself is the backend's).

The menu takes a sentence ("reply to my supplier") and goes to the page that does it.

Where a browser has no 3D, stills of the same town stand in, and X0 is drawn flat. With reduced motion nothing moves by
itself. Without JavaScript every page still has its words and the download links.

## The download is always a link

Every "Get X0 Bot" is `/download` in the markup, and the backend sends each device to its own installer or store. Each
link carries `data-place`, so the tag manager can tell them apart.

## After any change

```
cd TAILZU-BACKEND/tulmi && npx tsx scripts/sync-site.mts ../../TAILZU-WEB/index.html   # when the backend's head changed (runs csp.mjs too)
cd ../../TAILZU-WEB && node scripts/pages.mjs                                          # after any edit to index.html, js/pages/jobs.js or js/pages/places.js, or a new file in js/
node csp.mjs                                                                            # after that, and after any edit to an inline <script> or <style>
node deploy/nginx.mjs                                                                   # after any edit to vercel.json (csp.mjs runs it too)
```

Before a push the checks pass (`node scripts/pages.mjs --check`, and the sync's `--check`, which runs `csp.mjs --check`):

```
cd TAILZU-BACKEND/tulmi && npx tsx scripts/sync-site.mts ../../TAILZU-WEB/index.html --check
```

A stale hash stops that block outright: a stale script hash is a blank page.

## What machines read

Only the head comes from the backend: between `SEO:HEAD` and `/SEO:HEAD`,
the title, summary, canonical, link card, icons and structured data (the
"head only" shape of `sync-site.mts`, which names no films and no questions,
since the page shows neither). Never edit between the markers; edit the
backend and sync. The other pages take their head from `scripts/pages.mjs`.
The words are drawn by script; a crawler that runs none reads the head and
the `<noscript>` block. `pages.xml` lists the site's own pages, `sitemap.xml`
the backend's.

`/languages`, `/languages/<name>`, `/faq`, `/ai-keyboard*`, `/voice-typing*`,
`/sitemap.xml`, `/llms.txt` and `/llms-full.txt` are the backend's (src/seo),
served through the rewrites and canonical here. `/privacy`, `/terms`,
`/pricing` and `/download` are served by the backend too, at these paths
(the menu and the page's foot link to them). So is `/delete-account` (Google Play's account
deletion link: sign in with an emailed code and ask for the account to be
deleted, without the app), with the three API calls it makes,
`/v1/account/deletion` and `/v1/account/deletion/web/{code,verify}`.

## The old address, tailzu.space

The same server still answers tailzu.space and www.tailzu.space, for
the apps already installed and links already out there. `vercel.json`'s
`redirects` send every page there to the same path on x0bot.com (301), and
leave alone what is not a page: `/v1/*` (a POST does not survive a redirect),
`/downloads/*` (desktop builds up to 0.4.4 take their update only from
tailzu.space, and follow no redirect off it), `/.well-known/*` (Apple and
Google refuse an app-links file behind a redirect) and `/api/*`. Those keep
being proxied to the API exactly as on x0bot.com. The nginx config made from
`vercel.json` does the same, so this file decides (TAILZU-BACKEND
docs/domain-x0bot.md). www.x0bot.com goes to x0bot.com (308).

## Publishing

The site is on the VPS (91.108.104.168), behind the same nginx as the API: a
push to `main` is the deploy, live in under a minute, once the repo has the
secrets `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS` (without them, deploy by hand with the
command below). GitHub checks that
`deploy/nginx/` and the CSP are in sync, then logs in with a key that can run
only `deploy/ship.sh`, which pulls main, copies the site into a new release
under `/var/www/x0bot.com/releases`, switches `current` to it in one step, and
installs the nginx config only if nginx accepts it (otherwise the old one
stays and the deploy fails). The last five releases are kept.

```
ssh root@91.108.104.168 /opt/x0bot-site/deploy/ship.sh               # deploy by hand
ssh root@91.108.104.168 ROLLBACK=1 /opt/x0bot-site/deploy/ship.sh    # back to the release before
deploy/check.sh                                                       # does the live site answer as it should?
```

`vercel.json` is still where routes and headers are written; `deploy/nginx.mjs`
turns it into `deploy/nginx/x0bot.conf` (and `x0bot.http.conf`, the plain-HTTP
config used until the certificate exists), and refuses anything in it that it
does not know how to say in nginx. `vercel.json` proxies `/v1/site`,
`/v1/site/event`, `/site-events.js`, `/v1/demo/transcribe`, `/v1/pay/*`,
`/v1/account/deletion*`, `/download`, the three installers, the backend's pages and the SEO files to
the API (sent as `api.x0bot.com`, with the visitor's address), and nothing else
of it. `.vercelignore` keeps this file, `archi.md` and `csp.mjs` off the site;
`ship.sh` also leaves out the repo's own machinery (`deploy/`, `api/`,
`scripts/`, `.github/`, `vercel.json`). nginx keeps no access log for the site.

Headers: `X-Frame-Options: DENY` everywhere. The site's own pages share one CSP, which allows their
inline blocks by hash, the tag manager's `<noscript>` frame's one style
attribute by hash (`'unsafe-hashes'`), fonts and images from
this origin, and GTM's and Meta's hosts; nothing else.

## Google Tag Manager

GTM-N85T8VCW, as Google hands it over: the loader straight after
`<meta charset>`, the `<noscript>` frame straight after `<body>`. Custom HTML
tags in the container will not run (inline script is allowed by hash only);
built-in tag templates do, and any other vendor the container loads needs its
hosts added to the CSP.

## Meta's pixel

`<script src="/site-events.js">` in the head is Meta's pixel. The API serves
it (src/routes/site/sitePages.ts) through the rewrite in `vercel.json`, with
the dataset id from the server's `.env`: `META_PIXEL_ID`, and
`META_CAPI_TOKEN` for the Conversions API. A change there needs the API
restarted. Until the id is set the file is one comment. (`api/` is the copy
Vercel ran, kept until the move is settled.)

It reports the page view, `ViewContent` on /download and /pricing, and `Lead`
when a link to an installer or a store is clicked. Each Lead is also posted
to `/v1/site/event`, which copies it to the Conversions
API under the same event id.

It does not load for a visitor whose browser asks not to be tracked (Global
Privacy Control, Do Not Track), nor, while there is no consent banner, for one
whose clock is in Europe.

## Look at it

Serve the folder with a server that knows `/day` is `day.html` (`npx serve` does) and open it. `?flat` shows it without
live 3D; `?check` adds `__x0`, a handle for going to any moment and asking where the page is.

## The API's own copy

`api.x0bot.com/` answers with a 308 to `https://x0bot.com/` (the backend's
`src/routes/demo.ts`), so nobody lands on a stale copy of this page. Until that
backend release is out, the old hand-copied `~/tulmi/site/index.html` is still
served there.
