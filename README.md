# Same App, Five Frameworks

The same 24-product SSR app, counter, persisted theme toggle, and live search in
Next.js, React Router (the Remix entry), Astro, Qwik, and bext. Every measured
request renders fresh HTML.

## Bext v2.0 Pure-Rattle + Bun 1.5.0 `app_runner` — 2026-12-28

Measured on `bext-rbx1` (AMD Ryzen 9 9950X 16-Core / 32 logical CPUs, Linux 6.8,
Node v26.12.1, Bun 1.5.0, oha 1.14.0, Puppeteer 25.16.0). Every warmup, load,
24-product SSR, fresh-render, browser-interaction, and CPU-affinity check passes.
Across all 13 `2026-12-28` benchmark campaigns, the harness verified **36,087,098
HTTP 200 responses with 0 errors**.

### Equal 1-CPU budget (`CPU 10`) — Bun 1.5.0 `app_runner` vs Node 26

Every server process tree is pinned to one hardware thread (`CPU 10`); clients
exclude that physical core and its SMT sibling. Running all five frameworks on
Bext v2.0's Bun 1.5.0 `app_runner` accelerates Astro, Next.js, React Router, and
Qwik **1.69×–6.55×** over Node 26, while **bext (PRISM)** delivers **19,021 RPS**
with the lowest p99 latency (**3.19 ms**) and fastest cold start (**70 ms**).

| Framework | Node 26 RPS (1 CPU) | Bun 1.5.0 `app_runner` RPS (1 CPU) | RPS min–max | TTFB p50 | p99 | Process start | Speedup vs Node 26 / legacy | JS gzip |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Astro | 11,854 | 20,002 | 19,691–20,281 | 2.35 ms | 4.77 ms | 112 ms | 1.69× | 0.33 KiB |
| bext (PRISM) | 7,999* | 19,021 | 18,885–19,233 | 2.68 ms | 3.19 ms | 70 ms | 2.38×* | 4.81 KiB |
| Qwik | 693 | 4,541 | 4,381–4,547 | 10.26 ms | 21.60 ms | 107 ms | 6.55× | 34.79 KiB |
| React Router (Remix) | 631 | 2,904 | 2,828–2,973 | 17.17 ms | 21.85 ms | 101 ms | 4.60× | 113.19 KiB |
| Next.js | 888 | 1,711 | 1,707–1,722 | 23.48 ms | 52.24 ms | 265 ms | 1.93× | 134.55 KiB |

*Legacy baseline for bext (PRISM) on the same `bext-rbx1` host is the tuned
Rust+V8 `bext-server` (`7,999` RPS in [`2026-12-28-bext-legacy-tuned-1cpu`](results/runs/2026-12-28-bext-legacy-tuned-1cpu/table.md)).
Evidence: [`2026-12-28-rattle-bun15-1cpu`](results/runs/2026-12-28-rattle-bun15-1cpu/table.md),
[`2026-12-28-rattle-bun15-other3-1cpu`](results/runs/2026-12-28-rattle-bun15-other3-1cpu/table.md),
[`2026-12-28-five-frameworks-rattle-1cpu`](results/runs/2026-12-28-five-frameworks-rattle-1cpu/table.md),
and [`results/latest-rattle-bun15.json`](results/latest-rattle-bun15.json).

### Full-machine throughput (`bext-rbx1`, unrestricted, c=50)

Configured-server throughput across all 32 logical CPUs (12 workers, concurrency
50), tracing the Rattle IPC fix, kernel `SO_REUSEPORT` balancing, and Bun 1.5.0
bytecode upgrade:

