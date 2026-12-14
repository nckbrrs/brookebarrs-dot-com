import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryHref, getRecipe, getRecipes, type Recipe } from "@/lib/recipes";
import { RecipeBody } from "./recipe-body";

const site = "https://brookebarrs.com";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getRecipes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const recipe = getRecipe((await params).slug);
  if (!recipe) notFound();
  const title = `${recipe.title} — Brooke Barrs`;
  return { title, description: recipe.excerpt, openGraph: { title, images: recipe.image.src } };
}

export default async function RecipePost({ params }: Props) {
  const { slug } = await params;
  const recipes = getRecipes();
  const i = recipes.findIndex((recipe) => recipe.slug === slug);
  if (i < 0) notFound();
  const recipe = recipes[i];
  // The old blog's "previous" was the newer post, on the left.
  const [newer, older] = [recipes[i - 1], recipes[i + 1]];

  return (
    <>
      <article className="p-[6vw] md:p-[9vw]">
        <div className="mx-auto max-w-[1500px] md:w-1/2">
          <div className="mb-[20px]">
            <h1 className="fluid-[4.3] mb-[1.2rem] font-heading leading-[1.4] font-semibold md:mb-8">{recipe.title}</h1>
            {/* Athelas comes from the same Adobe Fonts project as IvyMode; until it's added there,
                this falls back to the heading face. */}
            <p className="fluid-[1.2] font-[athelas,var(--font-heading)] leading-[1.4] font-bold tracking-[0.01em]">
              {recipe.categories.map((category) => (
                <Link key={category} href={categoryHref(category)} className="not-last:after:px-[0.5em] not-last:after:content-['|']">
                  {category}
                </Link>
              ))}
            </p>
          </div>
          {/* Squarespace padded each block 17px; on desktop the first row's top padding was dropped. */}
          <div className="mb-[3vw] pt-[17px] md:pt-0">
            {recipe.pinIt && <PinIt recipe={recipe} />}
            <RecipeBody markdown={recipe.body} />
          </div>
        </div>
      </article>

      <nav className="flex px-[6vw] py-[3vw] md:px-[9vw]">
        {newer && <Pager recipe={newer} direction="prev" />}
        {older && <Pager recipe={older} direction="next" />}
      </nav>
    </>
  );
}

// Pinterest's own "Pin it" button image, as a plain link: no Pinterest script on the page.
function PinIt({ recipe }: { recipe: Recipe }) {
  const query = new URLSearchParams({
    url: `${site}/recipes/${recipe.slug}`,
    media: site + recipe.image.src,
    description: `${recipe.title} — Brooke Barrs`,
  });
  return (
    <a
      href={`https://www.pinterest.com/pin/create/button/?${query}`}
      target="_blank"
      rel="noopener"
      aria-label="Save to Pinterest"
      className="mb-[34px] block h-[28px] w-[56px] bg-[url(/images/recipes/pin-it.png)] bg-[position:0_-28px] hover:bg-[position:0_0]"
    />
  );
}

function Pager({ recipe, direction }: { recipe: Recipe; direction: "prev" | "next" }) {
  const next = direction === "next";
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className={`group flex max-w-1/2 items-center ${next ? "ml-auto flex-row-reverse text-right" : "mr-auto"}`}
    >
      <svg viewBox="0 0 9 16" aria-hidden className={`h-[32px] w-[18px] shrink-0 stroke-navy transition-transform duration-600 ease-flex ${next ? "ml-[25px] group-hover:translate-x-[30%] group-hover:scale-y-80" : "mr-[25px] group-hover:-translate-x-[30%] group-hover:scale-y-80"}`}>
        <polyline fill="none" strokeMiterlimit="10" points={next ? "1.6,1.2 6.5,7.9 1.6,14.7" : "7.3,14.7 2.5,8 7.3,1.2"} />
      </svg>
      <span className="sr-only">{next ? "Next" : "Previous"}</span>
      <h2 className={`fluid-[2.3] relative font-heading leading-none font-semibold after:absolute after:right-0 after:-bottom-[0.1em] after:h-px after:w-full after:scale-x-0 after:bg-current after:transition-transform after:duration-600 after:ease-flex group-hover:after:scale-x-100 ${next ? "after:origin-left" : "after:origin-right"}`}>
        {recipe.title}
      </h2>
    </Link>
  );
}
