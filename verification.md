# Verification and acceptance

Run from repository root:

```bash
python scripts/build.py
node tests/check.cjs
npm install
npm test
```

The build and syntax/reference checks use only Python and Node standard libraries. The full tests use @napi-rs/canvas (real software-rasterized 2D output) and a synthetic renderer with actual Three.js scene traversal, not an installed GPU. Test output lands in `test-results/`, ignored by Git.

- Recompute exact formulas independently; test min/max, symmetry, degeneracies, undefined cases, units and numerical tolerances.
- The bridge, kite and tangent harnesses exercise the actual compiled lesson scripts, stage seeking, pointer handlers, controls, finite vertices, static caching, overlay animation, fallback pixels and motion toggle. The test replaces the GPU renderer and controls, so it does **not** test an actual browser GPU or touch device.
- The cuboid harness confirms orthogonality, face areas, net non-overlap, state changes, answers and Canvas snapshots.
- General Drinks Horse baseline: JS parsing, local resource checks and independent reflection formula. Its older bundled UI is preserved, not covered by the newer synthetic interaction harness.

For a real browser acceptance run, open demo/index.html in Chrome or Edge: click each model, verify a visible scene at first load and after resize, drag the points, rotate/orbit, switch top view and back, toggle guides/motion, check numeric answers before/after reset and watch auto playback. Disable WebGL in a separate test browser/profile and repeat; test touch on the intended mobile device. Record screenshots, OS/browser/renderer, console errors, and results. Do not mark real WebGL as passed until actually observed.

If distributing, build from a clean extracted directory, check local links, audit private data, licenses and media, and zip the whole folder rather than copying individual HTML pages.