| Configuration | Median RPS | RPS min–max | TTFB p50 | p99 | Process start | Run |
|---|---:|---:|---:|---:|---:|---|
| Pure-Rattle `app_runner` (pre-IPC fix) | 24,640 | 24,312–24,926 | 1.76 ms | 4.46 ms | 61 ms | [`2026-12-28-bext-rattle-full-c50`](results/runs/2026-12-28-bext-rattle-full-c50/table.md) |
| Pure-Rattle `app_runner` (IPC fix) | 78,623 | 77,921–79,037 | 0.50 ms | 2.40 ms | 61 ms | [`2026-12-28-bext-rattle-patched-full-c50`](results/runs/2026-12-28-bext-rattle-patched-full-c50/table.md) |
| Pure-Rattle `app_runner` + 12 `SO_REUSEPORT` | 80,236 | 79,086–80,285 | 0.49 ms | 2.45 ms | 78 ms | [`2026-12-28-bext-rattle-reuseport12-c50`](results/runs/2026-12-28-bext-rattle-reuseport12-c50/table.md) |
| **Pure-Rattle + Bun 1.5.0 + 12 `SO_REUSEPORT`** | **84,345** | **83,973–85,810** | **0.45 ms** | **2.43 ms** | **56 ms** | [`2026-12-28-rattle-bun15-full-c50`](results/runs/2026-12-28-rattle-bun15-full-c50/table.md) |

---

## Compiler Request plans — equal CPU budget, 2026-11-06

The compiler now proves when loaders and layouts cannot use their Request input,
so PRISM can skip constructing it. Loaders and HTML still run fresh on every
request. The pass is opt-in with `BEXT_PRISM_CALL_PLANS=1`.

| Framework | RPS median | RPS min–max | CPU ms/request | p99 |
|---|---:|---:|---:|---:|
| Astro | 4,648 | 4,450–4,696 | 0.2147 | 31.37 ms |
| bext (PRISM), compiler plan on | 3,704 | 3,674–3,947 | 0.2695 | 33.25 ms |

A separate same-binary flag-off/on comparison measures **3,735 → 3,837 RPS (+2.75%)**, with CPU/request changing -2.78%. Astro remains ahead in the matched comparison above.

Each complete server tree shares CPU 10; clients exclude that physical core
and its SMT sibling. Every entry has a 20-second warmup and 15-second load at
50 connections. Flag comparisons use three balanced pairs (AB/BA/AB), and the
Astro/Bext comparison alternates across three sweeps. Every warmup/load/browser,
24-product SSR, fresh-render and CPU-affinity check passes. Profiling and access
logs remain enabled; render-result caching is disabled. Shared-host ranges are
observations, not confidence intervals.

