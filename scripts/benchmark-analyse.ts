/**
 * Performance benchmarks for ticket analysis paths.
 *
 * Run: npm run benchmark
 * Profile (Chrome DevTools → Performance → load CPU profile):
 *   npm run benchmark:profile
 */
import { performance } from "node:perf_hooks";

import { analyseTicketRuleBased } from "../lib/rule-based-analyser";
import {
  analyseTicketWithZeroShot,
  clearMlClassifierCacheForTests,
  MAX_TICKET_CHARS_FOR_MODEL
} from "../lib/ml-analyser";

const shortTicket = "The VPN keeps disconnecting when I try to work from home.";
const noKeywordTicket =
  "Something is wrong with my machine and I need help as soon as possible.";
const hugeTicket = `${"Lorem ipsum dolor sit amet. ".repeat(4000)}vpn drops every hour.`;

function ms(t0: number): string {
  return `${(performance.now() - t0).toFixed(2)} ms`;
}

async function main(): Promise<void> {
  console.log("\n=== Ticket analysis benchmarks ===\n");

  // --- Rule-based (sync) ---
  const nRules = 50_000;
  let t = performance.now();
  for (let i = 0; i < nRules; i++) {
    analyseTicketRuleBased(shortTicket);
  }
  console.log(`Rule-based × ${nRules.toLocaleString()} (short ticket, VPN keywords)`);
  console.log(`  total: ${ms(t)}  (~${((performance.now() - t) / nRules).toFixed(4)} ms / call)`);

  t = performance.now();
  for (let i = 0; i < nRules; i++) {
    analyseTicketRuleBased(noKeywordTicket);
  }
  console.log(`Rule-based × ${nRules.toLocaleString()} (no category keyword — worst rule scan)`);
  console.log(`  total: ${ms(t)}  (~${((performance.now() - t) / nRules).toFixed(4)} ms / call)`);

  // --- ML: cold vs warm (singleton pipeline) ---
  clearMlClassifierCacheForTests();
  t = performance.now();
  await analyseTicketWithZeroShot(shortTicket);
  console.log("\nZero-shot ML — first call in process (model load + inference)");
  console.log(`  ${ms(t)}  ← typically the slowest case`);

  const warmRuns = 25;
  t = performance.now();
  for (let i = 0; i < warmRuns; i++) {
    await analyseTicketWithZeroShot(shortTicket);
  }
  const warmAvg = (performance.now() - t) / warmRuns;
  console.log(`Zero-shot ML — next ${warmRuns} calls (reused pipeline)`);
  console.log(`  total: ${ms(t)}  (~${warmAvg.toFixed(2)} ms / call)`);

  // --- Pathological input length (should truncate for model) ---
  t = performance.now();
  await analyseTicketWithZeroShot(hugeTicket);
  console.log(`\nZero-shot ML — ${hugeTicket.length.toLocaleString()} char ticket (truncated to ${MAX_TICKET_CHARS_FOR_MODEL} for model)`);
  console.log(`  ${ms(t)}`);

  console.log("\n=== Summary ===");
  console.log(
    "Worst case: first ML inference after process start (disk + ONNX init). " +
      "Warm path should be orders of magnitude faster than creating a new pipeline each request."
  );
  console.log("");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
