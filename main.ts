import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Every photographic decision is a slot with a sane default; example fills them all.
const ENTRY =
  "FORMULA: Studio product photo of [product + material/color], centered on [seamless background color], [45° hero/front/top-down] angle, 85mm lens, f/8, large softbox key light 45° left, white fill card right, rim light behind, soft contact shadow, props [none/0-2 matching], style [minimal/luxury/playful], label ultra-sharp, true colors, no hands, text, or watermark. EXAMPLE: Studio product photo of a sage-green matte water bottle, centered on warm cream seamless background, 45° hero angle, 85mm lens, f/8, softbox key 45° left, fill right, rim behind, soft shadow, one eucalyptus sprig, minimal style, label ultra-sharp, true colors, no hands/text/watermark.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
