import Image from "next/image";
import { cn } from "@/lib/utils";

const sources = {
  coral: { src: "/images/starburst-pink.png", width: 504, height: 500 },
  teal: { src: "/images/starburst.png", width: 378, height: 375 },
};

// The brand's asterisk, fit inside whatever grid area it's given.
export function Starburst({ color, className }: { color: keyof typeof sources; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Image {...sources[color]} alt="" className="absolute inset-0 size-full object-contain" />
    </div>
  );
}
