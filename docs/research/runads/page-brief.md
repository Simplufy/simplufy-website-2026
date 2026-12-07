# runads.ai → Simplufy one-pager: page brief

Reference captured 2026-12-07 at 1440×900 and 375×812. Rebuilt in
`src/components/onepage/` (layout, type and motion), with Simplufy copy, assets and colours.

## Section map (runads → Simplufy)

| runads section | Simplufy section | anchor |
| --- | --- | --- |
| Hero, "Hire an agent, not an agency." + Mission Control mock | Hero, "Get found. Get booked." + lead-flow mock | `#top` |
| Demo video | Pipeline board in the same gradient frame | |
| "Plays nice with your stack" marquee | Platforms marquee | |
| Ad preview + URL bar + ad marquees | Example ads + audit URL bar (opens booking) | |
| How it works, 5 pinned stacked cards | Audit, Plan, Build, Review (you), Launch | `#how-it-works` |
| Caleb AI channels chat | Lead reply chat (Text, Missed call, Email, Web chat) | |
| Campaign types chips | Channels we run | |
| "Works all night" bento | Follow-up night shift bento | |
| $180M stats + logo cloud | Real client stats + client names | `#results` |
| Case studies | Detail Depot, JP Mobile Detail, Momentum Coaching, State Termite | |
| Testimonials | **Dropped**: no approved testimonials yet | |
| Dashboard showcase | Monthly report mock | |
| Features bento | Services bento (7 services) | `#services` |
| MCP dark section | AI implementation dark section | `#ai` |
| Agencies / Every Friday badge | Who we serve + industry chips | `#industries` |
| Pricing | Free audit / Build / Growth partner (no invented prices) | `#plans` |
| FAQ | FAQ (8 from `src/lib/content.ts`) | `#faq` |
| Final CTA card | Final CTA card | |

## Measured rules reproduced

- Tokens: `--maxw 1200px`, `--gutter clamp(16px,4vw,40px)`, radii 10/16/24/32, ease `cubic-bezier(.2,.7,.1,1)`.
- Type: Geist 500 headings, Instrument Serif italic accents, Geist Mono labels. Hero `clamp(52px,9vw,120px)/.95, -0.05em`; h2 `clamp(32px,4.4vw,56px)/1.04, -0.035em`.
- Nav: fixed 68px; glass pill links over the hero, turns solid (`is-solid`) after scrolling; burger sheet below 900px.
- Smooth scroll: Lenis (runads uses it too). Sections use `scroll-margin-top: 72px`.
- Card stack: wrapper height `cards × 80vh`, sticky 100vh pin, card height `min(70vh,600px)`. Card *i* slides from `translateY(110%)` to 0 between progress `(i-1)/n + 0.1/n` and `i/n`; each card behind loses `0.035` scale, `18px` Y and `0.12` opacity (max 2) per covering card; dots grow 6 → 22px. Below 768px it becomes a plain list.
- Reveals: `.reveal` (14px, .7s) and `.reveal-up` (40px + scale .985, 1s) via IntersectionObserver.
- Reduced motion: animations off, reveals shown, marquees scroll by hand.

## Palette mapping

runads sky blue → Simplufy red (`--acc-*`), runads orange → warm amber for "you approve" steps (`--hum-*`),
cool paper → cream (`--paper`, `--line`). All in the `.op` block at the top of `onepage.css`.
