import Image from "next/image";
import type { WorkImage } from "@/lib/types";

export function WorkImageGrid({ images }: { images: WorkImage[] }) {
  if (images.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((image) => (
        <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
          <Image src={image.src} alt={image.alt} fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}
