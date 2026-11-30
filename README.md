# E-portfolio — Kasim Ghanchi

Personal portfolio of Kasim Ghanchi, a third-year computer engineering student at Vidyalankar Institute of Technology, Mumbai, working on AI/ML and looking for research internships. The site is a macOS Aqua-era desktop on a light dotted desk (`#f2f2f0`), inspired by heyclicky.com. Each part of the portfolio is a window with traffic-light buttons, glossy gel buttons and chat bubbles.

## What is inside

- **The desk.** Windows you can drag around and close.
- **Al-Jawf field map.** Sentinel-2 imagery with real detector outlines for 2019, 2023 and 2025.
- **Label-efficiency experiment.** An EuroSAT experiment with a label slider and a split toggle.
- **Threshold-sensitivity grid.** Shows whether a result is a trend or a threshold.
- **Farm-QA agent trace.** A step-by-step trace of an agent answering a question.
- **Lab list.** Research work in progress.
- **Shipped projects.** One window per project.
- **About this kasim.** A short panel about me, with a `requirements.txt` window next to it.
- **Contact form.** See [Contact form](#contact-form).

Extras:

- Spotlight search: press Ctrl+K or Cmd+K (or `/`) to jump to any section, project or link.
- A dock at the bottom of the page on desktop, with magnifying icons.
- An interactive terminal in "about this kasim": try `help`, `whoami`, `projects`, `research` or `sudo hire kasim`.
- A one-time notification banner pointing at the live demos.
- A hidden easter egg: type `kasim` anywhere on the page, or the Konami code.
- A social share image (`public/og-image.png`, made by `scripts/make_og_image.py`), robots.txt, sitemap.xml, JSON-LD, and security headers in `vercel.json`.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19, TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), tokens in `src/index.css` `@theme` |
| Motion | framer-motion 12 |
| Icons | lucide-react 1.7 |
| Fonts | Mona Sans Variable, Monaspace Neon, Monaspace Radon (via `@fontsource`) |
| Lint | ESLint 9, typescript-eslint |

## Run it

```bash
npm ci          # install from the lockfile
npm run dev     # dev server with HMR
npm run build   # typecheck, then production build to dist/
npm run lint    # ESLint
npm run preview # serve the built dist/ locally
```

## Contact form

The form posts to an endpoint you configure.

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_CONTACT_ENDPOINT` to your form endpoint, for example a Formspree URL.
3. Restart the dev server.

On Vercel, add the same variable under Project Settings > Environment Variables, then redeploy. Vite reads it at build time.

If the variable is not set, the form opens the visitor's mail app with the message filled in (a `mailto:` link). See `src/lib/contact.ts`.

## Data provenance

- The numbers on the site come from Kasim's research repositories. Content lives in `src/data/`.
- Satellite imagery is Sentinel-2 cloudless by EOX IT Services GmbH. It contains modified Copernicus Sentinel data 2019, 2023 and 2025, licensed CC BY-NC-SA 4.0.
- Fonts: Mona Sans and Monaspace by GitHub, SIL OFL 1.1.

## Layout of `src/`

```
src/
├── main.tsx, App.tsx
├── index.css            # Tailwind import, @theme tokens
├── styles/              # chrome, desk, sections, mail CSS
├── components/          # Window, GelButton, Bubble, MenuBar, Terminal,
│                        # MiniChart, DeskBits, icons/
├── sections/            # Desk, FieldMap, Research, Shipped, About, System,
│   │                    # Contact, ContactForm
│   └── research/        # LabelEfficiency, Sensitivity, AgentTrace, LabList
├── data/                # portfolio.ts, eurosat.ts, sensitivity.ts,
│                        # deskFields.ts, aljawf-fields.json
└── lib/                 # contact.ts, useClock.ts, useTypewriter.ts
```
