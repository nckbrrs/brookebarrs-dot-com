# brookebarrs.com

Brooke's site. Next.js (App Router), Tailwind v4. Rebuilt from the Squarespace site it replaces, to look the same.

```bash
bun install
bun dev
```

## Layout

```
src/
  app/            routes: /
  components/     site components
  content/        the data: nav and social links
  lib/            utilities
public/images/    photos, logos, starbursts
scripts/          resizes the photos before each build
```

## Fonts

Headings are IvyMode, from Adobe Fonts. Set `NEXT_PUBLIC_ADOBE_FONTS_KIT` to the ID of an Adobe Fonts web project that includes IvyMode (400 and 600) and allows this site's domains. Without it, headings fall back to Georgia. Body text is Montserrat, loaded through `next/font`.

## Contact form

The form on `/contact` posts to [Formspree](https://formspree.io), which emails each message on. Brooke makes a free Formspree form whose target email is her own, then sets `NEXT_PUBLIC_FORMSPREE_FORM_ID` to that form's ID (the part after `/f/` in its endpoint, e.g. `xyzabcde`), both in `.env.local` and in the host's environment variables. The ID isn't a secret: it ends up in the browser either way. Without it, the form shows an error and sends nothing.

## Matching Squarespace

`globals.css` carries Squarespace's numbers: its fluid type scale (`fluid-*`, `heading-*`), its 24/8-column grid (`fluid-grid`), its buttons and its load-in. Sections place blocks with the same `grid-area`s the Squarespace editor produced, mobile first, then `md:`.
