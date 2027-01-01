# Homepage animation restoration

## Reference observations

The live homepage showed an animated opening surface and staggered heading, an expanding navigation panel, moving client logos, scroll-triggered heading and card entrances, project hover controls, service artwork interactions, animated metrics, testimonial switching, FAQ expansion and footer entrances. Scroll behavior was inspected in the live browser. Timing and easing were estimated from visible behavior.

## Local findings and changes

The local homepage already had a custom canvas hero, intro timeline, heading reveals, marquee, counter animation, smooth anchor scrolling and several hover effects. These remain in place.

Added scroll entrances for client labels and logos, project cards, studio introduction, process film, testimonial cards, pricing cards, FAQ items, journal cards, newsletter and footer elements. Project images now reveal with a clip transition. Desktop card entrances have a short stagger. Navigation links enter in sequence as the panel opens and the panel transitions closed. FAQ expansion uses a height transition where supported. Testimonial changes animate the quote. New motion respects reduced-motion preferences and keyboard focus.

## Files

- `index.html` loads the homepage motion files.
- `home-motion.css` contains homepage-only transitions.
- `home-motion.js` manages scroll entrances and quote transitions.
- `qa-home-motion.mjs` tests the homepage in headless Chrome.

## Testing

- Ran the local server and compared the homepage with the live reference.
- `node qa-home-motion.mjs` passed at 1440px and 390px with normal motion, and at 390px with reduced motion.
- Tested scrolling through 45 reveal targets, menu open and Escape close, project hover, service artwork hover, detail dialog, FAQ and testimonial switching. The test reported no browser exceptions or failed network loads.
- `node qa-responsive.mjs index.html` passed at 15 widths with reduced motion. The existing test checks menu behavior, page width and local linked assets.
- `git diff --check` passed.

## Remaining limitations

Live timing was estimated visually. Mobile behavior was tested in local Chrome viewport emulation. External links and email submission were not sent or opened during automated tests. Other pages remain unmodified and await individual inspection and testing.

## 2026-12-31 - Restore homepage Our tools row

- Reinstated the commented-out tools strip and the missing closing results-grid tag in `index.html`.
- Made the founder card span three rows; the two metrics stop above the shared tools strip. Restored desktop proportions, consistent gaps, padding and rounded cards in `home-motion.css`.
- Added locally drawn Figma, Linear, Framer, Raycast, Notion and Vercel logo approximations under `assets/tools/`. Preserved all existing HolyKnot text and accent colors.
- CSS marquee repeats seamlessly, pauses on hover, and offers manually scrollable unique items on keyboard focus or reduced motion. No new dependencies.
- Compared the live reference in Chrome with the localhost preview and visually verified desktop and 440px device emulation. The existing photo and typography are retained; the recreated icons and spacing are visual approximations, not original source assets.

## 2026-12-31 — homepage calibration

See HOME-COMPARISON.md for baseline and manual verification. Homepage Lenis wheel duration is now 1.15s and multiplier 1; inner pages retain 1.9s and 0.75. No duplicate Lenis instance or additional dependency. The current headless suite could not connect to Chrome's debug endpoint; manual viewport checks are recorded separately from the earlier QA runs.
