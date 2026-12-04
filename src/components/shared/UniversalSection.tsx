import type { ReactNode } from "react";

interface UniversalSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  centered?: boolean;
}

export default function UniversalSection({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  centered = false,
}: UniversalSectionProps) {
  return (
    <section
      id={id}
      className={`universal-section ${className}`}
    >
      <div
        className={`universal-section-heading ${
          centered ? "is-centered" : ""
        }`}
      >
        {eyebrow && (
          <span className="universal-section-eyebrow">
            {eyebrow}
          </span>
        )}

        <h2>{title}</h2>

        {description && (
          <p>{description}</p>
        )}
      </div>

      <div className="universal-section-content">
        {children}
      </div>
    </section>
  );
}