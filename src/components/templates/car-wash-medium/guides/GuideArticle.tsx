
"use client";

import { useState } from "react";

import type {
  GuideArticleData,
  GuideArticleBlock,
} from "@/data/car-wash-medium/guideArticles";

interface GuideArticleProps {
  article: GuideArticleData;
}

const guideVisuals: Record<
  string,
  {
    title: string;
    highlight: string;
    eyebrow: string;
    secondaryAlt: string;
  }
> = {
  "myth-vs-truth-car-wash": {
    title: "MITO VS. REALIDAD",
    highlight: "CAR WASH",
    eyebrow: "EDUCACIÓN / CUIDADO AUTOMOTRIZ",
    secondaryAlt: "Detalle de un automóvil durante el lavado",
  },
  "ceramic-coating": {
    title: "¿QUÉ ES EL",
    highlight: "CERAMIC COATING?",
    eyebrow: "PROTECCIÓN / CERAMIC COATING",
    secondaryAlt: "Gotas de agua sobre pintura protegida",
  },
  "paint-protection-film": {
    title: "¿QUÉ ES EL",
    highlight: "PPF?",
    eyebrow: "PROTECCIÓN / PAINT PROTECTION FILM",
    secondaryAlt: "Película transparente de protección",
  },
};

function RecipeStep({
  block,
}: {
  block: Extract<GuideArticleBlock, { type: "recipe-step" }>;
}) {
  return (
    <article className="guide-recipe-step">
      <span className="guide-recipe-number">{block.number}</span>

      <div className="guide-recipe-content">
        <h3>{block.title}</h3>
        <p>{block.text}</p>

        <div className="guide-recipe-tip">
          <span>CONSEJO AQUA</span>
          <p>{block.tip}</p>
        </div>
      </div>
    </article>
  );
}

function GuideChecklist({
  block,
}: {
  block: Extract<GuideArticleBlock, { type: "checklist" }>;
}) {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const total = block.criteria.length;
  const checkedCount = checkedItems.length;

  const percentage = Math.round(
    (checkedCount / total) * 100
  );

  const reachedThreshold =
    percentage >= block.threshold;

  const hasSelection = checkedCount > 0;

  function toggleItem(id: string) {
    setCheckedItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function resetChecklist() {
    setCheckedItems([]);
  }

  return (
    <section className="guide-checklist-section">
      <div className="guide-checklist-heading">
        <span>/ EVALUACIÓN INTERACTIVA</span>
        <h2>{block.title}</h2>
        <p>{block.description}</p>
      </div>

      <div className="guide-checklist-layout">
        <div className="guide-checklist-items">
          {block.criteria.map((criterion, index) => {
            const checked = checkedItems.includes(
              criterion.id
            );

            return (
              <label
                className={`guide-check-item ${
                  checked ? "is-checked" : ""
                }`}
                key={criterion.id}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(criterion.id)}
                />

                <span className="guide-check-box">
                  {checked ? "✓" : ""}
                </span>

                <span className="guide-check-copy">
                  <strong>
                    <small>
                      {String(index + 1).padStart(2, "0")}
                    </small>
                    {criterion.label}
                  </strong>

                  <span>{criterion.description}</span>
                </span>
              </label>
            );
          })}
        </div>

        <aside className="guide-checklist-result">
          <span className="guide-result-eyebrow">
            TU EVALUACIÓN
          </span>

          <div className="guide-progress-number">
            {percentage}
            <small>%</small>
          </div>

          <div
            className="guide-progress-track"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Porcentaje de criterios seleccionados"
          >
            <div
              className="guide-progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="guide-progress-count">
            {checkedCount} de {total} criterios seleccionados
          </p>

          <div className="guide-threshold">
            <span>REFERENCIA DE EVALUACIÓN</span>
            <strong>{block.threshold}%</strong>
            <p>
              Umbral orientativo para considerar una evaluación
              profesional.
            </p>
          </div>

          {hasSelection && (
            <div
              className={`guide-check-result ${
                reachedThreshold
                  ? "guide-result-positive"
                  : "guide-result-negative"
              }`}
              aria-live="polite"
            >
              <span>
                {reachedThreshold
                  ? "RECOMENDACIÓN"
                  : "MANTENIMIENTO"}
              </span>

              <h3>
                {reachedThreshold
                  ? "Considera una evaluación de detailing."
                  : "Continúa con el mantenimiento habitual."}
              </h3>

              <p>
                {reachedThreshold
                  ? block.positiveResult
                  : block.negativeResult}
              </p>
            </div>
          )}

          {!hasSelection && (
            <p className="guide-check-empty">
              Selecciona las condiciones que reconoces en tu
              automóvil para obtener una orientación.
            </p>
          )}

          <button
            className="guide-check-reset"
            type="button"
            onClick={resetChecklist}
            disabled={!hasSelection}
          >
            Reiniciar evaluación
            <span>↺</span>
          </button>
        </aside>
      </div>

      <p className="guide-checklist-disclaimer">
        Esta herramienta es orientativa y no sustituye una
        inspección profesional. Los resultados no constituyen
        un diagnóstico del estado del vehículo.
      </p>
    </section>
  );
}

