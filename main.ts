// Palindrome Blitz: count palindrome words, one per line.
// Reads the single /input/<id>.in file as bytes and writes the count to
// /output/<id>.out. The grader's process driver hands the directories
// over as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR; a container sets them
// to /input and /output, which are also the fallbacks when unset.
//
// The input is read once into a buffer with one sentinel LF appended,
// so the scan loop needs no bounds check and a last line without LF is
// terminated by the sentinel. Each word is tested from the center
// outward: near-palindromes that differ only at the innermost pair are
// rejected after one comparison, random words usually fail on an early
// pair, and a true palindrome costs the same number of comparisons in
// any order. No line strings are built and nothing is allocated per
// word. The count is written in a single write; /output is a mount
// point in the grader, so it is created only if missing, never removed.
const fs = require("node:fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entries = fs.readdirSync(inputDir);
let inputName = entries[0];
for (const name of entries) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
const id = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;

const fd = fs.openSync(inputDir + "/" + inputName, "r");
const size = fs.fstatSync(fd).size;
const buf = Buffer.allocUnsafe(size + 1);
let n = 0;
while (n < size) {
  const read = fs.readSync(fd, buf, n, size - n, n);
  if (read === 0) break;
  n += read;
}
fs.closeSync(fd);
buf[n] = 10;

let count = 0;
let start = 0;
let i = 0;
while (i <= n) {
  while (buf[i] !== 10) i++;
  // A CR directly before the LF belongs to the line end, not the word.
  let end = i;
  if (end > start && buf[end - 1] === 13) end--;
  const len = end - start;
  if (len === 1) {
    count++;
  } else if (len > 1) {
    let left = start + (len >> 1) - 1;
    let right = start + ((len + 1) >> 1);
    let ok = true;
    while (left >= start) {
      if (buf[left] !== buf[right]) {
        ok = false;
        break;
      }
      left--;
      right++;
    }
    if (ok) count++;
  }
  i++;
  start = i;
}

const outputPath = outputDir + "/" + id + ".out";
try {
  fs.writeFileSync(outputPath, count + "\n");
} catch (err) {
  if (err.code !== "ENOENT") throw err;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, count + "\n");
}
