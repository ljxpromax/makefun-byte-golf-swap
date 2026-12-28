import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(input)[0];
const text = readFileSync(input + "/" + file, "utf8");
const result = text
  .split("\n")
  .map((line) => {
    const chars = [...line];
    for (let i = 0; i + 1 < chars.length; i += 2) {
      [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
    }
    return chars.join("");
  })
  .join("\n");
writeFileSync(output + "/" + file.replace(".in", ".out"), result);
