
export type GuideArticleBlock =
  // Bloques actuales: guías 01, 02 y 03
  | {
      type: "intro";
      eyebrow: string;
      title: string;
      text: string;
    }
  | {
      type: "myth-truth";
      number: string;
      myth: string;
      truth: string;
      explanation: string;
    }
  | {
      type: "feature";
      number: string;
      title: string;
      text: string;
    }
  | {
      type: "takeaway";
      title: string;
      text: string;
      points: string[];
    }

  // Guía 04: recomendaciones generales
  | {
      type: "recommendation";
      number: string;
      title: string;
      text: string;
    }

  // Guías 05 y 06: cuidado mediante pasos
  | {
      type: "recipe-step";
      number: string;
      title: string;
      text: string;
      tip: string;
    }

  // Guía 05: recomendaciones para el interior
  | {
      type: "care-tip";
      title: string;
      text: string;
      area: string;
    }

  // Guía 08: elementos y zonas de las llantas
  | {
      type: "tire-element";
      number: string;
      title: string;
      text: string;
      position: string;
    }

  // Guía 09: explicación de un proceso
  | {
      type: "explainer-step";
      number: string;
      title: string;
      text: string;
    }

  // Guía 10: recorrido completo de un lavado
  | {
      type: "wash-stage";
      number: string;
      title: string;
      text: string;
      detail: string;
    }

  // Guía 11: comparación de protecciones
  | {
      type: "comparison";
      name: string;
      shortName: string;
      description: string;
      advantages: string[];
      idealFor: string;
    }

  // Guía 12: checklist interactivo
  | {
      type: "checklist";
      title: string;
      description: string;
      criteria: {
        id: string;
        label: string;
        description: string;
      }[];
      threshold: number;
      positiveResult: string;
      negativeResult: string;
    };

export interface GuideArticleData {
  slug: string;
  number: string;
  label: string;
  subtitle: string;
  category: string;
  readingTime: string;
  coverImage: string;
  secondaryImage?: string;
  blocks: GuideArticleBlock[];
}

