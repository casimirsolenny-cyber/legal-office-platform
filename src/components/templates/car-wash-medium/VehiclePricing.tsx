
import type { ServicePrice } from "@/data/car-wash-medium/services";

interface VehiclePricingProps {
  prices: ServicePrice;
  priceLabel: string;
  priceNote: string;
}

const vehicleCategories = [
  {
    key: "sedan",
    label: "SEDÁN",
    description: "Automóviles compactos y sedanes.",
    type: "sedan",
  },
  {
    key: "suv",
    label: "SUV",
    description: "SUV y vehículos familiares.",
    type: "suv",
  },
  {
    key: "pickup",
    label: "PICKUP",
    description: "Camionetas y pickups.",
    type: "pickup",
  },
] as const;

function VehicleIcon({ type }: { type: string }) {
  if (type === "pickup") {
    return (
      <svg
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M9 34L15 21C16 18 19 16 23 16H49V34H9Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M49 16H76L88 29V34H49V16Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M18 21H45V31H13L18 21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M53 20H74L82 29H53V20Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M7 34H92V40H7V34Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle
          cx="25"
          cy="42"
          r="7"
          fill="#f5f4f0"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <circle
          cx="75"
          cy="42"
          r="7"
          fill="#f5f4f0"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M51 16V34M88 29H92"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "suv") {
    return (
      <svg
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 34L14 23C16 19 20 17 25 17H67C72 17 76 20 79 24L89 33V40H8V34Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22 21H43V32H15L19 24C20 22 21 21 22 21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M47 21H66C69 21 72 23 74 26L79 32H47V21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8 34H90"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="26"
          cy="42"
          r="7"
          fill="#f5f4f0"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <circle
          cx="74"
          cy="42"
          r="7"
          fill="#f5f4f0"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 36L16 29L26 22C30 19 35 18 41 18H64C70 18 75 21 80 26L89 34V40H9V36Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M29 23L20 31H46V21H41C36 21 32 22 29 23Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M50 21H64C69 21 73 23 77 28L80 31H50V21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 35H90"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="26"
        cy="42"
        r="7"
        fill="#f5f4f0"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle
        cx="74"
        cy="42"
        r="7"
        fill="#f5f4f0"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export default function VehiclePricing({
  prices,
  priceLabel,
  priceNote,
}: VehiclePricingProps) {
  return (
    <section className="service-pricing" id="precios">
      <div className="service-pricing-heading">
        <span>AQUA SERVICES / TARIFAS</span>
        <h2>PRECIO POR VEHÍCULO</h2>
        <p>{priceLabel}</p>
      </div>

      <div className="service-pricing-grid">
        {vehicleCategories.map((vehicle) => {
          const price = prices[vehicle.key];

          return (
            <article
              className="service-pricing-item"
              key={vehicle.key}
            >
              <div className="service-pricing-icon">
                <VehicleIcon type={vehicle.type} />
              </div>

              <span className="service-pricing-category">
                {vehicle.label}
              </span>

              <p>{vehicle.description}</p>

              <strong>
                {price !== null
                  ? `$${price.toLocaleString("es-DO")}`
                  : "Consultar precio"}
              </strong>
            </article>
          );
        })}
      </div>

      <p className="service-pricing-note">{priceNote}</p>
    </section>
  );
}
