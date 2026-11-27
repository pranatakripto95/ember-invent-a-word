import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "Miswave: the awkward second when you wave back at a stranger who was waving at someone behind you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

if (ENTRY.trim().length === 0) throw new Error("entry must not be only whitespace");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (back.trim().length === 0) throw new Error("written entry must not be only whitespace");
if (back.length < 1 || back.length > 140) throw new Error("entry must be 1-140 characters");
console.log(`Wrote ${back.length} characters to /output/entry.txt`);
