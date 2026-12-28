Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| bext (PRISM) | 5.08 | 3.11 | 16,355 | 16,320–16,430 | 3.85 | 73 | 925.6 | ✓ |
| Astro | 0.33 | 3.11 | 11,854 | 11,780–13,046 | 21.06 | 102 | 478.8 | ✓ |
| Next.js | 134.55 | 15.89 | 888 | 886–904 | 97.68 | 222 | 5,049.5 | ✓ |
| Qwik | 34.79 | 55.69 | 693 | 672–702 | 123.52 | 105 | 251.3 | ✓ |
| React Router (Remix) | 113.19 | 21.48 | 631 | 631–645 | 113.90 | 120 | 378.7 | ✓ |
