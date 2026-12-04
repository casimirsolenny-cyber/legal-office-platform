
"use client";

import { useCallback, useMemo, useState } from "react";

import {
  galleryCategories,
  galleryImages,
} from "@/data/car-wash-medium/gallery";

import type { GalleryCategory } from "@/data/car-wash-medium/gallery";

import GalleryLightbox from "./GalleryLightbox";

type FilterCategory = "Todas" | GalleryCategory;

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("Todas");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "Todas") return galleryImages;

    return galleryImages.filter(
      (image) => image.category === selectedCategory
    );
  }, [selectedCategory]);

  const activeImage =
    activeIndex !== null ? filteredImages[activeIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return (
        (current - 1 + filteredImages.length) % filteredImages.length
      );
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return (current + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const selectCategory = (category: FilterCategory) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  return (
    <>
      <section className="aqua-gallery-section">
        <div className="aqua-gallery-container">

          {/* ENCABEZADO */}
          <div className="aqua-gallery-header">
            <div className="aqua-gallery-heading">
              <span className="aqua-gallery-eyebrow">
                / LA EXPERIENCIA AQUA
              </span>

              <h1>
                Cada detalle.
                <br />
                <span>Cada acabado.</span>
              </h1>

              <p>
                Descubre nuestro trabajo, nuestros procesos y el cuidado
                que dedicamos a cada vehículo.
              </p>
            </div>

            <div className="aqua-gallery-counter">
              <strong>
                {filteredImages.length.toString().padStart(2, "0")}
              </strong>
              <span>FOTOGRAFÍAS</span>
            </div>
          </div>

          {/* FILTROS */}
          <div
            className="aqua-gallery-filters"
            aria-label="Filtrar fotografías por categoría"
          >
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? "aqua-gallery-filter active"
                    : "aqua-gallery-filter"
                }
                onClick={() => selectCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          {/* CUADRÍCULA DE IMÁGENES */}
          {filteredImages.length > 0 ? (
            <div className="aqua-gallery-grid">
              {filteredImages.map((image, index) => (
                <button
                  type="button"
                  key={image.id}
                  className={`aqua-gallery-item aqua-gallery-${image.size}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ver fotografía: ${image.title}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                  />

                  <span className="aqua-gallery-overlay">
                    <span className="aqua-gallery-item-category">
                      {image.category}
                    </span>

                    <span className="aqua-gallery-item-title">
                      {image.title}
                    </span>

                    <span className="aqua-gallery-expand">
                      ↗
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="aqua-gallery-empty">
              <h3>No se encontraron fotografías.</h3>
              <p>Prueba seleccionando otra categoría.</p>
            </div>
          )}

          {/* PIE DE GALERÍA */}
          <div className="aqua-gallery-bottom">
            <span>HECHO CON DEDICACIÓN</span>
            <span>AQUA CAR CARE STUDIO</span>
          </div>
        </div>
      </section>

      {/* VISOR DE IMÁGENES */}
      <GalleryLightbox
        image={activeImage}
        onClose={closeLightbox}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </>
  );
}
