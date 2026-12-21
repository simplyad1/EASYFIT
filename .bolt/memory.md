# Project memory

## Product intent & audience

- Single-page marketing site/web app for **easyFit**, a unisex fitness club in Ghurdauri, Pauri Garhwal, Uttarakhand.
- Built with Vite + React + TypeScript + Tailwind CSS + Framer Motion + lucide-react icons (per `.bolt/prompt` stack rules).
- Primary audience: GBPIET students and Ghurdauri locals; conversion goal is WhatsApp inquiries (trial passes, memberships).

## Brand personality & voice

- Premium, athletic, confident, minimalist-luxury (Omega Miami × Gold's Gym Venice energy).
- Voice: punchy, condensed uppercase display statements ("BUILT FOR REAL GAINS", "YOUR NEW HOME GYM IN GHURDAURI.") with concise supporting copy.
- Local credibility cues woven throughout: 4.8★ rating (31 Google reviews), GBPIET student favorite, real timings/address.

## Visual design & UX direction

- Pure black `#000000` canvas; elevated cards `#0C0C0E`; hairlines `1px solid rgba(255,255,255,0.1)`.
- Accents: white, architectural gray (`#525252`/`#3A3A3D` backdrop headlines), electric lime `#C6FF00` used sparingly (live dots, hover states, active highlights, FAQ buttons).
- Typography: Anton (or Barlow Condensed 900) massive all-caps display; Inter for body/UI.
- Section rhythm: sticky translucent navbar (black/90 + blur, hairline) → cinematic hero with live IST "OPEN NOW" badge (computed from Mon–Sat 6:00–9:30 AM & 4:00–8:00 PM, closed Sun) → icon strip → bento amenities grid (text tiles + photo hover reveals) → marquee ticker (pauses on hover) + arrow-controlled horizontal gallery → membership cards (white, overlapping backdrop headline, lime highlight on "Best Value") → trainer cards → two-column location with dark grayscale map (color on hover) → FAQ accordion with rotating lime + buttons.
- Fixed bottom-right "Become a Member" white pill (ring-1 ring-white, ring-offset-4 ring-offset-black), appears after hero scroll; opens inquiry/membership anchor.
- Membership CTAs open pre-filled WhatsApp chat to the gym's number.
- Animation patterns: `whileInView` scroll reveals (`once: true, amount: 0.2`), scale(0.95→1) card entrances, `scale-105` photo zooms, smooth hover transitions throughout.

## Decisions, constraints & rationale

- Framer Motion installed as the sole added package (required for animation spec); no other UI/icon libraries added.
- All gym data (address: Engineering College Road, Ghurdauri, Kotnal Gaon, Uttarakhand 246194; phone/WhatsApp; timings; rating) is real and hardcoded across sections; the "OPEN NOW" badge is computed live in IST from the schedule.
- Membership prices (₹999/mo, ₹799/mo 3-month) are placeholders pending confirmation from the gym.
- Map embedded via Google Maps iframe with CSS filter styling rather than a maps SDK (keeps bundle light, no API key needed).
- Contact actions route through WhatsApp deep links; no auth or secure storage involved.

## Open questions & assumptions

- Membership pricing is placeholder — real rates need confirmation.
- Trainer names/portraits and gallery/gym photos are currently stock/suggested content; real photos and staff details to be supplied by the gym.
- Exact Google Maps embed coordinates assumed correct for the Ghurdauri address; verify pin placement.
- FAQ answers drafted from typical gym questions; should be validated against actual easyFit policies (least-crowded times, GBPIET discount specifics, included coaching).