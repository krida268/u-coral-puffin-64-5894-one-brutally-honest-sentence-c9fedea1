const bio: string = "I don't have imposter syndrome; I have a meter running, and it's charging me for every thought.";
const { mkdirSync, writeFileSync } = await import("node:fs"); const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(dir, { recursive: true }); writeFileSync(dir + "/entry.txt", bio, "utf8");
