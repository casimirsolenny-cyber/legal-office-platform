
export type VehicleSize = "sedan" | "suv" | "pickup";

export interface ServicePrice {
  sedan: number | null;
  suv: number | null;
  pickup: number | null;
}

export interface ServiceGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface CarWashService {
  id: string;
  slug: string;
  number: string;
  name: string;
  titleLines: [string, string];
  eyebrow: string;
  tagline: string;
  shortDescription: string;
  duration: string | null;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  accent: string;
  priceLabel: string;
  prices: ServicePrice;
  priceNote: string;
  benefits: string[];
  includes: string[];
  process: { title: string; description: string }[];
  whenToChoose: string[];
  recommendedFrequency: string;
  gallery: ServiceGalleryImage[];
  faqs: ServiceFAQ[];
}

const image = (filename: string) =>
  `/images/car-wash-medium/${filename}`;

export const carWashServices: CarWashService[] = [
  // =====================================================
  // 01 — LAVADO EXTERIOR
  // =====================================================
  {
    id: "exterior-wash",
    slug: "exterior-wash",
    number: "01",
    name: "Lavado Exterior",
    titleLines: ["LAVADO", "EXTERIOR"],
    eyebrow: "AQUA SERVICES / 01",
    tagline: "LIMPIEZA / RENOVACIÓN / BRILLO",

    shortDescription:
      "Recupera la limpieza y frescura exterior de tu vehículo mediante un lavado cuidadoso de cada superficie.",

    duration: null,

    description:
      "El Lavado Exterior está diseñado para retirar la suciedad acumulada y mantener la apariencia de tu vehículo. El servicio contempla el prelavado, la limpieza de la carrocería, las ventanas y cristales, los espejos exteriores, las llantas y los neumáticos. Finaliza con el enjuague y secado exterior del vehículo.",

    heroImage: image("services/exterior-wash-hero.png"),
    heroImageAlt:
      "Automóvil deportivo azul bajo una cortina de agua durante un lavado exterior",

    accent: "#43c5df",

    priceLabel: "Precios según el tipo de vehículo",
    prices: {
      sedan: null,
      suv: null,
      pickup: null,
    },
    priceNote:
      "El precio se determina según el tamaño y la categoría del vehículo. Las tarifas oficiales se incorporarán cuando sean definidas por AQUA.",

    benefits: [
      "Elimina polvo, barro y suciedad acumulada en la carrocería.",
      "Limpia ventanas, cristales y espejos exteriores.",
      "Retira la suciedad superficial de llantas y neumáticos.",
      "Ayuda a mantener una apariencia limpia y cuidada.",
    ],

    includes: [
      "Prelavado para desprender la suciedad superficial.",
      "Lavado de la carrocería.",
      "Limpieza de ventanas y cristales.",
      "Limpieza de espejos exteriores.",
      "Limpieza de llantas y neumáticos.",
      "Enjuague y secado exterior.",
    ],

    process: [
      {
        title: "Preparación y prelavado",
        description:
          "Se realiza una inspección inicial y un prelavado para desprender el polvo y la suciedad superficial.",
      },
      {
        title: "Lavado de carrocería",
        description:
          "Se limpia la superficie exterior por secciones, prestando atención a las zonas donde se acumula más suciedad.",
      },
      {
        title: "Limpieza de ruedas y cristales",
        description:
          "Se trabajan las llantas, los neumáticos, las ventanas, los cristales y los espejos exteriores.",
      },
      {
        title: "Enjuague y secado",
        description:
          "Se retiran los residuos del lavado y se seca el vehículo para conseguir una presentación exterior uniforme.",
      },
    ],

    whenToChoose: [
      "Cuando la carrocería presenta polvo o suciedad del uso diario.",
      "Después de conducir bajo la lluvia o por caminos con barro.",
      "Cuando las ventanas, llantas y superficies exteriores necesitan limpieza.",
      "Antes de una ocasión en la que quieras presentar tu vehículo en buenas condiciones.",
    ],

    recommendedFrequency:
      "Como orientación, puede realizarse cada 1–2 semanas según el uso del vehículo, el clima, el lugar de estacionamiento y el nivel de suciedad. La frecuencia puede variar según las condiciones de cada automóvil.",

    gallery: [
      {
        src: image("guides/car-wash-process-main.png"),
        alt: "Proceso de lavado exterior de un vehículo",
        caption: "Proceso de lavado exterior",
      },
      {
        src: image("guides/car-wash-process-detail.png"),
        alt: "Detalle de limpieza de la carrocería",
        caption: "Atención a cada detalle",
      },
    ],

    faqs: [
      {
        question: "¿El Lavado Exterior incluye limpieza interior?",
        answer:
          "No. Este servicio se concentra en las superficies exteriores. Para la limpieza de asientos, alfombras y otras superficies del habitáculo, puedes consultar nuestro servicio de Limpieza Interior.",
      },
      {
        question: "¿Se limpian las ventanas y los espejos?",
        answer:
          "Sí. El servicio contempla la limpieza exterior de ventanas, cristales y espejos, además de la carrocería y las ruedas.",
      },
      {
        question: "¿Cuánto dura el servicio?",
        answer:
          "La duración oficial está pendiente de confirmación por AQUA. El tiempo puede variar según el tamaño y las condiciones del vehículo.",
      },
      {
        question: "¿Cada cuánto debo realizar un lavado exterior?",
        answer:
          "Como referencia, se recomienda considerar un lavado cada una o dos semanas, dependiendo del uso y de las condiciones ambientales.",
      },
      {
        question: "¿El precio cambia según el vehículo?",
        answer:
          "Sí. Las tarifas se organizarán en tres categorías: sedán, SUV y pickup.",
      },
    ],
  },

  // =====================================================
  // 02 — LIMPIEZA INTERIOR
  // =====================================================
  {
    id: "interior-wash",
    slug: "interior-wash",
    number: "02",
    name: "Limpieza Interior",
    titleLines: ["LIMPIEZA", "INTERIOR"],
    eyebrow: "AQUA SERVICES / 02",
    tagline: "LIMPIEZA / HIGIENE / CONFORT",

    shortDescription:
      "Una limpieza del habitáculo enfocada en alfombras, asientos y superficies de contacto para recuperar una sensación de orden y frescura.",

    duration: null,

    description:
      "La Limpieza Interior se ocupa de las superficies que acompañan cada trayecto. El servicio atiende el polvo, las migas, el pelo de mascotas y la suciedad habitual del habitáculo, con métodos adecuados para las alfombras, los asientos y los acabados interiores.",

    heroImage: image("services/interior-wash-hero.png"),
    heroImageAlt:
      "Convertible gris con una alfombra marrón de pelo largo en el interior y una aspiradora durante la limpieza",

    accent: "#45b9d1",

    priceLabel: "Precio según tamaño del vehículo",
    prices: {
      sedan: null,
      suv: null,
      pickup: null,
    },
    priceNote:
      "El precio final depende de la categoría del vehículo. Las tarifas oficiales se incorporarán cuando sean definidas por AQUA.",

    benefits: [
      "Retira polvo, migas y residuos de las zonas interiores.",
      "Ayuda a reducir la acumulación de pelo de mascotas.",
      "Mejora la apariencia de alfombras, asientos y superficies de contacto.",
      "Hace que el habitáculo se sienta más limpio y cómodo.",
    ],

    includes: [
      "Aspirado de alfombras y pisos.",
      "Aspirado de asientos y espacios de difícil acceso.",
      "Limpieza de superficies interiores accesibles.",
      "Limpieza de paneles y zonas de contacto.",
      "Limpieza interior de cristales.",
      "Retiro de residuos visibles y acabado general del habitáculo.",
    ],

    process: [
      {
        title: "Inspección del habitáculo",
        description:
          "Se identifican las superficies, los residuos y las zonas que necesitan mayor atención.",
      },
      {
        title: "Retiro de residuos y aspirado",
        description:
          "Se aspiran alfombras, pisos, asientos y espacios entre los componentes interiores.",
      },
      {
        title: "Limpieza de superficies",
        description:
          "Se limpian las superficies interiores con productos compatibles con sus materiales.",
      },
      {
        title: "Revisión final",
        description:
          "Se revisan las áreas tratadas y se deja el habitáculo ordenado y limpio.",
      },
    ],

    whenToChoose: [
      "Cuando hay polvo, migas o residuos acumulados en alfombras y asientos.",
      "Si viajan niños o mascotas con frecuencia.",
      "Cuando el interior ha perdido su sensación de frescura por el uso diario.",
    ],

    recommendedFrequency:
      "Como orientación, una limpieza interior de mantenimiento cada 2–4 semanas puede ser adecuada para un uso habitual. Si viajan niños, mascotas o se come dentro del vehículo, puede necesitarse con mayor frecuencia.",

    gallery: [
      {
        src: image("guides/interior-care-main.png"),
        alt: "Limpieza y cuidado del interior de un vehículo",
        caption: "Cuidado del habitáculo",
      },
      {
        src: image("guides/interior-care-detail.png"),
        alt: "Detalle de limpieza de superficies interiores",
        caption: "Limpieza de superficies",
      },
    ],

    faqs: [
      {
        question: "¿La Limpieza Interior incluye lavado profundo de tapicería?",
        answer:
          "La limpieza de mantenimiento no equivale a un tratamiento profundo de extracción. La disponibilidad de ese tratamiento debe confirmarse según el servicio contratado.",
      },
      {
        question: "¿Pueden retirar pelo de mascotas?",
        answer:
          "Se puede retirar el pelo accesible mediante aspirado y herramientas apropiadas. El resultado depende del tipo de tejido y de cuánto pelo esté incrustado.",
      },
      {
        question: "¿Debo vaciar el vehículo antes del servicio?",
        answer:
          "Sí. Retirar objetos personales, documentos y pertenencias facilita la limpieza y ayuda a evitar que algún artículo se extravíe.",
      },
      {
        question: "¿Cuánto dura el servicio?",
        answer:
          "La duración oficial está pendiente de confirmación. Puede variar según el tamaño del vehículo y las condiciones del habitáculo.",
      },
    ],
  },

  // =====================================================
  // 03 — DETALLADO PREMIUM
  // =====================================================
  {
    id: "premium-detailing",
    slug: "premium-detailing",
    number: "03",
    name: "Detallado Premium",
    titleLines: ["DETALLADO", "PREMIUM"],
    eyebrow: "AQUA SERVICES / 03",
    tagline: "PRECISIÓN / RESTAURACIÓN / DETALLE",

    shortDescription:
      "Un trabajo minucioso que presta atención a los pequeños detalles y busca elevar la presentación general del vehículo.",

    duration: null,

    description:
      "El Detallado Premium es un servicio de cuidado más profundo que un lavado de mantenimiento. Se enfoca en la inspección y el tratamiento cuidadoso de distintas superficies, con atención especial a los acabados, las zonas difíciles y la presentación general del vehículo.",

    heroImage: image("services/premium-detailing-hero.png"),
    heroImageAlt:
      "Automóvil convertible representado como una escultura de arcilla en un taller artístico",

    accent: "#c47b4a",

    priceLabel: "Precio según tamaño del vehículo",
    prices: {
      sedan: null,
      suv: null,
      pickup: null,
    },
    priceNote:
      "El precio final depende de la categoría del vehículo y del alcance del trabajo. Las tarifas oficiales se incorporarán cuando sean definidas por AQUA.",

    benefits: [
      "Atención minuciosa a zonas que suelen pasar desapercibidas.",
      "Mejora la presentación de las superficies tratadas.",
      "Permite adaptar el trabajo a las condiciones particulares del vehículo.",
      "Ofrece una intervención más completa que la limpieza rutinaria.",
    ],

    includes: [
      "Evaluación inicial del estado del vehículo.",
      "Limpieza detallada de las áreas acordadas.",
      "Tratamiento cuidadoso de molduras, uniones y zonas de difícil acceso.",
      "Atención a los acabados interiores y exteriores incluidos en el alcance.",
      "Revisión final de las superficies trabajadas.",
    ],

    process: [
      {
        title: "Evaluación y alcance",
        description:
          "Se revisa el estado del vehículo y se determinan las áreas que requieren atención.",
      },
      {
        title: "Preparación de superficies",
        description:
          "Se preparan las zonas de trabajo para retirar residuos que puedan interferir con el tratamiento.",
      },
      {
        title: "Trabajo de precisión",
        description:
          "Se trabaja por secciones, cuidando uniones, bordes, acabados y detalles específicos.",
      },
      {
        title: "Inspección del acabado",
        description:
          "Se comprueba el resultado bajo iluminación adecuada y se repasan los detalles necesarios.",
      },
    ],

    whenToChoose: [
      "Cuando un lavado habitual ya no es suficiente para el nivel de detalle que buscas.",
      "Antes de una venta, entrega o evento especial.",
      "Cuando quieres realizar una puesta a punto más completa del vehículo.",
    ],

    recommendedFrequency:
      "No existe una frecuencia universal. Puede realizarse cuando el estado del vehículo lo justifique o como parte de un plan periódico de cuidado, según el uso y las condiciones de las superficies.",

    gallery: [
      {
        src: image("guides/detailing-signs-main.png"),
        alt: "Trabajo de detallado y cuidado minucioso del vehículo",
        caption: "Atención al detalle",
      },
      {
        src: image("guides/detailing-signs-detail.png"),
        alt: "Detalle de una superficie durante el proceso de detallado",
        caption: "Acabados y precisión",
      },
    ],

    faqs: [
      {
        question: "¿El Detallado Premium es lo mismo que un lavado completo?",
        answer:
          "No. El detallado implica una atención más minuciosa y un alcance de trabajo más específico que un lavado de mantenimiento.",
      },
      {
        question: "¿Incluye corrección de pintura?",
        answer:
          "La corrección de pintura debe confirmarse como parte del alcance del servicio. No todas las imperfecciones se eliminan con una limpieza detallada.",
      },
      {
        question: "¿Cuánto tiempo toma?",
        answer:
          "Depende del tamaño, el estado del vehículo y las áreas incluidas. El tiempo debe confirmarse después de evaluar el automóvil.",
      },
      {
        question: "¿El precio depende del tamaño del automóvil?",
        answer:
          "Sí. Las tarifas se organizarán según la categoría del vehículo y el alcance del trabajo.",
      },
    ],
  },

  // =====================================================
  // 04 — RECUBRIMIENTO CERÁMICO
  // =====================================================
  {
    id: "ceramic-coating",
    slug: "ceramic-coating",
    number: "04",
    name: "Recubrimiento Cerámico",
    titleLines: ["RECUBRIMIENTO", "CERÁMICO"],
    eyebrow: "AQUA SERVICES / 04",
    tagline: "PROTECCIÓN / PROFUNDIDAD / BRILLO",

    shortDescription:
      "Un recubrimiento aplicado sobre la pintura para aportar una capa protectora y facilitar el mantenimiento de la superficie.",

    duration: null,

    description:
      "El Recubrimiento Cerámico consiste en aplicar un producto protector sobre la pintura preparada del vehículo. Una vez curado según las indicaciones del producto, el recubrimiento puede aportar propiedades hidrofóbicas, facilitar la limpieza y realzar la profundidad visual del acabado.",

    heroImage: image("services/ceramic-coating-hero.png"),
    heroImageAlt:
      "Automóvil tratado como una obra pictórica mientras recibe una capa final de acabado",

    accent: "#c58a55",

    priceLabel: "Precio según tamaño del vehículo",
    prices: {
      sedan: null,
      suv: null,
      pickup: null,
    },
    priceNote:
      "El precio final depende del tamaño del vehículo, la preparación necesaria y el recubrimiento elegido. Las tarifas oficiales se incorporarán cuando sean definidas por AQUA.",

    benefits: [
      "Aporta una capa adicional de protección sobre la pintura.",
      "Puede mejorar el comportamiento del agua sobre la superficie.",
      "Facilita el mantenimiento y la limpieza habitual.",
      "Realza la profundidad visual y el brillo del acabado.",
    ],

    includes: [
      "Inspección inicial de la pintura.",
      "Lavado y descontaminación según las necesidades de la superficie.",
      "Preparación de la pintura antes de aplicar el recubrimiento.",
      "Aplicación del producto cerámico seleccionado.",
      "Respeto del tiempo de curado indicado por el fabricante.",
      "Revisión final del acabado.",
    ],

    process: [
      {
        title: "Inspección y preparación",
        description:
          "Se evalúa la pintura y se determina la preparación necesaria antes de aplicar el recubrimiento.",
      },
      {
        title: "Limpieza y descontaminación",
        description:
          "Se eliminan residuos adheridos que puedan afectar la uniformidad de la aplicación.",
      },
      {
        title: "Aplicación del recubrimiento",
        description:
          "Se aplica el producto por secciones siguiendo las instrucciones del fabricante.",
      },
      {
        title: "Curado y control",
        description:
          "Se respetan las condiciones de curado y se inspecciona la superficie tratada.",
      },
    ],

    whenToChoose: [
      "Cuando buscas protección adicional para la pintura.",
      "Si quieres facilitar las limpiezas de mantenimiento.",
      "Cuando la pintura está en condiciones adecuadas para recibir un recubrimiento.",
    ],

    recommendedFrequency:
      "La duración depende del producto aplicado, la preparación, el mantenimiento y las condiciones de uso. La inspección y el cuidado deben seguir las recomendaciones específicas del recubrimiento utilizado.",

    gallery: [
      {
        src: image("guides/ceramic-coating-application.png"),
        alt: "Aplicación de un recubrimiento cerámico sobre la pintura de un automóvil",
        caption: "Aplicación del recubrimiento",
      },
      {
        src: image("guides/ceramic-coating-water-beading.png"),
        alt: "Gotas de agua sobre una superficie de pintura protegida",
        caption: "Comportamiento del agua sobre la pintura",
      },
    ],

    faqs: [
      {
        question: "¿El recubrimiento cerámico evita todos los rayones?",
        answer:
          "No. Un recubrimiento cerámico no hace que la pintura sea a prueba de rayones ni sustituye una película PPF contra impactos de piedras.",
      },
      {
        question: "¿El vehículo debe prepararse antes de la aplicación?",
        answer:
          "Sí. La superficie debe limpiarse y prepararse correctamente para favorecer una aplicación uniforme.",
      },
      {
        question: "¿Cuánto dura el recubrimiento?",
        answer:
          "Depende del producto, la preparación, el uso y el mantenimiento. La duración debe comunicarse según el recubrimiento específico que utilice AQUA.",
      },
      {
        question: "¿El recubrimiento facilita el lavado?",
        answer:
          "Puede facilitar la limpieza habitual gracias a las propiedades de superficie del producto aplicado. No elimina la necesidad de lavar y mantener el vehículo.",
      },
    ],
  },

  // =====================================================
  // 05 — PROTECCIÓN PPF
  // =====================================================
  {
    id: "ppf-protection",
    slug: "ppf-protection",
    number: "05",
    name: "Protección PPF",
    titleLines: ["PROTECCIÓN", "PPF"],
    eyebrow: "AQUA SERVICES / 05",
    tagline: "PROTECCIÓN / PRECISIÓN / RESISTENCIA",

    shortDescription:
      "Una película transparente diseñada para proteger zonas de la pintura frente al desgaste cotidiano y los impactos leves de la carretera.",

    duration: null,

    description:
      "La película de protección de pintura (PPF) es una lámina transparente que se instala sobre zonas seleccionadas de la carrocería. Su función es ayudar a proteger la pintura frente a impactos leves de piedras, rozaduras y abrasiones cotidianas. La película se adapta a las curvas del vehículo y debe instalarse sobre una superficie correctamente preparada.",

    heroImage: image("services/ppf-protection-hero.png"),
    heroImageAlt:
      "Película protectora transparente colocándose sobre un automóvil en una estación de instalación",

    accent: "#91a9bd",

    priceLabel: "Precio según tamaño del vehículo y cobertura",
    prices: {
      sedan: null,
      suv: null,
      pickup: null,
    },
    priceNote:
      "El precio depende del tamaño del vehículo y de las piezas o áreas que se quieran proteger. Las tarifas oficiales y los paquetes de cobertura se incorporarán cuando sean definidos por AQUA.",

    benefits: [
      "Ayuda a proteger la pintura frente a impactos leves de piedras y abrasiones.",
      "Conserva visible el color y el acabado original de la pintura.",
      "Se adapta a las curvas de las zonas seleccionadas.",
      "Puede retirarse por un profesional siguiendo las indicaciones del fabricante.",
    ],

    includes: [
      "Evaluación de las zonas que se desean proteger.",
      "Limpieza y preparación de la superficie.",
      "Corte y ajuste de la película según el área seleccionada.",
      "Instalación y adaptación de la película.",
      "Revisión de bordes, ajuste y acabado.",
      "Indicaciones de cuidado posteriores a la instalación.",
    ],

    process: [
      {
        title: "Selección de cobertura",
        description:
          "Se definen las piezas o áreas del vehículo que recibirán la película protectora.",
      },
      {
        title: "Preparación de la pintura",
        description:
          "Se limpia cuidadosamente la superficie para evitar que queden partículas bajo la película.",
      },
      {
        title: "Instalación de la película",
        description:
          "Se posiciona la película y se adapta progresivamente a las curvas de la carrocería.",
      },
      {
        title: "Ajuste e inspección",
        description:
          "Se revisan los bordes, la adherencia y el acabado de las zonas instaladas.",
      },
    ],

    whenToChoose: [
      "Cuando quieres proteger zonas expuestas como el frontal, el capó o los espejos.",
      "Si conduces con frecuencia por autopistas o vías donde pueden saltar pequeñas piedras.",
      "Cuando deseas conservar la pintura original en áreas de alto contacto o desgaste.",
    ],

    recommendedFrequency:
      "PPF no es un lavado periódico: se instala una vez y se inspecciona durante el mantenimiento del vehículo. La vida útil depende de la película, la instalación, la exposición y las recomendaciones del fabricante.",

    gallery: [
      {
        src: image("guides/ppf-installation.png"),
        alt: "Instalación de película de protección de pintura sobre un automóvil",
        caption: "Instalación de película protectora",
      },
      {
        src: image("guides/ppf-transparent-film.png"),
        alt: "Película transparente de protección para pintura automotriz",
        caption: "Película transparente",
      },
    ],

    faqs: [
      {
        question: "¿PPF y recubrimiento cerámico son lo mismo?",
        answer:
          "No. PPF es una película física que ayuda a proteger contra impactos y abrasiones. El recubrimiento cerámico es un producto aplicado sobre la superficie que aporta propiedades protectoras y facilita el mantenimiento.",
      },
      {
        question: "¿Se puede instalar PPF solo en algunas partes?",
        answer:
          "Sí. La cobertura puede limitarse a zonas seleccionadas o ampliarse según el paquete y las necesidades del vehículo.",
      },
      {
        question: "¿La película es completamente invisible?",
        answer:
          "Es transparente, pero la visibilidad de sus bordes y el resultado dependen de la película, el diseño de corte, la superficie y la calidad de instalación.",
      },
      {
        question: "¿Cuánto tiempo toma la instalación?",
        answer:
          "La duración depende de las zonas que se protegerán, el tamaño del vehículo y la complejidad de la instalación. AQUA deberá confirmar el tiempo según la cobertura elegida.",
      },
    ],
  },
];

export function getServiceBySlug(
  slug: string
): CarWashService | undefined {
  return carWashServices.find(
    (service) => service.slug === slug
  );
}
