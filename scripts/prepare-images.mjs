// node scripts/prepare-images.mjs <originals folder>
// Turns the original photos into WebP in src/assets/img (full size plus a phone size) and writes the size manifest.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const from = process.argv[2];
if (!from) throw new Error("Pass the folder with the original photos");
const out = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const PHONE = 860;

const at = (name) => join(from, name);
const photo = (name) => async () => sharp(at(name));
/** Crop in shares of the photo: left, top, width, height. */
const crop = (name, l, t, w, h) => async () => {
  const { width, height } = await sharp(at(name)).metadata();
  return sharp(at(name)).extract({ left: Math.round(l * width), top: Math.round(t * height), width: Math.round(w * width), height: Math.round(h * height) });
};
/** Pulls cool or pale photos towards the warm, dark light of the rest of the set. */
const warm = (open, [r, g, b] = [1, 0.93, 0.8], saturation = 0.9) => async () => sharp(await (await open()).toBuffer()).modulate({ saturation }).linear([r, g, b], [0, 0, 0]);

const outline = "345,147 706,145 711,206 700,232 716,330 735,440 738,800 672,848 318,808 313,490 330,320 344,212";

/** Dyes the paper of the photographed bag, so each region has its own colour. The table and beans stay as they are. */
const dye = (colour, lift) => async () => {
  const { width, height } = await sharp(at("bag.png")).metadata();
  const px = await sharp(at("bag.png")).removeAlpha().raw().toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}"/><polygon points="${outline}" fill="#fff"/></svg>`;
  const mask = await sharp(Buffer.from(svg)).toColourspace("b-w").blur(1).raw().toBuffer();
  for (let i = 0, p = 0; i < mask.length; i++, p += 3) {
    const paper = Math.min(1, Math.max(0, (px[p] - px[p + 2] - 18) / 22));
    const a = (mask[i] / 255) * paper;
    if (!a) continue;
    const light = (0.3 * px[p] + 0.59 * px[p + 1] + 0.11 * px[p + 2]) * lift;
    colour.forEach((c, k) => {
      px[p + k] = Math.min(255, px[p + k] * (1 - a) + light * c * a);
    });
  }
  return sharp(px, { raw: { width, height, channels: 3 } });
};

// A few originals are smaller than the place they fill. They are enlarged once here instead of in the browser.
const jobs = {
  valley: [photo("hero-valley.png"), 1080],
  hands: [photo("hands.png"), 1320],
  roaster: [photo("roaster.png"), 1024],
  drying: [photo("drying.png"), 1536],
  narino: [photo("narino.png"), 1024],
  marleny: [photo("marleny.png"), 1024],
  julian: [photo("julian.png"), 1024],
  ernesto: [photo("ernesto.png"), 1024],
  valentina: [photo("valentina.png"), 1024],
  bag: [photo("bag.png"), 1024],
  pourover: [photo("pourover.png"), 1320],
  cup: [photo("cup.png"), 1024],
  "tasting-bar": [photo("tasting-bar.png"), 2560],
  "bag-wine": [dye([1, 0.42, 0.4], 0.86), 1024],
  "bag-cream": [dye([1, 0.87, 0.68], 1.55), 1024],
  rosa: [warm(crop("rosa.jpg", 0.2, 0.02, 0.6, 0.98), [1, 0.93, 0.82], 0.78), 1000],
  wilmer: [warm(crop("wilmer.jpg", 0.15, 0.1, 0.55, 0.9), [1.02, 0.93, 0.78], 0.8), 1000],
  hernan: [warm(crop("hernan.jpg", 0.25, 0.22, 0.45, 0.78), [0.98, 0.84, 0.72], 0.75), 1000],
  daniela: [warm(photo("daniela.jpg"), [0.98, 0.95, 0.88], 0.95), 1000],
  segundo: [warm(crop("segundo.jpg", 0, 0.03, 1, 0.94), [1.04, 0.95, 0.8], 0.95), 1000],
  libardo: [warm(crop("libardo.jpg", 0.24, 0, 0.6, 1), [1, 0.9, 0.74], 0.75), 1000],
  moka: [warm(photo("moka.jpg"), [0.96, 0.9, 0.8]), 1200],
  kettle: [warm(photo("kettle.jpg"), [0.98, 0.88, 0.76], 1), 1200],
  grinder: [warm(crop("grinder.jpg", 0.16, 0, 0.6, 0.98), [0.98, 0.9, 0.78]), 1000],
  scale: [warm(crop("grinder.jpg", 0, 0.45, 0.56, 0.55), [0.98, 0.9, 0.78]), 960],
  dripper: [warm(crop("grinder.jpg", 0.56, 0.08, 0.42, 0.8), [0.98, 0.9, 0.78]), 860],
  server: [photo("server.jpg"), 1000],
  pourbar: [photo("pourbar.jpg"), 1600],
  darkcup: [photo("darkcup.jpg"), 1400],
  "sack-hands": [photo("sackhands.jpg"), 1800],
  barista: [photo("barista.jpg"), 1600],
  "beans-box": [photo("beansbox.jpg"), 1400],
  burlap: [photo("burlap.jpg"), 1800],
  cloud: [warm(photo("cloud.jpg"), [1, 0.86, 0.72], 0.62), 2560],
  "two-cups": [photo("twocups.jpg"), 1400],
  "morning-cup": [crop("goldcup.jpg", 0.38, 0, 0.56, 1), 860],
  envelope: [photo("envelope.jpg"), 1320],
};

await mkdir(out, { recursive: true });
const manifest = {};
for (const [name, [open, width]] of Object.entries(jobs)) {
  const full = await (await open()).resize({ width, kernel: "lanczos3" }).sharpen({ sigma: name === "tasting-bar" ? 0.8 : 0.4 }).png().toBuffer();
  const info = await sharp(full).webp({ quality: width > 2000 ? 62 : 80 }).toFile(join(out, `${name}.webp`));
  if (width > PHONE) await sharp(full).resize({ width: PHONE }).webp({ quality: 76 }).toFile(join(out, `${name}-phone.webp`));
  manifest[name] = { width: info.width, height: info.height };
  console.log(name, info.width, info.height, `${Math.round(info.size / 1024)} kB`);
}
await writeFile(fileURLToPath(new URL("../src/data/image-manifest.json", import.meta.url)), `${JSON.stringify(manifest, null, 2)}\n`);
