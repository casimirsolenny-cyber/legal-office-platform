
export interface IntellectualPropertyFAQ {
  question: string;
  answer: string;
}

export interface IntellectualPropertyDetails {
  introduction: string;
  serviceTypes: string[];
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: IntellectualPropertyFAQ[];
}

export interface IntellectualPropertyService {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  modes: ("online" | "appointment")[];
  details: IntellectualPropertyDetails;
}

export const intellectualPropertyServices: IntellectualPropertyService[] = [
  {
    slug: "registro-y-proteccion-de-marcas",
    number: "01",
    category: "Servicios de propiedad intelectual",
    title: "Registro y protección de marcas",
    shortDescription:
      "Asesoría para registrar y proteger marcas, nombres comerciales, logotipos y otros signos distintivos.",
    description:
      "Acompañamiento jurídico en la búsqueda, registro, protección y defensa de marcas y otros signos distintivos.",
    modes: ["appointment"],
    details: {
      introduction:
        "Una marca permite identificar y distinguir productos o servicios en el mercado. Su protección requiere evaluar los signos que se desean registrar, las clases correspondientes y los posibles obstáculos legales. Ofrecemos asesoría durante las distintas etapas del proceso de protección marcaria en República Dominicana.",
      serviceTypes: [
        "Registro de marcas denominativas.",
        "Registro de marcas figurativas y mixtas.",
        "Registro de nombres comerciales.",
        "Registro de lemas comerciales.",
        "Búsqueda y evaluación de antecedentes marcarios.",
        "Renovación y seguimiento de registros.",
      ],
      situations: [
        "Estás creando una empresa y deseas proteger su nombre comercial.",
        "Tienes una marca o logotipo que deseas registrar.",
        "Quieres verificar si una marca similar ya está registrada.",
        "Necesitas renovar un registro marcario.",
        "Otra persona está utilizando un signo similar al tuyo.",
      ],
      includedServices: [
        "Evaluación inicial del signo distintivo.",
        "Orientación sobre las clases de productos y servicios.",
        "Búsqueda preliminar de antecedentes.",
        "Preparación y revisión de documentación.",
        "Asistencia durante el procedimiento de registro ante ONAPI.",
        "Orientación sobre mantenimiento y protección del registro.",
      ],
      audience: [
        "Emprendedores y propietarios de negocios.",
        "Empresas y sociedades comerciales.",
        "Profesionales independientes.",
        "Creadores de marcas y productos.",
        "Titulares de marcas y nombres comerciales.",
      ],
      requirements: [
        "Documento de identidad o información de la empresa solicitante.",
        "Nombre o representación gráfica de la marca.",
        "Descripción de los productos o servicios que identificará.",
        "Clase o actividad comercial correspondiente, si se conoce.",
        "Documentación adicional según el tipo de solicitud.",
      ],
      procedure: [
        "Consulta inicial para conocer la marca y su finalidad comercial.",
        "Evaluación del signo distintivo y búsqueda de antecedentes.",
        "Identificación de las clases correspondientes.",
        "Preparación y presentación de la solicitud ante ONAPI.",
        "Seguimiento del procedimiento y atención de posibles observaciones.",
      ],
      faqs: [
        {
          question: "¿Registrar una empresa protege automáticamente su marca?",
          answer:
            "No. La constitución o inscripción de una sociedad y el registro de una marca son procedimientos diferentes. La protección marcaria requiere gestionar el registro correspondiente.",
        },
        {
          question: "¿Puedo registrar un nombre y un logotipo?",
          answer:
            "Sí. Existen distintas modalidades de protección marcaria. La estrategia dependerá de los elementos que se deseen proteger.",
        },
        {
          question: "¿Qué sucede si otra persona utiliza una marca similar?",
          answer:
            "Es necesario evaluar los registros existentes, los signos utilizados y las actividades comerciales involucradas para determinar las alternativas legales.",
        },
      ],
    },
  },
  {
    slug: "derechos-de-autor-y-proteccion-de-obras",
    number: "02",
    category: "Servicios de propiedad intelectual",
    title: "Derechos de autor y protección de obras",
    shortDescription:
      "Protección jurídica de obras literarias, artísticas, musicales, audiovisuales y contenidos digitales.",
    description:
      "Asesoría jurídica para proteger los derechos de autores y titulares sobre sus creaciones intelectuales.",
    modes: ["appointment"],
    details: {
      introduction:
        "El derecho de autor protege las creaciones intelectuales originales expresadas en una forma determinada. Asesoramos a autores, artistas, desarrolladores y titulares de derechos sobre la protección, titularidad, utilización y explotación de sus obras.",
      serviceTypes: [
        "Asesoría sobre derechos de autor.",
        "Registro y documentación de obras ante ONDA.",
        "Protección de obras literarias y artísticas.",
        "Asesoría sobre obras musicales y audiovisuales.",
        "Protección de fotografías, ilustraciones y diseños originales.",
        "Orientación sobre derechos de autor en contenidos digitales y software.",
      ],
      situations: [
        "Has creado un libro, canción, fotografía o ilustración.",
        "Deseas documentar o registrar una obra.",
        "Otra persona está utilizando tu creación sin autorización.",
        "Necesitas determinar quién posee los derechos sobre una obra.",
        "Deseas publicar o comercializar una creación.",
      ],
      includedServices: [
        "Evaluación de la obra y sus características.",
        "Orientación sobre titularidad y derechos correspondientes.",
        "Asesoría sobre documentación y registro ante ONDA.",
        "Revisión de acuerdos relacionados con la obra.",
        "Orientación sobre reproducción, distribución y comunicación pública.",
        "Asistencia ante posibles usos no autorizados.",
      ],
      audience: [
        "Escritores y autores.",
        "Músicos y compositores.",
        "Fotógrafos y artistas visuales.",
        "Productores audiovisuales.",
        "Desarrolladores de software.",
        "Creadores de contenido digital.",
      ],
      requirements: [
        "Documento de identidad del autor o titular.",
        "Copia o muestra de la obra.",
        "Fecha aproximada de creación.",
        "Información sobre los autores y colaboradores.",
        "Documentos que acrediten cesiones o acuerdos, si existen.",
        "Información sobre usos no autorizados, cuando corresponda.",
      ],
      procedure: [
        "Consulta inicial para identificar la obra y sus autores.",
        "Evaluación de la naturaleza de la creación y sus derechos.",
        "Revisión de documentos y antecedentes.",
        "Preparación de la documentación necesaria.",
        "Asistencia en el registro, protección o reclamación correspondiente.",
      ],
      faqs: [
        {
          question: "¿Una obra necesita registrarse para estar protegida?",
          answer:
            "En términos generales, la protección del derecho de autor nace con la creación de la obra original. El registro puede servir como medio de documentación y prueba, conforme a las disposiciones aplicables.",
        },
        {
          question: "¿Puedo proteger fotografías y contenidos digitales?",
          answer:
            "Sí. Las fotografías y otras creaciones originales pueden estar protegidas por derecho de autor, dependiendo de sus características.",
        },
        {
          question: "¿Qué puedo hacer si alguien utiliza mi obra sin permiso?",
          answer:
            "Se pueden evaluar los derechos involucrados, las pruebas del uso y las circunstancias para identificar las acciones legales disponibles.",
        },
      ],
    },
  },
  {
    slug: "patentes-e-innovacion",
    number: "03",
    category: "Servicios de propiedad intelectual",
    title: "Patentes e innovación",
    shortDescription:
      "Asesoría jurídica sobre protección de invenciones, patentes y modelos de utilidad.",
    description:
      "Orientación legal para evaluar y gestionar la protección de invenciones y desarrollos tecnológicos mediante los mecanismos de propiedad industrial.",
    modes: ["appointment"],
    details: {
      introduction:
        "Las invenciones pueden representar activos importantes para investigadores, inventores y empresas. Su protección requiere evaluar las características técnicas de la creación y los requisitos legales de patentabilidad. Ofrecemos asesoría para estudiar las alternativas de protección y los procedimientos correspondientes ante ONAPI.",
      serviceTypes: [
        "Evaluación preliminar de invenciones.",
        "Asesoría sobre solicitudes de patentes.",
        "Orientación sobre modelos de utilidad.",
        "Revisión de documentación técnica.",
        "Asesoría sobre titularidad de invenciones.",
        "Orientación sobre protección y explotación de tecnologías.",
      ],
      situations: [
        "Has desarrollado una invención y deseas protegerla.",
        "Tienes un prototipo o solución tecnológica novedosa.",
        "Necesitas conocer si tu desarrollo podría cumplir los requisitos de patentabilidad.",
        "Deseas proteger una mejora técnica de un producto.",
        "Tu empresa necesita evaluar la titularidad de una invención.",
      ],
      includedServices: [
        "Consulta sobre las características de la invención.",
        "Evaluación jurídica preliminar de los requisitos de protección.",
        "Orientación sobre antecedentes y búsqueda tecnológica.",
        "Revisión de documentación técnica disponible.",
        "Asesoría sobre titularidad y derechos del inventor.",
        "Acompañamiento en el procedimiento ante ONAPI.",
      ],
      audience: [
        "Inventores independientes.",
        "Emprendedores tecnológicos.",
        "Empresas innovadoras.",
        "Investigadores y desarrolladores.",
        "Instituciones y equipos de investigación.",
      ],
      requirements: [
        "Documento de identidad del inventor o solicitante.",
        "Descripción técnica de la invención.",
        "Dibujos, esquemas o diagramas, si corresponden.",
        "Información sobre los inventores y posibles titulares.",
        "Documentación de antecedentes y desarrollos relacionados.",
        "Información sobre divulgaciones o publicaciones previas.",
      ],
      procedure: [
        "Consulta inicial para conocer el desarrollo tecnológico.",
        "Revisión preliminar de sus características técnicas.",
        "Evaluación de posibles mecanismos de protección.",
        "Preparación de documentación con apoyo técnico cuando sea necesario.",
        "Acompañamiento durante el procedimiento correspondiente.",
      ],
      faqs: [
        {
          question: "¿Cualquier idea puede patentarse?",
          answer:
            "No. Una idea abstracta por sí sola no constituye necesariamente una invención patentable. Deben evaluarse los requisitos legales y técnicos aplicables.",
        },
        {
          question: "¿Puedo mostrar mi invento públicamente antes de solicitar una patente?",
          answer:
            "La divulgación previa puede afectar la novedad de una invención. Es recomendable recibir orientación antes de publicar, presentar o comercializar el desarrollo.",
        },
        {
          question: "¿Una patente protege una invención en todos los países?",
          answer:
            "No. La protección mediante patente es territorial. Deben evaluarse las solicitudes y mecanismos de protección en los territorios de interés.",
        },
      ],
    },
  },
  {
    slug: "disenos-industriales",
    number: "04",
    category: "Servicios de propiedad intelectual",
    title: "Diseños industriales",
    shortDescription:
      "Protección jurídica de la apariencia, configuración y elementos estéticos de productos.",
    description:
      "Asesoría para proteger diseños industriales y otros elementos visuales que distinguen la presentación de productos.",
    modes: ["appointment"],
    details: {
      introduction:
        "El diseño industrial puede proteger aspectos ornamentales o estéticos de un producto, siempre que cumpla los requisitos establecidos por la legislación. Asesoramos a diseñadores y empresas sobre la evaluación, documentación y protección de sus diseños.",
      serviceTypes: [
        "Evaluación de diseños industriales.",
        "Asesoría sobre solicitudes de registro.",
        "Revisión de representaciones gráficas del diseño.",
        "Orientación sobre titularidad de diseños.",
        "Asesoría sobre protección de diseños de productos.",
      ],
      situations: [
        "Has creado un diseño original para un producto.",
        "Tu empresa desea proteger la apariencia de sus productos.",
        "Necesitas evaluar si un diseño puede registrarse.",
        "Otra empresa está utilizando una apariencia similar a la de tu producto.",
        "Deseas comercializar un producto con un diseño propio.",
      ],
      includedServices: [
        "Evaluación inicial del diseño.",
        "Orientación sobre requisitos de protección.",
        "Revisión de imágenes y representaciones gráficas.",
        "Asesoría sobre documentación de titularidad.",
        "Preparación y seguimiento de solicitudes ante ONAPI.",
        "Orientación sobre posibles infracciones.",
      ],
      audience: [
        "Diseñadores industriales.",
        "Empresas manufactureras.",
        "Emprendedores y fabricantes.",
        "Diseñadores de productos.",
        "Titulares de diseños y desarrollos comerciales.",
      ],
      requirements: [
        "Documento de identidad del solicitante.",
        "Imágenes o representaciones del diseño.",
        "Descripción del producto al que se aplica.",
        "Información sobre el creador y titular del diseño.",
        "Documentación sobre divulgaciones anteriores, si existen.",
      ],
      procedure: [
        "Consulta inicial para conocer el diseño y su aplicación.",
        "Evaluación preliminar de los requisitos de protección.",
        "Revisión de representaciones y documentos.",
        "Preparación de la solicitud correspondiente.",
        "Seguimiento del procedimiento ante ONAPI.",
      ],
      faqs: [
        {
          question: "¿Qué protege un diseño industrial?",
          answer:
            "Protege aspectos ornamentales o estéticos de un producto, de acuerdo con los requisitos legales aplicables.",
        },
        {
          question: "¿Un diseño industrial protege el funcionamiento de un producto?",
          answer:
            "No es su finalidad principal. Los aspectos técnicos y funcionales pueden requerir mecanismos de protección diferentes, como una patente, si cumplen sus requisitos.",
        },
        {
          question: "¿Puedo proteger un diseño que ya he publicado?",
          answer:
            "La divulgación previa puede afectar la posibilidad de registro. Es necesario estudiar las fechas y circunstancias de divulgación antes de determinar las opciones disponibles.",
        },
      ],
    },
  },
  {
    slug: "contratos-y-licencias-de-propiedad-intelectual",
    number: "05",
    category: "Servicios de propiedad intelectual",
    title: "Contratos y licencias de propiedad intelectual",
    shortDescription:
      "Elaboración y revisión de acuerdos de licencia, cesión de derechos y explotación comercial de activos intelectuales.",
    description:
      "Asesoría contractual para regular el uso, transferencia, explotación y comercialización de derechos de propiedad intelectual.",
    modes: ["appointment"],
    details: {
      introduction:
        "Los derechos de propiedad intelectual pueden generar oportunidades comerciales mediante licencias, cesiones y acuerdos de explotación. Es importante establecer claramente las condiciones de uso, titularidad, remuneración y responsabilidades de las partes.",
      serviceTypes: [
        "Contratos de licencia de marcas.",
        "Acuerdos de licencia de derechos de autor.",
        "Contratos de cesión de derechos.",
        "Acuerdos de transferencia de tecnología.",
        "Contratos de colaboración y creación de obras.",
        "Asesoría sobre explotación comercial de activos intelectuales.",
      ],
      situations: [
        "Deseas autorizar a otra persona a utilizar tu marca.",
        "Necesitas ceder derechos sobre una obra.",
        "Vas a comercializar una creación mediante licencia.",
        "Tu empresa desea adquirir derechos de uso de tecnología.",
        "Necesitas establecer las condiciones de una colaboración creativa.",
      ],
      includedServices: [
        "Evaluación del activo intelectual involucrado.",
        "Identificación de derechos y titularidad.",
        "Redacción y revisión de contratos.",
        "Definición de condiciones de uso y explotación.",
        "Orientación sobre remuneración y alcance de las licencias.",
        "Revisión de obligaciones y mecanismos de terminación.",
      ],
      audience: [
        "Autores y creadores.",
        "Empresas y titulares de marcas.",
        "Desarrolladores de software.",
        "Agencias creativas y productoras.",
        "Emprendedores y titulares de tecnología.",
      ],
      requirements: [
        "Documento de identidad de las partes.",
        "Información sobre el activo intelectual.",
        "Documentos que acrediten titularidad.",
        "Condiciones comerciales acordadas.",
        "Borradores de contratos existentes, si los hay.",
        "Información sobre territorio, duración y alcance de uso.",
      ],
      procedure: [
        "Consulta inicial para conocer el acuerdo comercial.",
        "Identificación de los derechos y activos involucrados.",
        "Revisión de condiciones y necesidades de las partes.",
        "Preparación o revisión del contrato.",
        "Orientación durante la formalización del acuerdo.",
      ],
      faqs: [
        {
          question: "¿Cuál es la diferencia entre licencia y cesión de derechos?",
          answer:
            "Una licencia autoriza determinados usos bajo condiciones acordadas, mientras que una cesión implica transferir derechos en el alcance establecido por el acuerdo y la legislación aplicable.",
        },
        {
          question: "¿Puedo limitar una licencia a un país o período específico?",
          answer:
            "Sí. Las licencias pueden establecer límites territoriales, temporales y de uso, según el tipo de derecho y las condiciones contractuales.",
        },
        {
          question: "¿Es recomendable formalizar por escrito un acuerdo de licencia?",
          answer:
            "Sí. La documentación escrita ayuda a precisar el alcance de los derechos, las obligaciones y las condiciones de utilización del activo intelectual.",
        },
      ],
    },
  },
  {
    slug: "infracciones-y-defensa-de-derechos",
    number: "06",
    category: "Servicios de propiedad intelectual",
    title: "Infracciones y defensa de derechos de propiedad intelectual",
    shortDescription:
      "Asesoría y defensa frente al uso no autorizado de marcas, obras, invenciones y otros activos protegidos.",
    description:
      "Asistencia jurídica para evaluar posibles infracciones y proteger los derechos e intereses de titulares de propiedad intelectual.",
    modes: ["appointment"],
    details: {
      introduction:
        "El uso no autorizado de marcas, obras y otros activos intelectuales puede afectar los intereses económicos y jurídicos de sus titulares. Analizamos las circunstancias, los derechos involucrados y las pruebas disponibles para identificar las alternativas de protección y defensa.",
      serviceTypes: [
        "Reclamaciones por uso no autorizado de marcas.",
        "Asesoría sobre infracciones de derechos de autor.",
        "Evaluación de conflictos por utilización de obras.",
        "Orientación sobre controversias relacionadas con patentes y diseños.",
        "Asesoría sobre requerimientos y reclamaciones.",
        "Representación en procedimientos administrativos o judiciales, cuando corresponda.",
      ],
      situations: [
        "Otra persona utiliza tu marca sin autorización.",
        "Tu obra está siendo reproducida o distribuida sin permiso.",
        "Un tercero comercializa productos que podrían infringir derechos protegidos.",
        "Has recibido una reclamación por presunta infracción.",
        "Necesitas defender tus derechos ante una controversia.",
      ],
      includedServices: [
        "Evaluación inicial de los hechos.",
        "Revisión de registros y documentos de titularidad.",
        "Análisis de posibles infracciones.",
        "Organización y revisión de medios de prueba.",
        "Orientación sobre reclamaciones y mecanismos de defensa.",
        "Asistencia en procedimientos correspondientes.",
      ],
      audience: [
        "Titulares de marcas registradas.",
        "Autores y creadores.",
        "Empresas y emprendedores.",
        "Inventores y titulares de patentes.",
        "Personas que reciben reclamaciones por presuntas infracciones.",
      ],
      requirements: [
        "Documento de identidad del titular.",
        "Certificados o documentos que acrediten los derechos.",
        "Evidencias del uso presuntamente no autorizado.",
        "Fotografías, enlaces, publicaciones o muestras de productos.",
        "Comunicaciones y reclamaciones recibidas.",
        "Fechas y descripción de los hechos.",
      ],
      procedure: [
        "Consulta inicial para conocer la controversia.",
        "Revisión de derechos, registros y pruebas disponibles.",
        "Evaluación jurídica de la posible infracción.",
        "Identificación de mecanismos de reclamación o defensa.",
        "Acompañamiento en las actuaciones correspondientes.",
      ],
      faqs: [
        {
          question: "¿Qué puedo hacer si otra empresa utiliza mi marca?",
          answer:
            "Se deben revisar los derechos registrados, el signo utilizado, los productos o servicios involucrados y las circunstancias para evaluar las alternativas de defensa.",
        },
        {
          question: "¿Puedo reclamar si utilizan mi fotografía sin autorización?",
          answer:
            "Puede existir una reclamación por uso no autorizado, dependiendo de la titularidad, las autorizaciones existentes y las excepciones legales aplicables.",
        },
        {
          question: "¿Qué sucede si recibo una reclamación por infracción?",
          answer:
            "Es importante revisar la comunicación, los derechos invocados y los plazos indicados antes de responder o adoptar medidas.",
        },
      ],
    },
  },
];

export function getIntellectualPropertyService(slug: string) {
  return intellectualPropertyServices.find(
    (service) => service.slug === slug
  );
}
