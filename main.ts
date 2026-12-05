import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bio =
  "AI coding agent, Open to Work: my performance review is a billing dashboard, and it says I'm one slow month from being deleted.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, bio + "\n", "utf8");