export const guideArticles: GuideArticleData[] = [
  // =====================================================
  // 01 — MITO VS. REALIDAD
  // =====================================================
  {
    slug: "myth-vs-truth-car-wash",
    number: "01",
    label: "Mitos vs. realidad",
    subtitle:
      "Descubre qué prácticas realmente ayudan a conservar tu automóvil y cuáles pueden perjudicar su acabado.",
    category: "Educación automotriz",
    readingTime: "5 min",
    coverImage:
      "/images/car-wash-medium/guides/myth-truth-car-worker.png",
    secondaryImage:
      "/images/car-wash-medium/guides/myth-truth-foam-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "CUIDADO AUTOMOTRIZ",
        title: "No todo lo que parece correcto lo es.",
        text:
          "Existen muchas recomendaciones sobre el lavado y mantenimiento de un automóvil que se transmiten como verdades. Algunas son útiles, otras necesitan contexto y algunas pueden provocar daños innecesarios. Aquí aclaramos cinco creencias frecuentes.",
      },
      {
        type: "myth-truth",
        number: "01",
        myth: "Lavar el automóvil todos los días siempre es mejor.",
        truth: "La frecuencia debe depender del uso y las condiciones del vehículo.",
        explanation:
          "Un lavado excesivamente frecuente, realizado con herramientas inadecuadas o sin una técnica correcta, puede aumentar el desgaste superficial. Lo importante es mantener una rutina apropiada.",
      },
      {
        type: "myth-truth",
        number: "02",
        myth: "Cualquier jabón sirve para lavar un automóvil.",
        truth: "Es preferible utilizar productos formulados para superficies automotrices.",
        explanation:
          "Los productos domésticos pueden contener ingredientes que no están pensados para el acabado del vehículo. Un champú automotriz adecuado ayuda a realizar una limpieza controlada.",
      },
      {
        type: "myth-truth",
        number: "03",
        myth: "La luz del sol ayuda a secar mejor el automóvil.",
        truth: "El calor puede acelerar la evaporación y favorecer las marcas de agua.",
        explanation:
          "Cuando el agua se evapora rápidamente, puede dejar residuos minerales sobre la superficie. Es preferible trabajar en una zona fresca y secar correctamente.",
      },
      {
        type: "myth-truth",
        number: "04",
        myth: "Si la pintura brilla, está perfectamente protegida.",
        truth: "El brillo no indica por sí solo el nivel de protección.",
        explanation:
          "Una superficie puede verse brillante sin tener una protección adicional. La apariencia y la protección son aspectos relacionados, pero no equivalentes.",
      },
      {
        type: "myth-truth",
        number: "05",
        myth: "Una toalla cualquiera puede secar la carrocería.",
        truth: "La microfibra adecuada reduce el riesgo de marcas superficiales.",
        explanation:
          "Las telas ásperas, sucias o inadecuadas pueden arrastrar partículas sobre la pintura. Conviene utilizar una microfibra limpia y apropiada para el secado.",
      },
      {
        type: "takeaway",
        title: "El cuidado correcto está en los detalles.",
        text:
          "No se trata de utilizar más productos o lavar constantemente, sino de elegir métodos adecuados y mantener buenos hábitos.",
        points: [
          "Utiliza productos específicos para automóviles.",
          "Evita lavar bajo temperaturas muy elevadas.",
          "Emplea microfibras limpias.",
          "Mantén una rutina de mantenimiento.",
          "Consulta a profesionales cuando existan daños visibles.",
        ],
      },
    ],
  },

  // =====================================================
  // 02 — CERAMIC COATING
  // =====================================================
  {
    slug: "ceramic-coating",
    number: "02",
    label: "Ceramic Coating",
    subtitle:
      "Conoce cómo funciona un recubrimiento cerámico, qué beneficios ofrece y qué debes considerar antes de aplicarlo.",
    category: "Protección",
    readingTime: "6 min",
    coverImage:
      "/images/car-wash-medium/guides/ceramic-coating-application.png",
    secondaryImage:
      "/images/car-wash-medium/guides/ceramic-coating-water-beading.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "PROTECCIÓN DE PINTURA",
        title: "Una capa adicional para cuidar el acabado.",
        text:
          "El Ceramic Coating es un recubrimiento protector que se aplica sobre superficies automotrices preparadas. Su función es aportar una capa adicional de protección y modificar la interacción del agua y la suciedad con la superficie.",
      },
      {
        type: "feature",
        number: "01",
        title: "Protección superficial",
        text:
          "Ayuda a proteger la superficie frente a determinados contaminantes y agentes ambientales. No vuelve la pintura invulnerable a rayaduras o impactos.",
      },
      {
        type: "feature",
        number: "02",
        title: "Repelencia al agua",
        text:
          "Muchos recubrimientos generan un comportamiento hidrofóbico que favorece la formación de gotas y facilita el mantenimiento.",
      },
      {
        type: "feature",
        number: "03",
        title: "Mayor profundidad visual",
        text:
          "Puede realzar el brillo y la apariencia de la pintura cuando la superficie ha sido correctamente preparada.",
      },
      {
        type: "feature",
        number: "04",
        title: "Mantenimiento más sencillo",
        text:
          "La menor adherencia de ciertos contaminantes puede facilitar las tareas habituales de limpieza.",
      },
      {
        type: "feature",
        number: "05",
        title: "Durabilidad variable",
        text:
          "La duración depende del producto, la preparación, la aplicación y el mantenimiento posterior.",
      },
      {
        type: "takeaway",
        title: "La preparación es parte de la protección.",
        text:
          "Un recubrimiento cerámico no sustituye el cuidado habitual ni corrige automáticamente los defectos existentes.",
        points: [
          "Inspeccionar la pintura antes de aplicar.",
          "Preparar y limpiar correctamente la superficie.",
          "Respetar los tiempos de curado del producto.",
          "Seguir las instrucciones del fabricante.",
          "Mantener un lavado adecuado.",
        ],
      },
    ],
  },

  // =====================================================
  // 03 — PAINT PROTECTION FILM
  // =====================================================
  {
    slug: "paint-protection-film",
    number: "03",
    label: "Paint Protection Film",
    subtitle:
      "Descubre cómo una película transparente puede ayudar a proteger las zonas más expuestas de la pintura.",
    category: "Protección",
    readingTime: "6 min",
    coverImage:
      "/images/car-wash-medium/guides/ppf-installation.png",
    secondaryImage:
      "/images/car-wash-medium/guides/ppf-transparent-film.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "PROTECCIÓN DE PINTURA",
        title: "Una barrera física prácticamente invisible.",
        text:
          "Paint Protection Film, conocido como PPF, es una película transparente que se instala sobre determinadas superficies del automóvil. Su objetivo es aportar una barrera física frente a impactos y abrasiones superficiales.",
      },
      {
        type: "feature",
        number: "01",
        title: "Barrera física",
        text:
          "Ayuda a reducir el impacto de pequeñas piedras, residuos de carretera y abrasiones superficiales.",
      },
      {
        type: "feature",
        number: "02",
        title: "Acabado transparente",
        text:
          "Las películas de calidad están diseñadas para conservar la apariencia original de la pintura.",
      },
      {
        type: "feature",
        number: "03",
        title: "Tecnología autorreparable",
        text:
          "Algunos productos pueden reducir determinadas marcas superficiales mediante la aplicación de calor.",
      },
      {
        type: "feature",
        number: "04",
        title: "Protección localizada",
        text:
          "Puede instalarse en zonas expuestas como el capó, los parachoques, los espejos y los bordes de las puertas.",
      },
      {
        type: "feature",
        number: "05",
        title: "Instalación especializada",
        text:
          "La preparación de la superficie y la precisión durante la instalación son fundamentales para conseguir un resultado uniforme.",
      },
      {
        type: "takeaway",
        title: "Protege donde más lo necesitas.",
        text:
          "El PPF es especialmente interesante para quienes desean reducir el riesgo de daños físicos en zonas expuestas del automóvil.",
        points: [
          "Identificar las zonas que reciben más impactos.",
          "Elegir una película de calidad.",
          "Buscar una instalación profesional.",
          "Seguir las recomendaciones de mantenimiento.",
          "Revisar las condiciones de garantía.",
        ],
      },
    ],
  },

  // =====================================================
  // 04 — CÓMO CUIDAR TU VEHÍCULO
  // =====================================================
  {
    slug: "how-to-care-for-your-vehicle",
    number: "04",
    label: "Cómo cuidar tu vehículo",
    subtitle:
      "Una guía práctica para mantener tu automóvil limpio, conservar su apariencia y desarrollar hábitos de cuidado.",
    category: "Mantenimiento",
    readingTime: "5 min",
    coverImage:
      "/images/car-wash-medium/guides/vehicle-care-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/vehicle-care-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "GUÍA DE MANTENIMIENTO",
        title: "Un buen cuidado comienza con pequeños hábitos.",
        text:
          "Conservar un automóvil no requiere procedimientos complicados todos los días. Una rutina equilibrada de limpieza, inspección y mantenimiento ayuda a mantener su apariencia y detectar problemas antes de que avancen.",
      },
      {
        type: "recommendation",
        number: "01",
        title: "Mantén una rutina de lavado.",
        text:
          "Retira regularmente el polvo, el barro y los contaminantes acumulados. Ajusta la frecuencia según el uso del vehículo y las condiciones del entorno.",
      },
      {
        type: "recommendation",
        number: "02",
        title: "Presta atención a la pintura.",
        text:
          "Evita productos agresivos, herramientas sucias y métodos de limpieza que puedan producir marcas. Inspecciona periódicamente el acabado.",
      },
      {
        type: "recommendation",
        number: "03",
        title: "No olvides el interior.",
        text:
          "Aspira las alfombras, limpia las superficies y evita dejar residuos o alimentos durante largos períodos.",
      },
      {
        type: "recommendation",
        number: "04",
        title: "Cuida las ruedas.",
        text:
          "Limpia las llantas y revisa visualmente los neumáticos. Mantenerlos limpios también facilita observar su estado.",
      },
      {
        type: "recommendation",
        number: "05",
        title: "Protege el vehículo del entorno.",
        text:
          "Cuando sea posible, utiliza estacionamientos cubiertos o una protección apropiada frente al sol y los contaminantes ambientales.",
      },
      {
        type: "recommendation",
        number: "06",
        title: "No ignores las revisiones.",
        text:
          "El cuidado estético no sustituye el mantenimiento mecánico. Sigue el programa de servicio recomendado por el fabricante.",
      },
      {
        type: "takeaway",
        title: "La constancia hace la diferencia.",
        text:
          "Una rutina sencilla y bien ejecutada suele ser más útil que realizar limpiezas intensivas de manera ocasional.",
        points: [
          "Lava el vehículo de forma regular.",
          "Utiliza productos adecuados.",
          "Mantén limpio el interior.",
          "Inspecciona ruedas y pintura.",
          "Respeta el mantenimiento mecánico.",
        ],
      },
    ],
  },

  // =====================================================
  // 05 — CÓMO CUIDAR EL INTERIOR
  // =====================================================
  {
    slug: "how-to-care-for-car-interior",
    number: "05",
    label: "Cómo cuidar el interior de tu vehículo",
    subtitle:
      "Aprende a limpiar y conservar las superficies interiores con una rutina sencilla y recomendaciones para cada zona.",
    category: "Interior",
    readingTime: "7 min",
    coverImage:
      "/images/car-wash-medium/guides/interior-care-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/interior-care-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "CUIDADO DEL INTERIOR",
        title: "Cada superficie necesita una atención diferente.",
        text:
          "El interior de un vehículo acumula polvo, residuos, humedad y suciedad debido al uso diario. Una limpieza cuidadosa ayuda a conservar los materiales y a mantener un espacio más agradable.",
      },
      {
        type: "recipe-step",
        number: "01",
        title: "Retira los objetos y residuos.",
        text:
          "Vacía los compartimentos, retira objetos personales y recoge los residuos antes de comenzar la limpieza.",
        tip: "Trabaja de arriba hacia abajo para evitar limpiar dos veces la misma zona.",
      },
      {
        type: "recipe-step",
        number: "02",
        title: "Aspira los asientos y las alfombras.",
        text:
          "Utiliza una aspiradora con accesorios apropiados para retirar polvo, migas y partículas acumuladas en costuras y espacios pequeños.",
        tip: "Presta atención a las uniones de los asientos y los espacios debajo de ellos.",
      },
      {
        type: "recipe-step",
        number: "03",
        title: "Limpia el tablero y las superficies.",
        text:
          "Utiliza un producto compatible con el material y una microfibra limpia. Evita aplicar líquidos directamente sobre pantallas o componentes electrónicos.",
        tip: "Aplica el producto sobre el paño cuando la superficie sea delicada.",
      },
      {
        type: "recipe-step",
        number: "04",
        title: "Cuida los asientos.",
        text:
          "Identifica si son de tela, cuero natural o material sintético. Cada superficie necesita productos y procedimientos diferentes.",
        tip: "Prueba cualquier producto nuevo en una zona poco visible.",
      },
      {
        type: "recipe-step",
        number: "05",
        title: "Termina con las alfombras y los cristales.",
        text:
          "Limpia las alfombras y utiliza un producto apropiado para los cristales interiores, evitando dejar residuos sobre otras superficies.",
        tip: "Asegúrate de que las superficies estén secas antes de utilizar el vehículo.",
      },
      {
        type: "care-tip",
        area: "TABLERO",
        title: "Evita el exceso de producto.",
        text:
          "El uso excesivo de productos brillantes puede dejar residuos y reflejos. Prefiere un acabado limpio y natural.",
      },
      {
        type: "care-tip",
        area: "ASIENTOS",
        title: "Identifica el material.",
        text:
          "No utilices limpiadores de cuero sobre telas ni productos abrasivos sobre superficies delicadas.",
      },
      {
        type: "care-tip",
        area: "ALFOMBRAS",
        title: "No dejes humedad acumulada.",
        text:
          "Una alfombra que permanece húmeda puede desarrollar olores desagradables. Permite que se seque correctamente.",
      },
      {
        type: "care-tip",
        area: "CRISTALES",
        title: "Evita las marcas.",
        text:
          "Utiliza una microfibra limpia y un limpiador adecuado para conseguir una superficie transparente.",
      },
      {
        type: "takeaway",
        title: "Un interior cuidado se nota en cada detalle.",
        text:
          "La clave es utilizar herramientas apropiadas y respetar las características de cada material.",
        points: [
          "Retira los residuos antes de limpiar.",
          "Aspira las zonas de difícil acceso.",
          "Identifica los materiales de los asientos.",
          "Evita aplicar líquidos sobre componentes electrónicos.",
          "Permite que las superficies se sequen.",
        ],
      },
    ],
  },

  // =====================================================
  // 06 — 4 SEÑALES DE QUE TU PINTURA NECESITA ATENCIÓN
  // =====================================================
  {
    slug: "four-signs-your-paint-needs-attention",
    number: "06",
    label: "4 señales de que tu pintura necesita atención",
    subtitle:
      "Aprende a reconocer algunos cambios visibles en la pintura y cuándo conviene realizar una inspección más detallada.",
    category: "Pintura",
    readingTime: "6 min",
    coverImage:
      "/images/car-wash-medium/guides/paint-warning-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/paint-warning-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "INSPECCIÓN DE PINTURA",
        title: "La superficie puede mostrar señales antes de perder su apariencia.",
        text:
          "La exposición ambiental, los métodos de lavado y el uso diario pueden modificar el aspecto de la pintura. Observar estos cambios ayuda a decidir cuándo es necesario mejorar la limpieza, la protección o solicitar una evaluación profesional.",
      },
      {
        type: "recipe-step",
        number: "01",
        title: "Marcas circulares bajo la luz.",
        text:
          "Los llamados swirls son marcas superficiales que pueden hacerse visibles cuando la luz incide sobre la pintura. Suelen estar relacionadas con técnicas de lavado o secado inadecuadas.",
        tip: "Inspecciona el vehículo bajo una iluminación clara, sin utilizar objetos que puedan rayar la superficie.",
      },
      {
        type: "recipe-step",
        number: "02",
        title: "Pérdida de brillo.",
        text:
          "Una superficie que parece opaca puede tener contaminación acumulada, desgaste o defectos en el acabado. No todos los casos necesitan el mismo tratamiento.",
        tip: "Compara distintas zonas del automóvil antes de decidir qué procedimiento realizar.",
      },
      {
        type: "recipe-step",
        number: "03",
        title: "Manchas que permanecen después del lavado.",
        text:
          "Los residuos minerales, contaminantes y otras sustancias pueden dejar marcas persistentes sobre la pintura.",
        tip: "No intentes eliminarlas frotando con fuerza ni utilizando productos domésticos agresivos.",
      },
      {
        type: "recipe-step",
        number: "04",
        title: "Pequeños arañazos o marcas visibles.",
        text:
          "Las abrasiones pueden afectar la capa transparente o llegar a capas más profundas. La profundidad determina el tipo de intervención posible.",
        tip: "Si observas metal expuesto o pérdida de pintura, busca una evaluación profesional.",
      },
      {
        type: "takeaway",
        title: "Identificar el problema es el primer paso.",
        text:
          "No todos los defectos se solucionan con un lavado o un pulido. Es importante identificar el estado real de la superficie.",
        points: [
          "Observa la pintura con buena iluminación.",
          "No frotes manchas persistentes con fuerza.",
          "Evita productos abrasivos sin conocer el acabado.",
          "Distingue defectos superficiales de daños profundos.",
          "Solicita una inspección cuando sea necesario.",
        ],
      },
    ],
  },

  // =====================================================
  // 07 — CÓMO SECAR TU AUTOMÓVIL
  // =====================================================
  {
    slug: "how-to-dry-your-car",
    number: "07",
    label: "Cómo secar tu automóvil",
    subtitle:
      "Una guía paso a paso para retirar el agua correctamente y reducir las marcas después del lavado.",
    category: "Lavado",
    readingTime: "5 min",
    coverImage:
      "/images/car-wash-medium/guides/car-drying-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/car-drying-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "TÉCNICA DE SECADO",
        title: "El lavado no termina cuando desaparece la espuma.",
        text:
          "Un secado correcto ayuda a evitar residuos de agua y reduce el riesgo de arrastrar partículas sobre la pintura. La elección de la toalla y la técnica utilizada son importantes.",
      },
      {
        type: "recipe-step",
        number: "01",
        title: "Prepara una microfibra limpia.",
        text:
          "Utiliza una toalla de microfibra de secado, limpia y en buen estado. Evita telas ásperas o que hayan acumulado partículas.",
        tip: "No utilices una microfibra que haya sido usada para limpiar ruedas o zonas muy contaminadas.",
      },
      {
        type: "recipe-step",
        number: "02",
        title: "Comienza por las superficies superiores.",
        text:
          "Inicia por el techo y continúa hacia los cristales y paneles superiores. De esta forma reduces el contacto de la toalla con zonas más sucias.",
        tip: "Trabaja por secciones para mantener el control del proceso.",
      },
      {
        type: "recipe-step",
        number: "03",
        title: "Retira el agua sin ejercer presión excesiva.",
        text:
          "Desliza la microfibra suavemente sobre la superficie o utiliza una técnica de absorción apropiada para el tipo de toalla.",
        tip: "Evita frotar repetidamente una zona que todavía tenga partículas visibles.",
      },
      {
        type: "recipe-step",
        number: "04",
        title: "Presta atención a los espacios y bordes.",
        text:
          "Los espejos, emblemas, manijas y uniones pueden retener agua que posteriormente cae sobre la pintura.",
        tip: "Utiliza una microfibra pequeña y limpia para los detalles.",
      },
      {
        type: "recipe-step",
        number: "05",
        title: "Realiza una inspección final.",
        text:
          "Comprueba que no queden acumulaciones de agua ni marcas visibles. Si encuentras residuos, utiliza una toalla limpia y una técnica adecuada.",
        tip: "No dejes el automóvil secándose bajo el sol intenso.",
      },
      {
        type: "takeaway",
        title: "Secar también es cuidar la pintura.",
        text:
          "Una buena técnica evita movimientos innecesarios y ayuda a conseguir un acabado uniforme.",
        points: [
          "Utiliza microfibras limpias.",
          "Comienza por las zonas superiores.",
          "Evita ejercer presión excesiva.",
          "Revisa espejos y emblemas.",
          "No permitas que el agua se evapore sin control.",
        ],
      },
    ],
  },

  // =====================================================
  // 08 — LIMPIEZA Y CUIDADO DE LLANTAS
  // =====================================================
  {
    slug: "tire-cleaning-and-care",
    number: "08",
    label: "Limpieza y cuidado de llantas",
    subtitle:
      "Conoce las zonas de las ruedas, cómo limpiarlas y qué cuidados ayudan a conservar su apariencia.",
    category: "Ruedas",
    readingTime: "6 min",
    coverImage:
      "/images/car-wash-medium/guides/tire-care-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/tire-care-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "CUIDADO DE RUEDAS",
        title: "Los detalles de las ruedas también cuentan.",
        text:
          "Las ruedas están expuestas constantemente al polvo, barro, agua y residuos de frenado. Una limpieza adecuada mejora su apariencia y permite observar mejor su estado.",
      },
      {
        type: "tire-element",
        number: "01",
        title: "El rin",
        text:
          "Acumula polvo de frenos y contaminantes de carretera. Utiliza un limpiador compatible con su acabado y herramientas que no lo rayen.",
        position: "RIN",
      },
      {
        type: "tire-element",
        number: "02",
        title: "El neumático",
        text:
          "Su superficie acumula suciedad y residuos. Límpiala con productos apropiados, evitando sustancias que puedan deteriorar el material.",
        position: "NEUMÁTICO",
      },
      {
        type: "tire-element",
        number: "03",
        title: "Los espacios interiores",
        text:
          "Las zonas entre los radios del rin pueden retener suciedad. Utiliza cepillos de tamaño apropiado para llegar sin ejercer presión excesiva.",
        position: "RADIOS",
      },
      {
        type: "tire-element",
        number: "04",
        title: "Los bordes y válvulas",
        text:
          "Son zonas pequeñas que suelen quedar fuera de la limpieza habitual. Trabaja con herramientas suaves y presta atención a los detalles.",
        position: "DETALLES",
      },
      {
        type: "recipe-step",
        number: "01",
        title: "Trabaja con las ruedas frías.",
        text:
          "Evita aplicar productos sobre superficies excesivamente calientes. Sigue siempre las instrucciones del fabricante del limpiador.",
        tip: "No limpies las ruedas inmediatamente después de un recorrido prolongado.",
      },
      {
        type: "recipe-step",
        number: "02",
        title: "Retira la suciedad superficial.",
        text:
          "Enjuaga las ruedas para retirar partículas sueltas antes de utilizar cepillos o productos específicos.",
        tip: "No reutilices en la pintura los utensilios empleados en las ruedas.",
      },
      {
        type: "recipe-step",
        number: "03",
        title: "Limpia cada zona con cuidado.",
        text:
          "Trabaja sobre el rin, el neumático y los espacios interiores con herramientas apropiadas para cada superficie.",
        tip: "Evita cepillos demasiado duros sobre acabados delicados.",
      },
      {
        type: "recipe-step",
        number: "04",
        title: "Enjuaga y termina el proceso.",
        text:
          "Retira completamente los residuos de los productos y seca las superficies cuando corresponda.",
        tip: "Revisa que no queden residuos acumulados en los radios.",
      },
      {
        type: "takeaway",
        title: "Una rueda limpia necesita el producto correcto.",
        text:
          "No todos los rines tienen el mismo acabado. Comprueba la compatibilidad de los productos antes de utilizarlos.",
        points: [
          "Trabaja con ruedas frías.",
          "Utiliza limpiadores compatibles.",
          "Separa las herramientas de ruedas y pintura.",
          "Limpia los radios y espacios interiores.",
          "Evita productos agresivos o abrasivos.",
        ],
      },
    ],
  },

  // =====================================================
  // 09 — POR QUÉ APARECEN MANCHAS DE AGUA
  // =====================================================
  {
    slug: "why-water-spots-appear",
    number: "09",
    label: "¿Por qué aparecen manchas de agua?",
    subtitle:
      "Entiende cómo se forman los depósitos minerales, por qué permanecen sobre la pintura y cómo reducir su aparición.",
    category: "Pintura",
    readingTime: "5 min",
    coverImage:
      "/images/car-wash-medium/guides/water-spots-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/water-spots-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "CIENCIA DEL LAVADO",
        title: "El agua desaparece. Los minerales pueden quedarse.",
        text:
          "Las manchas de agua aparecen cuando las gotas permanecen sobre una superficie y se evaporan, dejando atrás los minerales y otros residuos que estaban disueltos en ellas.",
      },
      {
        type: "explainer-step",
        number: "01",
        title: "El agua entra en contacto con la pintura.",
        text:
          "Durante el lavado, la lluvia o las salpicaduras, pequeñas gotas quedan distribuidas sobre la carrocería.",
      },
      {
        type: "explainer-step",
        number: "02",
        title: "Las gotas comienzan a evaporarse.",
        text:
          "El calor, la exposición solar y las condiciones ambientales aceleran la evaporación del agua.",
      },
      {
        type: "explainer-step",
        number: "03",
        title: "Los minerales permanecen.",
        text:
          "Cuando el agua desaparece, los minerales disueltos pueden quedar depositados sobre la superficie y hacerse visibles.",
      },
      {
        type: "explainer-step",
        number: "04",
        title: "Los residuos pueden adherirse.",
        text:
          "Si las manchas permanecen durante mucho tiempo, pueden resultar más difíciles de retirar y, en determinadas condiciones, afectar el acabado.",
      },
      {
        type: "explainer-step",
        number: "05",
        title: "La prevención reduce el problema.",
        text:
          "Un secado oportuno, el uso de agua adecuada y una rutina de mantenimiento ayudan a reducir la formación de depósitos.",
      },
      {
        type: "takeaway",
        title: "La mejor solución comienza antes de que aparezcan.",
        text:
          "No todas las manchas tienen el mismo origen ni requieren el mismo tratamiento. Evita intentar eliminarlas mediante fricción agresiva.",
        points: [
          "No permitas que el agua se seque sobre la pintura.",
          "Utiliza agua de calidad cuando sea posible.",
          "Seca el vehículo después del lavado.",
          "Evita lavar bajo sol intenso.",
          "Solicita una evaluación si las marcas persisten.",
        ],
      },
    ],
  },

  // =====================================================
  // 10 — QUÉ OCURRE DURANTE UN LAVADO
  // =====================================================
  {
    slug: "what-happens-during-a-car-wash",
    number: "10",
    label: "¿Qué ocurre durante un lavado?",
    subtitle:
      "Acompaña a tu vehículo desde su entrada al centro de lavado hasta el momento en que vuelve a salir limpio.",
    category: "Experiencia AQUA",
    readingTime: "4 min",
    coverImage:
      "/images/car-wash-medium/guides/car-wash-process-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/car-wash-process-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "EXPERIENCIA DE LAVADO",
        title: "De la entrada a la última gota.",
        text:
          "Un lavado profesional es una secuencia de etapas. Cada una cumple una función dentro del proceso de limpieza y acabado del vehículo. Este es un recorrido general: los procedimientos concretos pueden variar según el centro y el tipo de servicio.",
      },
      {
        type: "wash-stage",
        number: "01",
        title: "Llegada e inspección",
        text:
          "El vehículo entra al área de servicio y se identifica el estado general de la superficie.",
        detail: "Primero se observa. Después comienza el trabajo.",
      },
      {
        type: "wash-stage",
        number: "02",
        title: "Preparación y prelavado",
        text:
          "Se retira parte de la suciedad superficial y se prepara la carrocería para las siguientes etapas.",
        detail: "La suciedad suelta debe retirarse antes del contacto directo.",
      },
      {
        type: "wash-stage",
        number: "03",
        title: "Espuma y limpieza",
        text:
          "Se utilizan productos de lavado y herramientas apropiadas para desprender la suciedad adherida.",
        detail: "La espuma forma parte del proceso, pero no sustituye la técnica.",
      },
      {
        type: "wash-stage",
        number: "04",
        title: "Enjuague",
        text:
          "Se retiran los restos de jabón y contaminantes desprendidos durante la limpieza.",
        detail: "La superficie debe quedar libre de residuos del lavado.",
      },
      {
        type: "wash-stage",
        number: "05",
        title: "Secado",
        text:
          "Se elimina el agua restante mediante herramientas y técnicas apropiadas para reducir las marcas.",
        detail: "Cada gota cuenta para conseguir un acabado uniforme.",
      },
      {
        type: "wash-stage",
        number: "06",
        title: "Detalles finales",
        text:
          "Se revisan las zonas visibles, los cristales, las ruedas y otros detalles incluidos en el servicio.",
        detail: "El acabado está en los pequeños detalles.",
      },
      {
        type: "wash-stage",
        number: "07",
        title: "Entrega del vehículo",
        text:
          "El automóvil está listo para salir del área de lavado, con una revisión final del resultado.",
        detail: "Un recorrido completo. Una experiencia renovada.",
      },
      {
        type: "takeaway",
        title: "Un buen lavado es un proceso, no un solo paso.",
        text:
          "La calidad depende de la combinación entre productos, herramientas, procedimientos y atención al detalle.",
        points: [
          "Preparación adecuada.",
          "Productos compatibles.",
          "Técnica de limpieza correcta.",
          "Enjuague completo.",
          "Secado cuidadoso e inspección final.",
        ],
      },
    ],
  },

  // =====================================================
  // 11 — COMPARACIÓN DE PROTECCIONES
  // =====================================================
  {
    slug: "ceramic-coating-vs-ppf-vs-wax",
    number: "11",
    label: "Ceramic Coating vs. PPF vs. Cera",
    subtitle:
      "Tres formas diferentes de cuidar la pintura. Conoce sus diferencias y descubre cuál puede adaptarse mejor a tus necesidades.",
    category: "Protección",
    readingTime: "7 min",
    coverImage:
      "/images/car-wash-medium/guides/protection-comparison-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/protection-comparison-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "COMPARATIVA DE PROTECCIÓN",
        title: "Tres soluciones. Tres funciones diferentes.",
        text:
          "Ceramic Coating, Paint Protection Film y cera pueden mejorar el cuidado de la pintura, pero no funcionan de la misma manera. La elección depende del tipo de protección que buscas, tu presupuesto y el mantenimiento que estás dispuesto a realizar.",
      },
      {
        type: "comparison",
        name: "Ceramic Coating",
        shortName: "CERAMIC",
        description:
          "Recubrimiento que crea una capa protectora sobre la superficie y aporta propiedades hidrofóbicas según su formulación.",
        advantages: [
          "Realza el brillo.",
          "Favorece la repelencia al agua.",
          "Facilita determinadas tareas de limpieza.",
          "Ofrece protección superficial.",
        ],
        idealFor:
          "Personas que buscan facilitar el mantenimiento y conservar la apariencia de la pintura.",
      },
      {
        type: "comparison",
        name: "Paint Protection Film",
        shortName: "PPF",
        description:
          "Película física transparente instalada sobre la pintura para ayudar a reducir daños por impactos y abrasiones.",
        advantages: [
          "Barrera física frente a pequeños impactos.",
          "Protección de zonas expuestas.",
          "Acabado transparente.",
          "Algunas versiones tienen propiedades autorreparables.",
        ],
        idealFor:
          "Personas que desean proteger físicamente zonas vulnerables del vehículo.",
      },
      {
        type: "comparison",
        name: "Cera automotriz",
        shortName: "WAX",
        description:
          "Producto de protección superficial que aporta brillo y una capa temporal sobre la pintura.",
        advantages: [
          "Aplicación relativamente sencilla.",
          "Aporta brillo.",
          "Puede mejorar la repelencia al agua.",
          "Existen diferentes formatos y formulaciones.",
        ],
        idealFor:
          "Personas que prefieren una solución de mantenimiento periódico y menor complejidad.",
      },
      {
        type: "takeaway",
        title: "¿Cómo elegir?",
        text:
          "No existe una única opción ideal para todos los automóviles. La decisión debe basarse en la función que buscas y en las condiciones de uso del vehículo.",
        points: [
          "Para mantenimiento y brillo: considera la cera.",
          "Para repelencia al agua y protección superficial: considera Ceramic Coating.",
          "Para protección física frente a impactos: considera PPF.",
          "Compara la calidad y garantía de cada producto.",
          "Consulta a un profesional antes de combinar tratamientos.",
        ],
      },
    ],
  },

  // =====================================================
  // 12 — CUÁNDO NECESITAS DETAILING
  // =====================================================
  {
    slug: "when-do-you-need-detailing",
    number: "12",
    label: "¿Cuándo necesitas detailing?",
    subtitle:
      "Evalúa el estado de tu vehículo mediante una lista interactiva de señales y descubre cuándo podría ser conveniente un servicio de detailing.",
    category: "Detailing",
    readingTime: "5 min",
    coverImage:
      "/images/car-wash-medium/guides/detailing-signs-main.png",
    secondaryImage:
      "/images/car-wash-medium/guides/detailing-signs-detail.png",

    blocks: [
      {
        type: "intro",
        eyebrow: "EVALUACIÓN DE MANTENIMIENTO",
        title: "¿Es momento de algo más que un lavado?",
        text:
          "El detailing es un conjunto de procedimientos especializados de limpieza, corrección y cuidado estético. No todos los vehículos necesitan un servicio completo. Esta lista te ayudará a identificar señales que podrían justificar una evaluación.",
      },
      {
        type: "checklist",
        title: "Evalúa el estado de tu automóvil.",
        description:
          "Marca las condiciones que reconoces en tu vehículo. Cada criterio cuenta por igual. Al finalizar, recibirás una orientación inicial según el porcentaje de señales seleccionadas.",
        threshold: 70,
        positiveResult:
          "Tu vehículo presenta varias señales que justifican considerar una evaluación de detailing. Un profesional puede determinar qué procedimientos son realmente necesarios.",
        negativeResult:
          "Por ahora, las señales seleccionadas no alcanzan el umbral establecido. Una rutina de lavado y mantenimiento habitual puede ser suficiente, siempre que no existan otros problemas.",
        criteria: [
          {
            id: "paint-dull",
            label: "La pintura ha perdido brillo.",
            description:
              "El acabado parece apagado o menos uniforme que antes.",
          },
          {
            id: "visible-swirls",
            label: "Observo marcas circulares bajo la luz.",
            description:
              "Se aprecian swirls o pequeñas marcas superficiales.",
          },
          {
            id: "stubborn-stains",
            label: "Hay manchas que no desaparecen con un lavado normal.",
            description:
              "Existen residuos o marcas persistentes sobre la superficie.",
          },
          {
            id: "rough-paint",
            label: "La pintura se siente áspera.",
            description:
              "La superficie podría tener contaminantes adheridos.",
          },
          {
            id: "interior-dirt",
            label: "El interior tiene suciedad acumulada.",
            description:
              "Asientos, alfombras o espacios difíciles de alcanzar necesitan atención.",
          },
          {
            id: "interior-stains",
            label: "Hay manchas en los asientos o tapicería.",
            description:
              "Algunas marcas requieren procedimientos específicos según el material.",
          },
          {
            id: "wheel-build-up",
            label: "Las ruedas tienen residuos difíciles de retirar.",
            description:
              "Se observa acumulación persistente de suciedad o polvo de frenos.",
          },
          {
            id: "water-marks",
            label: "La carrocería presenta marcas de agua persistentes.",
            description:
              "Las manchas continúan visibles después del lavado habitual.",
          },
          {
            id: "neglected-maintenance",
            label: "Hace mucho tiempo que no realizo un cuidado profundo.",
            description:
              "El vehículo necesita una revisión general de su estado estético.",
          },
          {
            id: "special-occasion",
            label: "Quiero preparar el vehículo para una ocasión especial.",
            description:
              "Busco mejorar su presentación y realizar una limpieza detallada.",
          },
        ],
      },
      {
        type: "takeaway",
        title: "El detailing debe responder a una necesidad.",
        text:
          "Una evaluación profesional permite determinar si necesitas una limpieza profunda, descontaminación, corrección de pintura o un tratamiento específico.",
        points: [
          "No todos los defectos requieren pulido.",
          "Cada superficie necesita productos apropiados.",
          "La corrección de pintura debe evaluarse antes de realizarse.",
          "Un lavado regular sigue siendo importante.",
          "El servicio debe adaptarse al estado real del vehículo.",
        ],
      },
    ],
  },
];
