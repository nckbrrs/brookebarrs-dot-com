export type NavLink = {
  label: string;
  href: string;
};

// Header nav, in the order the header shows it.
export const nav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Design", href: "/design" },
  { label: "Photo", href: "/photo" },
  { label: "Recipes", href: "/recipes" },
];

export const contact: NavLink = { label: "Let's Chat", href: "/contact" };

// The footer lists the pages in a different order from the header, and adds Contact.
export const footerNav: NavLink[] = [
  { label: "Design", href: "/design" },
  { label: "About", href: "/about" },
  { label: "Photo", href: "/photo" },
  { label: "Recipes", href: "/recipes" },
  { label: "Contact", href: "/contact" },
];

export const socials = {
  instagram: "https://www.instagram.com/brkcreates",
  behance: "https://www.behance.net/brkbrrs",
  linkedin: "https://www.linkedin.com/in/brooke-barrs/",
} as const;
