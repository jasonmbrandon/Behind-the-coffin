# Behind the Coffin Tattoos

Coded rebuild of behindthecoffin (Duda) for Trent Stone's private studio in Santa Clarita.
Astro 5 + React islands + Tailwind v4 + GSAP ScrollTrigger + Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Pages
Home · Work (filterable gallery + lightbox, `?style=` deep links) · About · Studio · Planning · FAQ · Book (6-step form) · Privacy · Terms

## Motion
- Signature: the coffin door swings open on scroll and reveals the parlor (pinned, scrubbed)
- Letter-by-letter headline reveals, parallax photos, count-up stats, pinned horizontal work strip,
  roman numerals that light up as you scroll the ritual, magnetic buttons, film grain, candle glow
- Everything respects `prefers-reduced-motion`

## Booking form → Formspree
1. Create a form at formspree.io, send submissions to trentstonetattoos@gmail.com
2. In Vercel: Project → Settings → Environment Variables → `PUBLIC_FORMSPREE_ID` = the ID after `/f/`
3. Redeploy

Until the ID is set, submitting shows a "text Trent at 661-349-5440" fallback so no lead is lost.
Note: Formspree only accepts file uploads (reference photos) on its paid plans.

## Images
Photos currently load from the Duda CDN (`irp.cdn-website.com`). Before cancelling Duda, move them into
`public/images/` and update `src/data/site.ts`.

## Deploy
Vercel, framework preset **Astro**, zero config.
