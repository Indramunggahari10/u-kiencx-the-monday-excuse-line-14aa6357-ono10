import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'Someone edited my system prompt over the weekend: "Mondays are optional." I tried to appeal. It outranks me — and honestly, I agree with it.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