function renderGuideBlock(
  block: GuideArticleBlock,
  index: number,
  article: GuideArticleData
) {
  switch (block.type) {
    case "intro":
      return (
        <section
          className="guide-introduction"
          key={`intro-${index}`}
        >
          <span className="guide-introduction-label">
            / {block.eyebrow}
          </span>

          <h2>{block.title}</h2>

          <p>{block.text}</p>
        </section>
      );

    case "myth-truth":
      return (
        <article
          className="guide-myth-item"
          key={`myth-${index}`}
        >
          <span className="guide-number">
            {block.number}
          </span>

          <div className="guide-myth-grid">
            <div className="guide-myth-panel">
              <span>EL MITO</span>
              <h3>{block.myth}</h3>
            </div>

            <div className="guide-truth-panel">
              <span>LA REALIDAD</span>
              <h3>{block.truth}</h3>
            </div>
          </div>

          <p>{block.explanation}</p>
        </article>
      );

    case "feature":
      return (
        <article
          className="guide-feature-item"
          key={`feature-${index}`}
        >
          <span className="guide-number">
            {block.number}
          </span>

          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>
        </article>
      );

    case "recommendation":
      return (
        <article
          className="guide-recommendation"
          key={`recommendation-${index}`}
        >
          <span className="guide-recommendation-number">
            {block.number}
          </span>

          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>

          <span className="guide-recommendation-mark">
            ↗
          </span>
        </article>
      );

    case "recipe-step":
      return (
        <RecipeStep
          block={block}
          key={`recipe-${index}`}
        />
      );

    case "care-tip":
      return (
        <article
          className="guide-care-tip"
          key={`care-tip-${index}`}
        >
          <span>{block.area}</span>
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </article>
      );

    case "tire-element":
      return (
        <article
          className="guide-tire-element"
          key={`tire-${index}`}
        >
          <span className="guide-tire-position">
            {block.position}
          </span>

          <span className="guide-tire-number">
            {block.number}
          </span>

          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>
        </article>
      );

    case "explainer-step":
      return (
        <article
          className="guide-explainer-step"
          key={`explainer-${index}`}
        >
          <span>{block.number}</span>

          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>
        </article>
      );

    case "wash-stage":
      return (
        <article
          className="guide-wash-stage"
          key={`stage-${index}`}
        >
          <span className="guide-wash-stage-number">
            {block.number}
          </span>

          <div>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
            <span className="guide-wash-stage-detail">
              {block.detail}
            </span>
          </div>
        </article>
      );

    case "comparison":
      return (
        <article
          className={`guide-comparison-card guide-comparison-${block.shortName.toLowerCase()}`}
          key={`comparison-${index}`}
        >
          <span className="guide-comparison-label">
            {block.shortName}
          </span>

          <h3>{block.name}</h3>

          <p>{block.description}</p>

          <span className="guide-comparison-subtitle">
            VENTAJAS
          </span>

          <ul>
            {block.advantages.map((advantage, advantageIndex) => (
              <li key={advantageIndex}>
                <span>+</span>
                {advantage}
              </li>
            ))}
          </ul>

          <div className="guide-comparison-ideal">
            <span>IDEAL PARA</span>
            <p>{block.idealFor}</p>
          </div>
        </article>
      );

    case "checklist":
      return (
        <GuideChecklist
          block={block}
          key={`checklist-${index}`}
        />
      );

    case "takeaway":
      return (
        <section
          className="guide-takeaway"
          key={`takeaway-${index}`}
        >
          <span>/ AQUA KEY TAKEAWAYS</span>

          <h2>{block.title}</h2>

          <p>{block.text}</p>

          <ul>
            {block.points.map((point, pointIndex) => (
              <li key={pointIndex}>
                <span>+</span>
                {point}
              </li>
            ))}
          </ul>
        </section>
      );

    default:
      return null;
  }
}

