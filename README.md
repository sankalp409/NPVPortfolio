# Narayan Prasad — Engineering Portfolio

A frontend-only portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, and Lucide icons. It has no custom backend, CMS, or external database; its contact form submits through Formspree.

## Editing content with Lovable

Portfolio copy and lists are kept in `src/data/`:

- `profile.ts` — name, introduction, education, location, and confirmed contact links.
- `projects.ts` — project detail content and fieldnote-card metadata; projects appear in the home page's exploration decks and their slug routes.
- `interests.ts` — exactly three technical-interest groupings.
- `skills.ts` — grouped skills without proficiency claims.
- `achievements.ts` — competition and technical milestones.

Project galleries are discovered automatically from `public/images/projects/`. Add photos or videos directly to the matching project folder shown there, or use a folder named for the project's slug or title; nested folders are scanned too. The About page press gallery automatically shows images added to `public/images/gallery/press/`. Supported images include JPG, PNG, GIF, WebP, AVIF, BMP, and SVG; supported videos include MP4, WebM, OGG, MOV, and M4V. New files are picked up by the development server and included in production builds without editing `projects.ts`.

The current site uses locally bundled Road Rage for display headings and JetBrains Mono for body copy and technical labels. Their SIL Open Font Licenses are in `public/fonts/`. Dogjaw and Monospaceland source files are present at the project root, but are not loaded or copied into the deployable assets until web-embedding and distribution rights are confirmed.

To add a homepage portrait, place the image at `public/images/narayan-prasad.jpg` and set `portraitPath` in `src/data/profile.ts` to `'/images/narayan-prasad.jpg'`. The image is displayed in grayscale; when no path is set, the designed initials placeholder appears.

## Resume and contact details

The downloadable resume is `public/resume.pdf`; replace it with a newer verified PDF at the same path. Confirmed email, LinkedIn, and GitHub links are stored in `src/data/profile.ts`.

## Routes

- `/` — home
- `/projects` — redirects to the home page
- `/projects/:slug` — project case studies
- `/about` — introduction, interests, education, skills, achievements
- `/contact` — direct-contact information (no backend form)

Run `npm run dev` for local preview and `npm run build` for a production build. Adding ordinary content does not require a database or service configuration.
