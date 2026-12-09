# DhineshPortfolio

Personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Run
```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Configuration (`.env`, copy from `.env.example`)
| Variable | Purpose | If empty |
|---|---|---|
| `VITE_SPLINE_SCENE_URL` | Published Spline scene (optional; the About section uses your profile portrait) | Vector fallback character is shown |
| `VITE_CONTACT_ENDPOINT` | URL that receives the contact form | The form says it is not connected and sends nothing |

`VITE_*` values are public. Never put secrets in them.

## Content
All content lives in `src/data/` (profile, navigation, social links, skills, projects, education, experience,
certifications, achievements, creative works, contact, footer, site config). Items use stable ids plus `order` and
`published`; experience, certifications and achievements also need `verified: true` to appear.
Social links and the public email appear only when a real URL/address is configured.
Each data file starts with a comment describing its fields and how to add, edit, reorder or unpublish items. A separate `CONTENT-MANAGEMENT.md` was not written.

## Docs
- `docs/DESIGN-SYSTEM.md`: colours, type, motion and per-section design decisions
- `docs/CONTACT-SETUP.md`: connecting the contact form to a real backend or form service
- `docs/SPLINE-SETUP.md`: adding the 3D avatar scene
- `docs/examples/contact-function.example.js`: reference serverless handler (not deployed)
- `PROJECT-STATUS.md`: build progress, test results, open questions

## Status
Phases 0 to 5 are implemented: foundation, navigation and theme, Hero and About, Skills and Projects, Journey and
Creative Corner, Contact and Footer. Content-management docs, final motion polish, full QA and the packaged ZIP are
still to come (Phases 6 to 9).

## Deployment (not yet deployed)
The site is a static Vite build. Nothing has been deployed from this workspace.

**Vercel:** push the project to a Git repository, import it at vercel.com, keep the detected Vite settings (build command `npm run build`, output directory `dist`), add any environment variables from `.env.example` under Project Settings > Environment Variables, then deploy. Redeploy after changing a variable.

**Netlify (alternative):** import the repository, set build command `npm run build` and publish directory `dist`, add the same environment variables, then deploy.

Set `VITE_SITE_URL` to your final address to get the canonical link, `og:url` and `sitemap.xml`. Set `VITE_CONTACT_ENDPOINT` to enable the contact form (see `docs/CONTACT-SETUP.md`).

## Where to configure things
Spline scene: `VITE_SPLINE_SCENE_URL` (`docs/SPLINE-SETUP.md`). Contact endpoint: `VITE_CONTACT_ENDPOINT`. Email: `email` in `src/data/contact.js`. LinkedIn and Instagram: the `url` fields in `src/data/socialLinks.js`. Resume: put the PDF at `public/resume/Dhinesh-Resume.pdf` and set `resume.available: true` in `src/data/profile.js`.
