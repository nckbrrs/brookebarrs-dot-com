import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getRecipes } from "@/lib/recipes";
import { RecipesPage } from "../../recipes-page";

export function generateStaticParams() {
  return getCategories().map((category) => ({ category }));
}

// Old links write spaces as "+" (Original+Recipies) as well as "%20"; both land here. The param
// can arrive still percent-encoded (the page gets "Original%2BRecipies", metadata the decoded form),
// so decode it, then turn "+" into spaces.
type Props = { params: Promise<{ category: string }> };

async function categoryOf(params: Props["params"]) {
  const raw = (await params).category;
  const name = (/%[0-9A-F]{2}/i.test(raw) ? decodeURIComponent(raw) : raw).replace(/\+/g, " ");
  if (!getCategories().includes(name)) notFound();
  return name;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${await categoryOf(params)} — Cookin with Brooke — Brooke Barrs` };
}

export default async function Category({ params }: Props) {
  const category = await categoryOf(params);
  return <RecipesPage recipes={getRecipes().filter((recipe) => recipe.categories.includes(category))} />;
}
