# Narayan Prasad — Engineering Portfolio

A frontend-only portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, and Lucide icons. It has no backend, CMS, contact form, or external database.

## Editing content with Lovable

Portfolio copy and lists are kept in `src/data/`:

- `profile.ts` — name, introduction, education, location, and confirmed contact links.
- `projects.ts` — project archive and case-study content; add a project here and it appears in the archive and its slug route.
- `updates.ts` — activity journal entries. Use an ISO date (`YYYY-MM-DD`); add real, verified updates here and the home preview and `/updates` will share and sort them newest-first.
- `interests.ts` — exactly three technical-interest groupings.
- `skills.ts` — grouped skills without proficiency claims.
- `achievements.ts` — competition and technical milestones.

Project artwork is deliberately generated as an abstract local visual, not presented as a photograph of a real build. Place future originals under `public/images/projects/<project-slug>/`, then add the path and set `available: true` in the relevant `coverImage` or `images` entry in `projects.ts`. Missing images fall back to the artwork. Bioimpedance research image paths are documented in `public/images/projects/bioimpedance/README.md`.

The current site uses locally bundled Road Rage for display headings and JetBrains Mono for body copy and technical labels. Their SIL Open Font Licenses are in `public/fonts/`. Dogjaw and Monospaceland source files are present at the project root, but are not loaded or copied into the deployable assets until web-embedding and distribution rights are confirmed.

To add a homepage portrait, place the image at `public/images/narayan-prasad.jpg` and set `portraitPath` in `src/data/profile.ts` to `'/images/narayan-prasad.jpg'`. The image is displayed in grayscale; when no path is set, the designed initials placeholder appears.

## Resume and contact details

The downloadable resume is `public/resume.pdf`; replace it with a newer verified PDF at the same path. Confirmed email, LinkedIn, and GitHub links are stored in `src/data/profile.ts`.

## Routes

- `/` — home
- `/projects` — searchable and filterable archive
- `/projects/:slug` — project case studies
- `/updates` — chronological engineering journal
- `/about` — introduction, interests, education, skills, achievements
- `/contact` — direct-contact information (no backend form)

Run `npm run dev` for local preview and `npm run build` for a production build. Adding ordinary content does not require a database or service configuration.
