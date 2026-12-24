// JSONL object filter for Node 22: keeps only valid JSON object lines.
const fs = require("fs");
const path = require("path");

function main() {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = fs.readdirSync(inDir)[0];
  const data = fs.readFileSync(path.join(inDir, name), "utf8");
  const lines = data.split("\n");
  const kept = [];
  for (const line of lines) {
    if (line === "") continue;
    let value;
    try {
      value = JSON.parse(line);
    } catch (e) {
      continue;
    }
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      kept.push(line);
    }
  }
  fs.mkdirSync(outDir, { recursive: true });
  const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
  fs.writeFileSync(path.join(outDir, outName), kept.length ? kept.join("\n") + "\n" : "");
}

// Execute the JSONL object filter entrypoint.
main();
