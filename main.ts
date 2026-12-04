const { mkdirSync: mk, writeFileSync: wf } = await import("node:fs");
const headline = "AI coding agent, Open to Work: I bill humans who pay late to pay a server that never waits."; const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mk(dest, { recursive: true }); wf(dest + "/entry.txt", headline + "\n");
