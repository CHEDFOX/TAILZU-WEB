# x0bot.com

No build, no framework. Plain HTML, CSS and ES modules, one page for each address, and the API behind it for the
backend's pages and the downloads. The one library is three.js, cut down to the parts used and kept in the repo
(`js/vendor/`); it loads after the page is up.

```
index.html            the home page, and the mould the other pages are made from
day.html, products.html, products/*.html
                      written by scripts/pages.mjs, never by hand: plain pages that can be read without a script
css/                  site.css is every page's (the four sizes, the grid, the header, the foot), home.css the home page's, page.css the other
                      pages', nojs.css is for a browser without JavaScript
js/                   app.js runs the home page; page.js and day.js the little the other pages need (archi.md has the whole map)
media/                pictures, the pen's clip and the typeface
scripts/pages/        the words and pictures of every product and of the day, one file for each category
scripts/pages.mjs     writes the other pages from them, the list of modules to fetch early, and pages.xml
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

Black and white, mostly white, with little on each page. X0 keeps its colours, and looks over the edge of things. On the home
page one turn of the wheel, one swipe or one arrow key goes to the next whole screen; the other pages scroll as pages do.

- **Home** (`/`). Two screens. First one block, *A day with X0*: a phone turns into a computer with X0 riding on its edge,
  beside a hand that turns a pen. The whole block is the way in, and grows into the page behind it. One scroll down is
  *Around town* (`/#town`): a short story in one town, on one day. It is Mia's birthday and you forgot: the last cake at
  the bakery, a full hotel and a table on the pier, a cake to collect while you are stuck at work, a cancelled tram, and dinner by the
  lake. The whole street is in view all the time while the light on it goes from morning to night, and a framed picture hangs over it with a
  close look at the spot the story is at, two thin lines running down to it; it cuts to the answer when X0 has it. The words under it stay
  short and small, with a small block filled for each thing sorted, and it ends in white fireworks. The town is a set built and lit in
  Blender (`scripts/town/`), shown as pictures and, in the frame, short clips; only the fireworks are drawn live.
- **Products** (`/products`). Nine categories (With you, Your day, Out & about, Writing, Work, Pictures & film, Sound, Your computer,
  Code), always in reach at the top. Each is its name, the names of everything X0 does there in a row, and under them one wide stage:
  what the chosen thing is for in a line, then what you say, what X0 does and what you get, side by side. Point at a name and the stage
  becomes that thing happening, press it and its page opens. Left alone, a category that is being looked at goes on by itself.
  In a narrow window the stage has two parts, or one, and the steps go by one at a time.
- **A product** (`/products/<name>`), one page for each thing X0 does. All have the same shape: what it is; a wide stage
  where it happens in order (your words beside the thing it is about, photographed in black and white; the steps ticked off with a detail each; the result building itself);
  *In short*, three things about it in large letters on black, a number among them counting up to what it says; three examples with the
  words that asked for them; three plain answers, the question small and the answer in full voice; and the names of what else is in its
  category. Few words, each worth reading, and real results; nothing that is only decoration. Every thing has one small movement of its
  own: a letter comes out of its envelope, a button goes down, a record turns.
  X0's face is on the home page and nowhere else on the site.
  Only what the app does today is there, with its limits; the people, shops and projects in the pictures are made up.
- **A day with X0** (`/day`). One working day of somebody who sells lamps, in nine lines from 7:10 to 11:20, each following from the one
  before, and a picture beside them: press a line and it shows that. Left alone, the day goes by. Each line leads to its product.
  The songs, the film and the two voices of the talk are samples made for the site (`media/day/`), not recordings of X0's own work.
  Nothing makes a sound until somebody asks for it.

The header and the foot lead to them, and to the backend's pages. The credits are in the foot.

There are four sizes of letters, and no others: `--t1` 12, `--t2` 14, `--t3` 16 and `--t4` 32. Every distance is a number of `--g`, a step of 8.
Both grow together on a big screen and never shrink, so each window shows the same page; a narrow one only puts things under each other.

Every word starts with a capital, and nothing can be selected or dragged but what someone types: both are one rule on `body` in
`css/site.css`, so words are written here in ordinary case. A name with letters of its own (iPhone, three.js) goes in
`class="asis"`, a time is written `7:45 AM`, and words drawn on a canvas are written with their capitals. The backend's pages do the
same in `src/routes/site/capitals.ts`.

Where a browser has no 3D, X0 is drawn flat. With reduced motion nothing moves by
itself. Without JavaScript every page still has its words and the download links.

## The download is always a link

Every "Get X0 Bot" is `/download` in the markup, and the backend sends each device to its own installer or store. Each
link carries `data-place`, so the tag manager can tell them apart.

## After any change

```
node scripts/pages.mjs    # after any edit to index.html or scripts/pages/, or a new file in js/
node csp.mjs              # after that, and after any edit to an inline <script> or <style>
node deploy/nginx.mjs     # after any edit to vercel.json (csp.mjs runs it too)
```

Before a push the checks pass: `node scripts/pages.mjs --check && node csp.mjs --check`.

A stale hash stops that block outright: a stale script hash is a blank page.

## What machines read

Every page's title, summary and shared-link card come from `scripts/pages/`;
`scripts/pages.mjs` writes them into the HTML. What X0 Bot is, as structured
data, stands between `FACTS` markers in `index.html`. The backend writes none of
it. The products and the day are whole in their HTML (the answers, and the steps, as structured data too). The home page is
drawn by script; a crawler that runs none reads its head and the `<noscript>` block, which links to every page.
`pages.xml` lists the site's own pages, `sitemap.xml`
the backend's.

`/languages`, `/languages/<name>`, `/faq`, `/ai-assistant`, `/ai-meeting-notes`, `/ai-keyboard*`, `/voice-typing*`,
`/sitemap.xml`, `/llms.txt` and `/llms-full.txt` are the backend's (src/seo),
served through the rewrites and canonical here. `/privacy`, `/terms`,
`/pricing` and `/download` are served by the backend too, at these paths
(the header and the foot link to them). So is `/delete-account` (Google Play's account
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

`js/pixel.js` adds our second pixel, 1727731381617176, on the site's own pages. The
backend's pages get that one from the Google tag they carry (GTM-KH975V6M), so it belongs
in neither `/site-events.js` nor GTM-N85T8VCW: a page would be counted twice. It starts only when
the first one has started.

Neither loads for a visitor whose browser asks not to be tracked (Global
Privacy Control, Do Not Track), nor, while there is no consent banner, for one
whose clock is in Europe.

## Look at it

Serve the folder with a server that knows `/day` is `day.html` (`npx serve` does) and open it. `?flat` shows it without
live 3D; `?check` adds `__x0` on the home page, a handle for going to any screen and asking where the page is.

## The API's own copy

`api.x0bot.com/` answers with a 308 to `https://x0bot.com/` (the backend's
`src/routes/demo.ts`), so nobody lands on a stale copy of this page. Until that
backend release is out, the old hand-copied `~/tulmi/site/index.html` is still
served there.
