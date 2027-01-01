# Inner page visual comparison — 2026-12-31

Normal Chrome window, approximately 1520 CSS px wide, browser chrome included in reported screenshot y coordinates. Existing source specifications consulted; no remote assets or article content imported.

| Page | Reference and observed difference | Change |
|---|---|---|
| Studio | /studio: x64 gutter, divider y565, opening film y622. Local gutter x56, divider y568, film y624. Existing title/film already close. | Desktop gutter, shared journal/footer; kept six metrics, team, process, media and motion. |
| Contact | /contact: title y420, quote y327, portrait y590; local y450, y348, y618, respectively. | Reduced desktop top padding, aligned gutters; retained all expanded fields; wrap controls and constrain uploads. Restored shared journal/footer. |
| Blog | /blogs: globe ~400px, grid starts y690; local globe ~416px, grid y717. | Slightly reduced globe/hero height and adjusted title/copy/arrow; tablet and phone wrap/spacing. Kept Knoteworthy and existing tiles. |
| Article | First /articles/why-we-stopped-presenting-three-options: paper, two columns starting y244, cover on right, metadata/excerpt/author left. Local dark, stacked, full-width cover starting y728. | Paper hero with existing title, summary and author left, image right. Phone stacks; retained back links, disclaimer and newsletter. Retained original local cover crop and content. |
| Project detail | /projects/mira-eyewear: title x656/y393, cover x656/y560. Local x655/y400, cover y576; horizontal scrollbar. | Reduced top spacing; after change local title x655/y385, cover y560; horizontal scrollbar no longer visible. Shared responsive and footer safeguards applied to eight templates. |
| Shared | Studio/Contact desktop journal forced into a single column and footer form full width. | Restored asymmetric journal, modest newsletter separation and adjacent footer form, HolyKnot longer wordmark fitting canvas. |

Motion: single shared Lenis/GSAP setup, duration 1.15 and multiplier 1 on all pages. Page-specific entry/reveal/hover controllers retained, no new dependency. No production build run. Existing local article author data and inherited Alta detail labels intentionally untouched pending content audit.

QA: Craft five widths and interactions recorded in WORK-COMPARISON.md. Studio, Contact, Blog and representative article and project inspected in normal desktop Chrome; after-edit article split and project hero/scrollbar verified. Mira and Contact checked at 768x1024; Pro query correctly selects Creative Retainer in Contact. A subsequent browser action was interrupted by user input, so other post-change phone/tablet, full-page comparisons, all eight case studies individually and all article variants are not visually certified. Existing headless suite returned "Chrome unavailable". All root JS/MJS parsed with node --check. Static scan of 14 HTML documents found 618 direct relative file references, no missing paths, unresolved same-page hash links or duplicate IDs after fixing legacy FAQ comments. Static scan is not full runtime/network or accessibility QA. No actual email sent.

## Focused About Us / Blog / Contact follow-up (2026-12-31)

Compared each route with live reference in normal desktop Chrome and inspected the opening at 1920x1080, 1440x900, 1366x768, 768x1024 and 390x844 in responsive mode. Reference headings sometimes changed or disappeared during resize; no pixel-perfect claim.

- About Us: removed a trailing empty animated heading line and reduced editorial paragraph margin (desktop visual gap ~108px before, ~44px after). Existing six metrics, animation, gallery, logo carousel, team, approach and footer preserved. Watched numeric counters settle (35+, 50+, 7; three XX+ placeholders retained). Desktop lower sections and footer observed.
- Blog: tablet 701-850px now uses a single-column article grid; reduced tablet/phone heading-to-intro spacing while keeping the six posts and links. Post-edit 768 and 390 screenshots confirmed. Phone two-tap first-card preview and article link tested; footer viewed. Desktop asymmetric grid retained.
- Contact: reduced quote width pressure on desktop so its three authored lines fit; gave service chips the full available column and constrained long chips; stacked hero, portrait and full-width form from 701 to 1024px, while retaining desktop columns (including 1366; reference stacks in that emulation) for usability. Phone form fields, service multi-select, engagement radio switching, required-field browser validation and FAQ single-open behavior verified. No data entered in personal fields or transmitted; email draft remains unchanged. All five local opening viewports seen, with tablet rechecked after stacking. Final portrait width adjustment not visually rechecked.
- Shared navigation: About Us menu opened and navigated to Craft; Craft entry animation settled. User stopped computer use before Home regression and any further checks.
- No new JS or dependencies, no content replacements, no production build. Node syntax checks passed. Full header-to-footer verification at every viewport, keyboard/reduced motion, newsletter submissions, privacy dialog and Home regression still not completed in this pass.

## Header-to-footer continuation (2027-01-01)

Used Chrome with a same-origin local iframe set to each exact requested CSS viewport. The runner traversed header through footer at 0.82-viewport intervals and collected actual section/component visits; it checked loaded images, browser-reported failed resource statuses, runtime exceptions after iframe load, document width, selected element clipping/bounds, reveal visibility and interactions. Expanded run initially reported 2 failed assertions in 15 cases (1920 About Us shared heading reveal and 390 Blog card bounds); Contact passed all 26 assertions at each size, including founder and title-wrapper checks. The latest corrections retain desktop asymmetry, motion and all HolyKnot copy.

Limitations: this is a finite five-size Chrome matrix, not every possible width, real device or pixel-by-pixel live-reference match. It does not test errors before iframe load, all media playback, full keyboard/touch/reduced-motion accessibility or actual form delivery. Earlier manual reference/phone observations are documented above. No data sent; no production build or deployment.

Final full re-run observed: **Finished 15/15; 0 failures**.

| CSS viewport | About Us (11 sections / 16 component blocks) | Blog (5 / 10) | Contact (6 / 13) |
|---|---:|---:|---:|
| 1920x1080 | 19/19 | 19/19 | 26/26 |
| 1440x900 | 19/19 | 19/19 | 26/26 |
| 1366x768 | 19/19 | 19/19 | 26/26 |
| 768x1024 | 19/19 | 19/19 | 26/26 |
| 390x844 | 19/19 | 19/19 | 26/26 |
| Total | 95/95 | 95/95 | 130/130 |

320/320 assertions passed. Re-run via `http://127.0.0.1:5500/.qa-screenshots/three-page-qa.html` with local Live Server running. This fixture is excluded from the root-file production copy.
