import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "By mid-2027, Bitcoin passes $250,000 while AI agents quietly settle more payments than Visa — and gold is the thing your grandfather still brags about.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be empty");
  if (text.includes("\n")) throw new Error("line must be a single line");
  if (text.length > 200)
    throw new Error(`line is ${text.length} chars, over the 200-char cap`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
