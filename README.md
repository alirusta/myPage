# myPage

Ali's personal website, built with **React** (JavaScript) and **Vite**. A onepager with the sections Intro, About, Skills, Experience, Portfolio and Contact, plus a contact form that sends through the site's own Cloudflare Worker via Gmail SMTP. English by default, with a toggle for German.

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

## Deployment

Deployed from the Cloudflare dashboard (Workers Builds, connected to this repo): every push to `main` builds and deploys. `wrangler.jsonc` is the config that build reads (Worker name, `/api` routing, static assets, rate limiter), so keep it.

## Environment variables

Set in the dashboard under the `mypage` Worker, Settings, Build, build variables (for local builds: copy `.env.example` to `.env`):

| Variable                  | Meaning                                                                         |
| ------------------------- | ------------------------------------------------------------------------------- |
| `VITE_TURNSTILE_SITE_KEY` | Public Turnstile site key, set at build time. Without it the widget isn't shown |

## Contact form

The form posts to `/api/contact` on the same origin. The Worker in `worker/` checks origin, rate limit, honeypot, the fields (same zod schema as the form) and the Turnstile token, then sends the mail through `smtp.gmail.com` (port 465, TLS). Only `/api/*` runs the Worker, all other requests are served as static assets.

Worker secrets, set in the dashboard under the `mypage` Worker, Settings, Variables and Secrets, type Secret (locally in `.dev.vars`, see `.dev.vars.example`):

| Secret             | Meaning                                   |
| ------------------ | ----------------------------------------- |
| `SMTP_USER`        | Gmail address, alirusta.dev@gmail.com     |
| `SMTP_PASS`        | Gmail app password (16 characters)        |
| `TURNSTILE_SECRET` | Turnstile secret key for the server check |

Optional, to test the form locally: `npx wrangler dev` and `npm run dev`; Vite forwards `/api` to port 8787.

## Folder structure

```
src/
  components/   layout, navigation, language toggle, animation building blocks, contact form
    react-bits/ BlurText from React Bits (unchanged)
  sections/     one file per section, order in index.js
  hooks/        media query hooks, useLanguage (language state)
  lib/          contact form: validation rules (zod), error codes, sending to the Worker
  data/         content.en.js and content.de.js with all texts, content.js registers them,
                legal.de.js / legal.en.js (Impressum, privacy), credentials.js (certificates),
                meta.js (page titles)
  styles/       global.css (colors, spacing, fonts as CSS variables)
  App.jsx       root component
  main.jsx      entry point of the onepager
  legal.jsx     entry point of the legal pages and the credentials page
  legal.server.jsx  server render of those pages (build only)
scripts/        prerender.mjs: writes the prerendered legal pages into dist/
                seo.mjs: SEO tags, robots.txt and sitemap.xml (build)
index.html      the onepager
impressum.html, datenschutz.html, credentials.html   the subpages
public/         static files (e.g. favicon.ico, apple-touch-icon.png, og-image.png for link previews,
                badges/ with the badge images)
```

## Horizontal vs. vertical

From 1024 px width in landscape, and at least 560 px height, the page scrolls horizontally. You scroll down as usual, and a tall wrapper provides the scroll distance. Inside it a viewport-high stage sticks (`position: sticky`), and the track with the sections is moved to the left with `translateX`. Scrolling 1 px down moves the track 1 px left. Most sections are one stage wide; Experience is wider and grows with its entries. `HorizontalScroller` measures the track and the section offsets on resize, sets the scroll length from that, and `goTo` and the nav highlight use the measured offsets. The stage has soft left and right edges (`mask-image`). The fade is at most 6 % wide and never wider than the space beside the content (`--content-width`), so it doesn't darken buttons at 1024 px. Content fades in once when it comes into view and then stays put.

