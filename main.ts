import { mkdirSync, writeFileSync } from "node:fs";

// The tree has had one night to think it over, and it has notes.
const complaint =
  "You chopped me down, strangled me in lights, and now you're mad I dropped three needles on a present the cat already claimed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", complaint + "\n", "utf8");
