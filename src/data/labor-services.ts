
export interface LaborServiceFAQ {
  question: string;
  answer: string;
}

export interface LaborServiceDetails {
  introduction: string;
  serviceTypes: string[];
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: LaborServiceFAQ[];
}

export interface LaborService {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  modes: ("online" | "appointment")[];
  details: LaborServiceDetails;
}

export const laborServices: LaborService[] = [
  {
    slug: "contratos-y-relaciones-laborales",
    number: "01",
    category: "Servicios laborales",
    title: "Contratos y relaciones laborales",
    shortDescription:
      "Elaboración, revisión y asesoría sobre contratos de trabajo, condiciones laborales y obligaciones de las partes.",
    description:
      "Asesoría jurídica para establecer, revisar y comprender las condiciones de las relaciones laborales entre trabajadores y empleadores.",
    modes: ["appointment"],
    details: {
      introduction:
        "Las relaciones laborales establecen derechos y obligaciones entre trabajadores y empleadores. Una adecuada revisión de sus condiciones permite comprender los compromisos asumidos y prevenir posibles conflictos. Ofrecemos orientación sobre la formalización, interpretación y cumplimiento de las relaciones de trabajo.",
      serviceTypes: [
        "Redacción y revisión de contratos de trabajo.",
        "Asesoría sobre contratos por tiempo indefinido, determinado y para obra o servicio.",
        "Revisión de condiciones y cláusulas laborales.",
        "Orientación sobre derechos y obligaciones de trabajadores y empleadores.",
        "Asesoría sobre modificaciones de las condiciones de trabajo.",
      ],
      situations: [
        "Necesitas elaborar un contrato de trabajo.",
        "Deseas revisar las condiciones de un contrato antes de firmarlo.",
        "Existen desacuerdos sobre las obligaciones laborales.",
        "Necesitas evaluar una modificación de las condiciones de trabajo.",
        "Quieres conocer tus derechos y responsabilidades dentro de una relación laboral.",
      ],
      includedServices: [
        "Evaluación de la relación laboral.",
        "Revisión de contratos y documentación.",
        "Identificación de derechos y obligaciones.",
        "Orientación sobre condiciones contractuales.",
        "Preparación o revisión de documentos laborales.",
      ],
      audience: [
        "Trabajadores del sector privado.",
        "Empleadores y propietarios de negocios.",
        "Pequeñas y medianas empresas.",
        "Departamentos de recursos humanos.",
        "Personas que están por iniciar una relación laboral.",
      ],
      requirements: [
        "Documento de identidad.",
        "Contrato de trabajo, si existe.",
        "Descripción de las condiciones laborales acordadas.",
        "Comunicaciones relacionadas con la contratación.",
        "Documentación adicional relevante para la consulta.",
      ],
      procedure: [
        "Consulta inicial para conocer las circunstancias de la relación laboral.",
        "Revisión de contratos y documentos disponibles.",
        "Evaluación de las disposiciones laborales aplicables.",
        "Identificación de alternativas y recomendaciones jurídicas.",
        "Preparación de documentos o acompañamiento según el servicio contratado.",
      ],
      faqs: [
        {
          question: "¿Pueden revisar un contrato antes de firmarlo?",
          answer:
            "Sí. Se pueden revisar las condiciones, obligaciones y cláusulas del contrato para identificar aspectos que deban aclararse antes de formalizarlo.",
        },
        {
          question: "¿Es obligatorio tener un contrato escrito?",
          answer:
            "La legislación laboral dominicana reconoce distintas modalidades de contratación. La forma y los efectos de la relación deben evaluarse conforme a las disposiciones aplicables y las circunstancias concretas.",
        },
        {
          question: "¿Pueden asesorar tanto a trabajadores como a empleadores?",
          answer:
            "Sí. Se brinda asesoría a ambas partes, respetando los deberes profesionales y evitando conflictos de intereses.",
        },
      ],
    },
  },
  {
    slug: "despidos-desahucios-y-dimisiones",
    number: "02",
    category: "Servicios laborales",
    title: "Despidos, desahucios y dimisiones",
    shortDescription:
      "Asesoría jurídica sobre terminación de relaciones laborales, causas, procedimientos y consecuencias legales.",
    description:
      "Orientación legal para trabajadores y empleadores ante la terminación de una relación de trabajo y sus consecuencias jurídicas.",
    modes: ["appointment"],
    details: {
      introduction:
        "La terminación de una relación laboral puede producirse por distintas causas y generar consecuencias jurídicas diferentes. Analizamos las circunstancias de cada caso para orientar sobre los derechos, obligaciones, formalidades y posibles reclamaciones.",
      serviceTypes: [
        "Asesoría sobre despidos y sus causas.",
        "Orientación sobre desahucios laborales.",
        "Asesoría en dimisiones.",
        "Revisión de comunicaciones de terminación laboral.",
        "Evaluación de consecuencias económicas y jurídicas de la terminación.",
      ],
      situations: [
        "Has sido despedido y deseas conocer tus derechos.",
        "Necesitas evaluar si un despido se realizó conforme a la ley.",
        "Deseas presentar una dimisión.",
        "Eres empleador y necesitas orientación para terminar una relación laboral.",
        "Existen desacuerdos sobre las consecuencias de la terminación.",
      ],
      includedServices: [
        "Evaluación de las circunstancias de la terminación.",
        "Revisión de cartas y comunicaciones laborales.",
        "Análisis de causas y formalidades aplicables.",
        "Orientación sobre derechos y obligaciones de las partes.",
        "Asistencia en reclamaciones o defensas cuando corresponda.",
      ],
      audience: [
        "Trabajadores despedidos.",
        "Trabajadores que consideran presentar una dimisión.",
        "Empleadores y empresarios.",
        "Departamentos de recursos humanos.",
        "Personas involucradas en conflictos por terminación laboral.",
      ],
      requirements: [
        "Documento de identidad.",
        "Contrato de trabajo, si existe.",
        "Carta de despido, desahucio o dimisión, si está disponible.",
        "Comprobantes de pagos y documentación laboral.",
        "Fechas y descripción de los acontecimientos.",
      ],
      procedure: [
        "Consulta inicial sobre la terminación de la relación laboral.",
        "Revisión de documentos y comunicaciones.",
        "Evaluación de la modalidad de terminación y sus consecuencias.",
        "Identificación de derechos, obligaciones y posibles reclamaciones.",
        "Acompañamiento en las gestiones legales correspondientes.",
      ],
      faqs: [
        {
          question: "¿Qué diferencia existe entre despido, desahucio y dimisión?",
          answer:
            "Son modalidades distintas de terminación de la relación laboral, con condiciones y consecuencias jurídicas propias. La calificación depende de quién termina la relación y de las circunstancias previstas en la legislación.",
        },
        {
          question: "¿Qué debo hacer si considero que mi despido fue injustificado?",
          answer:
            "Conviene revisar cuanto antes la comunicación recibida, la fecha de terminación y los antecedentes laborales para evaluar las acciones y los plazos aplicables.",
        },
        {
          question: "¿Puedo recibir asesoría antes de presentar mi dimisión?",
          answer:
            "Sí. Es recomendable evaluar previamente las circunstancias y las posibles consecuencias jurídicas y económicas de la decisión.",
        },
      ],
    },
  },
  {
    slug: "prestaciones-laborales-y-derechos-adquiridos",
    number: "03",
    category: "Servicios laborales",
    title: "Prestaciones laborales y derechos adquiridos",
    shortDescription:
      "Evaluación y asesoría sobre preaviso, cesantía, vacaciones, salario de Navidad y otros derechos laborales.",
    description:
      "Asistencia jurídica para evaluar las prestaciones laborales y los derechos económicos derivados de una relación de trabajo.",
    modes: ["appointment"],
    details: {
      introduction:
        "La terminación de una relación laboral puede generar el derecho al pago de determinadas prestaciones y conceptos laborales, dependiendo de la modalidad de terminación y las circunstancias del caso. Ofrecemos orientación para revisar los conceptos aplicables y evaluar los cálculos presentados.",
      serviceTypes: [
        "Evaluación de preaviso y auxilio de cesantía.",
        "Revisión de vacaciones pendientes.",
        "Asesoría sobre salario de Navidad.",
        "Evaluación de derechos adquiridos.",
        "Revisión de cálculos y liquidaciones laborales.",
      ],
      situations: [
        "Has terminado una relación laboral y necesitas revisar tu liquidación.",
        "No estás de acuerdo con el cálculo de tus prestaciones.",
        "Necesitas conocer qué conceptos corresponden tras la terminación.",
        "Eres empleador y deseas verificar una liquidación laboral.",
        "Existen pagos o beneficios laborales pendientes.",
      ],
      includedServices: [
        "Revisión del historial laboral.",
        "Evaluación de la modalidad de terminación.",
        "Análisis de los conceptos económicos aplicables.",
        "Revisión de cálculos y documentos de liquidación.",
        "Orientación sobre reclamaciones de montos pendientes.",
      ],
      audience: [
        "Trabajadores del sector privado.",
        "Personas cuya relación laboral ha terminado.",
        "Empleadores y empresarios.",
        "Departamentos de recursos humanos.",
        "Personas que necesitan verificar una liquidación laboral.",
      ],
      requirements: [
        "Documento de identidad.",
        "Fecha de inicio y terminación del trabajo.",
        "Información sobre salario ordinario y variables.",
        "Contrato de trabajo, si existe.",
        "Carta de terminación y liquidación recibida, si están disponibles.",
        "Comprobantes de pagos y beneficios.",
      ],
      procedure: [
        "Consulta inicial para conocer la relación laboral.",
        "Recopilación de fechas, salarios y documentos.",
        "Evaluación de los conceptos que podrían corresponder.",
        "Revisión de los cálculos y detección de posibles diferencias.",
        "Orientación sobre las alternativas de reclamación o regularización.",
      ],
      faqs: [
        {
          question: "¿Qué son las prestaciones laborales?",
          answer:
            "Son conceptos económicos que pueden corresponder al trabajador conforme a la modalidad y circunstancias de terminación de la relación laboral, entre ellos el preaviso y el auxilio de cesantía cuando procedan.",
        },
        {
          question: "¿Todos los trabajadores reciben auxilio de cesantía?",
          answer:
            "No en todos los casos. Su procedencia depende de la modalidad de terminación y de las condiciones previstas en la legislación laboral.",
        },
        {
          question: "¿Pueden revisar una liquidación que ya recibí?",
          answer:
            "Sí. Se pueden revisar los datos de la relación laboral, los conceptos incluidos y los cálculos realizados para identificar posibles diferencias.",
        },
      ],
    },
  },
  {
    slug: "reclamaciones-de-salarios-y-beneficios",
    number: "04",
    category: "Servicios laborales",
    title: "Reclamaciones de salarios y beneficios laborales",
    shortDescription:
      "Asistencia en reclamaciones por salarios pendientes, horas extraordinarias, vacaciones y otros conceptos laborales.",
    description:
      "Asesoría jurídica para evaluar y reclamar pagos y beneficios derivados de las obligaciones laborales.",
    modes: ["appointment"],
    details: {
      introduction:
        "El cumplimiento de las obligaciones económicas constituye una parte esencial de la relación laboral. Cuando existen salarios o beneficios pendientes, es importante evaluar los documentos, períodos y conceptos involucrados para determinar las alternativas legales disponibles.",
      serviceTypes: [
        "Reclamación de salarios pendientes.",
        "Evaluación de pagos por horas extraordinarias.",
        "Reclamaciones relacionadas con vacaciones.",
        "Asesoría sobre salario de Navidad.",
        "Revisión de incentivos y otros beneficios laborales.",
      ],
      situations: [
        "Tu empleador mantiene salarios pendientes.",
        "Consideras que no se han pagado correctamente las horas extraordinarias.",
        "Tienes vacaciones pendientes de disfrute o pago, según corresponda.",
        "Existen diferencias entre los pagos recibidos y los acordados.",
        "Necesitas reclamar otros conceptos económicos derivados del trabajo.",
      ],
      includedServices: [
        "Evaluación de los conceptos reclamados.",
        "Revisión de recibos y comprobantes de pago.",
        "Análisis de las condiciones laborales.",
        "Orientación sobre mecanismos de reclamación.",
        "Asistencia en gestiones de cobro y procedimientos legales.",
      ],
      audience: [
        "Trabajadores con salarios pendientes.",
        "Empleados con diferencias en sus pagos.",
        "Personas con beneficios laborales no reconocidos.",
        "Empleadores que desean verificar obligaciones pendientes.",
        "Personas involucradas en reclamaciones económicas laborales.",
      ],
      requirements: [
        "Documento de identidad.",
        "Contrato de trabajo, si existe.",
        "Recibos de pago y comprobantes bancarios.",
        "Registros de horarios y jornadas, si están disponibles.",
        "Comunicaciones sobre pagos pendientes.",
        "Períodos y conceptos que se desean reclamar.",
      ],
      procedure: [
        "Consulta inicial sobre los pagos y beneficios pendientes.",
        "Revisión de documentos y registros disponibles.",
        "Evaluación de los conceptos y períodos reclamados.",
        "Identificación de alternativas de reclamación.",
        "Acompañamiento en las gestiones correspondientes.",
      ],
      faqs: [
        {
          question: "¿Puedo reclamar salarios que mi empleador no ha pagado?",
          answer:
            "Sí, cuando existe una obligación salarial pendiente. Es necesario revisar los períodos, las condiciones de trabajo y las pruebas disponibles.",
        },
        {
          question: "¿Cómo se evalúa una reclamación por horas extraordinarias?",
          answer:
            "Se deben analizar las jornadas realizadas, los registros disponibles y las disposiciones laborales aplicables al caso.",
        },
        {
          question: "¿Qué sucede si mi empleador no reconoce un beneficio laboral?",
          answer:
            "Se puede evaluar la naturaleza del beneficio, su fundamento legal o contractual y la documentación que permita determinar si corresponde reclamarlo.",
        },
      ],
    },
  },
  {
    slug: "conflictos-laborales-y-conciliacion",
    number: "05",
    category: "Servicios laborales",
    title: "Conflictos laborales y conciliación",
    shortDescription:
      "Asesoría en controversias entre trabajadores y empleadores, negociación y mecanismos de conciliación.",
    description:
      "Acompañamiento jurídico para evaluar conflictos laborales y explorar mecanismos de solución y conciliación.",
    modes: ["appointment"],
    details: {
      introduction:
        "Los conflictos laborales pueden surgir por diferencias relacionadas con las condiciones de trabajo, el cumplimiento de obligaciones, los pagos o la terminación de la relación laboral. Evaluamos cada situación para identificar alternativas de solución y mecanismos de diálogo o conciliación.",
      serviceTypes: [
        "Asesoría en conflictos individuales de trabajo.",
        "Orientación en controversias sobre condiciones laborales.",
        "Asistencia en procesos de conciliación.",
        "Acompañamiento en negociaciones laborales.",
        "Evaluación de posibles reclamaciones y defensas.",
      ],
      situations: [
        "Existe un desacuerdo entre trabajador y empleador.",
        "No se han cumplido condiciones acordadas de trabajo.",
        "Hay diferencias sobre pagos o beneficios.",
        "Necesitas prepararte para una reunión de conciliación.",
        "Deseas explorar una solución negociada antes de iniciar un proceso judicial.",
      ],
      includedServices: [
        "Análisis de los hechos y antecedentes.",
        "Revisión de documentos y comunicaciones.",
        "Evaluación de derechos e intereses involucrados.",
        "Preparación para reuniones y procesos de conciliación.",
        "Acompañamiento en negociaciones y acuerdos, cuando proceda.",
      ],
      audience: [
        "Trabajadores.",
        "Empleadores y empresarios.",
        "Representantes de recursos humanos.",
        "Personas involucradas en controversias laborales.",
        "Organizaciones que necesitan orientación sobre conflictos de trabajo.",
      ],
      requirements: [
        "Documento de identidad.",
        "Contrato de trabajo, si existe.",
        "Descripción de los hechos y antecedentes.",
        "Comunicaciones entre las partes.",
        "Documentos relacionados con la controversia.",
        "Citaciones o notificaciones de conciliación, si existen.",
      ],
      procedure: [
        "Consulta inicial para identificar el origen del conflicto.",
        "Revisión de documentos y antecedentes.",
        "Evaluación de derechos y alternativas legales.",
        "Preparación de una estrategia de diálogo o conciliación.",
        "Acompañamiento durante las gestiones acordadas.",
      ],
      faqs: [
        {
          question: "¿Todos los conflictos laborales deben resolverse en los tribunales?",
          answer:
            "No. Dependiendo de la naturaleza del conflicto, pueden existir mecanismos de diálogo, negociación o conciliación que permitan buscar una solución.",
        },
        {
          question: "¿Qué es la conciliación laboral?",
          answer:
            "Es un mecanismo de solución de controversias que busca facilitar un acuerdo entre las partes mediante un procedimiento de diálogo conforme a las disposiciones aplicables.",
        },
        {
          question: "¿Pueden acompañarme a una conciliación?",
          answer:
            "Sí. Se puede evaluar la documentación, preparar la posición jurídica y brindar asistencia profesional conforme al alcance del servicio contratado.",
        },
      ],
    },
  },
  {
    slug: "litigios-y-representacion-laboral",
    number: "06",
    category: "Servicios laborales",
    title: "Litigios y representación laboral",
    shortDescription:
      "Representación y asistencia jurídica en demandas, defensas y procedimientos ante la jurisdicción laboral.",
    description:
      "Asistencia legal para trabajadores y empleadores durante la preparación y tramitación de controversias ante los tribunales laborales.",
    modes: ["appointment"],
    details: {
      introduction:
        "Cuando una controversia laboral requiere intervención judicial, es fundamental evaluar los hechos, las pruebas y las actuaciones procesales necesarias. Ofrecemos asistencia jurídica en la preparación, presentación y seguimiento de procedimientos laborales, de acuerdo con la representación contratada.",
      serviceTypes: [
        "Representación en demandas laborales.",
        "Asistencia en defensas y contestaciones.",
        "Reclamaciones por prestaciones y derechos laborales.",
        "Litigios sobre despidos y terminación de contratos.",
        "Seguimiento de procedimientos ante la jurisdicción laboral.",
      ],
      situations: [
        "Necesitas presentar una demanda laboral.",
        "Has recibido una demanda o notificación judicial.",
        "Existe una controversia sobre prestaciones o salarios.",
        "Necesitas asistencia jurídica ante un despido cuestionado.",
        "Requieres representación durante un procedimiento laboral en curso.",
      ],
      includedServices: [
        "Estudio inicial de la controversia.",
        "Revisión de documentos y medios de prueba.",
        "Evaluación de alternativas procesales.",
        "Preparación de actuaciones y documentos legales.",
        "Representación y seguimiento del procedimiento contratado.",
      ],
      audience: [
        "Trabajadores demandantes o demandados.",
        "Empleadores y empresas.",
        "Pequeñas y medianas empresas.",
        "Personas involucradas en litigios laborales.",
        "Organizaciones que necesitan representación jurídica.",
      ],
      requirements: [
        "Documento de identidad.",
        "Contrato y documentación laboral disponible.",
        "Demanda, notificación o citación judicial, si existe.",
        "Comunicaciones y documentos relacionados con el conflicto.",
        "Comprobantes de pagos y otros medios de prueba.",
        "Fechas relevantes del procedimiento.",
      ],
      procedure: [
        "Consulta inicial para conocer el conflicto y su estado procesal.",
        "Revisión de documentos y medios de prueba.",
        "Evaluación jurídica y procesal del asunto.",
        "Preparación de la estrategia y actuaciones correspondientes.",
        "Representación y seguimiento conforme al servicio contratado.",
      ],
      faqs: [
        {
          question: "¿Pueden representarme en una demanda laboral?",
          answer:
            "Sí. Previa evaluación del caso y aceptación del servicio profesional correspondiente, se puede asumir la representación jurídica.",
        },
        {
          question: "¿Qué debo hacer si recibo una notificación judicial?",
          answer:
            "Es importante revisar la notificación y sus plazos inmediatamente. Debes conservar el documento y solicitar orientación jurídica sin demora.",
        },
        {
          question: "¿Pueden representar tanto a trabajadores como a empleadores?",
          answer:
            "Sí. Se puede brindar representación a ambas partes en asuntos distintos, siempre que no exista un conflicto de intereses ni impedimento profesional.",
        },
      ],
    },
  },
];

export function getLaborService(slug: string) {
  return laborServices.find((service) => service.slug === slug);
}
