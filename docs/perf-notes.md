# Production bundle

Measured with npm run build on Node 24.24.0 and Vite 7.3.8. Sizes are decimal kB rounded by Vite. Gzip estimates exclude HTTP headers.

| Output in dist/ | Raw kB | Gzip kB |
| --- | ---: | ---: |
| index.html | 1.03 | 0.46 |
| assets/index-CxnCfXjw.css | 2.26 | 0.98 |
| assets/index-GrKVyxx3.js | 233.50 | 73.54 |
| Total | 236.79 | 74.98 |

The board and calendar share React and deadline calculations. Both views live on one screen and there is no large optional dependency to defer. Keep Vite’s default chunking for now. Revisit splitting if opt-in sync adds a client SDK.

There are no runtime images to lazy-load. The README screenshots stay outside dist/.
