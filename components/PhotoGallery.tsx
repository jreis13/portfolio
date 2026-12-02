
"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useState } from "react";
import { PhotoLightbox } from "@/components/PhotoLightbox";

type PhotoGalleryProps = {
  images: StaticImageData[];
  title?: string;
};

export function PhotoGallery({
  images,
  title = "BJJ & Grappling Photography",
}: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    null
  );

  const closeGallery = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  return (
    <section className="container py-12">
      <div className="mb-8 flex items-center justify-between border-t border-white/10 pt-8">
        <p className="eyebrow">Selected photographs</p>

        <p className="text-sm text-(--muted)">
          {images.length} photographs
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Open photograph ${index + 1}`}
            className="group relative aspect-4/3 cursor-pointer overflow-hidden rounded-lg bg-(--card)"
          >
            <Image
              src={image}
              alt={`Grappling photograph ${index + 1}`}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <PhotoLightbox
          images={images}
          initialIndex={selectedIndex}
          onClose={closeGallery}
          title={title}
        />
      )}
    </section>
  );
}
