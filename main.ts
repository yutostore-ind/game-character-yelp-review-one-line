import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, at most 199 characters: a game character rating the player.
// Star verdict first, one concrete habit in the middle, petty sign-off last.
const REVIEW =
  "One star. He skipped my mother's death cutscene, then asked the quest-giver to repeat why we're avenging her. - Elian, orphan since Tuesday";
const LIMIT = 199;
const TARGET = "/output/entry.txt";

function checkReview(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("review must not be blank");
  }
  if (text.length > LIMIT) {
    throw new Error(`review runs ${text.length} characters, over the ${LIMIT} cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must stay on one line");
  }
  if (!text.startsWith("One star. ")) {
    throw new Error("review must open with its star verdict");
  }
  const anchors = [
    "mother's death cutscene",
    "quest-giver",
    "avenging her",
    "Elian",
    "orphan since Tuesday",
  ];
  for (const anchor of anchors) {
    if (!text.includes(anchor)) {
      throw new Error(`review lost its concrete detail: ${anchor}`);
    }
  }
}

function emitReview(): void {
  checkReview(REVIEW);
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, REVIEW, "utf8");
  const written = readFileSync(TARGET, "utf8");
  if (written !== REVIEW) {
    throw new Error("readback does not match the review");
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("review must not end with a newline");
  }
  if (Buffer.byteLength(written, "utf8") !== written.length) {
    throw new Error("review must be plain ASCII so characters equal bytes");
  }
}

emitReview();
