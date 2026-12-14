"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/lib/recipes";

type Props = {
  recipes: { slug: string; title: string; image: Photo; categories: { name: string; href: string }[] }[];
};

// The heading with its search box, and the grid of recipes under it. The old site's box searched
// the whole site; this one narrows the grid to recipes whose title or category matches. Recipes that
// don't match are hidden rather than removed, so their load-in has already run when they come back.
export function RecipeList({ recipes }: Props) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = (recipe: Props["recipes"][number]) =>
    !q || [recipe.title, ...recipe.categories.map((c) => c.name)].some((text) => text.toLowerCase().includes(q));

  return (
    <>
      <section className="py-[0.1vmax]">
        <div className="fluid-grid [--rows-md:4] [--rows:7]">
          <h3 className="reveal heading-[2.3] fluid-[2.3] z-2 [grid-area:3/2/6/10] md:[grid-area:3/2/5/17]">
            Original Recipes &amp; Learning at Home
          </h3>
          <div className="z-1 self-start [grid-area:6/2/8/10] md:self-center md:[grid-area:3/18/5/26]">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search"
              className="block w-full appearance-none rounded-none border border-[#aaa] bg-[url(/images/recipes/search-icon.png)] bg-[position:15px_50%] bg-no-repeat py-3 pr-3 pl-[45px] leading-[normal] outline-none placeholder:text-[#666]"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-y-[10vw] px-[6vw] py-[9vw] md:grid-cols-3 md:gap-x-[30px] md:gap-y-[46px] md:px-[9vw]">
          {recipes.map((recipe) => {
            const href = `/recipes/${recipe.slug}`;
            return (
              <article key={recipe.slug} className={matches(recipe) ? "mb-[30px] flex flex-col md:mb-0" : "hidden"}>
                <Link href={href} className="reveal relative block aspect-square overflow-hidden">
                  <Image
                    src={recipe.image.src}
                    width={recipe.image.width}
                    height={recipe.image.height}
                    alt={recipe.image.alt}
                    sizes="(max-width: 767px) 90vw, 28vw"
                    className="absolute inset-0 size-full scale-[1.01] object-cover"
                  />
                </Link>
                <div className="mt-[5vw] flex w-4/5 flex-col md:mt-[10px]">
                  <div className="mb-[2vw] flex items-center md:mb-[10px]">
                    <span>
                      {recipe.categories.map((category, i) => (
                        <Fragment key={category.name}>
                          {i > 0 && ", "}
                          <Link href={category.href} className="font-heading text-[16px] leading-[16px] font-semibold tracking-[0.01em]">
                            {category.name}
                          </Link>
                        </Fragment>
                      ))}
                    </span>
                  </div>
                  <h1 className="reveal heading-[2.3] fluid-[2.3] mb-[2vw] leading-[1.4] md:mb-[15px]">
                    <Link href={href}>{recipe.title}</Link>
                  </h1>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
