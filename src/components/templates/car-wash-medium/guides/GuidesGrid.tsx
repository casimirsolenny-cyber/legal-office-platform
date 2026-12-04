
"use client";

import { useMemo } from "react";
import { guides } from "@/data/car-wash-medium/guides";
import GuideCard from "./GuideCard";

interface GuidesGridProps {
  search: string;
  selectedCategory: string;
}

export default function GuidesGrid({
  search,
  selectedCategory,
}: GuidesGridProps) {
  const filteredGuides = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim();

    return guides.filter((guide) => {
      const matchesCategory =
        selectedCategory === "Todas" ||
        guide.category === selectedCategory;

      const searchableText = [
        guide.title,
        guide.description,
        guide.category,
        guide.slug,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" ||
        searchableText.includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <section className="guides-grid-section">
      <div className="guides-grid-heading">
        <div>
          <span>/ THE AQUA LIBRARY</span>
          <h2>Explora nuestras guías.</h2>
        </div>

        <p>
          {filteredGuides.length}{" "}
          {filteredGuides.length === 1
            ? "GUÍA DISPONIBLE"
            : "GUÍAS DISPONIBLES"}
        </p>
      </div>

      {filteredGuides.length > 0 ? (
        <div className="guides-grid">
          {filteredGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="guides-empty">
          <span>NO RESULTS FOUND</span>
          <h3>No encontramos esa guía.</h3>
          <p>
            Prueba con otro término o selecciona una categoría diferente.
          </p>
        </div>
      )}
    </section>
  );
}
