
"use client";

import { useEffect } from "react";
import type { GalleryImage } from "@/data/car-wash-medium/gallery";

interface GalleryLightboxProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function GalleryLightbox({
  image,
  onClose,
  onPrevious,
  onNext,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!image) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious();
      if (event.key === "ArrowRight") onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose, onPrevious, onNext]);

  if (!image) return null;

  return (
    <div
      className="aqua-gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Visor de fotografías"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="aqua-lightbox-close"
        onClick={onClose}
        aria-label="Cerrar visor"
      >
        ×
      </button>

      <button
        className="aqua-lightbox-arrow aqua-lightbox-prev"
        onClick={onPrevious}
        aria-label="Ver fotografía anterior"
      >
        ‹
      </button>

      <div className="aqua-lightbox-content">
        <img src={image.src} alt={image.alt} />

        <div className="aqua-lightbox-caption">
          <span>{image.category}</span>
          <h3>{image.title}</h3>
        </div>
      </div>

      <button
        className="aqua-lightbox-arrow aqua-lightbox-next"
        onClick={onNext}
        aria-label="Ver fotografía siguiente"
      >
        ›
      </button>
    </div>
  );
}
