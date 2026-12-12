// Palindrome Blitz: count palindrome words, one per line.
// Reads the single /input/<id>.in file as bytes and writes the count to
// /output/<id>.out. The grader's process driver hands the directories over
// as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR; a container sets them to
// /input and /output, which are also the fallbacks when unset.
import * as fs from "node:fs";
import * as path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entries = fs.readdirSync(inputDir);
let inputName = "";
for (const name of entries) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
if (inputName === "") inputName = entries[0];
const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;

const buf = fs.readFileSync(path.join(inputDir, inputName));
const n = buf.length;

// Palindrome test over buf[start..end), comparing the innermost pair of
// letters first and moving outward. Near-palindromes that differ only at
// the innermost pair are rejected after a single comparison, and random
// words usually fail on an early pair too; a true palindrome costs the
// same number of comparisons in any order.
function isPalindrome(start: number, end: number): boolean {
  const len = end - start;
  if (len <= 1) return true;
  let left = start + (len >> 1) - 1;
  let right = start + ((len + 1) >> 1);
  while (left >= start) {
    if (buf[left] !== buf[right]) return false;
    left--;
    right++;
  }
  return true;
}

let count = 0;
let lineStart = 0;
for (let i = 0; i < n; i++) {
  if (buf[i] === 10) {
    // LF ends a line; a CR directly before it belongs to the line end.
    let end = i;
    if (end > lineStart && buf[end - 1] === 13) end--;
    if (end > lineStart && isPalindrome(lineStart, end)) count++;
    lineStart = i + 1;
  }
}
// The last line may have no LF after it.
if (lineStart < n) {
  let end = n;
  if (end > lineStart && buf[end - 1] === 13) end--;
  if (end > lineStart && isPalindrome(lineStart, end)) count++;
}

const outputPath = path.join(outputDir, id + ".out");
try {
  fs.writeFileSync(outputPath, count + "\n");
} catch (err) {
  // /output is a mount point in the grader: create it only if missing,
  // never remove it.
  if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, count + "\n");
}
