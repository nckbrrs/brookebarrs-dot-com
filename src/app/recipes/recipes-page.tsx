import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/marquee";
import { WaveDivider } from "@/components/wave-divider";
import { blurPlaceholder } from "@/lib/blur-placeholder";
import { categoryHref, type Recipe } from "@/lib/recipes";
import { RecipeList } from "./recipe-list";

// /recipes and each /recipes/category/<name> are the same page; a category only narrows the grid.
const hero = "/images/recipes/hero-croissants.jpg";

export async function RecipesPage({ recipes }: { recipes: Recipe[] }) {
  const blurDataURL = await blurPlaceholder(hero);
  return (
    <>
      {/* On the old site the photo also ran up behind the (fixed) header, so it reaches up by the
          header's height to crop the same. */}
      <section className="relative flex min-h-[calc(66vh-var(--header-height))] flex-col justify-center overflow-hidden pt-[6.6vmax] pb-[calc(6.6vmax+6vw)] text-bone">
        <div className="absolute inset-x-0 -top-(--header-height) bottom-0">
          <Image src={hero} alt="" fill sizes="100vw" preload placeholder="blur" blurDataURL={blurDataURL} className="object-cover" />
          <div className="absolute inset-0 bg-navy/15" />
        </div>
        <div className="fluid-grid [--rows-md:7] [--rows:4]">
          <p className="reveal z-2 text-center [grid-area:1/3/3/9] md:[grid-area:1/9/2/19]">
            learning, writing, and trying my favorite recipes
          </p>
          {/* Squarespace scaled this title to fill its block's width. */}
          <div className="reveal z-1 flex items-center [container-type:inline-size] [grid-area:3/2/5/10] md:[grid-area:2/5/8/23]">
            <h1 className="w-full text-center font-heading text-[16cqw] leading-none font-semibold whitespace-nowrap">cook with me</h1>
          </div>
        </div>
        <WaveDivider className="text-navy" />
      </section>

      <section className="flex min-h-[66vh] flex-col justify-center bg-navy py-[6.6vmax] text-bone">
        <div className="fluid-grid [--rows-md:13] [--rows:18]">
          <div className="reveal relative z-1 [grid-area:4/2/10/10] md:[grid-area:5/15/14/25]">
            <Image
              src="/images/recipes/how-my-recipes-differ.png"
              alt="A recipe step with notes: ingredient measurements included within the instructions; tips, milestones, & explanations"
              fill
              sizes="(max-width: 767px) 90vw, 34vw"
              className="object-contain"
            />
          </div>
          <h3 className="reveal heading-[2.3] fluid-[2.3] z-2 [grid-area:1/2/4/10] md:[grid-area:1/15/4/26]">How are my recipes different?</h3>
          <h4 className="reveal heading-[1.5] fluid-[1.5] z-3 [grid-area:10/2/16/10] md:[grid-area:1/2/7/13]">
            Each blog has a tag or two to help you easily find sides, mains, and desserts. But they also have a tag to let you know if
            that post is an original recipe or a recipe that I’m trying out and documenting at home.
          </h4>
          <div className="reveal fluid-[1.5] z-4 flex items-center font-heading font-semibold [grid-area:15/2/17/10] md:[grid-area:7/2/9/13]">
            <Marquee items={marquee} waveFrequency={4} spacing={0.5} />
          </div>
          {/* The old button went to a page that no longer exists; this is the page it meant. */}
          <Link
            href={categoryHref("Original Recipies")}
            className="reveal fluid-[1.25] petal-button z-5 flex items-center justify-center bg-coral py-0 text-bone [--petal-border:var(--color-bone)] [grid-area:17/2/19/10] md:[grid-area:9/2/11/8]"
          >
            Try My Original Recipes
          </Link>
        </div>
      </section>

      <RecipeList
        recipes={recipes.map(({ slug, title, image, categories }) => ({
          slug,
          title,
          image,
          categories: categories.map((name) => ({ name, href: categoryHref(name) })),
        }))}
      />
    </>
  );
}

const marquee = ["Learning at Home", "•", "Veggies", "•", "Original Recipes", "•", "Pasta", "•", "Sweets", "•", "Sides", "•"];
