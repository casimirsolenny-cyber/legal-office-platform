import UniversalButton from "./UniversalButton";

interface UniversalHeroProps {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description: string;
  backgroundImage: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  alignment?: "left" | "center";
}

export default function UniversalHero({
  eyebrow,
  title,
  highlightedText,
  description,
  backgroundImage,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  alignment = "left",
}: UniversalHeroProps) {
  return (
    <section
      id="inicio"
      className={`universal-hero universal-hero-${alignment}`}
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.78),
            rgba(0, 0, 0, 0.25)
          ),
          url("${backgroundImage}")
        `,
      }}
    >
      <div className="universal-hero-content">
        {eyebrow && (
          <span className="universal-hero-eyebrow">
            {eyebrow}
          </span>
        )}

        <h1>
          {title}
          {highlightedText && (
            <>
              {" "}
              <span>{highlightedText}</span>
            </>
          )}
        </h1>

        <p>{description}</p>

        <div className="universal-hero-actions">
          {primaryLabel && primaryHref && (
            <UniversalButton href={primaryHref} showArrow>
              {primaryLabel}
            </UniversalButton>
          )}

          {secondaryLabel && secondaryHref && (
            <UniversalButton
              href={secondaryHref}
              variant="outline"
            >
              {secondaryLabel}
            </UniversalButton>
          )}
        </div>
      </div>
    </section>
  );
}