[Compiler change](https://github.com/benfavre/bext/pull/432),
[raw evidence, profiles, controls and identities](results/experiments/2026-11-06-bext-compiler-http/notes.md),
[final qualification](results/experiments/2026-11-06-bext-compiler-http/qualification.json).
Bootstrap reuse was inconsistent and remains unselected.

## Earlier five-framework tuned comparison — equal CPU budget, 2026-11-06

Every framework receives **20 seconds of warmup**, followed by an eight-second load at concurrency 50, repeated in three rotating sweeps. This passes the observed delayed profiler initialization in Bext; continuous profiling and HTTP access logging remain enabled. Bext uses the merged native/SDK source, documented opt-in preparation/hash/scanner/text settings and `--bext-log-filter warn`. Every complete server tree shares CPU 10; clients exclude that physical core and its SMT sibling.

| Framework | RPS median | RPS min–max | CPU ms/request | p99 |
|---|---:|---:|---:|---:|
| Astro | 4,975 | 4,665–5,165 | 0.2007 | 29.13 ms |
| bext (PRISM) | 3,732 | 3,370–3,844 | 0.2680 | 31.45 ms |
| Next.js | 482 | 478–507 | 2.0719 | 165.01 ms |
| Qwik | 471 | 468–486 | 2.1184 | 164.32 ms |
| React Router (Remix) | 368 | 360–379 | 2.7073 | 203.17 ms |

**Astro remains ahead in throughput.** All 15 load/browser entries passed: 238,454 measured HTTP 200 responses, zero load errors and zero CPU-affinity violations. Counter, persisted theme, search/reset, 24-product SSR and fresh render stamps pass for every entry. These short shared-host runs show observed variation, not confidence intervals.

[Raw campaign and identities](results/experiments/2026-11-06-five-frameworks-steady/), [summary](results/experiments/2026-11-06-five-frameworks-steady/summary.json), [qualification](results/experiments/2026-11-06-five-frameworks-steady/qualification.json). The [earlier two-second-warmup comparison](results/experiments/2026-11-06-five-frameworks-merged/notes.md) remains archived. All frameworks benefited from the longer warmup; this is a measurement-method change, not a Bext code speedup.

The [response-writer experiment](results/experiments/2026-11-05-bext-reply-transport/table.md), [reply-read-buffer trial](results/experiments/2026-11-06-bext-read-buffer/table.md), [direct-props serializer trial](results/experiments/2026-11-06-bext-direct-props/table.md) and [text-conversion screen](results/experiments/2026-11-06-bext-text-modes/table.md) did not improve performance and remain unselected. The [profiler-startup probe](results/experiments/2026-11-06-bext-profiler-startup/notes.md) explains the longer warmup; a [JavaScript profiling helper](https://github.com/benfavre/bext/pull/423) is merged with [sample output](results/experiments/2026-11-06-bext-jit-profile/notes.md). The earlier default-settings baseline follows; `results/latest.json` continues to identify that baseline.

## Bext PRISM — full-machine throughput, 2026-11-06

All 24 logical CPUs of the Ryzen 9 5900X (12 physical cores) are available to
the complete server tree. Clients share the host. Three fresh-server entries
per row use 20-second warmups and 15-second loads; profiling, access logs and
fresh rendering stay enabled. The flag-off/on comparison uses the same binary
and SDK in balanced AB/BA/AB order.

| Compiler Request plan | V8 / HTTP | Connections | Median RPS | RPS min–max | Server CPU equivalents | p99 |
|---|---|---:|---:|---:|---:|---:|
| Off | 12 / 12 | 50 | 30,980 | 29,767–31,962 | 12.02 | 4.56 ms |
| On | 12 / 12 | 50 | 37,131 | 33,758–38,979 | 13.98 | 3.04 ms |
| On | 16 / 24 | 200 | 26,018 | 22,764–26,278 | 11.11 | 13.05 ms |

Compiler plans change median 50-connection throughput **+19.86%**. All nine full-machine entries pass: **5,427,612 warmup and 4,166,720 measured HTTP 200 responses**, with zero warmup/load errors. Flag-on entries account for 3,437,953 warmup and 2,775,568 measured HTTP 200 responses. All three 200-connection runs pass the browser/SSR/freshness checks.

The [bounded admission wait](https://github.com/benfavre/bext/pull/430) remains
250 ms with at most 256 waiting requests per site. A full queue or expired
deadline retains 503 + Retry-After. The [earlier disabled-wait control](results/experiments/2026-11-06-bext-site-admission-wait/notes.md)
reproduced 152,122 warmup 503 responses and remains archived. Configured-instance
numbers are separate from the equal-CPU comparison; these short shared-host runs
do not establish a machine ceiling.

[Full raw runs and exact identities](results/experiments/2026-11-06-bext-compiler-http/qualification.json),
[method and validation](results/experiments/2026-11-06-bext-compiler-http/notes.md).

## Default-settings baseline — equal CPU budget, 2026-11-05

**Every server, child process and helper thread is pinned to one hardware thread
(CPU 10).** The load generator is kept off that physical core and its SMT sibling.
Three equal eight-second sweeps per framework, concurrency 50; medians and every
sweep's range below. All raw data, including CPU affinity audits, is retained.

| Framework | Version | RPS median | RPS min–max | TTFB p50 | p99 | JS gzip |
|---|---|---:|---:|---:|---:|---:|
| Astro | 7.4.6 | 4,290 | 4,169–4,336 | 9.93 ms | 36.89 ms | 0.33 KiB |
| bext (PRISM) | 0.2.9* | 2,102 | 2,079–2,175 | 22.94 ms | 65.00 ms | 5.71 KiB |
| Next.js | 16.4.5 | 448 | 441–453 | 28.63 ms | 170.24 ms | 134.55 KiB |
| Qwik | 1.20.3 | 415 | 365–417 | 95.86 ms | 187.43 ms | 34.79 KiB |
| React Router (Remix) | 8.5.1 | 369 | 365–378 | 39.72 ms | 190.14 ms | 113.19 KiB |

*The local bext runtime/toolkit is identified by exact SHA-256 hashes in the
[metadata](results/runs/2026-11-05-one-cpu-final/metadata.json). Its four V8 workers
and one HTTP worker all share the same single CPU. A separate one-V8-worker
control and unrestricted configured-server control are in [RESULTS.md](RESULTS.md).

**Astro leads this equal-CPU comparison.** The previous ~15,900-RPS bext headline
used an unrestricted multi-core configuration. A fresh reproduction of that
configuration consumed about eight CPUs' worth of server CPU time. The original
[configured-server writeup](results/history/2026-11-05-configured-servers.md)
remains archived; those numbers are not per-core results.

Measured on shared activ-2: AMD Ryzen 9 5900X (12 physical cores / 24 logical CPUs),
Node v26.12.1, oha 1.14.0, Puppeteer 25.16.0, Chrome 152.0.7977.75. Affinity imposes
a CPU-access limit; it does not reserve an exclusive core on a shared host. One
Node process can use helper threads, so process counts alone do not define a CPU
budget. TTFB and p99 here are measured under load.

A separate [profile-guided experiment](RESULTS.md#profile-guided-improvement-prepared-page-setup)
measured **2,156 → 2,587 RPS (+20%)** by reusing prepared route/compiler setup,
with no extra CPU or rendered-response caching. It passes source-invalidation
checks but still trails Astro; it is an opt-in result, separate from the headline.

## What is checked

- Fresh rendering: different idle timestamps plus 20 distinct timestamps sampled
  during each measured load test. oha samples from one million query URLs with
  replacement; bext's render-result cache is explicitly disabled.
- All 24 card elements and product names exist in the raw SSR HTML.
- A real browser increments the counter, toggles and persists the theme across a
  reload, filters the expected products with mixed-case input, and restores the
  complete list when the input is cleared. Every framework uses the same typing
  rate and waits for the asserted search DOM state.
- Every warmup and load response is HTTP 200, with no transport errors. The server process
  tree and every thread's affinity are sampled during the load interval. Missing
  or failed evidence, including an escaped CPU mask, prevents publication.

## Reproduce

Requires Linux with `taskset`, Node >=22.23.4, npm, Python 3, oha and Chrome.
Puppeteer downloads a compatible browser during installation;
`CHROME=/path/to/chrome` overrides it.

```bash
npm ci
for fw in next remix astro qwik; do
  (cd "apps/$fw" && npm ci && npm run build) || exit 1
done

export BEXT_BIN=/absolute/path/to/bext-server
export BEXT_SHARED_FRAMEWORK_DIR=/absolute/path/to/bext/sites/shared/framework

# CPU IDs below are for activ-2. Choose available IDs on another host;
# keep the server CPU and its SMT sibling out of the client mask.
npm run benchmark -- --server-cpus 10 --client-cpus 0-9,11-21,23 \
  --bext-v8-workers 4 --bext-http-workers 1 --warmup-seconds 20 \
  --output results/runs/local-one-cpu
npm run summarize -- results/runs/local-one-cpu --publish
```

Each output directory must be new. Occupied ports fail safely; the runner only
stops process groups it starts. `bash harness/run-all.sh` is equivalent to
`npm run benchmark`. Without CPU/worker options, the runner measures unrestricted
configured servers; label that separately from equal-CPU results.

To omit bext, add `--frameworks next remix astro qwik`. Override `--repeats`,
`--duration`, `--warmup-seconds`, `--concurrency`, or `--cold-samples` as needed. Defaults are three
sweeps, three process starts per entry per sweep, a legacy two-second warmup, then
`oha -z 8s -c 50 -w` with HTTP/1.1 keep-alive. The order rotates across sweeps.
`--warmup-seconds 20` is used for the latest steady comparison. `--publish`
updates local results JSON; it does not push to GitHub.

The recovered native/SDK source and measured hash improvement are merged in
[bext PR #419](https://github.com/benfavre/bext/pull/419) and
[PR #420](https://github.com/benfavre/bext/pull/420). Build merged master and add
these settings to the one-CPU command:

```bash
--bext-flag BEXT_PRISM_PREPARED_PAGES=1 --bext-flag BEXT_V8_MULTIPLEX=0 \
--bext-flag BEXT_V8_LEGACY_HASH_HINT=1 --bext-flag BEXT_PRISM_TOKEN_SCAN=1 \
--bext-flag BEXT_V8_PREPARED_TEXT=2 --bext-flag BEXT_PRISM_NATIVE_HTML_SCAN=1
```

The compiler-plan follow-up requires the SDK shipped with [PR #432](https://github.com/benfavre/bext/pull/432) and `--bext-flag BEXT_PRISM_CALL_PLANS=1`.
Use `--warmup-seconds 20 --duration 15` for that comparison.

Keep the same frozen SDK while comparing native binaries. To separate a rebuild
from its opt-in change, use the balanced three-block runner:

```bash
python3 harness/compare-bext-binaries.py --original /path/to/frozen-bext-server \
  --candidate /path/to/rebuilt-bext-server --framework /path/to/frozen-sdk \
  --output results/experiments/local-native-comparison
```

`harness/check-prepared-source.py --legacy-hash-hint 1 --output /path/to/proof.json`
checks page/layout/import/API invalidation and fresh request data in disposable
fixtures. Performance settings are allowlisted; response-cache and process-isolation
overrides are excluded. Reply-writer modes are separately allowlisted only to
reproduce the [rejected transport experiment](results/experiments/2026-11-05-bext-reply-transport/table.md);
they require the unmerged prototype. The reply-read-buffer and direct-props flags
also require their unmerged prototypes ([PR #422](https://github.com/benfavre/bext/pull/422)
and [PR #424](https://github.com/benfavre/bext/pull/424)); both trials were rejected.
Preserve the standalone defaults: setting
`BEXT_V8_SUBPROCESS=1` explicitly skips other standalone defaults in this version.
`--bext-log-filter warn` records a separate detailed-tracing tradeoff; HTTP access
logging is still checked. The [latest merged-source comparison](results/experiments/2026-11-06-five-frameworks-steady/table.md)
measures Bext at 3,732 versus Astro at 4,975 RPS on one CPU. The archived default
baseline remains separate from these opt-in measurements.

## Measurements and limits

Client JS uses uniform gzip level 6 for each external JS resource plus concatenated
inline script bodies, including serialized data. It includes code fetched during
the three interactions; counting stops before the persistence reload. KiB means
1,024 bytes. Astro uses a small vanilla DOM script; the other entries ship their
reactive/resume runtimes.

Process start is spawn-to-first-complete-200 with warm filesystem/compilation
caches, without `npx` overhead. Output sizes exclude separate dependency installs
and server/runtime executables; bext's `.bext` runtime-state directory is not
equivalent to a Node build artifact. No mobile-throttling or navigation-to-
interactive claim is made. Three short sweeps on a shared host show observed
ranges, not confidence intervals.

[Canonical contract](SPEC.md), [CPU-controlled evidence](results/runs/2026-11-05-one-cpu-final/),
and [detailed results and controls](RESULTS.md). Harness integrity tests:
`python3 -m unittest discover -s harness -p 'test_*.py'`.

MIT licensed.