On tablet, phone, in portrait and in short windows (under 560 px height) the page scrolls vertically as normal. Horizontal mode clips everything to one viewport height, so very short windows would cut sections off. Between 560 and 760 px height, compact-spacing rules (in `SectionFrame`, `SectionHeading`, `Portfolio` and `ContactForm`) reduce gaps, the portfolio previews and the message box, so every section still fits. The limit lives in `HORIZONTAL_QUERY` (`useMediaQuery.js`) and once more in `About.module.css`. Same with `prefers-reduced-motion`: then there's no Lenis and no animations.

Jumps via the nav, links or the URL hash go through `goTo` in `Page.jsx`, because in horizontal mode the browser wouldn't jump to the right spot.

In vertical mode the nav is a column of dots on the right edge, on top of the content (no gutter is reserved). Each dot has a 44 px hit area and an `aria-label`; devices that can hover also get a small tooltip.

## Experience timeline

`Timeline.jsx` shows the experience entries as a "metro" line. In horizontal mode the line runs through the middle of the stage with entries alternating above and below; in vertical mode it runs downwards. While you scroll, the line draws itself, and when its glowing tip reaches a stop the dot pops, the stem draws and the card fades in. Scrolling back reverses it. A large faint year sits behind each stop with a slight parallax. With reduced motion everything is static and visible.

Each entry needs `id`, `year`, `period`, `role`, `company` and `text` (1-2 lines) in both content files. More entries make the section wider, nothing else has to change. The look is tuned with a few CSS variables at the top of `.metro` in `Timeline.module.css`: `--step` (distance between dots), `--pace` (scroll per step, 0.5 = half a step), `--drift` (how far the tip may move right; with many entries the scroll per step grows so the newest card stays on screen), `--tail` (extra scroll for the last card).

## Cursor light

The cursor works as a soft white light (the native cursor stays). `CursorLight.jsx` puts two layers under the page: a small glow and a fine dot grid that's almost invisible until the light comes near. `src/lib/cursorLight.js` is the one shared tracker: the pointer and touch listeners only store the position, an rAF loop eases the light after it (about 100 ms), writes `--lx`/`--ly`/`--li` on the layer element (not on `<html>`: a custom property on the root would restyle the whole document every frame) and stops once everything has settled.

Elements opt in with `data-lit`:

- `data-lit="surface"` for anything that is a container: skill groups, portfolio cards, timeline cards, the form panel, the About picture, ghost buttons, the desktop nav pill and the EN/DE toggle. The border lights up on the side nearest the light, plus a faint sheen. Surfaces need a solid background, otherwise the grid shows through. The nav and toggle are translucent with a blur, so they also get `data-lit-blur` (no `isolation`, which would switch the blur off). `data-lit-cover` puts edge and sheen on top of the content, for surfaces filled by an image.
- `data-lit="inset"` for parts inside cards (pills, previews, inputs, the active nav item): their own edge light at about 60 %, and a faint shadow on the far side, so they look slightly recessed. Add `data-lit-overlay` where the content would cover the effect, like images.
- `data-lit="rim"` for filled buttons ("See projects", "Send"): only a thin white rim, so the accent colour stays.

Plain text, the scroll dots in vertical mode and the timeline markers stay unlit.

An `IntersectionObserver` keeps a set of lit elements that are on screen (plus 200 px). Only those get measured and updated, and of those only the ones near the light. Rects are cached and refreshed on resize and scroll (also while the horizontal track moves under a still cursor). While scrolling that's about 10 rect reads per frame instead of all ~30. On touch screens the light blooms at the finger, follows it, and fades out after release. It's off with reduced motion, fades when the mouse leaves the window and pauses in hidden tabs. The look is tuned with the `--light-*` variables in `global.css`:

