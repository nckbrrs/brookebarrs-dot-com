# Recipes

Each file here is one post on /recipes, named for its web address: `carrot-cake.md` is
`/recipes/carrot-cake`. Posts are listed newest first by `date`.

## Adding a recipe

1. Put the photos in `public/images/recipes/<slug>/` (JPEGs about 1500px wide are plenty), including
   a `cover.jpg` for the grid.
2. Copy an existing post, rename it `<slug>.md` and change the top part:

   ```yaml
   ---
   title: Carrot Cake
   date: 2023-02-18
   categories: [Original Recipies, Desserts]
   image:
     src: /images/recipes/carrot-cake/cover.jpg
     width: 1500
     height: 1500
     alt: Carrot Cake
   pinIt: true
   ---
   ```

   - `categories`: any names; each gets a page at `/recipes/category/<name>`. Reuse the existing
     spelling ("Original Recipies" included) so posts land together.
   - `image`: the grid photo and the one Pinterest gets. `width`/`height` are its pixel size.
   - `pinIt`: show the "Pin it" button. Leave it out for no button.
   - `excerpt` (optional): the description search engines and link previews show.
3. Write the post below the `---` in Markdown.

## Writing the body

- Headings: `#### Like this` for small headings (ingredient lists), `### Like this` for big ones.
- Steps: a numbered list (`1. ...`). Indent extra paragraphs of a step by three spaces.
- **Bold** with `**...**`, *italic* with `*...*`.
- Photos: `![What it shows](/images/recipes/<slug>/photo.jpg "1500x1200")` on its own line. The
  part in quotes is the photo's width x height in pixels, and is required.
- Slideshow: several photo lines with no blank line between them.
- Colored text: `<span class="periwinkle">...</span>` or `<span class="coral">...</span>`.
- Hand-drawn highlight: `<mark class="underline">...</mark>`, `class="wave"` or `class="circle"`.
- Indented block: put `<div class="indent">` and `</div>` on their own lines around it, with a blank
  line inside each.
- Button: `<a class="button" href="https://...">Label</a>` as its own paragraph.
- Links: `[text](https://...)`; links to other sites open in a new tab.
