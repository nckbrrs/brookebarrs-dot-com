import type { Metadata } from "next";
import { getRecipes } from "@/lib/recipes";
import { RecipesPage } from "./recipes-page";

export const metadata: Metadata = { title: "Cookin with Brooke — Brooke Barrs" };

export default function Recipes() {
  return <RecipesPage recipes={getRecipes()} />;
}
