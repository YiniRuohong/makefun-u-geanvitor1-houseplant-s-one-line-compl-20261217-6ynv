import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { formatLength } from "./log.ts";
import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export type Check = { ok: true } | { ok: false; reason: string };

export function validateSentence(text: string): Check {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    return { ok: false, reason: `length must be ${MIN_LENGTH}-${MAX_LENGTH}` };
  }
  if (text !== text.trimEnd()) {
    return { ok: false, reason: "trailing whitespace" };
  }
  return { ok: true };
}

async function main(): Promise<void> {
  assert(
    SENTENCE.length >= MIN_LENGTH && SENTENCE.length <= MAX_LENGTH,
    `sentence length out of range: ${SENTENCE.length}`,
  );
  assert(SENTENCE === SENTENCE.trimEnd(), "sentence has trailing whitespace");

  const check = validateSentence(SENTENCE);
  if (!check.ok) {
    throw new Error(`invalid sentence: ${check.reason}`);
  }

  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${SENTENCE}\n`, "utf8");

  console.log(`length: ${SENTENCE.length}`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  await main();
}