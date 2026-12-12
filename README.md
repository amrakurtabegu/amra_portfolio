# Amra Kurtabegu — 3D Portfolio

Immersive developer portfolio built with **React 19, TypeScript, Vite, Three.js (React Three Fiber + drei), GSAP, Framer Motion and Tailwind CSS v4**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Things you must add / confirm

| What | Where |
| --- | --- |
| **CV PDF** | Put the file in `public/` named `Amra-Kurtabegu-CV.pdf` (or change `VITE_CV_FILENAME` / `cvFile` in `src/config.ts`). Until it exists the hero shows a disabled "CV coming soon" button instead of a broken download. To replace the CV, overwrite the PDF. |
| **LinkedIn URL** | Set `linkedin` in `src/config.ts` or `VITE_LINKEDIN_URL` in `.env`. While empty, LinkedIn links are hidden in production (a dashed placeholder shows in dev). |
| **Contact form** | Works out of the box by opening the visitor's email app (`mailto:`). For real submissions, create a free Formspree endpoint and set `VITE_FORM_ENDPOINT`. |
| **Missing repo links** | *Math Game*, *Memory Game* and *Large-Scale Health Data Analytics* have no confirmed repository URL, so their cards link to your GitHub profile. Set `repo` for each in `src/data/content.ts` once you have the URLs. |
| **Social preview image** | Add a 1200×630 `public/og-image.png` and add `og:image` / `twitter:image` meta tags in `index.html`. |

## Project content notes

* Every project card is labelled **source code on GitHub — no live demo**. Add a `live` field only when a real deployment exists.
* Project descriptions come from the brief. The repositories themselves could not be opened during the build, so text such as *Decrypto* ("A C# software development project.") and *Arduino Height Measurement System* is deliberately minimal. Expand them after reading each README.
* The globe on the earthquake card is a decorative canvas animation with illustrative markers, not real seismic data.
* No proficiency percentages are used anywhere. The English/Turkish switcher was intentionally left out rather than shipping partial translations.

## Structure

```
src/
  config.ts            site settings (email, GitHub, LinkedIn, CV, form endpoint)
  data/content.ts      all copy: projects, skills, experience, certificates, languages
  lib/hooks.ts         WebGL detection, CV check, active section, seeded RNG
  components/
    Hero.tsx           hero layout + GSAP intro / scroll fade
    HeroScene.tsx      lazy-loaded R3F scene (core, rings, particles)
    Chrome.tsx         loader, navigation, scroll progress, cursor glow
    About / Skills / Experience / Projects / Research / Education / Contact
```

## Performance and accessibility

* The 3D scene is code-split and lazy-loaded; WebGL-less devices get a CSS orb fallback.
* `prefers-reduced-motion` stops the 3D animation, GSAP intro and decorative loops.
* Skip link, keyboard-operable tabs and filters, visible focus rings, ARIA labels.
* No API keys are used. All `VITE_*` variables are public in the built bundle, so never put secrets in them.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repo.
3. Framework preset **Vite** is detected (build `npm run build`, output `dist`).
4. Add any `VITE_*` variables under **Settings → Environment Variables**, then deploy.

Netlify and Cloudflare Pages work the same way (build `npm run build`, publish `dist`).
