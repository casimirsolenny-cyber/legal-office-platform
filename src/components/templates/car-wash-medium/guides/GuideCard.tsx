
import Link from "next/link";
import type { Guide } from "@/data/car-wash-medium/guides";

interface GuideCardProps {
  guide: Guide;
}

export default function GuideCard({ guide }: GuideCardProps) {
  return (
    <Link
      href={`/templates/car-wash-medium/guides/${guide.slug}`}
      className="guide-card"
    >
      <div className="guide-card-image">
        <img
          src={guide.image}
          alt={guide.title}
          loading="lazy"
        />

        <span className="guide-card-number">
          {guide.number}
        </span>

        {guide.featured && (
          <span className="guide-card-featured">
            FEATURED GUIDE
          </span>
        )}
      </div>

      <div className="guide-card-content">
        <div className="guide-card-meta">
          <span>{guide.category}</span>

          <span>
            {guide.readTime} MIN READ
          </span>
        </div>

        <h3>{guide.title}</h3>

        <p>{guide.description}</p>

        <div className="guide-card-action">
          <span>LEER GUÍA</span>
          <span className="guide-card-arrow">↗</span>
        </div>
      </div>
    </Link>
  );
}
