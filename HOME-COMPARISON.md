# HolyKnot homepage calibration — baseline checklist

Date: 2026-12-31
Scope: local index.html only; online reference is read-only. Preserve local content, images, page order, accent color, controls, seven service rows, ten FAQs, and the three local engagement cards. Do not modify internal pages.

## Baseline evidence

Both Chrome tabs were compared at 100% browser zoom in the same maximized window. The captured content viewport spans approximately 1520 screenshot pixels horizontally; these are visual screen measurements, not computed CSS pixels. Existing DESIGN-SPEC.md provides the earlier 1918×972 reference observation. Exact Framer source styles and fonts are not assumed.

| Section | Reference observation | Local baseline | Calibration |
|---|---|---|---|
| Floating nav | centered 280×60 screen px, top 40; 4-square control | essentially same | preserve size; check menus |
| Hero | three staggered lines, ~90 screen px glyph scale, central block slightly below middle; metadata on shared gutters | smaller ~76 scale, higher block; metadata starts x109 vs x63 | scale and center block; use shared outer gutter for metadata; retain orange wave and local words |
| Clients | gutter x63, label-to-tiles ~60 px; tiles 230×125; tile radius ~22; ample bottom gap | gutter x55; cards similar proportions, radius ~11 | unified 4.2vw gutters, matching card radius, adjust top padding; retain existing client marks |
| Work | heading column begins x411 (25% of content); first line x462; type ~60; images equal columns 690 px with ~10 gap | heading x498 and first line x533, type ~52; project cards already near-square | align 25/50/25, size and weights; preserve image proportions |
| Results | founder spans all rows; two metrics above tools; compact suffix and aligned caption | restored tools; percentage and plus separated and lowered; text and photo differ intentionally | keep grid, tighten counters, preserve names/metrics |
| Services | large ~90px heading in same offset column, alternating row layout, ~406–430 screen px per row, media ~260×210 | heading ~68 at x573; row height ~460; 7 rows distinct from reference | use larger display hierarchy, shorter row rhythm, slightly stronger body contrast; no removing services or changing images |
| Studio/process | heading x411; paragraph x411, CTA x883 beside on desktop; staggered four cards | heading x446, paragraph x775 with button below | align introduction to middle half; retain process grid and local icons; verify readable cards |
| Film | wide image around 2.3:1 and bottom caption with central play | existing 2.23:1, close; photo crop differs | retain ratio near reference and adjust caption scale; no asset replacement |
| Testimonials | display heading in offset column; card area 85% of container, ~31:69 proportion | similar cards, headings smaller, quote larger | align display scale, card/quote hierarchy and spacing |
| Pricing | two cards in 66% centered region; wide third card; CTA buttons aligned | nearly matches width; local plans have non-price labels and more text | keep content-based card sizes and match button padding, readable copy, outlined wide card |
| FAQ | oversized ~90px title, left intro and right list with circular plus; rows ~107 screen px | title ~113, orange small text and plain plus; row ~97 | correct title size, restore neutral readable questions and orange active accent, circular control; retain all questions |
| Journal | offset heading; 34:66 media columns, taller ~650+ px cards | near-correct 34:66, cards too short; CTA wider | increase desktop media height, keep image crops, align button width |
| Newsletter | 2 columns, left quote, right aligned title, underlined inputs, smaller CTA | local title centered, quote slightly heavier/longer; CTA wider | left-align local unique title and subtitle; match gaps and form hierarchy |
| Footer | large ~90px title, left contact info, right form starts x1005, generous spacing | title ~112, form fields wider; brand differs | adjust display title scale, align form and contact columns, keep HolyKnot wordmark and details |

## Interaction audit before changes

- Existing Lenis, GSAP and ScrollTrigger are vendored. One Lenis instance is driven by GSAP ticker (autoRaf false), so no new dependency is needed. Preserve anchor history, native touch and reduced motion.
- Existing hero timeline, IntersectionObserver section headings, project image mask, service stack, testimonial selection, FAQ accordion and footer reveal are in place. Prefer fixing missing reveal or race conditions over duplicating animation mechanisms.
- Source audit: the homepage opening wordmark still spells Alta; homepage founder modal and email form handler also inherit Alta values. The visible local content identifies HolyKnot and Harshit Trivedi. Correct only the homepage routing/labels, not legal terms or unverified testimonials. Generic social links remain placeholders pending verified URLs.
- Results heading contains a block div nested in h2 and leading empty line; normalize valid markup without changing visible words.
- Responsive: existing 700/1024 breakpoints and browser emulation; 440px tools row was previously visually verified. Planned tests: 1440×900, 1920×1080, 1366×768, 768px tablet, 390×844 mobile; report actual executed tests and any environment blockers separately.

## Implementation and verification — 2026-12-31

- Homepage-specific layout-calibration.css now uses a consistent desktop 4.2vw gutter, 25/50/25 heading grid, larger hero / section typography, compact service spacing, aligned studio introduction, refined FAQ/journal/newsletter/footer spacing and metric suffix alignment.
- Kept existing local visual copy, orange brand, seven active services, ten active FAQ entries, imagery and controls. Normalized malformed results heading and unnecessary empty service title line. Corrected the opening wordmark and homepage-only modal/form brand routing.
- Local viewport checks in real Chrome device emulation: 390x844 (hero, navigation, scroll arrow, results/tools), 768x1024 (services and stack expansion), 1366x768 (results and hero), 1440x900 (hero and services), 1920x1080 (hero, results, counter values, marquee and founder modal). Baseline live full-home comparison was performed at a shared desktop browser viewport; a full paired capture at each requested size was not completed.
- Automated responsive test failed to initialize because Chrome debugging endpoint was unavailable. Node syntax checks passed; local HTML assets scan found no missing direct local file paths. No email was sent. Production build was not run because it regenerates case-study source pages.

### Final manual checks

- At 1366x768, the FAQ expanded and switching questions closed the previous answer. Empty contact-form submission triggered native required-field validation; no email was prepared or sent.
- Live reference hero viewed in Chrome responsive mode at all five target viewport dimensions. It wrapped each phrase and location label into narrower multiline blocks in emulation compared with its ordinary desktop layout. Kept the legible existing HolyKnot three-line structure instead of reproducing that wrapping. Full paired per-section screenshots at all five sizes remain pending.
- Returned Chrome to normal desktop mode and left localhost showing the entire restored tool/results grid with both animated counters settled.
