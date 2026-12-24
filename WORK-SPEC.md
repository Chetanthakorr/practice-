# Alta / Our Work — reference reconstruction specification
Source: user-supplied 1904×974, 30fps recording, 38.4 seconds. Entire recording sampled at 1s with finer sampling during load/filter/gallery and journal transition. Desktop design is the reference; responsive behavior below is an adaptation.
 
## Page order and geometry
1. Floating shared Alta® navigation pill: horizontally centered, x≈779 at top y≈53, w≈350, h≈73; opens translucent expanded menu, same existing interaction.
2. Light paper hero, x≈80..1824, background #f2f2f2. Headline "Fewer projects / deeper work" x≈80, top≈354, two lines ~112px (Inter-like), line-height ~1.08, tight letter spacing. Two rounded black grain forms: upper x≈956–1244 y≈26–310, lower x≈630–920 y≈285–570. Dark/white convolution-like edges and continuously subtle deformation; overlapping title inverts from near-black to white. Right of title, "2024-2026©" and small copy x≈1048–1385 aligned toward the bottom, plus 95px vertical down arrow at x≈1790.
3. All Projects label x≈80,y≈750, size≈48, thin horizontal divider y≈820. Right-justified actions (category, magnifying glass/search) around y≈900; gallery starts y≈969. Category native dropdown options Category, Naming, Campaign, Animation, Packaging, Toolkits, Social. No applied filter state visible; implement functional mapping and search against displayed project names/services.
4. Full-width 1740px rounded project cards, ~2:1 proportions (verify source frames), ~10px gaps, 28px corner radius, no interstitial headings. Actual order:
   - Mira Eyewear (Art Direction & Photography · 2025)
   - NeoYokoto (Content Systems · 2024)
   - Meridian Automotive (Motion & Film · 2024)
   - Pulse Club
   - Basalt (Art Direction & Photography · 2025)
   - Kano (Content Systems · 2026)
   - Russells (Brand Identity · 2025)
   - Studio 116 (Content Systems · 2025)
   Card label bottom left ~26px + small secondary metadata; small white rounded-square directional icon bottom right. In captured scrolling, first image appears as full bleed, no evidence of elaborate image flips; caption detail and icon reveal on hover, image framing stays stable. Card routes source are actual project URLs; existing implementation may use on-page accessible dialogs rather than invent case study pages.
5. End of light surface ~150px bottom pad, rounded lower corners (~60px); black shared journal, "Notes from us and the studio", View all, two editorial images. Video navigates to a separate Journal page around 28s and back/Contact at 32s; preserve shared content and route/anchors without recreating unrelated unseen pages. Shared newsletter, contact footer, large Alta® wordmark, terms/privacy links.
 
## Motion cue sheet
- ~2.2s reload blank, 2.8s both grain forms visible, 3.25s filter control visible, 3.55 arrow extends, 3.8–4.35s headline emerges in clipped upward lines with short opacity transition, metadata and All Projects follow. Nav appears ~5.8–6.2s. Relative to reload: media +.4s, controls +.7s, arrow +1.1s, headings +1.5–2.1s, nav +3.5–4s. Use CSS delays, cancel on scroll/focus and support reduced motion; do not block user input.
- Grain forms subtle flex/rotation, largely fixed center locations; use authentic reference texture and small transform oscillations if original shader cannot be reproduced. Difference blend lettering. No separate full-screen loader in observed Work route.
- Gallery remains stationary as scroll moves cards through viewport; top-down image and caption reveals quiet enough not to obscure fast scrolling. On hover lower metadata and arrow settle into view; focus same behavior. Navigation hover text replacement and expand animation use shared code.
- Shared journal/footer keep existing structure and motion.
 
## Responsive adaptation
Use same site gutter, typography family and nav. Maintain two headline lines where possible, reduce sizes, move metadata below title, keep artwork behind title and size/position to avoid nav obstruction. Controls remain usable and right aligned or fill narrow width; galleries keep single column and use slightly taller frames on mobile. Maintain touch-visible metadata and links; honor reduced motion. 

## Implementation and verification
- Shared existing static HTML/CSS/JS stack (no new dependencies). Added work.html, work.css and work.js; Home/Studio links and Home's See More route to Work. Existing journal/footer and modal behavior are retained.
- Eight wide gallery photos were recovered from user-supplied video, using overlapping frame crops, scale-corrected alignment, and small patches to remove recorded cursor/UI where possible. Minor source compression/edge artifacts may remain. Original source photos were unavailable at widescreen sizes.
- Both grain form loops are directly sampled from the clean pre-title frames; CSS deformation approximates the unknown motion shader. Hero title difference-blends over its local light surface.
- The exact category-to-project mapping was not displayed; mappings use the observed service type and descriptive project imagery. Project details are accessible dialogs using known imagery and available short summaries, not invented full case study routes. View all retains the existing journal preview anchor; separate Journal route not part of this Work addition.
- Live browser QA: 1904×974 (source), 1440×900, 768×1024, 390×844, 320×740; no page-level horizontal overflow. Checked hero, gallery framing, last project, journal/footer, search, category filter and details dialog. Corrected blend surface and source image seams in second pass. No page-origin errors surfaced (browser-extension diagnostics were unrelated).
