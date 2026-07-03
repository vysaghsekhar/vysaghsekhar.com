import Image from "next/image";
import type { WorkImage } from "@/lib/types";

export function WorkDetailHero({ image }: { image: WorkImage }) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden">
      <Image src={image.src} alt={image.alt} fill priority className="object-cover" />
    </div>
  );
}
