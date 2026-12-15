import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text = `ONE FORMULA, SAME FACE — Maya Lock
CHARACTER (never edit): Maya, 28, oval face, warm brown skin, thick black brows, amber eyes, mole on left cheek, long wavy black hair, gold hoops.
STYLE LOCK: soft 3D storybook, matte skin, teal+amber palette, no photorealism.
LIGHT LOCK: warm window key light from left, soft shadows, golden rim.
TEMPLATE: [CHARACTER verbatim]+[STYLE]+[LIGHT], scene:[place+action+outfit], mood:[emotion], camera:[shot/lens], identical face proportions, no extra people, no text.
SAME MAYA, 3 SCENES:
1) Rainy Jakarta market, yellow raincoat, holding mangoes, laughing.
2) Moonlit train window, denim jacket, reading, sleepy smile.
3) Beach sunrise, white dress, flying kite, hair windblown.
Only scene/outfit/mood change; copy face/style/light word-for-word.
CHECKLIST: likeness drift—mole/brows/eyes/skin match ref? light mismatch—still warm from left? palette creep—teal+amber only? hair+hoops present? Any NO: regenerate, tighten lock first.
`;

if (text.length > 1000) {
  throw new Error(`Entry too long: ${text.length} > 1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote entry.txt (${text.length} characters)`);
