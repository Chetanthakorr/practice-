# Craft / Work comparison — 2026-12-31
Scope: Craft.html and its existing page-specific CSS/JS; reference read-only; original project content, images, categories, links and branding preserved.

## Before editing
Live /work and localhost Craft.html observed in the same normal desktop Chrome window (approximately 1520 CSS pixels wide, 742 high).
- Floating nav: same centered frosted pill; preserve.
- Hero: reference heading starts around x64/y380, supporting copy sits to the right at x838, arrow at right. Local heading starts x55/y500; copy starts x55/y644 and overlaps the second line. Existing 100svh override plus separate project top pad delays All Projects beyond the fold. Grain forms sit lower and farther right locally.
- Project area: reference label at y700, divider y754, filters near y815. One wide image per row, rounded ~23px corners, small ~8px gaps, captions inset ~23px with bottom gradient and white action square. Existing local assets/gallery structure already match the one-column approach; retain; protect longer HolyKnot captions.
- Journal: reference two unequal-width adjacent cards and two-column newsletter with modest vertical gap. Existing desktop override stacks article cards and inserts excessive newsletter space.
- Footer: reference contact information and narrow enquiry form are adjacent, with large wordmark below. Local form spans full width and wordmark is undersized.
- Current CSS has desktop-specific conflicting overrides in work-calibration.css. Existing work.js controls intro, video visibility, filter and one-shot card masks. Shared Lenis/GSAP controller retained; match home settings without a second instance.
- Responsive target: protect title/copy separation, allow readable long labels, avoid clipping and ensure touch controls. Exact paired full-page captures at all target dimensions are a separate verification step.
## Implementation and QA
- Scoped work-calibration.css now separates the hero title and copy; the gallery begins earlier with narrow gutters and consistent wide cards. Restored asymmetric journal and two-column footer.
- Local Chrome: checked hero/filter/gallery at 1920x1080, 1440x900, 1366x768, 768x1024 and 390x844. Desktop hero at normal window begins x64/y400, project label y694. No title/copy overlap. Mobile footer fits.
- Search "Mira" and Brand Strategy filtering worked (Pulse shown for category); clicked Mira to verify project transition and returned. The live reference was emulated at these five widths, but some narrower content wrapped into very narrow columns; readable local layouts take priority.
- Manual checks are representative, not paired full-page comparisons at each width. Automated Chrome debugging endpoint unavailable.
