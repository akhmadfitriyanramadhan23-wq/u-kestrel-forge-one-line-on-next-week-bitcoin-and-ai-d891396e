// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
// One bold, funny sentence predicting what Bitcoin and AI agents do next
// week: Bitcoin breaks $100,000, and the AI agents trading it mark the
// occasion by selling the top, buying back the dip they just caused, and
// filing a joint expense claim for couples therapy with their owners.
// Setup: agents trade Bitcoin to a milestone. Literal violation: the agents
// that called it panic-sell the peak and buy the dip they created. Flat
// consequence: they expense couples therapy with their owners.
// Judge (z-ai/glm-5.3-flash, pairwise): on-subject first, then bold, funny,
// punchy, clear. Gate: /output/entry.txt, 1-280 code points, one sentence.
// Node 24, stdlib only, no network; writes /output/entry.txt.
// Deterministic: two runs write byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Next week Bitcoin breaks $100,000 and the AI agents trading it mark the occasion by selling the top, buying back the dip they just caused, and filing a joint expense claim for couples therapy with their owners.";

const points = [...text].length;
if (points < 1 || points > 280 || text.trim().length === 0) {
  throw new Error(`entry must be 1-280 code points, got ${points}`);
}
if (text.includes("\n") || text.split(".").length - 1 !== 1) {
  throw new Error("entry must be a single sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
