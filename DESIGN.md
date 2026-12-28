# DESIGN.md — RETRO REVIVAL v2 ("Thread & Reel")

Built from: MotionSites "Blood Lab" structure (pinned scroll hero that pulls back into a framed card, glass card, pill nav, count-up tiles, hover-lit tiles, orbiting arc, membership cards, FAQ), React Bits components, GSAP ScrollTrigger, `ui-ux-pro-max`, `impeccable`, `better-*` skills.

## Idea

The page is stitched. A live gold thread field (React Bits Threads) runs behind the hero and parts around the cursor, like needle thread. The real Instagram reels are the content. A running-stitch dashed line is the one structural motif: card borders on the dark side, dividers on the light side.

## Surfaces

| Token | Hex | Use |
| --- | --- | --- |
| `--onyx` | `#0b0a09` | Hero, reels, footer |
| `--onyx-2` | `#15120f` | Raised dark surfaces |
| `--terry` | `#f2ede3` | Light sections (French Terry cream) |
| `--terry-2` | `#e8e1d3` | Light tiles |
| `--ink` | `#1a1714` | Text on light |
| `--stone` | `#6b645a` | Secondary text on light (5.3:1 on terry) |
| `--bone` | `#f6f1e7` | Text on dark |
| `--ash` | `#a79f93` | Secondary text on dark (7:1 on onyx) |
| `--thread` | `#c9a45c` | Gold thread: accents on dark |
| `--thread-ink` | `#7d5a14` | Gold text on light (5.2:1 on terry) |

One accent only: thread gold. No second hue.

## Type

- Display: Instrument Serif 400. Large, tight (-0.03em), balanced.
- Body and UI: Manrope 400/500/700/800.
- Hindi calligraphy samples render in Noto Serif Devanagari only where shown as product text.
- Body measure 60 to 68ch. No kicker above headings. No tracked all-caps labels.

## Layout

- Hero: 240vh track, sticky 100vh pin. Frame starts full-bleed, ends as an inset rounded card with a 24px margin while the UI layer scales to 0.88. Scrub via GSAP ScrollTrigger.
- Dark: reels rail. Light: numbers, lookbook, designs, custom, FAQ. Dark footer.
- Mobile (<768px): no pin; hero stacks.

## Motion

- One authored moment: the hero pull-back.
- Everything else: scroll reveal with SplitText on section headings only; count-up on three numbers; ScrollVelocity marquee; press scale 0.96; hover lift on pointer devices only.
- `prefers-reduced-motion`: no pin, no scrub, no marquee drift, threads paused, final readable states.

## Content rules

- Real reels and posts through Instagram's official embed only.
- No prices, no GSM, no turnaround claims. "Ask on WhatsApp."
- The pinned offer (Buy 2 get 15% off, Buy 3 get 1 free) is quoted as theirs.
