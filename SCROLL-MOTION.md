# Scroll motion

All pages load the shared `scroll-motion.js` and `scroll-motion.css`. Existing page-specific masks, reveals, hover effects and canvas timelines remain in charge of their own elements.

## Behavior

- Lenis smooths wheel input over 1.9 seconds with cubic ease-out and a 0.75 wheel multiplier. Same-page links use a 1.15-second transition. Touch gestures and keyboard scrolling remain native.
- GSAP's ticker drives Lenis, and Lenis scroll events update ScrollTrigger.
- Existing project image masks gain a subtle scale transition. Desktop project imagery receives a bounded depth shift.
- Inner-page footer elements and article excerpts reveal as they enter the viewport.
- Same-page links retain hash history. Reduced-motion mode disables the shared controller and its effects.
- ScrollTrigger refreshes after image and font loads. Nested navigation panels, dialogs and the studio client strip keep native scrolling.

## Dependencies

The libraries are served from `vendor/` for offline use. Lenis 1.3.32 was built from the official [pinned source](https://github.com/darkroomengineering/lenis/tree/a115fba97712b40b7ec650fbbefb4883101a9341) under the included MIT license. `build-lenis.mjs` regenerates the classic-script bundle using Node's TypeScript transformation support. The generated bundle is already included, so ordinary site builds need no TypeScript tooling.

GSAP and ScrollTrigger 3.15.1 are the official [distribution files](https://github.com/greensock/GSAP/tree/5e6c35ff8eedea12d4f229129def635277d8b0f2/dist). Their license notices are preserved in the files and refer to the [GSAP standard license](https://gsap.com/standard-license/).

## Verification

Run `node qa-scroll.mjs` with Chrome installed. Set `CHROME_PATH` if Chrome is installed elsewhere. The test covers all HTML pages, wheel interpolation, responsive widths, reduced motion, menus, hash history, fixed navigation and touch scrolling. Run `npm run build` to generate the static `dist/` output.

## Homepage calibration (2026-12-31)

All pages now use 1.15s wheel duration and multiplier 1 following the inner-page calibration. There is still one Lenis instance per document, controlled by GSAP ticker, with the same reduced-motion and native-touch behavior.
