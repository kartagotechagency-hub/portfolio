# KartagoTech Agency — Phase 3–5 change report

## Removed (dead code, per approval)
- `/[lang]/experience` route, `components/architecture/*`
- 13 unused storytelling files (only `ThreeScrollWorldHomepage.tsx` is live) + `screenTextures.ts`
- Packages: `@react-three/fiber`, `@react-three/drei`, `gsap` (`@types/three` moved to devDependencies)

### Safe to delete from `public/` (nothing references them any more)
- `public/models/` (all 5 .glb)
- `public/videos/{challenge,growth,realization,transformation}.mp4`
- `public/images/story/` and `public/assets/images/story-0*.png`
- `public/assets/images/{hero-bg,vision-bg,scene-1-challenge,scene-2-discovery,scene-3-operations,scene-4-growth,scene-5-kartagotech}.jpg`
### Still required
`assets/images/{about-office,finale-bg,scene-3-transformation}.jpg`, `images/people/*.png`,
`videos/world-flight.mp4`, `videos/world-flight-mobile.mp4`, `videos/world-poster.jpg`

## Environment (see `.env.example`)
`RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, `RESEND_FROM_EMAIL` (falls back to onboarding@resend.dev),
`NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_LINKEDIN_URL` (LinkedIn link hidden until set),
optional `NEXT_PUBLIC_GITHUB_URL` (default https://github.com/kartagotechagency-hub).

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run typecheck && npm run lint && npm run build && npm start
