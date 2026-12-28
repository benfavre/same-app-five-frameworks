Server CPU affinity: `10` (1 logical CPU(s) for the entire server process tree).

| Framework | Client JS (KiB gz) | TTFB p50 (ms) | RPS median | RPS min–max | p99 (ms) | Process start (ms) | Output (KiB) | C/T/S |
|---|---:|---:|---:|---:|---:|---:|---:|:---:|
| Qwik | 34.79 | 10.26 | 4,541 | 4,381–4,547 | 21.60 | 107 | 251.2 | ✓ |
| React Router (Remix) | 113.19 | 17.17 | 2,904 | 2,828–2,973 | 21.85 | 101 | 378.7 | ✓ |
| Next.js | 134.55 | 23.48 | 1,711 | 1,707–1,722 | 52.24 | 265 | 59,929.9 | ✓ |
