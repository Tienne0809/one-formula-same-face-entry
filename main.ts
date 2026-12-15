import { mkdirSync, writeFileSync } from "node:fs";

const entry = `SAME FACE EVERY TIME — REUSABLE FORMULA
Keep 1+2 word-for-word identical; swap only [slots] in 3.
1 FACE LOCK: photorealistic [age/gender/ethnicity], [face shape], [eye color] eyes, [hair], [distinct mark e.g. mole left cheek], natural skin/pores, no beauty filter.
2 STYLE/LIGHT LOCK: 85mm, f/2.8, soft left window light, shallow depth, ultra-detailed, [warm/cool] grade, [4:5].
3 SCENE SLOT: [location], [outfit], [pose], [mood], [background].
3 SCENES: A Cafe: Paris, cream sweater, coffee in hand, soft smile, bokeh. B Office: studio, navy blazer, arms crossed, confident. C Travel: Kyoto, denim jacket, walking to camera, golden hour, blossoms.
NEGATIVE: different person/face, bad hands, extra fingers, plastic skin, distorted eyes, blurry, cartoon, watermark.
CHECKLIST: [ ] locks identical [ ] same seed+reference [ ] same lens/light [ ] change 1 slot [ ] upscale last.
PARAMS: reference 0.7-0.85, fixed seed, CFG 6-8, steps 30-40. Drift? Raise reference, don't rewrite locks.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`entry chars: ${entry.length}`);
