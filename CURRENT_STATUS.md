# Current status

Updated 2026-12-31.

- Homepage calibrated against the live reference at a common desktop browser viewport; see HOME-COMPARISON.md for section-by-section baseline and implementation.
- Restored the tools row with six local icons and repeating marquee; founder spans the entire results card layout. Existing orange brand, assets and local copy retained.
- Adjusted homepage typography, desktop gutters, headings, hero alignment, service row spacing, studio intro, testimonials, FAQs, journal, newsletter and footer layout.
- Corrected stale homepage opening wordmark, founder modal and email-draft routing to existing HolyKnot information.
- Single vendored Lenis/GSAP controller remains; homepage wheel duration and responsiveness tuned in the homepage phase; later extended to internal pages.
- Local Chrome viewport checks: 390x844, 768x1024, 1366x768, 1440x900, 1920x1080. Tested mobile menu and scroll arrow, tool strip, service stack and founder modal. Not an exhaustive every-section/every-resolution comparison.
- JS syntax checks passed. Direct local asset references and homepage anchors checked with source scanning; no missing direct local file paths found. Headless Chrome automation could not connect to its debugging endpoint, so no new comprehensive automated result is claimed.
- At the end of the homepage phase other pages were left untouched; see the subsequent internal-page calibration below.
- Forms prepare email drafts, not actual web submissions. Legal, verified social profiles and testimonial authenticity require user confirmation before production.

See BUGS_TO_FIX.md and FUTURE_PLANS.md for remaining work.

Additional checks: FAQ accordion switching and empty contact form native validation were manually confirmed at 1366x768. The live reference hero was observed in responsive mode at all five target dimensions; the current HolyKnot headline was deliberately kept legible rather than reproducing the narrow wrapping observed in the reference emulation.
## Internal-page calibration (2026-12-31)

- Craft, Studio, Contact, Blog, article and eight detail routes updated; no homepage layout edits during this pass.
- See WORK-COMPARISON.md and INNER-PAGE-COMPARISON.md for actual observations, changes and verification scope.
- Single Lenis duration 1.15 and multiplier 1 now shared by all pages, with existing page-specific reveal controllers retained. Footer Home links and draft routing corrected; duplicate legacy FAQ markup on case pages disabled.
- All 14 root HTML pages scanned: 618 direct relative references present, zero unresolved same-page fragments and zero duplicate IDs. All root JS/MJS syntax checks passed.
- Browser checks: Craft at five target dimensions and functional filter/search/project navigation; local Studio/Contact/Blog, first article and Mira desktop, post-edit article and Mira desktop, Contact and Mira tablet. Pro selection verified. Remaining full-page/phone/cross-browser checks not certified. Existing automated suite returned Chrome unavailable.
- Inherited contact metadata, article author data, policy placeholders, and missing full article text require owner confirmation. No production deployment or email transmission.

## Focused three-page QA follow-up (2026-12-31)

- About Us: empty animated line removed and editorial spacing tightened; counters and desktop statement visually verified.
- Blog: tablet single-column cards and compact mobile/tablet title group verified; first mobile preview and article navigation worked.
- Contact: desktop quote reflow, full-width chips, stacked tablet form; verified local opening at five sizes, service and engagement choices, required-field validation and FAQ switching on phone. No email sent.
- Shared About Us menu to Craft and Craft entry checked. Browser work was stopped by the user before Home and remaining exhaustive checks. See INNER-PAGE-COMPARISON.md for precise coverage and limitations.

## Header-to-footer QA continuation (2027-01-01)

- Real local Chrome iframe viewport runner at `/.qa-screenshots/three-page-qa.html` checks the three requested pages at 1920x1080, 1440x900, 1366x768, 768x1024 and 390x844, including scrolling through section and component boxes, asset loading, resource status, post-load runtime errors, key bounds/reveal visibility, menu, privacy dialog and native form validation.
- Fixed an occasionally missed shared scroll reveal on About Us, phone Blog tiles exceeding their grid track, Contact heading wrapper overflow, and desktop footer submit-label wrapping. Scoped changes preserve existing animations and page content.
- Contact founder dialog now uses the name and role from its existing portrait caption; the three pages' shared policy dialog brand label is HolyKnot. Blog touch preview no longer intercepts keyboard/modifier activation. No HTML, images, legal text, contact information or form fields changed in this continuation.
- Final Chrome re-run: **15/15 page/viewport cases passed, 320/320 assertions, 0 failures**. About Us and Blog 19 assertions per size, Contact 26 per size. All root JS/MJS syntax checks passed. Headless/CDP runner remains unavailable; the local browser harness is independent of it. Forms were validated without sending any data.
