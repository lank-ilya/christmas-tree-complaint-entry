// Christmas morning, from the corner of the room.
import * as fs from "node:fs";

function complaint(): string {
  const held = "your crooked star, forty ornaments and the cat";
  return `I held ${held} all night, and the only gift under me with my name on it is a dry water bowl.`;
}

const line = complaint();
console.assert(line.length <= 200, `line is ${line.length} characters`);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
process.stdout.write(line + "\n");
