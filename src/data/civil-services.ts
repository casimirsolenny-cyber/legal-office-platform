
export interface CivilServiceFAQ {
  question: string;
  answer: string;
}

export interface CivilServiceDetails {
  introduction: string;
  serviceTypes: string[];
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: CivilServiceFAQ[];
}

export interface CivilService {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  modes: ("online" | "appointment")[];
  details: CivilServiceDetails;
}

export const civilServices: CivilService[] = [
  {
    slug: "contratos-y-obligaciones-civiles",
    number: "01",
    category: "Servicios civiles",
    title: "Contratos y obligaciones civiles",
    shortDescription:
      "Redacción, revisión y asesoría jurídica sobre contratos y obligaciones entre personas y entidades.",
    description:
      "Asesoría legal para establecer, revisar y proteger los compromisos contractuales y las obligaciones civiles.",
    modes: ["appointment"],
    details: {
      introduction:
        "Los contratos permiten establecer acuerdos y compromisos con efectos jurídicos entre las partes. Ofrecemos orientación para revisar sus condiciones, comprender sus consecuencias y evaluar alternativas ante posibles incumplimientos.",
      serviceTypes: [
        "Redacción y revisión de contratos civiles.",
        "Análisis de cláusulas, condiciones y obligaciones contractuales.",
        "Asesoría sobre incumplimiento de contratos.",
        "Modificación, terminación y resolución de acuerdos.",
        "Orientación sobre obligaciones y compromisos entre particulares.",
      ],
      situations: [
        "Necesitas elaborar un contrato antes de formalizar un acuerdo.",
        "Deseas revisar un documento antes de firmarlo.",
        "Una de las partes no está cumpliendo lo acordado.",
        "Necesitas modificar o finalizar una relación contractual.",
        "Existen desacuerdos sobre las condiciones de un contrato.",
      ],
      includedServices: [
        "Evaluación de la situación contractual.",
        "Revisión de documentos y condiciones del acuerdo.",
        "Identificación de derechos y obligaciones de las partes.",
        "Preparación o revisión de documentos contractuales.",
        "Orientación sobre alternativas legales ante incumplimientos.",
      ],
      audience: [
        "Personas que celebran acuerdos privados.",
        "Propietarios y arrendadores.",
        "Profesionales independientes.",
        "Pequeñas y medianas empresas.",
        "Personas involucradas en conflictos contractuales.",
      ],
      requirements: [
        "Identificación de las partes involucradas.",
        "Contrato o borrador existente, si lo hubiera.",
        "Documentos relacionados con el acuerdo.",
        "Comunicaciones relevantes entre las partes.",
        "Descripción de los compromisos y del conflicto, si existe.",
      ],
      procedure: [
        "Consulta inicial para conocer el acuerdo y las necesidades del cliente.",
        "Revisión de contratos y documentos disponibles.",
        "Evaluación jurídica de las obligaciones y alternativas.",
        "Preparación de documentos o estrategia correspondiente.",
        "Acompañamiento y seguimiento según el servicio contratado.",
      ],
      faqs: [
        {
          question: "¿Pueden revisar un contrato antes de firmarlo?",
          answer:
            "Sí. Se puede realizar una revisión jurídica de sus cláusulas, obligaciones, condiciones y posibles riesgos antes de formalizar el acuerdo.",
        },
        {
          question: "¿Qué sucede si una de las partes incumple el contrato?",
          answer:
            "Es necesario evaluar el contrato, las obligaciones asumidas y las circunstancias del incumplimiento para determinar las alternativas legales disponibles.",
        },
        {
          question: "¿Puedo solicitar la redacción de un contrato desde cero?",
          answer:
            "Sí. La preparación dependerá del tipo de acuerdo, las condiciones negociadas y la información proporcionada por las partes.",
        },
      ],
    },
  },
  {
    slug: "cobro-de-deudas-y-reclamaciones",
    number: "02",
    category: "Servicios civiles",
    title: "Cobro de deudas y reclamaciones de pago",
    shortDescription:
      "Asistencia jurídica para reclamar obligaciones económicas pendientes e incumplimientos de pago.",
    description:
      "Orientación y representación legal en reclamaciones relacionadas con deudas y obligaciones económicas incumplidas.",
    modes: ["appointment"],
    details: {
      introduction:
        "Cuando una persona o entidad no cumple con una obligación de pago, pueden surgir mecanismos legales para reclamar lo adeudado. Evaluamos la documentación y las circunstancias de cada caso para identificar las vías de reclamación que correspondan.",
      serviceTypes: [
        "Reclamaciones por deudas entre particulares.",
        "Cobro de obligaciones contractuales pendientes.",
        "Reclamaciones por facturas y documentos de pago.",
        "Requerimientos de cumplimiento de obligaciones económicas.",
        "Asesoría en procedimientos judiciales de cobro.",
      ],
      situations: [
        "Una persona te debe dinero y no ha realizado el pago.",
        "Un cliente mantiene facturas pendientes.",
        "Existe un préstamo que no ha sido devuelto.",
        "Una obligación económica documentada ha sido incumplida.",
        "Necesitas evaluar opciones para recuperar una deuda.",
      ],
      includedServices: [
        "Análisis de la documentación de la deuda.",
        "Evaluación de la exigibilidad de la obligación.",
        "Orientación sobre alternativas de reclamación.",
        "Preparación de comunicaciones y requerimientos legales.",
        "Representación judicial cuando corresponda y sea contratada.",
      ],
      audience: [
        "Personas acreedoras.",
        "Profesionales independientes.",
        "Comerciantes y empresarios.",
        "Pequeñas y medianas empresas.",
        "Personas con obligaciones de pago pendientes por reclamar.",
      ],
      requirements: [
        "Identificación del acreedor y del deudor.",
        "Contratos, pagarés, facturas o documentos relacionados.",
        "Comprobantes de transferencias o pagos parciales.",
        "Comunicaciones sobre la deuda.",
        "Información sobre fechas, montos y vencimientos.",
      ],
      procedure: [
        "Consulta inicial para conocer el origen y las condiciones de la deuda.",
        "Revisión de documentos y pruebas disponibles.",
        "Evaluación de las alternativas de reclamación.",
        "Gestión de la reclamación por la vía que corresponda.",
        "Seguimiento del procedimiento o negociación, según el caso.",
      ],
      faqs: [
        {
          question: "¿Puedo reclamar una deuda si no existe un contrato escrito?",
          answer:
            "La posibilidad de reclamar dependerá de los hechos y de los medios de prueba disponibles. Es importante evaluar las comunicaciones, comprobantes y demás evidencias.",
        },
        {
          question: "¿Se puede reclamar una deuda por vía judicial?",
          answer:
            "Sí, cuando se cumplen las condiciones legales y procesales correspondientes. La vía adecuada dependerá de la naturaleza y documentación de la obligación.",
        },
        {
          question: "¿Qué documentos debo presentar?",
          answer:
            "Es conveniente aportar contratos, reconocimientos de deuda, facturas, comprobantes de pago y cualquier comunicación relacionada con la obligación.",
        },
      ],
    },
  },
  {
    slug: "responsabilidad-civil-y-danos",
    number: "03",
    category: "Servicios civiles",
    title: "Responsabilidad civil y daños y perjuicios",
    shortDescription:
      "Asesoría en reclamaciones por daños materiales, perjuicios y responsabilidad civil.",
    description:
      "Asistencia jurídica para evaluar situaciones en las que una acción u omisión puede generar responsabilidad por daños y perjuicios.",
    modes: ["appointment"],
    details: {
      introduction:
        "La responsabilidad civil puede surgir cuando una conducta genera un daño jurídicamente relevante a otra persona. Analizamos las circunstancias, las pruebas y los posibles fundamentos de una reclamación para determinar las alternativas disponibles.",
      serviceTypes: [
        "Reclamaciones por daños materiales.",
        "Reclamaciones por perjuicios derivados de incumplimientos.",
        "Evaluación de responsabilidad civil contractual.",
        "Evaluación de responsabilidad civil extracontractual.",
        "Asesoría en reclamaciones e indemnizaciones.",
      ],
      situations: [
        "Has sufrido daños materiales por la conducta de otra persona.",
        "Un incumplimiento contractual te ha ocasionado perjuicios.",
        "Necesitas evaluar si existe fundamento para reclamar una indemnización.",
        "Te han presentado una reclamación por daños y perjuicios.",
        "Existen desacuerdos sobre la responsabilidad por un daño.",
      ],
      includedServices: [
        "Evaluación de los hechos y circunstancias.",
        "Análisis de posibles fundamentos de responsabilidad.",
        "Revisión de pruebas y documentos.",
        "Orientación sobre posibles reclamaciones indemnizatorias.",
        "Asistencia en negociaciones o procedimientos legales.",
      ],
      audience: [
        "Personas que han sufrido daños o perjuicios.",
        "Personas que reciben reclamaciones de responsabilidad.",
        "Propietarios y titulares de bienes.",
        "Profesionales y empresas.",
        "Personas involucradas en controversias indemnizatorias.",
      ],
      requirements: [
        "Identificación de las personas involucradas.",
        "Descripción detallada de los hechos.",
        "Fotografías, informes u otras pruebas disponibles.",
        "Documentos que acrediten los daños o gastos.",
        "Contratos, comunicaciones o informes relacionados, si existen.",
      ],
      procedure: [
        "Consulta inicial para conocer los hechos.",
        "Revisión de las pruebas y documentación.",
        "Evaluación jurídica de la posible responsabilidad.",
        "Determinación de alternativas de reclamación o defensa.",
        "Acompañamiento en las gestiones correspondientes.",
      ],
      faqs: [
        {
          question: "¿Qué necesito para reclamar daños y perjuicios?",
          answer:
            "Es necesario evaluar los hechos, el daño alegado, su relación con la conducta atribuida y las pruebas disponibles. Los requisitos dependen de la naturaleza del caso.",
        },
        {
          question: "¿Todos los daños generan derecho a una indemnización?",
          answer:
            "No necesariamente. La procedencia de una indemnización depende de los presupuestos legales de responsabilidad y de las circunstancias que puedan demostrarse.",
        },
        {
          question: "¿Puedo recibir asesoría si me reclaman daños?",
          answer:
            "Sí. Es posible revisar la reclamación, sus fundamentos y las pruebas para evaluar las alternativas de defensa.",
        },
      ],
    },
  },
  {
    slug: "propiedad-y-conflictos-sobre-bienes",
    number: "04",
    category: "Servicios civiles",
    title: "Derechos de propiedad y conflictos sobre bienes",
    shortDescription:
      "Orientación legal sobre derechos de propiedad, posesión y controversias relacionadas con bienes.",
    description:
      "Asesoría jurídica para proteger derechos e intereses relacionados con bienes y resolver controversias sobre propiedad y posesión.",
    modes: ["appointment"],
    details: {
      introduction:
        "Los conflictos relacionados con la propiedad y la posesión de bienes pueden requerir un análisis de títulos, documentos y circunstancias particulares. Ofrecemos orientación para evaluar los derechos involucrados y las vías legales disponibles.",
      serviceTypes: [
        "Asesoría sobre derechos de propiedad.",
        "Evaluación de conflictos relacionados con la posesión.",
        "Revisión de documentos y títulos de propiedad.",
        "Orientación sobre controversias entre copropietarios.",
        "Asesoría en reclamaciones relacionadas con bienes.",
      ],
      situations: [
        "Existen desacuerdos sobre quién tiene derechos sobre un bien.",
        "Tienes un conflicto con otra persona por la posesión de un inmueble.",
        "Necesitas revisar documentos relacionados con una propiedad.",
        "Existe una controversia entre copropietarios.",
        "Necesitas conocer las alternativas legales para proteger tus derechos.",
      ],
      includedServices: [
        "Análisis de la situación jurídica del bien.",
        "Revisión de títulos y documentos disponibles.",
        "Evaluación de derechos e intereses involucrados.",
        "Orientación sobre posibles acciones legales.",
        "Asistencia en negociaciones o procedimientos correspondientes.",
      ],
      audience: [
        "Propietarios de bienes muebles o inmuebles.",
        "Copropietarios.",
        "Personas que alegan derechos de posesión.",
        "Personas involucradas en disputas patrimoniales.",
        "Personas que necesitan evaluar documentación de propiedad.",
      ],
      requirements: [
        "Documentos de identidad de las personas involucradas.",
        "Título, certificado o documento relacionado con el bien.",
        "Contratos o acuerdos sobre la propiedad o posesión.",
        "Comprobantes y antecedentes relevantes.",
        "Descripción de la controversia existente.",
      ],
      procedure: [
        "Consulta inicial para identificar el bien y el conflicto.",
        "Revisión de los documentos disponibles.",
        "Evaluación de los derechos y circunstancias jurídicas.",
        "Identificación de alternativas de solución.",
        "Acompañamiento en las gestiones legales pertinentes.",
      ],
      faqs: [
        {
          question: "¿Pueden revisar documentos de propiedad?",
          answer:
            "Sí. Se pueden examinar los documentos aportados para evaluar su contenido y las cuestiones jurídicas relacionadas con el bien.",
        },
        {
          question: "¿Qué puedo hacer si otra persona ocupa un bien que considero mío?",
          answer:
            "Es necesario estudiar los títulos, antecedentes de posesión y circunstancias del caso para identificar la vía legal que corresponda.",
        },
        {
          question: "¿Pueden asesorar en conflictos entre copropietarios?",
          answer:
            "Sí. Se pueden evaluar los derechos de cada parte y las alternativas legales o negociadas para abordar la controversia.",
        },
      ],
    },
  },
  {
    slug: "arrendamientos-y-desahucios",
    number: "05",
    category: "Servicios civiles",
    title: "Arrendamientos y desahucios",
    shortDescription:
      "Asesoría en contratos de alquiler, incumplimientos contractuales y procedimientos de desalojo.",
    description:
      "Acompañamiento jurídico en relaciones de arrendamiento, conflictos entre propietarios e inquilinos y procedimientos legalmente aplicables.",
    modes: ["appointment"],
    details: {
      introduction:
        "Las relaciones de arrendamiento generan derechos y obligaciones tanto para propietarios como para inquilinos. Brindamos orientación sobre contratos de alquiler, incumplimientos y mecanismos legales para resolver controversias.",
      serviceTypes: [
        "Redacción y revisión de contratos de arrendamiento.",
        "Asesoría sobre derechos y obligaciones de propietarios e inquilinos.",
        "Reclamaciones por alquileres pendientes.",
        "Orientación sobre terminación de contratos.",
        "Asesoría en procedimientos de desalojo y desahucio.",
      ],
      situations: [
        "Necesitas preparar o revisar un contrato de alquiler.",
        "Un inquilino mantiene pagos pendientes.",
        "El propietario incumple las condiciones del contrato.",
        "Necesitas terminar una relación de arrendamiento.",
        "Existe un conflicto relacionado con la ocupación o entrega del inmueble.",
      ],
      includedServices: [
        "Revisión de contratos y condiciones de alquiler.",
        "Evaluación de derechos y obligaciones de las partes.",
        "Preparación de comunicaciones y requerimientos.",
        "Orientación sobre procedimientos legalmente aplicables.",
        "Asistencia en negociaciones y representación cuando corresponda.",
      ],
      audience: [
        "Propietarios de inmuebles.",
        "Arrendadores.",
        "Inquilinos y arrendatarios.",
        "Administradores de propiedades.",
        "Personas involucradas en controversias de alquiler.",
      ],
      requirements: [
        "Contrato de arrendamiento, si existe.",
        "Identificación de las partes.",
        "Comprobantes de pagos y depósitos.",
        "Comunicaciones entre propietario e inquilino.",
        "Documentos relacionados con el inmueble y el conflicto.",
      ],
      procedure: [
        "Consulta inicial para conocer la relación de arrendamiento.",
        "Revisión del contrato y documentos disponibles.",
        "Evaluación de los derechos y obligaciones de las partes.",
        "Identificación de mecanismos de solución o procedimientos aplicables.",
        "Acompañamiento durante las gestiones correspondientes.",
      ],
      faqs: [
        {
          question: "¿Pueden preparar un contrato de alquiler?",
          answer:
            "Sí. Se pueden preparar o revisar contratos atendiendo a las condiciones acordadas y las disposiciones legales aplicables.",
        },
        {
          question: "¿Qué puedo hacer si el inquilino no paga el alquiler?",
          answer:
            "La situación debe evaluarse según el contrato, los pagos pendientes y las circunstancias del caso para determinar las vías de reclamación disponibles.",
        },
        {
          question: "¿El propietario puede desalojar directamente al inquilino?",
          answer:
            "Los procedimientos de desalojo deben realizarse conforme a las disposiciones legales y procesales aplicables. No se deben sustituir los procedimientos legales por acciones arbitrarias.",
        },
      ],
    },
  },
  {
    slug: "litigios-y-representacion-civil",
    number: "06",
    category: "Servicios civiles",
    title: "Litigios y representación en materia civil",
    shortDescription:
      "Representación y asistencia jurídica en controversias y procedimientos judiciales civiles.",
    description:
      "Asistencia legal durante la evaluación, preparación y tramitación de controversias sometidas a la jurisdicción civil.",
    modes: ["appointment"],
    details: {
      introduction:
        "Cuando una controversia civil no puede resolverse mediante un acuerdo, puede ser necesario acudir a los mecanismos judiciales correspondientes. Ofrecemos asistencia jurídica para evaluar el caso, preparar la estrategia y acompañar al cliente durante el procedimiento.",
      serviceTypes: [
        "Evaluación de controversias civiles.",
        "Preparación de demandas y actuaciones procesales.",
        "Representación en procedimientos civiles.",
        "Asistencia en defensas y contestaciones.",
        "Seguimiento de procesos judiciales.",
      ],
      situations: [
        "Necesitas iniciar una reclamación ante los tribunales.",
        "Has recibido una demanda o notificación judicial.",
        "Existe un conflicto civil que no ha podido resolverse mediante negociación.",
        "Necesitas asistencia para preparar una defensa.",
        "Requieres seguimiento y orientación sobre un procedimiento en curso.",
      ],
      includedServices: [
        "Estudio inicial del conflicto.",
        "Revisión de documentos y medios de prueba.",
        "Evaluación de alternativas procesales.",
        "Preparación de actuaciones y documentos legales.",
        "Representación y seguimiento según el alcance de la contratación.",
      ],
      audience: [
        "Personas involucradas en controversias civiles.",
        "Demandantes y demandados.",
        "Propietarios y acreedores.",
        "Profesionales y empresas.",
        "Personas que requieren asistencia en procesos civiles.",
      ],
      requirements: [
        "Documento de identidad.",
        "Documentos relacionados con el conflicto.",
        "Demandas, notificaciones o actuaciones judiciales, si existen.",
        "Contratos, comprobantes y medios de prueba.",
        "Fechas relevantes y antecedentes del procedimiento.",
      ],
      procedure: [
        "Consulta inicial y exposición de los hechos.",
        "Estudio de documentos y antecedentes.",
        "Evaluación de la viabilidad y alternativas legales.",
        "Preparación de la estrategia y actuaciones correspondientes.",
        "Representación y seguimiento del procedimiento contratado.",
      ],
      faqs: [
        {
          question: "¿Pueden representarme en un proceso civil?",
          answer:
            "Sí, previa evaluación del asunto y aceptación del servicio profesional correspondiente.",
        },
        {
          question: "¿Qué debo hacer si recibo una demanda?",
          answer:
            "Es importante revisar la notificación y sus plazos cuanto antes. Debes presentar los documentos recibidos para evaluar las actuaciones procesales necesarias.",
        },
        {
          question: "¿Todos los conflictos civiles deben llegar a los tribunales?",
          answer:
            "No. Dependiendo del caso, pueden existir alternativas de negociación o acuerdos. La conveniencia de cada opción debe evaluarse jurídicamente.",
        },
      ],
    },
  },
];

export function getCivilService(slug: string) {
  return civilServices.find((service) => service.slug === slug);
}
