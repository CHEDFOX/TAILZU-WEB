# x0bot.com

No build, no framework, no dependencies. One static page, and the API behind
it for the backend's pages and the downloads.

```
index.html            the page: markup for its four views, the tag manager inline, a <noscript> fallback; loads js/home.js
css/home.css          everything the page looks like
js/home.js            the opening card, the art card's scroll, the form, the wall; js/sheet.js is the card the foot's links open
media/home/           the page's pictures and clips
media/face.svg        Blip's face, the mark in the mast (the film's vector icon, on its own)
js/                   the page's script: paper/ (grain, water, words, glitch: the fabric), stage.js (the fabric's loop, the hand and the scroll on the water, the key), main.js (the film and the views), minis.js and blip/ (the small bots)
css/site.css          the look of the page before this one (not loaded; see The page)
media/meet/           three short muted clips of people on a video call, for the meeting card (Mixkit, free stock video)
api/                  Meta's pixel as Vercel served it; unused on the VPS (see Meta's pixel)
vercel.json           rewrites to the API, headers, the home page's CSP, caching: the one place they are written
csp.mjs               writes index.html's inline hashes into the home page's CSP, then remakes deploy/nginx/
deploy/               the VPS: nginx.mjs (vercel.json → nginx config), nginx/ (its output), ship.sh, check.sh
.github/workflows/    deploy.yml: a push to main checks, then ships to the VPS
robots.txt, og.png, <key>.txt (IndexNow)
favicon.ico, favicon-32x32.png, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png, site.webmanifest
                      the app icon, cut from the brand's master picture (favicon.svg carries the same picture, for the backend's head)
```

## The page

Four views, mostly black and white, on an ordinary page that scrolls (`css/home.css`, `js/home.js`), under a mast
that stays put: the face on the left, the key home on the right. Nothing is drawn
by script: the pictures and clips are files in `media/home/`.

1. **The opening.** One white card in the middle of a white page. "hey X0" is typed and sent, the three dots think for
   a few seconds, and the answer comes: "Here, at your service." Then "let's go home" is typed and sent, the key appears
   in the card, black and empty, the page moves on to the next view by itself, and the key rises to its place in the
   mast and is named: Take me home (`/download`). It plays once; the card then rests on the answer. Someone who scrolls
   on first, or has motion reduced, simply has the key in the mast. At the foot of this view, every device as a mark.
2. **The art card** (`#meanwhile`). The view holds while it is scrolled through. One white card stays still on the
   right, the words stand in white on a black block that runs in from the left edge; the drawing inside it slides out as the next slides in, and its one red shape is drawn once it has arrived.
   The words on the left change with it. Red is used nowhere else.
3. **Join the tribe** (`#handled`). A black sheet in a hairline frame: the invitation and a small form (name, email,
   message) on the left, a clip on the right. The form posts to Xooteq Mail's forms service (`forms.xooteq.online`, the
   key in `js/home.js` is public), which is why that host is in the page's `connect-src`.
4. **The wall** (`#wall`). Three held screens: the quotes, the lab, the team. Each has one large dark picture or clip
   with a word set along it, and small text placed round it; a black panel slides to a new side between screens, and the text on it is white. The lab's clip plays through once when its screen arrives and rests on its last frame. The
   foot's links stay along the bottom and open the same cards as before (`js/sheet.js`). On a phone the wall is not
   held: the three screens follow one another down the page and the foot ends it.

Every position, size and order that used to be an inline style is a small class at the end of `css/home.css` (`.k1`,
`.k2` …), because the page's policy allows no inline styles.

The page before this one (the fabric, the film, the devices, the founders' wall) is no longer loaded. Its files are
still here (`css/site.css`, `js/main.js`, `js/stage.js`, `js/hero.js`, `js/duo.js`, `js/wall.js`, `js/minis.js`,
`js/game.js`, `js/tone.js`, `js/paper/`, `js/blip/`, `media/duo/`, `media/meet/`, `media/wall/`, `media/face.svg`) until
the new page is settled, and are then to be deleted. `js/sheet.js` and `js/util.js` are still in use.

## The download is always a link

Both keys (`[data-get]`, in the mast and at the close) say "Take me home" and
are `/download` in the markup; `js/stage.js` points them at what this device
installs and names the device under the words ("X0 Bot for Mac"): iPhone and iPad (iPadOS's desktop UA included) → the
App Store; Android → Google Play; Windows → the Microsoft installer; Mac →
the `.dmg`; Linux → the `.AppImage` (both straight from `api.x0bot.com`,
so a hundred megabytes never pass through the site's server); ChromeOS and anything
else → `/download`. Without JavaScript the `<noscript>` block says what
Tailzu is and links every device. Every download link carries `data-place`
(`mast`, `noscript`) for the tag manager.

## After any change

```
cd TAILZU-BACKEND/tulmi && npx tsx scripts/sync-site.mts ../../TAILZU-WEB/index.html   # when the backend's head changed (runs csp.mjs too)
cd ../../TAILZU-WEB && node csp.mjs                                                    # after any edit to an inline <script> or <style> (js/ needs none)
node deploy/nginx.mjs                                                                   # after any edit to vercel.json (csp.mjs runs it too)
```

Before a push both checks pass (the sync's `--check` runs `csp.mjs --check`):

```
cd TAILZU-BACKEND/tulmi && npx tsx scripts/sync-site.mts ../../TAILZU-WEB/index.html --check
```

A stale hash stops that block outright: a stale script hash is a blank page.

## What machines read

Only the head comes from the backend: between `SEO:HEAD` and `/SEO:HEAD`,
the title, summary, canonical, link card, icons and structured data (the
"head only" shape of `sync-site.mts`, which names no films and no questions,
since the page shows neither). Never edit between the markers; edit the
backend and sync. The page's words are drawn by its script; a crawler that
runs none reads the head and the `<noscript>` block.

`/languages`, `/languages/<name>`, `/faq`, `/ai-keyboard*`, `/voice-typing*`,
`/sitemap.xml`, `/llms.txt` and `/llms-full.txt` are the backend's (src/seo),
served through the rewrites and canonical here. `/privacy`, `/terms`,
`/pricing` and `/download` are served by the backend too, at these paths
(the home page has no links to them for now; the key goes straight to the
download). So is `/delete-account` (Google Play's account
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

Headers: `X-Frame-Options: DENY` everywhere. The home page's CSP allows its
inline blocks by hash, the tag manager's `<noscript>` frame's one style
attribute by hash (`'unsafe-hashes'`), fonts from Google Fonts, images from
this origin, and GTM's and Meta's hosts; nothing else.

## Google Tag Manager

GTM-KH975V6M, as Google hands it over: the loader straight after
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

Serve the folder (any static server) and open it.

## The API's own copy

`api.x0bot.com/` answers with a 308 to `https://x0bot.com/` (the backend's
`src/routes/demo.ts`), so nobody lands on a stale copy of this page. Until that
backend release is out, the old hand-copied `~/tulmi/site/index.html` is still
served there.
