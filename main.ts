// Round schedule (UTC): R1 2026-12-14T00:01, R2 2026-12-15T00:01, final 2026-12-16T00:01.
// Final slot: fresh Dec 14 ETF outflow data, expiry pinned under the put strike.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin Dec. 18: $44,480, as Dec. 14's $289M ETF outflow, the third straight, leaves Friday expiry pinned under the crowded $45,000 puts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
