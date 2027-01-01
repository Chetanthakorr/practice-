# Development history

## Earlier project foundation (prior to 2026-12-31)

Existing project specifications document a five-page static site with eight standalone case studies and an article template, bespoke canvas hero, local imagery, rolling counters, hover reveals and later Lenis/GSAP scroll integration. Earlier dates and changes are not reconstructed from incomplete history.

## 2026-12-31 — homepage restoration and calibration

- Restored Our tools card, six original local tool-logo approximations, and responsive results-grid structure (index.html, home-motion.css, assets/tools/).
- Reviewed the complete homepage against the live reference at a common browser viewport. Recorded baseline and section-by-section differences in HOME-COMPARISON.md.
- Refined homepage-specific responsive layout in layout-calibration.css, preserving local content, imagery, brand and existing interactions.
- Normalized results/service heading markup and replaced the old startup wordmark with HolyKnot; homepage-only founder detail and mail draft recipient/brand corrected in script.js.
- Tuned shared scroll controller for homepage only, with existing inner-page options and a single GSAP-driven Lenis instance unchanged.
- Verified selected local screens at five viewport sizes in Chrome, and manual mobile navigation, scroll arrow, tools, service interaction, founder modal. Node syntax checks and direct HTML asset path scan completed. Headless suite blocked; no exhaustive automated verification claimed.
- Created root AGENTS.md and documentation set to record scope, architecture, status, known issues and future direction. No unrelated internal-page files edited during this calibration.
## 2026-12-31 — internal page calibration

- Craft completed first: desktop hero overlap and excessive gallery lead-in corrected, project media/caption/filters, asymmetric journal/newsletter, footer and responsive layout calibrated.
- Studio, Contact, Blog, article and case-study families compared against representative live routes. Added inner-calibration.css (only linked on non-home/non-Craft pages). Reduced Contact hero and Blog hero/globe spacing, split article cover/header, corrected representative case hero and overflow, and shared journal/footer geometry. Preserved local images, data, fields, colors and motion.
- Fixed non-home footer Home anchors and duplicate legacy FAQ IDs on all eight generated case pages; generator now excludes commented legacy FAQ markup and includes shared calibration stylesheet. Existing pages patched directly; build not run.
- All email drafts use visible footer address instead of stale Alta recipient (no delivery); common Lenis duration and multiplier extended across site. Single controller remains.
- Manual and source checks documented in WORK-COMPARISON.md and INNER-PAGE-COMPARISON.md. Automated Chrome debugging connection unavailable; exhaustive visual coverage remains outstanding.

## 2026-12-31 - focused About Us, Blog and Contact follow-up

- Compared live reference and local pages at representative desktop, tablet and phone sizes. Updated about-us.html (removed trailing empty break only) and inner-calibration.css (page-scoped editorial, blog card/hero and contact form/quote/tablet adjustments). No existing copy, asset, link, field, endpoint or JS changed.
- Verified About Us counters, Blog phone preview/article route, Contact selection/required validation/FAQ, and menu navigation to Craft. JS syntax passed. User stopped the browser during regression checks; remaining coverage recorded in INNER-PAGE-COMPARISON.md and BUGS_TO_FIX.md.

## 2027-01-01 - three-page header-to-footer QA continuation

- Added local development-only `.qa-screenshots/three-page-qa.html` to test actual browser CSS viewports and review individual sections. Initial matrix passed baseline assertions; expanded matrix detected two issues (About Us reveal at 1920px and all six Blog card bounds at 390px).
- Updated `script.js`, `blog.js` and `inner-calibration.css` for shared reveal fallback scoped to three pages, phone article grid sizing, Contact title wrapper, footer button sizing, founder/policy labels and keyboard/modifier activation. Existing page HTML, content/assets, links, form delivery and animation systems preserved. No production build or deployment.
- All root JS/MJS syntax checks passed; tracked diff whitespace check passed with CRLF conversion warnings only. Final live local Chrome result: 15/15, 320/320 assertions, zero failures. Full matrix results recorded in INNER-PAGE-COMPARISON.md.
