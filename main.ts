import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a complete, lean Node program (main.mjs) that dedupes
// CSV rows — header once unchanged, exact duplicate data rows removed
// keeping first occurrence and order, one trailing empty line ignored.
const program = `// main.mjs — dedupe CSV rows: header once, first occurrence wins.
// Rows compare as whole lines, so quoted commas need no parsing.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Input id from argv, else the lone .in file in /input.
const id = process.argv[2] ??
  readdirSync('/input').find((f) => f.endsWith('.in')).slice(0, -3);
const lines = readFileSync(\`/input/\${id}.in\`, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line

const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header, unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  const size = seen.size;
  seen.add(row); // one hash lookup: size grows only for a new row
  if (seen.size > size) out.push(row);
}
writeFileSync(\`/output/\${id}.out\`, out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
