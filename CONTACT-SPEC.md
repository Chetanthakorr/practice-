# Alta® Contact — reference reconstruction specification

Source: supplied `contact page.mp4`, 1904 × 976 at 30 fps, 31.8 seconds. Screen recording includes ~5 px of browser-edge chrome (not part of the site). Measurements from settled frames at 0.5, 12.5, 15.5, 19.5, 20.5, 25.5 and 29.5 s; motion sampled around 2.5–5.3 s and the scrolling sequence.

## Layout and hierarchy
1. Existing floating Alta® navigation (center x952, y55, ≈350×74, soft white blur).
2. Paper contact surface: 4.2vw outer gutters (80px at 1904). Intro two columns, left eyebrow "// Contact" near y356 and title y400, right quotation and author between y276–506. Grid columns 864px / ~810px separated by 68px. Portrait x80 y618, 864×1011 (radius 28–30px). Form x1038, width ~696px (about 86% of right column), starts y650. Footer of founder image: recorded caption; functional plus triggers existing studio detail modal.
3. Form groups: Select type (Project based, Retainer), Which service? (Brand Identity, Art Direction & Photography, Motion & Film, Content Systems), Project budget range ($3-5k, $5-10k, $10k+), Personal info (name/email), Project details, Submit, privacy policy. White chips, dark active state, 1px field rules, no boxed inputs. Form baseline heights measured around 46–58px for pills, 60px submit; group gaps ~56–70px. Single-select type/budget, multi-select services, labelled validated contact fields. Static site prepares an email draft, not submission to an absent backend.
4. Right-column mail address, address + office hours: Studio 402 The Cordage Building, Alserkal Avenue, Street 8, Al Quoz 1, Dubai, UAE; Monday–Friday: 11:00 AM–7:00 PM. Left column remains empty.
5. FAQ in the same paper surface; title 110px desktop, left supporting paragraph, quote CTA and email; six accordion questions in right column with 130px row rhythm and round plus controls. Exclusive open behavior, answer unfolds and icon rotates, CTA scrolls to inquiry.
6. Shared dark Blog/Journal and newsletter; rounded paper-to-black transition. Existing footer with form and full-width Alta mark.

## Visual tokens
Reuse shared AltaInter/Arial, weight 400–500 (headlines slightly tighter tracking); heading ~112px, quotation 39–40px/1.27, labels and input 17px/1.4, chip text 15px. Paper #f2f2f2 shared token (video conversion samples #f5f5f5); ink #151515, muted #777–999, white #fafafa, rules #e8e8e8. Portrait recovered by aligning three frames into an 864×1152 source, with the UI caption and plus recreated as separate HTML. No extra decorative elements.

## Motion
Reload begins with pale blank stage, heading and quote clipped upward into place; photo and form appear in a tightly grouped stagger; navigation enters later, fading and moving slightly vertically. Recording includes browser reload/network time, so use 0.12–0.95s headline/media sequence, 0.30–1.13s form stagger, delayed nav ~1.2–1.9s; ease cubic-bezier(.22,1,.36,1). Contact info and FAQ reveal when approaching viewport, with short line masks/staggers; retain shared journal/footer motion. Portrait has measured ~140px upward parallax across the scroll; no other pinning except fixed navigation. Hover/active chips transition 180–240ms; FAQ ~350ms. Reduced-motion, keyboard focus and anchor navigation should not hide content.

## Responsive
Desktop exact proportional geometry, no added rails; tablet uses smaller two-column grid, controls wrap without overflow. ≤700px stack intro title, quotation, portrait and form, then mail and details, FAQ, journal/footer. ≤400px name/email stack; same hierarchy, readable touch targets. Video provides no mobile viewport so adaptations are evidence-based rather than observed.

## QA refinements
At the exact reference viewport, the measured hero, portrait and form positions closely matched the recording (hero media top ~616 vs ~618; x80; form x1035 vs ~1038). Original shared Journal images had a short aspect ratio; desktop now displays the tall card artwork recovered from the supplied recording, including its rendered caption typography. The semantic headings and interactive hover details remain HTML; smaller screens use the existing clean photography and native text. The tiny author avatar also comes from the recording. These are reference-derived, compressed media rather than original high-resolution source assets. Actual contact info reveal is delayed until it enters the interior of the viewport. Checked 1904×976, 1440×900, 768×1024, 390×844, 320×740; no horizontal overflow and no failed image loads.
