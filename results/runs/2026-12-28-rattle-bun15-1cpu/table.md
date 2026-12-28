Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| Astro | 0.33 | 2.35 | 20,002 | 19,691–20,281 | 4.77 | 112 | 478.7 | ✓ |
| bext (PRISM) | 4.81 | 2.68 | 19,021 | 18,885–19,233 | 3.19 | 70 | 906.1 | ✓ |
