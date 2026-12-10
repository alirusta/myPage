# myPage

Ali's personal website, built with **React** (JavaScript) and **Vite**. A onepager with the sections Intro, About, Skills, Experience, Portfolio and Contact, plus a contact form that sends to the backend (`myPage-backend`).

## Stack

- React 19 + Vite 8, JavaScript (no TypeScript)
- CSS Modules for styling
- [motion](https://motion.dev) for animations and scroll progress
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- `BlurText` from [React Bits](https://reactbits.dev) (copied to `src/components/react-bits/`)
- zod for form validation
- @marsidev/react-turnstile for the optional Turnstile check
- ESLint + Prettier

## Start

Requires Node.js 24 (see `.nvmrc`, with nvm: `nvm use`).

```bash
npm install
npm run dev
```

| Command                | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Starts the dev server (default: http://localhost:5173) |
| `npm run build`        | Builds for production into `dist/`                     |
| `npm run preview`      | Serves the production build locally                    |
| `npm run lint`         | Checks the code with ESLint                            |
| `npm run format`       | Formats all files with Prettier                        |
| `npm run format:check` | Checks formatting without changing files               |

## Environment variables

Copy `.env.example` to `.env` and adjust:

| Variable                  | Meaning                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `VITE_API_URL`            | Backend address, default `http://localhost:3000`. The form posts to `VITE_API_URL/api/contact` |
| `VITE_TURNSTILE_SITE_KEY` | Optional. The Turnstile widget only shows up in the form when this is set                      |

## Folder structure

```
src/
  components/   layout, navigation, animation building blocks, contact form
    react-bits/ BlurText from React Bits (unchanged)
  sections/     one file per section, order in index.js
  hooks/        media query hooks
  lib/          contact form: validation rules (zod) and sending to the backend
  data/         content.js with all texts
  styles/       global.css (colors, spacing, fonts as CSS variables)
  App.jsx       root component
  main.jsx      entry point
public/         static files (e.g. favicon.svg)
```

## Horizontal vs. vertical

From 1024 px width in landscape the page scrolls horizontally. You scroll down as usual, and a tall wrapper provides the scroll distance. Inside it a viewport-high stage sticks (`position: sticky`), and the track with the sections is moved to the left with `translateX`. Scrolling one viewport width moves one section.

On tablet, phone and in portrait the page scrolls vertically as normal. Same with `prefers-reduced-motion`: then there's no Lenis and no animations.

Jumps via the nav, links or the URL hash go through `goTo` in `Page.jsx`, because in horizontal mode the browser wouldn't jump to the right spot.

## Editing content

All texts, skills, experience entries, projects and contact details (email, WhatsApp number) are in `src/data/content.js`. Only edit that file. The form texts and error messages are there too.

Put images (portrait, project screenshots) in `public/` and add the path in `content.js`, e.g. `image: '/ali.jpg'`.

The section order is in `src/sections/index.js`. The form validation rules are in `src/lib/contactSchema.js` and must match `src/validation/contact.js` in the backend.

## Glossary

| Term                   | Meaning                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lenis                  | Smooth scrolling library. Scrolls natively, so the scrollbar and keyboard keep working as usual                                                     |
| Motion                 | Animation library (formerly Framer Motion), imported from `motion/react`                                                                            |
| useScroll              | Motion hook that gives the scroll progress (0 to 1) for an element                                                                                  |
| useTransform           | Motion hook that maps one value to another, e.g. scroll progress to a shift                                                                         |
| Sticky stage / track   | In `HorizontalScroller`: the tall wrapper holds a viewport-high stage that sticks while scrolling. Inside it the track with the sections moves left |
| translateX             | CSS shift left/right. Motion sets it on the track via `style={{ x }}`                                                                               |
| CSS Modules            | `*.module.css`: class names only apply in the component that imports them                                                                           |
| Honeypot               | Hidden `website` field. People leave it empty, bots fill it in and get filtered out by the backend                                                  |
| Turnstile              | Cloudflare captcha, optional. Returns a token that is sent along as `turnstileToken`                                                                |
| zod                    | Library for validating data. Used here for the form fields                                                                                          |
| aria-invalid           | Tells screen readers a field has an error. Also turns the field red                                                                                 |
| aria-describedby       | Links a field to its error text so screen readers read it out                                                                                       |
| Hash (URL #)           | The part of the URL after `#`, e.g. `/#kontakt`. Points to the section with that id                                                                 |
| hashchange             | Browser event when the hash changes. `Page.jsx` then jumps to the section via `goTo`                                                                |
| prefers-reduced-motion | System setting "reduce motion". Then vertical, without Lenis and without animations                                                                 |
| VITE_ env vars         | Env vars starting with `VITE_` end up in the frontend at build time, so they're public. No secrets here                                             |
| React Bits / BlurText  | Collection of ready-made animations. BlurText brings the hero tagline in word by word out of a blur                                                 |
| Page                   | Puts the page together and handles mode, nav jumps, hash and mode switches                                                                          |
| HorizontalScroller     | Builds the horizontal mode (tall wrapper, sticky stage, track with `translateX`)                                                                    |
| SmoothScroll           | Starts and stops Lenis                                                                                                                              |
| SectionFrame           | Frame around a section with id and label, brings it into view on keyboard focus                                                                     |
| Reveal                 | Fades content in while scrolling, tied to the scroll progress in horizontal mode                                                                    |
| AnimatedHeadline       | Hero tagline with BlurText, no animation with reduced motion                                                                                        |
| layoutContext          | Contexts for mode, section index and `goTo`, so props don't have to be passed through                                                               |
