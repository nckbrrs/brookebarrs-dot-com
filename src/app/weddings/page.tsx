import type { Metadata } from "next";
import { PhotoGallery } from "@/components/photo-gallery";
import { weddings } from "@/content/galleries";

export const metadata: Metadata = { title: `${weddings.title} — Brooke Barrs` };

export default function Page() {
  return <PhotoGallery gallery={weddings} />;
}
