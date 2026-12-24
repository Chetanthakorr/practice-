# Studio page — recording-based specification
Reference: studiio.mp4, 1900 × 970, 52.2 s at 30 fps. Measurements are visually inferred from playback, not original CSS.
## Sequence / visual layout
1. Light hero, 60vh high, top-centered shared pill nav, gutter 4.2vw, © 2024 Alta®, About Alta® (6.1vw), // The people behind the work, and right down-arrow. A morphing, grainy silver/black metaball occupies the center, ~32vw by 48vh, perpetually in motion.
2. Shared studio showreel, panoramic ~2.3:1, inset 4.2vw, central circular play button, logo/time/title overlays.
3. Four evenly spaced metric columns with scrolling digits. Editorial introductory copy offset to 27vw.
4. Studio: small rotated Dubai photograph/postcard with peel effect, clock/location, centered Our studio and caption. Panoramic full-width workroom photo, then paired equal-width images. Gallery masks expand from their centers.
5. Process: small left label, displaced title and right lead, four ruled rows with titles and text. Followed by asymmetric photo grid, two landscapes stacked left and tall portrait right; reveal from inner seams.
6. Clients: heading labels, horizontally clipped large logo cards beginning at 27vw.
7. Achievements: typographic headline, split two columns: Mira Eyewear photograph and campaign metrics; awards list with award marks, names, details and dates.
8. Our Team: large headline and right introduction. Five spacious staggered profiles, alternating starts at 27 and 39vw; portrait approx 23vw × 32vw, role label above, name + bordered circular plus to right, number below. Some portraits are not loaded in the recording.
9. Brand in motion: label, displaced oversized heading and four full-width ruled entries, index around 27vw and copy starting 63vw. Pale main surface rounded at bottom.
10. Dark CTA with vertical chromed Alta wordmark, very large 3-line heading, smaller supporting copy and quote action. Shared journal, newsletter, footer.
## System
Off-white #f2f2f2, ink #181818, rules #cfcfcf, dark #171717. Use existing site typography and controls, with normal/medium tight-tracked display sizes 6vw (section headlines), 3.9vw (process), 2.2vw (name/editorial), 1.0–1.2vw body, 12–14px labels; line height 0.96–1.1 display and 1.4 body. Gutter 4.2vw; main max-width none at recorded viewport. 8–14vw major section gaps, 1.1vw grid gaps. 
## Motion
Load: nav enters first; hero title, metadata, arrow reveal by vertical clipping with short stagger. Continuous silver formation motion. Scroll reveals headings (0.8–1.1s ease-out) + divider lines; rolling counters (1.0–1.5s), galleries use center-out horizontal clip reveal (1.1–1.4s ease-in-out) rather than fading. Team portraits reveal in place; buttons use fill/rotation and expandable role content. CTA and shared lower sections use existing motion. Exact easing, hover states, unobserved portrait pixels, and responsive breakpoints cannot be recovered precisely from this desktop recording. Use existing nav, accessible controls and responsive adaptation; preserve homepage.

## Motion calibration v4 (2026-12-22)
- Source cues: hero artwork/arrow before showreel, title/meta next, navigation last (0.18–2.93s on local load; original recording also includes an unknown network/load pause). Scroll or focus bypasses the sequence.
- 15.04-second artwork loop: slower horizontal morph, short blend across the cursor-occluded interval, reverse and interpolated upright turn. Uses video playback time and pauses offscreen. The exact original 3D shader is not available.
- Image masks: panorama top-down, side-by-side photos open from their shared center seam over 0.98s; process grid top pair opens together, lower left follows at least 340ms afterward; portrait masks open vertically in 0.86s. Independent trigger geometry avoids masking observer bounds.
- Heading lines, metadata, rules, logos, indices and counters have separate clipped, staggered, or rolling reveals. Offscreen targets skipped during fast scroll finish immediately; reduced motion and keyboard focus bypass delays.
- Responsive review in same-origin live preview at 1900×970, 768×1024, 390×844 and 320×740; no horizontal page overflow. Tablet team rows no longer exceed their container. Mobile unprovided portraits intentionally use compact text rows. Full/live production visibility is subject to private access.
