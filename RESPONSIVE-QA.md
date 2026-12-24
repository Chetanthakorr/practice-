# HolyKnot responsive QA

## Changes

- Reduced the footer wordmark size on mobile and corrected the blog footer scale to prevent page overflow.
- Kept the desktop homepage headline on three lines by adjusting its width and font size.
- Corrected whitespace in email destinations and phone links that disagreed with the displayed number.
- Added a scrollable menu panel for short mobile screens.

## Verification

Chrome was tested at 320, 360, 375, 390, 430, 568, 600, 768, 844, 1024, 1280, 1366, 1440, 1920 and 2560 px. The 568 and 844 px tests used short landscape heights. The table reports document overflow checks, which do not establish that every component is visually correct.

| Page | Mobile | Tablet | Desktop |
|---|---|---|---|
| index.html | Pass | Pass | Pass |
| Craft.html | Pass | Pass | Pass |
| studio.html | Pass | Pass | Pass |
| contact.html | Pass | Pass | Pass |
| blog.html | Pass | Pass | Pass |
| article.html | Pass | Pass | Pass |
| project-basalt.html | Pass | Pass | Pass |
| project-kano.html | Pass | Pass | Pass |
| project-meridian.html | Pass | Pass | Pass |
| project-mira.html | Pass | Pass | Pass |
| project-neo.html | Pass | Pass | Pass |
| project-pulse.html | Pass | Pass | Pass |
| project-russells.html | Pass | Pass | Pass |
| project-studio116.html | Pass | Pass | Pass |

Chrome checks also verified menu opening and Escape closing, local resource URLs and JavaScript exceptions during page loading. Normal-motion checks ran at the original 13 widths before the final desktop headline adjustment. Reduced-motion checks ran at all 15 widths after the adjustment. Homepage screenshots at 320, 768 and 1440 px are in `.qa-screenshots/`. JavaScript syntax checks and an isolated production build passed.

## Limits

Firefox, Safari, iOS Safari and Android Chrome were not tested. The checks used desktop Chrome viewport emulation, and did not verify real-device touch behavior, external destinations, every fragment link, or form delivery. No real form submissions were sent. No deployment was performed.

Run `node qa-responsive.mjs` with Chrome installed to repeat the checks. Set `CHROME_PATH` if Chrome is installed elsewhere. Set `QA_MOTION=1` to enable normal motion.
