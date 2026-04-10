# Benchmarks and profiling (ticket analysis)

## Run benchmarks

```bash
npm run benchmark
```

## CPU profile (find hot stacks)

```bash
npm run benchmark:profile
```

Then open Chrome DevTools → **Performance** → load the generated `*.cpuprofile` from the repo root. You should see time dominated by **ONNX Runtime** / **MobileBERT** after the first run, not repeated model initialisation.

## What we measured (typical laptop)

| Case | Notes |
| --- | --- |
| Rule-based × 50k | Sub-millisecond per call; “no keyword” is slightly slower (full rule scan). |
| Zero-shot **first** call | Model download (first time) + ONNX session + inference — slowest phase. |
| Zero-shot **warm** calls | One shared `pipeline` instance; time is mostly **inference** (several hundred ms per request with 8 labels). |
| Huge pasted ticket | Must stay within the model’s **512 token** limit. |

## Root causes fixed

1. **New `pipeline()` on every API request**  
   Symptom: every `POST /api/analyse` paid full load/init cost.  
   Fix: **singleton** `Promise` in [`lib/ml-analyser.ts`](../lib/ml-analyser.ts) so the process reuses one classifier.

2. **Over-long ticket text**  
   Symptom: ONNX error (`512 by 724` broadcast) and wasted work when users paste enormous logs.  
   Fix: truncate to [`MAX_TICKET_CHARS_FOR_MODEL`](../lib/ml-analyser.ts) (safe for MobileBERT’s 512 **token** budget; 480 chars is conservative for English-heavy tickets).

3. **Rule-based micro-waste**  
   Symptom: `toLowerCase()` twice per `analyseTicketRuleBased` call.  
   Fix: [`detectCategoryFromNormalized`](../lib/rule-based-analyser.ts) for a single normalised pass.

## Further optimisation ideas

- Set `HELP_DESK_USE_RULES_ONLY=1` when you want **fast** deterministic responses without the model.
- Swap in a smaller / distilled zero-shot model if latency is still too high.
- Add response caching (hash of normalised text) if identical tickets are common.