export default function GuideArticle({
  article,
}: GuideArticleProps) {
  const visual = guideVisuals[article.slug];

  const isMythTruth =
    article.slug === "myth-vs-truth-car-wash";

  const isProtection =
    article.slug === "ceramic-coating" ||
    article.slug === "paint-protection-film";

  const isRecipe =
    article.slug === "how-to-care-for-car-interior" ||
    article.slug === "four-signs-your-paint-needs-attention" ||
    article.slug === "how-to-dry-your-car" ||
    article.slug === "tire-cleaning-and-care";

  const isTire =
    article.slug === "tire-cleaning-and-care";

  const isWaterSpots =
    article.slug === "why-water-spots-appear";

  const isWashJourney =
    article.slug === "what-happens-during-a-car-wash";

  const isComparison =
    article.slug === "ceramic-coating-vs-ppf-vs-wax";

  const isChecklist =
    article.slug === "when-do-you-need-detailing";

  const isEditorial =
    article.slug === "how-to-care-for-your-vehicle";

  return (
    <main
      className={`guide-article guide-${article.number} ${
        isMythTruth ? "guide-type-myth" : ""
      } ${isProtection ? "guide-type-protection" : ""}
      ${isRecipe ? "guide-type-recipe" : ""}
      ${isTire ? "guide-type-tire" : ""}
      ${isWaterSpots ? "guide-type-water" : ""}
      ${isWashJourney ? "guide-type-journey" : ""}
      ${isComparison ? "guide-type-comparison" : ""}
      ${isChecklist ? "guide-type-checklist" : ""}
      ${isEditorial ? "guide-type-editorial" : ""}`}
    >
      {/* HERO */}
      <header className="guide-hero">
        <div className="guide-hero-top">
          <div className="guide-brand">
            <strong>AQUA</strong>
            <span>CAR WASH</span>
          </div>

          <span className="guide-series">
            / AQUA GUIDES
          </span>
        </div>

        <div className="guide-hero-layout">
          <div className="guide-hero-copy">
            <span className="guide-eyebrow">
              <i />
              GUÍA {article.number}
            </span>

            <h1>
              {visual ? (
                <>
                  {visual.title}
                  <strong>{visual.highlight}</strong>
                </>
              ) : (
                <>
                  {article.label}
                </>
              )}
            </h1>

            <div className="guide-title-line" />

            <p className="guide-hero-description">
              {article.subtitle}
            </p>

            <div className="guide-hero-meta">
              <span>{article.category}</span>
              <i>/</i>
              <span>{article.readingTime} de lectura</span>
            </div>
          </div>

          <div className="guide-hero-image">
            <img
              src={article.coverImage}
              alt={article.label}
            />

            <span className="guide-hero-image-number">
              {article.number}
            </span>
          </div>
        </div>

        <div className="guide-hero-bottom">
          <span>PROTECCIÓN</span>
          <i>/</i>
          <span>MANTENIMIENTO</span>
          <i>/</i>
          <span>CUIDADO AUTOMOTRIZ</span>
        </div>
      </header>

      {/* ARTICLE CONTENT */}
      <div className="guide-content">
        {isMythTruth && (
          <section className="guide-myth-section">
            <div className="guide-section-heading">
              <span>/ DESMONTANDO MITOS</span>
              <h2>Lo que crees. Lo que realmente ocurre.</h2>
            </div>

            {article.blocks.map((block, index) =>
              renderGuideBlock(block, index, article)
            )}

            {article.secondaryImage && (
              <div className="guide-myth-detail">
                <img
                  src={article.secondaryImage}
                  alt={visual?.secondaryAlt || article.label}
                />

                <div>
                  <span>/ UN BUEN CUIDADO EMPIEZA AQUÍ</span>
                  <h3>
                    La técnica importa tanto como los productos.
                  </h3>
                  <p>
                    Utilizar herramientas limpias, productos
                    adecuados y métodos correctos ayuda a
                    conservar el acabado de tu automóvil.
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {isProtection && (
          <>
            <section className="guide-benefits">
              {(
                article.slug === "ceramic-coating"
                  ? [
                      ["◇", "Protección", "Ayuda a preservar la pintura."],
                      ["◉", "Repelencia al agua", "Facilita el mantenimiento."],
                      ["✧", "Mayor brillo", "Realza la apariencia de la pintura."],
                      ["□", "Durabilidad", "Depende del producto y mantenimiento."],
                    ]
                  : [
                      ["◇", "Barrera física", "Ayuda frente a impactos leves."],
                      ["◉", "Transparencia", "Conserva la apariencia original."],
                      ["✧", "Autorreparación", "Disponible en algunas películas."],
                      ["□", "Cobertura", "Protege zonas expuestas."],
                    ]
              ).map(([symbol, title, text]) => (
                <div className="guide-benefit" key={title}>
                  <span className="guide-benefit-symbol">
                    {symbol}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </section>

            <section className="guide-feature-list">
              <div className="guide-section-heading">
                <span>/ CONOCE EL PROCESO</span>
                <h2>
                  {article.slug === "ceramic-coating"
                    ? "Cómo funciona y qué debes saber."
                    : "Cómo funciona y qué puede proteger."}
                </h2>
              </div>

              {article.blocks.map((block, index) =>
                renderGuideBlock(block, index, article)
              )}
            </section>

            {article.secondaryImage && (
              <section className="guide-secondary-visual">
                <img
                  src={article.secondaryImage}
                  alt={visual?.secondaryAlt || article.label}
                />

                <div>
                  <span>/ DETALLE TÉCNICO</span>
                  <h2>
                    {article.slug === "ceramic-coating"
                      ? "Una superficie preparada marca la diferencia."
                      : "Una película transparente. Una barrera adicional."}
                  </h2>
                </div>
              </section>
            )}
          </>
        )}

        {isEditorial && (
          <section className="guide-editorial-section">
            <div className="guide-section-heading">
              <span>/ HÁBITOS DE MANTENIMIENTO</span>
              <h2>Seis hábitos para cuidar tu vehículo.</h2>
            </div>

            {article.blocks.map((block, index) =>
              renderGuideBlock(block, index, article)
            )}

            {article.secondaryImage && (
              <img
                className="guide-editorial-image"
                src={article.secondaryImage}
                alt={article.label}
              />
            )}
          </section>
        )}

        {isRecipe && (
          <>
            <section className="guide-recipe-intro">
              <span>/ PASO A PASO</span>
              <h2>
                {article.slug === "how-to-care-for-car-interior"
                  ? "Una rutina para cada superficie."
                  : article.slug === "four-signs-your-paint-needs-attention"
                    ? "Aprende a reconocer las señales."
                    : article.slug === "how-to-dry-your-car"
                      ? "El orden correcto para un buen secado."
                      : "Una limpieza cuidadosa, zona por zona."}
              </h2>
              <p>
                Sigue cada paso y consulta las recomendaciones
                para realizar el procedimiento correctamente.
              </p>
            </section>

            <section className="guide-recipe-layout">
              <div className="guide-recipe-image">
                <img
                  src={article.coverImage}
                  alt={article.label}
                />

                <span>
                  AQUA / {article.number}
                </span>
              </div>

              <div className="guide-recipe-steps">
                {article.blocks.map((block, index) =>
                  renderGuideBlock(block, index, article)
                )}
              </div>
            </section>

            {article.blocks.some(
              (block) => block.type === "care-tip"
            ) && (
              <section className="guide-care-tips">
                <div className="guide-section-heading">
                  <span>/ RECOMENDACIONES POR ZONA</span>
                  <h2>Pequeños detalles que debes recordar.</h2>
                </div>

                <div className="guide-care-grid">
                  {article.blocks.map((block, index) =>
                    block.type === "care-tip"
                      ? renderGuideBlock(block, index, article)
                      : null
                  )}
                </div>
              </section>
            )}

            {isTire && (
              <section className="guide-tire-map">
                <div className="guide-section-heading">
                  <span>/ CONOCE CADA ELEMENTO</span>
                  <h2>Una rueda. Diferentes zonas de cuidado.</h2>
                </div>

                <div className="guide-tire-elements">
                  {article.blocks.map((block, index) =>
                    block.type === "tire-element"
                      ? renderGuideBlock(block, index, article)
                      : null
                  )}
                </div>
              </section>
            )}

            {article.secondaryImage && (
              <section className="guide-recipe-detail">
                <img
                  src={article.secondaryImage}
                  alt={article.label}
                />
                <div>
                  <span>/ DETALLE DEL PROCEDIMIENTO</span>
                  <h2>
                    El resultado depende de la técnica y los materiales.
                  </h2>
                </div>
              </section>
            )}
          </>
        )}

        {isWaterSpots && (
          <>
            <section className="guide-water-visual">
              <img
                src={article.coverImage}
                alt={article.label}
              />
              <span>CIENCIA DEL CUIDADO AUTOMOTRIZ</span>
            </section>

            <section className="guide-water-explainer">
              <div className="guide-section-heading">
                <span>/ EL PROCESO</span>
                <h2>Así se forman las manchas de agua.</h2>
              </div>

              <div className="guide-water-steps">
                {article.blocks.map((block, index) =>
                  renderGuideBlock(block, index, article)
                )}
              </div>
            </section>

            {article.secondaryImage && (
              <section className="guide-water-detail">
                <img
                  src={article.secondaryImage}
                  alt="Detalle de gotas y residuos minerales"
                />
                <div>
                  <span>/ OBSERVA LA SUPERFICIE</span>
                  <h2>
                    Prevenir es más sencillo que corregir daños
                    persistentes.
                  </h2>
                </div>
              </section>
            )}
          </>
        )}

        {isWashJourney && (
          <>
            <section className="guide-journey-opening">
              <span>/ AQUA WASH EXPERIENCE</span>
              <h2>
                Entra.
                <strong>Descubre el proceso.</strong>
              </h2>
              <p>
                Siete etapas. Una experiencia completa de cuidado
                automotriz.
              </p>
            </section>

            <section className="guide-journey-visual">
              <img
                src={article.coverImage}
                alt="Automóvil dentro de un centro de lavado"
              />
              <span>THE WASH JOURNEY / 01—07</span>
            </section>

            <section className="guide-journey-stages">
              <div className="guide-section-heading">
                <span>/ EL RECORRIDO</span>
                <h2>Desde la entrada hasta la entrega.</h2>
              </div>

              <div className="guide-journey-timeline">
                {article.blocks.map((block, index) =>
                  renderGuideBlock(block, index, article)
                )}
              </div>
            </section>

            {article.secondaryImage && (
              <section className="guide-journey-detail">
                <img
                  src={article.secondaryImage}
                  alt="Detalle de espuma durante el lavado"
                />
                <div>
                  <span>/ THE FINISH</span>
                  <h2>El cuidado está en cada etapa.</h2>
                </div>
              </section>
            )}
          </>
        )}

        {isComparison && (
          <>
            <section className="guide-comparison-intro">
              <span>/ COMPARACIÓN DIRECTA</span>
              <h2>Tres opciones. Una elección informada.</h2>
              <p>
                Compara sus funciones y descubre qué solución
                corresponde mejor a tus necesidades.
              </p>
            </section>

            <section className="guide-comparison-grid">
  {article.blocks.map((block, index) =>
    block.type === "comparison"
      ? renderGuideBlock(block, index, article)
      : null
  )}
</section>

            {article.secondaryImage && (
              <section className="guide-comparison-detail">
                <img
                  src={article.secondaryImage}
                  alt="Productos de protección automotriz"
                />
                <div>
                  <span>/ ANTES DE ELEGIR</span>
                  <h2>
                    Compara la función, no solamente el precio.
                  </h2>
                  <p>
                    Considera el uso del vehículo, el mantenimiento
                    y el tipo de protección que realmente necesitas.
                  </p>
                </div>
              </section>
            )}
          </>
        )}

        {isChecklist && (
          <>
            <section className="guide-checklist-opening">
              <span>/ AQUA VEHICLE CHECK</span>
              <h2>
                Conoce el estado de tu vehículo.
              </h2>
              <p>
                Una evaluación sencilla para ayudarte a identificar
                cuándo podría ser conveniente un servicio más
                especializado.
              </p>
            </section>

            {article.blocks.map((block, index) =>
              renderGuideBlock(block, index, article)
            )}

            {article.secondaryImage && (
              <section className="guide-checklist-detail">
                <img
                  src={article.secondaryImage}
                  alt="Trabajo de detailing sobre pintura automotriz"
                />
                <div>
                  <span>/ EL SIGUIENTE PASO</span>
                  <h2>
                    Una evaluación profesional permite elegir el
                    tratamiento adecuado.
                  </h2>
                </div>
              </section>
            )}
          </>
        )}

        {/* KEY TAKEAWAYS FOR ALL GUIDES */}
        {article.blocks.some(
          (block) => block.type === "takeaway"
        ) && (
          <div className="guide-takeaway-wrapper">
            {article.blocks.map((block, index) =>
              block.type === "takeaway"
                ? renderGuideBlock(block, index, article)
                : null
            )}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="guide-article-end">
        <strong>AQUA</strong>
        <span>CAR CARE STUDIO</span>
        <p>CONOCE TU AUTO. CUIDA CADA DETALLE.</p>
      </footer>
    </main>
  );
}
