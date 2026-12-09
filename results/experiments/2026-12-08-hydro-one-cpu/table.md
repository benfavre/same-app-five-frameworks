Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| Hydro.js | 2.46 | 0.88 | 49,306 | 47,739–50,398 | 2.16 | 78 | 11.3 | ✓ |
| Astro | 0.33 | 5.72 | 7,255 | 6,657–7,671 | 25.41 | 144 | 479.4 | ✓ |
| Next.js | 134.55 | 28.21 | 576 | 539–593 | 132.77 | 297 | 5,049.6 | ✓ |
| Qwik | 34.79 | 80.79 | 476 | 443–481 | 157.05 | 160 | 251.3 | ✓ |
| React Router (Remix) | 113.19 | 33.34 | 414 | 386–452 | 179.14 | 157 | 378.7 | ✓ |
