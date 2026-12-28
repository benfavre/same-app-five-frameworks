Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| Astro | 0.33 | 2.75 | 16,926 | 16,465–17,165 | 5.58 | 128 | 478.7 | ✓ |
| bext (PRISM) | 5.08 | 3.14 | 16,298 | 15,930–16,483 | 3.55 | 76 | 925.9 | ✓ |
| Qwik | 34.79 | 14.27 | 3,060 | 3,050–3,105 | 30.27 | 121 | 251.2 | ✓ |
| React Router (Remix) | 113.19 | 25.04 | 1,986 | 1,896–1,993 | 31.50 | 111 | 378.7 | ✓ |
| Next.js | 134.55 | 29.29 | 1,222 | 1,210–1,224 | 68.79 | 287 | 59,930.3 | ✓ |
