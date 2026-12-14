// The design portfolio, in the order the /design grid shows it. Each project page's previous/next
// links follow the same order (and stop at either end, as on the old site).
//
// Adding a project:
// 1. Add it here, where it goes in the grid: its slug (the URL, /design/<slug>), its title (the
//    grid's hover title, the pager's link text and the page title) and its thumbnail, a square-ish
//    image in public/images/design/<slug>.jpg.
// 2. Put the page's own images in public/images/design/<slug>/.
// 3. Create src/app/design/<slug>/page.tsx: copy wild-petals/page.tsx and change its metadata slug,
//    <ProjectHero>, overview section and free-form section(s); keep <ProjectPager slug="<slug>" />.
export type Project = {
  slug: string;
  title: string;
  thumbnail: { src: string; width: number; height: number; alt: string; position?: string };
};

export const projects: Project[] = [
  {
    slug: "alder",
    title: "Brand Development: Alder",
    thumbnail: { src: "/images/design/alder.jpg", width: 800, height: 800, alt: "Alder brandmark framing a modern house" },
  },
  {
    slug: "cxlens",
    title: "Brand Development: CXLens",
    thumbnail: { src: "/images/design/cxlens.jpg", width: 800, height: 800, alt: "CXLens ad: Construction through your work lens" },
  },
  {
    slug: "akel-nikki",
    title: "Campaign Materials: Akel & Nikki",
    thumbnail: { src: "/images/design/akel-nikki.jpg", width: 800, height: 800, alt: "Campaign card for Akel Williams and Nakisha Evans" },
  },
  {
    slug: "confidential-booklet",
    title: "Spec Narrative Booklet: Confidential Client",
    thumbnail: { src: "/images/design/confidential-booklet.jpg", width: 800, height: 800, alt: "Booklet cover: Protecting What Matters, Building What’s Next" },
  },
  {
    slug: "svs-brand",
    title: "Brand Development: Sempervirens Solutions",
    thumbnail: { src: "/images/design/svs-brand.jpg", width: 800, height: 800, alt: "Sempervirens social post: Automating your work to work for you" },
  },
  {
    slug: "curogram",
    title: "Brand Development: Curogram",
    thumbnail: { src: "/images/design/curogram.jpg", width: 1199, height: 800, alt: "Curogram trifold brochure" },
  },
  {
    slug: "the-cornerstone",
    title: "Print Publication: The Cornerstone",
    thumbnail: { src: "/images/design/the-cornerstone.jpg", width: 1199, height: 800, alt: "The Cornerstone magazine spread" },
  },
  {
    slug: "sauce-by-paprika",
    title: "Content & Product Photography: Sauce by Paprika",
    thumbnail: { src: "/images/design/sauce-by-paprika.jpg", width: 1201, height: 800, alt: "Sauce by Paprika bottles with lemon, ginger and peppers" },
  },
  {
    slug: "xps",
    title: "Event Design: XP Summit",
    thumbnail: { src: "/images/design/xps.jpg", width: 2469, height: 800, alt: "XP Summit booklet", position: "39.7059% 40.2026%" },
  },
  {
    slug: "serenity-fest",
    title: "Brand Concept: Serenity Fest",
    thumbnail: { src: "/images/design/serenity-fest.jpg", width: 1199, height: 800, alt: "Serenity Fest posters pasted on a wall" },
  },
  {
    slug: "spire-conference",
    title: "Event Design: Spire Conference",
    thumbnail: { src: "/images/design/spire-conference.jpg", width: 1000, height: 666, alt: "Spire Conference banners in a hotel lobby" },
  },
  {
    slug: "podcasts",
    title: "Brand Development: Podcasts",
    thumbnail: { src: "/images/design/podcasts.jpg", width: 1639, height: 800, alt: "Two podcast covers on phones" },
  },
  {
    slug: "wild-petals",
    title: "Brand Concept: Wild Petals",
    thumbnail: { src: "/images/design/wild-petals.jpg", width: 1422, height: 800, alt: "Wild Petals logo over orange ranunculus" },
  },
  {
    slug: "move-my-way",
    title: "Campaign Concept: Move My Way",
    thumbnail: { src: "/images/design/move-my-way.jpg", width: 800, height: 1066, alt: "Move My Way ad of New Balance sneakers", position: "49.209% 20.24%" },
  },
  {
    slug: "oil-honey",
    title: "Brand Development: Oil & Honey",
    thumbnail: { src: "/images/design/oil-honey.jpg", width: 1200, height: 800, alt: "Oil & Honey Photography logo over a photo" },
  },
  {
    slug: "wedding-stationery",
    title: "Event Collateral: Wedding Collateral",
    thumbnail: { src: "/images/design/wedding-stationery.jpg", width: 1199, height: 800, alt: "Wedding stationery laid out with sneakers" },
  },
];

export function getProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) throw new Error(`No design project "${slug}" in src/content/design.ts`);
  return { project: projects[i], prev: projects[i - 1], next: projects[i + 1] };
}
