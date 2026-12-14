import type { Metadata } from "next";
import { PhotoGallery } from "@/components/photo-gallery";
import { couplesFamilies } from "@/content/galleries";

export const metadata: Metadata = { title: `${couplesFamilies.title} — Brooke Barrs` };

export default function Page() {
  return <PhotoGallery gallery={couplesFamilies} />;
}
