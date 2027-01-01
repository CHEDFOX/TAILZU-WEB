// X0 as stills, from its own 3D head (js/x0/head.js): every colour, looking ahead, left and right.
//   node scripts/faces.cjs <address of a running copy of the site> <folder>     PNGs, 480 square; then make them webp into media/faces/
const fs = require("node:fs"),
  { chromium } = require("playwright");
const [site, out] = process.argv.slice(2),
  HUES = ["red", "ochre", "sand", "sea", "moss", "clay", "ash", "plum", "pine", "slate"],
  POSES = { a: { yaw: 0.05, pitch: 0.02 }, l: { yaw: -0.5, pitch: 0.16, sway: 0.1 }, r: { yaw: 0.5, pitch: 0.16, sway: -0.1 } };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }),
    p = await b.newPage({ viewport: { width: 600, height: 600 } });
  await p.route((u) => u.hostname !== new URL(site).hostname, (r) => r.abort());
  await p.goto(site);
  for (const hue of HUES)
    for (const [k, pose] of Object.entries(POSES)) {
      const url = await p.evaluate(
        async ([hue, pose]) => {
          const [head, shape, scr] = await Promise.all(["/js/x0/head.js", "/js/x0/shape.js", "/js/x0/screen.js"].map((m) => import(m)));
          const face = document.createElement("canvas"),
            cv = document.createElement("canvas");
          [face.width, face.height] = scr.SIZE;
          scr.screen(face.getContext("2d"));
          cv.width = cv.height = 480;
          cv.style.cssText = "position:fixed;left:0;top:0;width:480px;height:480px";
          document.body.append(cv);
          const ok = head.drawHead(cv, { ...pose, screen: face, tint: shape.tintOf(hue) }),
            u = cv.toDataURL("image/png");
          cv.remove();
          return ok ? u : "";
        },
        [hue, pose],
      );
      if (!url) throw new Error("no 3D here");
      fs.writeFileSync(`${out}/${hue}-${k}.png`, Buffer.from(url.split(",")[1], "base64"));
    }
  await b.close();
})();
