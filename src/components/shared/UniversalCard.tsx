import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface UniversalCardProps {
  title: string;
  description: string;
  image?: string;
  category?: string;
  href?: string;
  actionLabel?: string;
  children?: ReactNode;
}

export default function UniversalCard({
  title,
  description,
  image,
  category,
  href,
  actionLabel = "Conocer más",
  children,
}: UniversalCardProps) {
  const content = (
    <>
      {image && (
        <div className="universal-card-image">
          <img src={image} alt={title} />
        </div>
      )}

      <div className="universal-card-content">
        {category && (
          <span className="universal-card-category">
            {category}
          </span>
        )}

        <h3>{title}</h3>

        <p>{description}</p>

        {children}

        {href && (
          <span className="universal-card-link">
            {actionLabel}
            <ArrowUpRight size={17} />
          </span>
        )}
      </div>
    </>
  );

  return (
    <article className="universal-card">
      {href ? (
        <Link href={href} className="universal-card-inner">
          {content}
        </Link>
      ) : (
        <div className="universal-card-inner">
          {content}
        </div>
      )}
    </article>
  );
}
