import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in"));
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");

const parts = [];
let held = null;
for (const character of text) {
  if (character === "\n") {
    if (held !== null) {
      parts.push(held);
      held = null;
    }
    parts.push("\n");
  } else if (held === null) {
    held = character;
  } else {
    parts.push(character + held);
    held = null;
  }
}

writeFileSync(outputDirectory + "/" + inputName.replace(/\.in$/, ".out"), parts.join(""));
