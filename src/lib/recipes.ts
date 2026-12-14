import fs from "node:fs";
import path from "node:path";

// The recipe blog: one Markdown file per post in src/content/recipes (its README says how to write
// one). Read at build time. Photos are plain paths with their sizes, so nothing else in the codebase
// cares where they live.

export type Photo = { src: string; width: number; height: number; alt: string };

export type Recipe = {
  slug: string;
  title: string;
  date: Date;
  categories: string[];
  image: Photo;
  /** Shows the "Pin it" button above the post. */
  pinIt: boolean;
  excerpt?: string;
  /** Markdown. */
  body: string;
};

const dir = path.join(process.cwd(), "src/content/recipes");

// Newest first, as the old blog listed them.
export function getRecipes(): Recipe[] {
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map((file) => parse(file.slice(0, -3), fs.readFileSync(path.join(dir, file), "utf8")))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getRecipe(slug: string) {
  return getRecipes().find((recipe) => recipe.slug === slug);
}

// Every category in use, plus one the old blog had with no posts in it yet: its page still worked.
export function getCategories() {
  return [...new Set([...getRecipes().flatMap((recipe) => recipe.categories), "Try & Learn"])];
}

export function categoryHref(category: string) {
  return `/recipes/category/${encodeURIComponent(category)}`;
}

function parse(slug: string, text: string): Recipe {
  const [, head = "", body = ""] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const data = frontmatter(head);
  const image = typeof data.image === "object" ? data.image : {};
  const fail = (what: string) => {
    throw new Error(`src/content/recipes/${slug}.md: ${what}`);
  };
  if (typeof data.title !== "string") fail("needs a title");
  const date = new Date(String(data.date));
  if (isNaN(date.getTime())) fail("needs a date, like 2024-02-01");
  if (!image.src || !+image.width || !+image.height) fail("needs an image with src, width and height");
  return {
    slug,
    title: data.title as string,
    date,
    categories: list(data.categories),
    image: { src: image.src, width: +image.width, height: +image.height, alt: image.alt ?? "" },
    pinIt: data.pinIt === "true",
    excerpt: typeof data.excerpt === "string" ? data.excerpt : undefined,
    body,
  };
}

// Just enough YAML for these files: `key: value` lines, `[a, b]` lists, and one level of indented
// keys under a bare `key:` (the image).
function frontmatter(head: string) {
  const data: Record<string, string | Record<string, string>> = {};
  let parent: Record<string, string> | undefined;
  for (const line of head.split("\n")) {
    const [, indent, key, raw] = line.match(/^(\s*)(\w+):\s*(.*)$/) ?? [];
    if (!key) continue;
    const value = raw.replace(/^"(.*)"$/, "$1");
    if (indent && parent) parent[key] = value;
    else if (value) data[key] = value;
    else data[key] = parent = {};
  }
  return data;
}

function list(value: unknown) {
  return typeof value === "string" ? value.replace(/^\[|\]$/g, "").split(",").map((s) => s.trim()).filter(Boolean) : [];
}
