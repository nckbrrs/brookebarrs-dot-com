import { cn } from "@/lib/utils";

// Squarespace's "wave" section divider. The bottom 6vw of a section becomes one wave across the
// page, crest on the left, trough on the right, with the next section's color below it. Put it last
// in a `relative` section that has 6vw of bottom padding to spare, and set the color below with a
// text color (it fills with currentColor). It hangs a hair past the section's bottom so no sliver of
// a photo behind it shows through where the edge lands between pixels.
export function WaveDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-[6vw] w-full overflow-visible [clip-path:inset(0_0_-10%_0)]", className)}
    >
      <path
        fill="currentColor"
        d="M-1,0.5 c0.25,-0.64 0.25,-0.64 0.5,0 s0.25,0.64 0.5,0 c0.25,-0.64 0.25,-0.64 0.5,0 s0.25,0.64 0.5,0 c0.25,-0.64 0.25,-0.64 0.5,0 s0.25,0.64 0.5,0 L2,1.05 L-1,1.05 Z"
      />
    </svg>
  );
}
