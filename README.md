# Brian Escutia — Software Engineer Portfolio

A recruiter-ready portfolio for **Brian Escutia**, Honors Computer Science student at UC Davis
(graduating June 2026), focused on full-stack products, AI-assisted workflows, and tools for
students and local communities.

Built with **Create React App** (`react-scripts`). Dark navy premium / SaaS-engineering aesthetic,
fully responsive, with a content strategy organized around the questions recruiters actually ask.

## Tech stack

- **React 18** (Create React App / `react-scripts`)
- Plain CSS with design tokens (no UI framework) — `src/index.css` (theme) + `src/App.css` (components)
- `IntersectionObserver`-based scroll reveals (`src/hooks/useReveal.js`)
- Inline SVG icon set (`src/components/Icon.js`)
- Google Fonts: Inter + JetBrains Mono

## Sections

1. **Hero** — name, role, tagline, CTAs, credibility chips, availability line
2. **Recruiter signal strip** — quick credibility cards
3. **Featured Projects** — case-study cards (Cownect, Hone, Freelance, Youphoria, Anchor, Oyster, Heart Disease Predictor)
4. **Full-Stack Systems I've Built** — technical depth (frontend, backend, DB, auth, testing, deployment, AI)
5. **How I Think Through Projects** — Problem → System → Ship
6. **Experience** — Handshake, CodeLab, ColorStack, Youphoria, GoWell, EOP
7. **Open Source & Community** + Leadership & Community
8. **Skills** — recruiter-friendly matrix
9. **About**
10. **Contact** — email / GitHub / LinkedIn / resume (no fake form)

## Run locally

```bash
npm install
npm start          # http://localhost:3000
```

## Build for production

```bash
npm run build      # outputs to build/
```

> Note: this project uses Create React App. Use `npm start` and `npm run build`. There is no `npm run dev`.

## Add your resume

Put your resume PDF at:

```
public/resume.pdf
```

The navbar, hero, and contact links point to `/resume.pdf`. (A placeholder note lives at
`public/RESUME_PLACEHOLDER.txt` — delete it once your resume is in place.)

## Where to edit content

All content is data-driven — no need to touch JSX for normal updates:

| What | File |
| --- | --- |
| Name, role, tagline, contact links, hero chips | `src/data/profile.js` |
| Recruiter signal strip | `src/data/signals.js` |
| Projects (case studies, status badges, links) | `src/data/projects.js` |
| Experience + leadership | `src/data/experience.js` |
| Skills, tech-depth, process, community | `src/data/skills.js` |

### Updating project links

In `src/data/projects.js`, each project has a `links` object:

```js
links: {
  live: "https://cownect.org",  // real URL → renders an active "Live Site" button
  github: null,                 // null → renders a disabled "GitHub · Coming Soon" button
  caseStudy: null,              // null → renders a disabled "Case Study · Coming Soon" button
}
```

Set a value to a real URL to activate the button; leave it `null` to show a clean disabled
"Coming Soon" state. All external links open in a new tab with `rel="noreferrer"`.

## Deployment

The `build/` folder is a static bundle and can be deployed to **Vercel**, **Netlify**, **Railway**,
GitHub Pages, or any static host.

- **Vercel/Netlify:** import the repo, framework preset "Create React App", build command
  `npm run build`, output directory `build`.
- Add any environment variables in your host's dashboard (none are required for the current site).

## Reminders before sharing with recruiters

- [ ] Add `public/resume.pdf`
- [ ] Add GitHub repo links for projects in `src/data/projects.js` (currently "Coming Soon")
- [ ] Add case-study links if/when you write them
- [ ] Double-check live URLs: https://cownect.org and https://honedavis.com
- [ ] Confirm the LinkedIn/GitHub usernames in `src/data/profile.js`
```
