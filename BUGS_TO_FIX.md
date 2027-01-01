# Bugs and incomplete sections

Updated 2026-12-31.

## Resolved on homepage

- Missing tools strip, broken results-grid closing markup, and unequal card geometry.
- Stale Alta intro branding and founder modal label/name.
- Stale Alta recipient and newsletter draft subject/body for homepage submissions.
- Invalid nested block inside the results heading and empty service-title line.
- Several desktop typography/spacing mismatches and misaligned studio intro.

## Outstanding / needs confirmation

- **High:** Contact and newsletter still depend on an email client. No backend or mailing-list integration has been configured. Agree on destination/service before implementation.
- **High:** Terms and privacy dialogs contain reconstruction placeholders; obtain approved real policies rather than inventing them.
- **High:** Generic social URL placeholders need actual HolyKnot profile URLs. Confirm all testimonials, client marks, metrics, profile photographs and portfolio claims before publication.
- **Medium:** Internal case-study titles and other inherited Alta labels need an authorized content audit. Non-home #home links were subsequently resolved during the inner-page pass.
- **Medium:** Automated browser suite was blocked by unavailable Chrome debugging endpoint. Re-run existing QA scripts in a compatible environment; exhaustive responsive and cross-browser testing remains pending.
- **Medium:** Some photos were extracted from earlier reference recordings, and lower-resolution source assets may limit quality. Replace only with user-approved originals.
- **Low:** Unused commented-out legacy service and FAQ markup exists in homepage source. Preserve for now; remove only after the user approves cleanup.
## Resolved in internal-page pass

- Craft hero copy overlap and late gallery start; oversized shared desktop journal/footer gaps and columns.
- Contact and Blog opening geometry; article detail stacked layout; case-study horizontal scrollbar observed on Mira.
- Non-home footer Home anchors; legacy duplicated FAQs and IDs on eight project pages; generator comment handling.
- Stale Alta draft recipient on inner pages; actual recipient comes from each existing footer. Draft-only behavior remains.

Outstanding: headless browser connection still unavailable. Representative visual checks only; post-change phone/tablet tests for all remaining page families, every detail and article variant, reduced-motion/keyboard and network/console checks remain to be completed. See INNER-PAGE-COMPARISON.md.

## Focused three-page follow-up

- Resolved About Us empty animated heading line / excess paragraph gap, Blog narrow tablet cards and mobile title spacing, and Contact tablet form crowding/desktop quote wrapping.
- Three About Us XX+ metrics remain placeholders pending owner values. Article byline metadata differs from tile bylines; confirm authoritative author. No content changed in this pass.
- Final Contact tablet portrait width, full-page checks at each of five sizes, Home regression, newsletter/other modal/keyboard/reduced-motion testing remain pending; physical Escape stopped browser testing.

## 2027-01-01 continuation

- Fixed missed shared reveal during rapid scroll, 390px Blog card track overflow, desktop Contact heading wrapper overflow and footer submit-label wrapping; corrected stale founder/brand labels using existing HolyKnot content. Contact responsive portrait/form placement and blank newsletter/footer validation covered by the live local fixture. A keyboard/modifier guard was added to Blog's two-tap action; full physical-keyboard/touch-device regression and reduced-motion QA remain open.
- Content questions remain: three About Us metric placeholders, inherited Dubai contact address versus Gujarat footer, article byline mismatch, unverified claims/social links, and approved legal text. Preserve existing content until the owner confirms authoritative values. Email draft delivery/backend remains unimplemented by design.
- Final three-page re-run passed all 15 cases / 320 assertions, including both previously failed checks. Home/Craft/detail-route regression, full link-by-link navigation, all visual states, performance and cross-browser/device accessibility remain outside the three-page matrix. See CURRENT_STATUS.md for test results.
