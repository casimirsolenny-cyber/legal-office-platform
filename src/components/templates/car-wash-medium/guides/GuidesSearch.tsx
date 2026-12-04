
"use client";

interface GuidesSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function GuidesSearch({
  value,
  onChange,
}: GuidesSearchProps) {
  return (
    <section className="guides-search-section">
      <div className="guides-search-heading">
        <span>/ EXPLORE OUR KNOWLEDGE</span>
        <h2>Encuentra tu próxima guía.</h2>
      </div>

      <div className="guides-search-box">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="10.8"
            cy="10.8"
            r="6.8"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="m16 16 4.2 4.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <input
          type="search"
          placeholder="Buscar guías, consejos o temas..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Buscar guías"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Limpiar búsqueda"
          >
            ×
          </button>
        )}
      </div>
    </section>
  );
}
