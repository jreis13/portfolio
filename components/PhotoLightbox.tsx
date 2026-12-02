
"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type PhotoLightboxProps = {
  images: StaticImageData[];
  initialIndex: number;
  onClose: () => void;
  title?: string;
};

export function PhotoLightbox({
  images,
  initialIndex,
  onClose,
  title = "BJJ & Grappling Photography",
}: PhotoLightboxProps) {
  const [imageIndex, setImageIndex] = useState(initialIndex);

  const previous = () => {
    setImageIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const next = () => {
    setImageIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();

      if (event.key === "ArrowLeft") {
        setImageIndex((current) =>
          current === 0 ? images.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setImageIndex((current) =>
          current === images.length - 1 ? 0 : current + 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, onClose]);

  if (!images.length) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative max-h-[92dvh] w-full max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-[#11110f] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute right-4 top-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
        >
          <X size={20} />
        </button>

        <div className="flex max-h-[92dvh] flex-col">
          <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
            <div className="relative h-[60dvh] w-full md:h-[68dvh]">
              <Image
                key={images[imageIndex].src}
                src={images[imageIndex]}
                alt={`Photograph ${imageIndex + 1} of ${images.length}`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:left-6"
                >
                  <ArrowLeft size={24} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:right-6"
                >
                  <ArrowRight size={24} />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-6 border-t border-white/10 px-5 py-4 md:px-7">
            <div>
              <p className="eyebrow">Photography</p>

              <h3 className="mt-1 text-lg font-medium md:text-xl">
                {title}
              </h3>
            </div>

            <p className="shrink-0 text-sm text-(--muted)">
              {imageIndex + 1} / {images.length}
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-5 py-4">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setImageIndex(index)}
                aria-label={`View photograph ${index + 1}`}
                aria-pressed={imageIndex === index}
                className={`relative h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition ${
                  imageIndex === index
                    ? "border-white"
                    : "border-white/10 opacity-55 hover:opacity-100"
                }`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
