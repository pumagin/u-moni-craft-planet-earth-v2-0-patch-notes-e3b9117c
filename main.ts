import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "v2.0: Known issue: the Moon drifts 3.8 cm farther away every year. No fix scheduled; the tides have been notified.";

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = !env
  ? join(process.cwd(), "out")
  : isAbsolute(env)
    ? env
    : resolve(process.cwd(), env);

mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(out, "entry.txt")}`);