| Variable                                        | Default                  | What it does                                                                       |
| ----------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------- |
| `--light-color`                                 | `255 255 255`            | Colour of the light (RGB, neutral white)                                           |
| `--light-bg`                                    | `0.11`                   | Peak strength of the background glow (applied as the glow's opacity)               |
| `--light-edge`                                  | `0.7`                    | Peak strength of a card's lit border                                               |
| `--light-sheen`                                 | `0.06`                   | Peak strength of the light on a card's surface                                     |
| `--light-inset`                                 | `0.6`                    | Strength of an inset's edge relative to `--light-edge`                             |
| `--light-radius` / `--light-radius-touch`       | `150px` / `210px`        | How far the light reaches onto cards (mouse / finger). Edges catch a small hotspot |
| `--light-edge-reach`                            | `200px`                  | How far from the cursor a card border or button rim still lights up                |
| `--light-glow-size` / `--light-glow-size-touch` | `150px` / `190px`        | Diameter of the background glow; visibly gone about 55 px from the middle          |
| `--light-reveal` / `--light-reveal-touch`       | `55px` / `75px`          | Radius in which the light reveals the grid. About the 4x4 dots around the cursor   |
| `--light-grid` / `--light-dot`                  | `23px` / white at `0.34` | Spacing and colour of the dots                                                     |
| `--light-grid-base`                             | `0.03`                   | Opacity of the grid away from the light (a trace, almost invisible)                |
| `--light-falloff`                               | 11 stops                 | Shared gradient for glow, reveal, edges and sheen (see below)                      |

All light gradients use `--light-falloff`: a gaussian `e^(-4.2r²)`, eased to 0 by `(1 - r⁴)`, in 10 % steps (1, .959, .844, .68, .498, .328, .192, .097, .04, .011, 0). It's soft in the middle, has a long thin tail and ends without a kink, so there's no visible circle. Two-stop or linear gradients would show a ring.

The gradient itself is full white and each element's opacity sets the strength (`--light-bg` for the glow, `--light-edge` for borders and so on). Very low alpha values in a gradient tail round to black in 8 bit, which drew a faint dark ring around the light. The light must only ever add brightness.

The light isn't snapped to the dots. With the flat middle of the falloff, the dot nearest the cursor is the brightest anyway, and snapping would make the light jump in 23 px steps.

## Hero dots and portrait

Two effects ride on the cursor light, without a pointer loop of their own.

**Hero dot field** (`HeroDots.jsx`, in the hero frame). The idle dots are a CSS gradient on the same 23 px grid. A small canvas, only as big as the light's reach, draws the dots near the light: brighter, a bit bigger, with a slow wave running outwards (about 2.5 px push), faded with the same falloff. It gets the position from `subscribeLight` in `cursorLight.js`. The loop only runs while the hero is on screen, the tab is visible and the light is on, and the canvas is cleared when it stops. DPR is capped at 2. On touch the field is static and reacts while a finger is down. With reduced motion there's no wave and no easing: the dots just brighten near the pointer (plain pointer events, because the tracker is off).

**Portrait** (`About.jsx`). Two stacked copies of the picture: grey underneath, colour on top. The colour layer is masked with a radial gradient at `--mx`/`--my` and its opacity is `--lit`, so it fades in and out with the light (on touch: tap or drag colours it, slow fade back to grey). With reduced motion the light is off, so hovering swaps to colour instantly. There's no photo yet: `about.image` is `null`, so the placeholder is shown. Put the photo in `public/` and set the path in both content files.

| Token                | Where                            | Default | What it does                                                                                                         |
| -------------------- | -------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| `--portrait-reveal`  | `About.module.css` (`.picture`)  | `160px` | Radius of the colour circle on the portrait, about 2x the glow's diameter. The soft edge reaches about 1.35x further |
| `--hero-dots-base`   | `HeroDots.module.css` (`.field`) | `0.4`   | Opacity of the idle dots (times `--light-dot`)                                                                       |
| `--hero-dots-peak`   | `HeroDots.module.css` (`.field`) | `0.55`  | Peak alpha of the dots at the light                                                                                  |
| `--hero-dots-ripple` | `HeroDots.module.css` (`.field`) | `2.5px` | How far the wave pushes the dots                                                                                     |

The dots use `--light-grid`, `--light-radius` and the same falloff as the light.

## Editing content

All texts, skills, experience entries, projects and contact details (email, WhatsApp number) are in two files, one per language: `src/data/content.en.js` and `src/data/content.de.js`. They have the same shape, so change both when you edit something. The form texts, error messages and the WhatsApp prefill text are in there too.

Put images (portrait, project screenshots) in `public/` and add the path in both files, e.g. `image: '/ali.jpg'`.

The page titles and descriptions per page and language are in `src/data/meta.js`. They live apart on purpose: `vite.config.js` imports that file, and changing a file the config imports restarts the dev server.

Impressum and privacy policy texts are in `src/data/legal.de.js` (German, binding) and `src/data/legal.en.js` (translation). Keep both versions in sync when changing legal details.

The section order is in `src/sections/index.js`. The form validation rules are in `src/lib/contactSchema.js` and are shared with the Worker (`worker/contact.js`).

## Language

The site is English by default. The "EN / DE" button in the top right switches to German. The choice is saved in `localStorage` (key `lang`), and `<html lang>`, the page title and the meta description follow it. A small inline script (added to every HTML page by a plugin in `vite.config.js`, titles taken from `src/data/meta.js`) sets them from the saved language before the app loads, so the tab doesn't flash the English title. On a switch the hero tagline crossfades; its word-by-word animation only plays on the first load. `src/hooks/useLanguage.js` holds the state, `LanguageProvider` wraps the app. Components get their texts with `useContent()`.

To add a language: create `content.xx.js` with the same shape, register it in `src/data/content.js`. The toggle flips between two languages, so a third one needs a small change in `LanguageToggle`.

The section ids (`#kontakt`, `#ueber-mich`, ...) are the same in both languages so links keep working.

## Legal pages

Impressum and Datenschutz are separate pages, not sections: `impressum.html` and `datenschutz.html` are extra Vite entries (see `build.rolldownOptions.input` in `vite.config.js`) that share components and styles with the onepager, so `dist/` has three real HTML files. Cloudflare Workers serves them as `/impressum` and `/datenschutz`, and the dev server does too. No router.

Both use `src/legal.jsx` and `LegalPage.jsx`: normal scrolling, same background, cursor light and EN/DE toggle, and a fixed "← Back to site" pill top left that stays visible while scrolling, and a round back-to-top button bottom right that shows after about 400 px of scrolling. The language choice is shared with the onepager (saved `lang`, otherwise English). German is the main version; in English a note says only the German one is binding, and the heading carries the German term as a subtitle.

The "Impressum · Datenschutz" links (`LegalLinks.jsx`) have to be reachable from every view. The labels are "Impressum · Datenschutz" in both languages, since those are the terms people and courts look for. In horizontal mode they're a pill fixed in the bottom left corner (bottom right got too close to the Contact buttons at 560 px height), in vertical mode a pill in the footer under Contact. The legal pages have the same footer. Both pills and the note boxes on the legal pages are lit (`data-lit="surface"`).

### Prerendering

The two legal pages are prerendered at build time so they work without JavaScript and for crawlers. `npm run build` runs `vite build` and then `scripts/prerender.mjs`, which bundles `src/legal.server.jsx`, renders each page with `react-dom/server` (`renderToString`) and writes the result into `dist/impressum.html` and `dist/datenschutz.html`. No extra dependency. The onepager is not prerendered. The dev server renders the legal pages in the browser as before.

In the browser `legal.jsx` hydrates the prerendered HTML (`hydrateRoot`). The prerendered HTML is always English, the default. Hydration must start with the same text, so `LanguageProvider` (with `prerendered`) starts in English and switches to the saved language in a layout effect, before the first paint after hydration. Until then the browser could paint the English HTML, so the inline pre-paint script hides `#root` (class `lang-pending`) if the saved language isn't English, and the layout effect shows it again. English and no-JS visitors see the page right away. If the script bundle never loads, a 3 s timeout in the pre-paint script shows the page anyway.

## Credentials

`credentials.html` is a third subpage built like the legal pages (same `legal.jsx` entry, `LegalPage` shell, prerender, meta and language handling), with the body in `Credentials.jsx`. All entries live in `src/data/credentials.js`: official name, issuer, date, image and verification link (Credly, Parchment or myCareerNow). Groups are Agile, Web development and the overall certificate, each entry has an `id` anchor (`/credentials#psm-2`). Names stay untranslated, the group titles and dates follow the language.

The hero shows six of them as a small grey row (`HeroBadges.jsx`, colour on hover or focus) with a "+8 · All credentials" link; `heroBadges` in `credentials.js` picks which. Next to the hero buttons are LinkedIn and GitHub icon links (`SocialLinks.jsx`, inline SVG), the URLs are in `src/data/site.js`. The link to the page sits in the legal pill ("Impressum · Datenschutz · Credentials").

Images are self-hosted: 128 px WebPs in `public/badges/` (not `public/credentials/`, which would clash with the `/credentials` page), made once from the originals (no build step, no hotlinking). A new badge needs a WebP there and an entry in `credentials.js`. Entries without image or date (the overall certificate) just leave them out.

## SEO

Each page gets its SEO tags straight in the HTML at build time (and in dev), from the `seo` plugin in `vite.config.js` and `scripts/seo.mjs`: canonical link, hreflang alternates for en, de and x-default (all one URL for now), Open Graph and Twitter card tags with `og-image.png`, and on the onepager a JSON-LD `Person`. Titles and descriptions come from `src/data/meta.js` (English, the default language). The same plugin writes `robots.txt` and `sitemap.xml` into `dist/`.

All absolute URLs use `SITE_URL` in `src/data/site.js`. Set the domain there, nowhere else.

## Form errors

The Worker answers a failed validation with `{ error: 'validation', fields: { <field>: <code> } }`, e.g. `too_short` or `invalid_email`. The zod schema in `src/lib/contactSchema.js` uses the same codes. The texts for the codes are in the content files under `contact.form.fieldErrors`, so they follow the language. The list of codes is in `src/lib/fieldErrors.js`. An unknown code shows a generic message.

## Glossary

| Term                      | Meaning                                                                                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lenis                     | Smooth scrolling library. Scrolls natively, so the scrollbar and keyboard keep working as usual                                                                      |
| Motion                    | Animation library (formerly Framer Motion), imported from `motion/react`                                                                                             |
| useScroll                 | Motion hook that gives the scroll progress (0 to 1) for an element                                                                                                   |
| useTransform              | Motion hook that maps one value to another, e.g. scroll progress to a shift                                                                                          |
| Sticky stage / track      | In `HorizontalScroller`: the tall wrapper holds a viewport-high stage that sticks while scrolling. Inside it the track with the sections moves left                  |
| translateX                | CSS shift left/right. Motion sets it on the track via `style={{ x }}`                                                                                                |
| CSS Modules               | `*.module.css`: class names only apply in the component that imports them                                                                                            |
| Honeypot                  | Hidden `website` field. People leave it empty, bots fill it in and get filtered out by the Worker                                                                    |
| Turnstile                 | Cloudflare captcha, optional. Returns a token that is sent along as `turnstileToken`                                                                                 |
| zod                       | Library for validating data. Used here for the form fields                                                                                                           |
| aria-invalid              | Tells screen readers a field has an error. Also turns the field red                                                                                                  |
| aria-describedby          | Links a field to its error text so screen readers read it out                                                                                                        |
| Hash (URL #)              | The part of the URL after `#`, e.g. `/#kontakt`. Points to the section with that id                                                                                  |
| hashchange                | Browser event when the hash changes. `Page.jsx` then jumps to the section via `goTo`                                                                                 |
| prefers-reduced-motion    | System setting "reduce motion". Then vertical, without Lenis and without animations                                                                                  |
| VITE_ env vars            | Env vars starting with `VITE_` end up in the frontend at build time, so they're public. No secrets here                                                              |
| React Bits / BlurText     | Collection of ready-made animations. BlurText brings the hero tagline in word by word out of a blur                                                                  |
| Page                      | Puts the page together and handles mode, nav jumps, hash and mode switches                                                                                           |
| HorizontalScroller        | Builds the horizontal mode (tall wrapper, sticky stage, track with `translateX`)                                                                                     |
| SmoothScroll              | Starts and stops Lenis                                                                                                                                               |
| SectionFrame              | Frame around a section with id and label, brings it into view on keyboard focus                                                                                      |
| Reveal                    | Fades content in once when it comes into view, from a small offset, then leaves it in place                                                                          |
| AnimatedHeadline          | Hero tagline: BlurText on first load, a short crossfade on language switch, no animation with reduced motion                                                         |
| --pace / --drift / --step | CSS variables of the timeline: scroll per step, the most the glowing tip may drift right, and the distance between dots                                              |
| Impressum                 | Legal notice German law requires on a website: who runs it and how to reach them (§ 5 DDG)                                                                           |
| Datenschutzerklärung      | Privacy policy under the GDPR (DSGVO): what data the site processes, why, and your rights                                                                            |
| Prerender / hydration     | Prerender: render React to HTML at build time. Hydration: React attaches to that HTML in the browser instead of rebuilding it, so the two have to match              |
| Multi-page build          | Vite building several HTML entries at once (here the onepager and the two legal pages) that share code                                                               |
| Saved-language plugin     | Small Vite plugin in `vite.config.js`. Writes an inline script into every page, which sets title, meta description and `lang` from `localStorage` before first paint |
| meta.js                   | `src/data/meta.js`: title and description per page and language, plus the `lang` storage key. Kept small so editing content doesn't restart the dev server           |
| Timeline                  | The Experience section as a scroll-drawn "metro" line with stops (dot, stem, card)                                                                                   |
| Stop / stem / elbow       | In `Timeline`: a stop is one entry; the stem is the line from its dot to the card, the elbow its 90° bend                                                            |
| Cursor light              | The white light that follows the cursor (or finger). `CursorLight.jsx` draws the glow and dot grid, `lib/cursorLight.js` tracks the position                         |
| data-lit                  | Attribute that opts an element into the cursor light: `surface` (containers), `inset` (parts inside them) or `rim` (filled buttons)                                  |
| IntersectionObserver      | Browser API that reports when elements enter or leave the viewport. The light uses it to only measure lit elements that are on screen                                |
| Dot field                 | The hero background: the light's dot grid, with dots near the cursor brighter and a slow wave running outwards. HeroDots.jsx                                         |
| Lerp                      | Moving a fraction of the remaining distance each frame (here 0.18), so the light eases after the cursor                                                              |
| rAF                       | `requestAnimationFrame`: runs code right before the next frame. The light's loop uses it and stops when there's nothing to do                                        |
| Wide section              | Section marked `wide` in `sections/index.js`. In horizontal mode it can be wider than the stage                                                                      |
| mask-image                | CSS mask. Fades the stage out at its left and right edges in horizontal mode                                                                                         |
| Edge fade                 | `--edge-fade` in `HorizontalScroller.module.css`: width of that fade, capped to the space beside the content                                                         |
| Falloff                   | How fast the light gets weaker from its middle. Here gaussian-like, shared as `--light-falloff`                                                                      |
| layoutContext             | Contexts for mode, measured layout, section index and `goTo`, so props don't have to be passed through                                                               |
| LanguageProvider          | Holds the current language (`en` or `de`), saves it in `localStorage` and sets `<html lang>`                                                                         |
| useLanguage / useContent  | Hooks to read the language or just the texts for it, e.g. `const { contact } = useContent()`                                                                         |
| LanguageToggle            | The "EN / DE" button. In vertical mode it slides away while scrolling down and returns on scroll up, so it never covers text                                         |
| Field error code          | Short code like `too_short` that the backend and the zod schema use instead of text. The form translates it                                                          |
| localStorage              | Small storage in the browser that survives reloads. Used to remember the language                                                                                    |
