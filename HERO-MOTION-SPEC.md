# Homepage opening sequence — revised from hero section animation.mp4

Reference recording: 1904×972, 30 fps; reload sequences at ~6.37 and ~13.17 seconds. Motion timings below are relative to reload; video frames are authoritative for the grainy canvas (the live reference at the comparison viewport renders a flat dark fallback).

| Time | Observed state |
| --- | --- |
| 0–0.52 s | Already-large, softly feathered charcoal circle centered in a nearly white viewport. |
| 0.52–0.65 s | Fast folding deformation: circle compresses into a downward-right diagonal lens, shifts left/down. |
| 0.65–2.75 s | Lens drifts slightly down/right and contracts; centered Alta® wordmark rises in a short stagger ~1.06–1.44 s. |
| 2.75–3.33 s | Lens's silhouette expands slowly at first, develops an upturned right tail, then rapidly stretches to the edges and beyond the bottom of the hero. Wordmark fades concurrently. No abrupt scene change or opacity handoff. |
| 3.27–3.95 s | Floating navigation enters; three hero lines reveal from lower clipping masks, staggered ~0.11 s; arrow then metadata appear. |
| 3.33 s onward | Continuous slow undulating charcoal ribbon, feathered upper boundary and diffuse gray lower band. Grain remains visible; backgrounds and foreground text contrast react to the field. |

Implementation: One procedural Canvas2D field from the initial circle to the dynamic wave, with normalized time/geometry data, derived by tracing the moving ink silhouette from the supplied recording. No reference video, screenshot playback, network resource, or separate fading loader is used. Desktop typography matches reference proportions; the live ~1363px viewport shows a smaller title and only location + arrow, which informs that breakpoint. Smaller widths retain the same intro logic with bounded orb radius and scaled text. Reduced-motion users receive the settled hero immediately; scroll restoration/deep links bypass the intro. Other pages retain existing navigation and animations.

Original shader, exact typeface files and easing functions were not supplied; the renderer and timing are a measured approximation, not recovered original source.

## Verification
The rebuilt hero was checked in a browser at 1904×972, the live comparison viewport (~1363×936), and 390×844 using deterministic timeline checkpoints. The first pass revealed oversharp/stepped ribbon contours (text from the footage interfered with the contour measurement), a too-small wordmark/headline, and horizontal overflow on mobile. Contour smoothing, tapering at the expanding ends, typography, portrait-specific wave amplitude, and overflow were corrected before the final build. The QA timeline controls are not included in the shipped site.
