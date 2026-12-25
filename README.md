# Manan Sadana

Next.js App Router portfolio with statically generated pages. Use Node 24 and npm.

- Run `npm ci` and `npm run dev` for development.
- Check `npm run lint`, `npm run typecheck` and `npm run build` before release.
- Run `npm start` to inspect the production build locally.

## Content and media

Edit projects, technologies, career history and contact details in `src/content.ts`. Project order drives the homepage, case-study links and sitemap. Each project has a short film caption in `src/app/page.tsx` and four conceptual illustrations under `public/work`, indexed from zero. Update the matching CSS properties in `src/app/cinema.css` and the film geometry in `tools/geometry.ts` when adding projects. The public résumé is `public/Resume.pdf`.

## Motion and audio

Astrarium is the default. The picker remembers Astrarium, Afterglow, Cyberpunk or Ronin under `manan-world`. The opening animation runs once per tab session. System reduced motion disables automatic transitions.

The hero follows the pointer with Canvas 2D. About maps scroll position to a camera and elapsed time to idle motion. Astrarium loads Three.js for its interactive book, with a Canvas 2D fallback. Selected work uses sticky sections with scroll-driven canvas objects and themed artwork. The transition to Experience rewinds to 2019, then roles appear in chronological order. An upward scroll or pointer press cancels automatic movement.

The root layout owns one audio player. It requests playback by default, retries on interaction when autoplay is blocked and remembers manual mute under `music` for the current tab session. Tracks only change with the flavour. Use Next Link for internal routes to preserve playback.

Verify all four flavours on desktop and touch screens. Test keyboard navigation, scrolling in both directions, mute and reduced motion, deep links, returning from case studies and the résumé download.
