# Project overview — HolyKnot

## Purpose and architecture

HolyKnot is an independent creative agency portfolio and enquiry website. It is a static multi-page site, originally adapted from supplied visual reference material, now carrying the user's HolyKnot content and orange accent. HTML, shared and page-specific CSS, and vanilla JavaScript run in Chrome without a framework. Node scripts support local serving and static publishing.

## Page map

| File | Purpose |
|---|---|
| index.html | Homepage: hero and preloader, clients, selected projects, results and tools, services, studio/process and film, testimonials, engagement/pricing, FAQs, journal, newsletter and contact/footer. |
| Craft.html | Portfolio listing linking to eight case studies. |
| about-us.html | Studio/about page: agency, team and studio information. |
| blog.html | Journal article listing. |
| article.html | Article detail template populated by article-data.js and article.js. |
| contact.html | Dedicated enquiry/contact page. |
| project-*.html (8) | Standalone case-study detail pages: Basalt, Kano, Meridian, Mira, NeoYokoto, Pulse, Russells and Studio 116. Generated via project-data.mjs and generate-projects.mjs. |

The floating navigation and footer connect the primary pages; project cards and journal links open their corresponding details. In-page anchors, dialogs, carousels, forms and disclosures supplement navigation.

## Components

- styles.css: shared base tokens, responsiveness, layout, transitions and components. holyknot-visual.css: brand-specific visual overrides.
- script.js: navigation, heading reveals, counters, service stacks, testimonials, FAQ, dialog and draft-email behavior on pages that include it.
- hero-motion.js/css, hero-contours.js: homepage canvas and introduction timeline.
- home-motion.js/css and layout-calibration.css: homepage-only animation, tools marquee and layout calibration.
- scroll-motion.js/css and vendor/: single Lenis controller, GSAP ticker, ScrollTrigger, reduced-motion fallback.
- work, studio, blog, contact, article and project-detail scripts/styles: page-specific behavior. Additional calibration styles refine layouts only where linked: work-calibration.css for Craft; inner-calibration.css for Studio, Contact, Blog, article and case studies.
- assets/: 83 local files at the 2026-12-31 inventory, including photography, Inter fonts/license, brand graphics, case-study assets and six tool icons. Assets are preserved; some source photos are approximations from earlier recordings.

## Local workflow

Use existing Live Server at http://127.0.0.1:5500/index.html, or npm start at http://localhost:4173. npm run build regenerates standalone project pages before copying HTML/CSS/JS, assets and vendor into dist; review before running it. Existing reference/QA documents include DESIGN-SPEC.md, HERO-MOTION-SPEC.md, WORK-SPEC.md, STUDIO-SPEC.md, BLOG-SPEC.md, CONTACT-SPEC.md, PROJECT-DETAIL-SPEC.md, SCROLL-MOTION.md, HOME-MOTION-QA.md and RESPONSIVE-QA.md.

This overview is based on source inventory, existing specifications and detailed homepage inspection. Representative internal-page visual calibration is documented in WORK-COMPARISON.md and INNER-PAGE-COMPARISON.md; exhaustive interaction and responsive verification remains pending.

Local focused QA: serve the project with Live Server and open `/.qa-screenshots/three-page-qa.html` to run exact CSS viewport checks for About Us, Blog and Contact at five sizes or preview individual sections. This is a development-only harness, not a published route or an exhaustive cross-browser/pixel-comparison suite.
