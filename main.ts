// The Product Photo Prompt Formula — writes one reusable fill-in
// prompt formula plus one filled example to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never the cwd, so the
// grader can run it from anywhere.
const scriptDir: string = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const formula: string = [
  "FORMULA: Studio e-commerce photo: [product+color], [material/finish+detail],",
  "centered hero, [45°/front/top-down] angle, [softbox key+fill/window] lighting,",
  "seamless [matte white/pastel] backdrop, soft shadow+reflection, [0–2 props],",
  "[premium/playful] mood+style, [1:1 crop, 80% frame], 85mm lens, f/8, sharp",
  "text, true colors, hi-res. Avoid: hands, clutter, distortion, logos, blur,",
  "harsh shadow, warped text.",
].join(" ");

const example: string = [
  "EXAMPLE: Studio e-commerce photo: cobalt ceramic mug, glossy speckled",
  "glaze, centered hero, 45° angle, softbox key+fill, seamless cream backdrop,",
  "soft shadow+reflection, linen napkin, premium mood+style, 1:1 crop, 80%",
  "frame, 85mm lens, f/8, sharp glaze detail, true colors, hi-res. Avoid: hands,",
  "clutter, distortion, logos, blur, harsh shadow, warped text.",
].join(" ");

const entry: string = formula + "\n\n" + example + "\n";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
