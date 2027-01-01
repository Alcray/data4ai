const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC = "/home/aayrapetyan/data4ai/public/lecture-1/logos";
const OUT = path.join(__dirname, "assets", "logos");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const svgs = fs.readdirSync(SRC).filter((f) => f.endsWith(".svg"));
  for (const f of svgs) {
    const out = path.join(OUT, f.replace(".svg", ".png"));
    await sharp(path.join(SRC, f), { density: 300 })
      .resize({ width: 512, height: 512, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(out);
    const meta = await sharp(out).metadata();
    console.log(f, meta.width + "x" + meta.height, Math.round(meta.width / meta.height * 1000) / 1000);
  }

  // video poster cover: lecture flower poster + play badge (stand-in for the
  // browser's <video controls> affordance in the lecture page)
  const badge = Buffer.from(
    `<svg width="960" height="540"><circle cx="480" cy="270" r="54" fill="#111827" opacity="0.75"/><path d="M464 242 L510 270 L464 298 Z" fill="#FFFFFF"/></svg>`
  );
  await sharp("/home/aayrapetyan/data4ai/public/lecture-1/multimodal-flower-poster.jpg")
    .composite([{ input: badge, blend: "over" }])
    .png()
    .toFile(path.join(OUT, "flower-cover.png"));
  console.log("flower-cover.png written");
})();
