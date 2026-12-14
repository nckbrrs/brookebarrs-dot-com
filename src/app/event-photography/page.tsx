import type { Metadata } from "next";
import { PhotoGallery } from "@/components/photo-gallery";
import { eventPhotography } from "@/content/galleries";

export const metadata: Metadata = { title: `${eventPhotography.title} — Brooke Barrs` };

export default function Page() {
  return <PhotoGallery gallery={eventPhotography} />;
}
