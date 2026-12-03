import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no network, no randomness — the same line every run.
const LINE =
  "My grandmother's will gave my cousin the china and my brother the house. I got the Wi-Fi password, which she changed the morning she died.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
