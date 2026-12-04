
export type ServiceMode = "online" | "appointment";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceFormOption {
  label: string;
  value: string;
}

export interface ServiceFormField {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "tel"
    | "textarea"
    | "select"
    | "radio"
    | "checkbox"
    | "date"
    | "number";
  required: boolean;
  placeholder?: string;
  options?: ServiceFormOption[];
  conditional?: {
    field: string;
    value: string;
  };
}

export interface CorporateServiceDetails {
  introduction: string;
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: ServiceFAQ[];
  onlineFormFields: ServiceFormField[];
}

export interface CorporateService {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  modes: ServiceMode[];
  details?: CorporateServiceDetails;
}

export const corporateServices: CorporateService[] = [
  // 01. CONSTITUCIÓN DE SOCIEDADES
  {
    slug: "constitucion-sociedades",
    number: "01",
    title: "Constitución de sociedades comerciales",
    shortDescription:
      "Asistencia jurídica para establecer formalmente una sociedad comercial.",
    description:
      "Orientación y acompañamiento jurídico durante las etapas de constitución de una sociedad comercial, desde la evaluación de su estructura hasta la preparación y gestión de la documentación correspondiente.",
    modes: ["online", "appointment"],
    details: {
      introduction:
        "La constitución de una sociedad comercial es el proceso mediante el cual se establece formalmente una entidad empresarial conforme al marco jurídico aplicable. Ofrecemos asistencia jurídica para orientar a emprendedores, inversionistas y empresarios durante las distintas etapas de constitución, ayudándoles a evaluar la estructura societaria y preparar la documentación correspondiente.",
      situations: [
        "Cuando deseas formalizar un nuevo negocio.",
        "Cuando iniciarás una empresa con uno o varios socios.",
        "Cuando necesitas organizar jurídicamente una actividad comercial.",
        "Cuando buscas establecer una estructura societaria para un proyecto de inversión.",
        "Cuando necesitas orientación sobre qué tipo de sociedad podría resultar adecuado para tu actividad.",
      ],
      includedServices: [
        "Consulta inicial sobre el proyecto empresarial.",
        "Orientación sobre los tipos de sociedades comerciales.",
        "Evaluación de la estructura societaria propuesta.",
        "Preparación o revisión de documentos constitutivos.",
        "Asistencia con estatutos y documentación societaria.",
        "Orientación y acompañamiento en gestiones de registro.",
        "Información sobre obligaciones iniciales vinculadas a la formalización.",
      ],
      audience: [
        "Emprendedores.",
        "Empresarios.",
        "Inversionistas.",
        "Socios fundadores.",
        "Personas que desean establecer una sociedad comercial.",
      ],
      requirements: [
        "Nombre propuesto para la sociedad.",
        "Actividad económica principal.",
        "Datos generales de los socios o titulares.",
        "Estructura de participación propuesta.",
        "Domicilio previsto de la sociedad.",
        "Información sobre la administración de la empresa.",
      ],
      procedure: [
        "Envío de la solicitud inicial.",
        "Revisión de la información proporcionada.",
        "Orientación sobre la estructura societaria.",
        "Comunicación de requisitos, alcance y honorarios.",
        "Preparación de documentación y gestiones acordadas.",
        "Entrega de documentación y orientación posterior.",
      ],
      faqs: [
        {
          question: "¿Puedo constituir una sociedad sin tener socios adicionales?",
          answer:
            "Existen figuras societarias que pueden permitir una estructura unipersonal, dependiendo de las condiciones legales aplicables. Nuestro equipo podrá orientarte sobre las alternativas disponibles.",
        },
        {
          question: "¿Necesito tener definido el nombre de mi empresa?",
          answer:
            "Puedes proporcionar un nombre propuesto. Su disponibilidad y los trámites correspondientes deberán verificarse.",
        },
        {
          question: "¿Cuánto tarda el procedimiento?",
          answer:
            "El plazo depende del tipo de sociedad, de la documentación y de los organismos involucrados. Se comunicará una estimación después de revisar el caso.",
        },
      ],
      onlineFormFields: [
        {
          name: "proposed_company_name",
          label: "Nombre propuesto de la sociedad",
          type: "text",
          required: true,
          placeholder: "Nombre propuesto",
        },
        {
          name: "company_type",
          label: "Tipo de sociedad",
          type: "select",
          required: true,
          options: [
            { label: "SRL", value: "SRL" },
            { label: "SAS", value: "SAS" },
            { label: "SA", value: "SA" },
            { label: "EIRL", value: "EIRL" },
            { label: "Necesito orientación", value: "unsure" },
          ],
        },
        {
          name: "partners_count",
          label: "Cantidad estimada de socios o titulares",
          type: "select",
          required: true,
          options: [
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3 a 5", value: "3-5" },
            { label: "6 o más", value: "6+" },
            { label: "Por definir", value: "undecided" },
          ],
        },
        {
          name: "business_activity",
          label: "Actividad comercial principal",
          type: "textarea",
          required: true,
          placeholder: "Describe a qué se dedicará la empresa",
        },
        {
          name: "operating_province",
          label: "Provincia donde operará principalmente",
          type: "text",
          required: true,
          placeholder: "Provincia",
        },
        {
          name: "additional_details",
          label: "Información adicional",
          type: "textarea",
          required: false,
          placeholder: "Cuéntanos qué necesitas",
        },
      ],
    },
  },

  // 02. MODIFICACIÓN DE ESTATUTOS
  {
    slug: "modificacion-estatutos",
    number: "02",
    title: "Modificación de estatutos",
    shortDescription:
      "Actualización de la estructura y las disposiciones de tu sociedad.",
    description:
      "Asistencia jurídica para evaluar, preparar y gestionar modificaciones estatutarias relacionadas con la organización, administración y funcionamiento de una sociedad comercial.",
    modes: ["online", "appointment"],
    details: {
      introduction:
        "Las sociedades comerciales pueden necesitar actualizar sus estatutos para adaptarse a cambios en su estructura, actividad, administración o necesidades empresariales. Ofrecemos acompañamiento jurídico para evaluar las modificaciones necesarias y orientar su preparación y gestión.",
      situations: [
        "Cuando la sociedad necesita cambiar su denominación.",
        "Cuando se requiere modificar el objeto social para incorporar nuevas actividades.",
        "Cuando existen cambios en el capital social o en la distribución de participaciones.",
        "Cuando se necesita actualizar la estructura de administración o gerencia.",
        "Cuando los socios desean modificar disposiciones sobre el funcionamiento de la sociedad.",
        "Cuando se necesita adaptar los estatutos a nuevas necesidades empresariales.",
      ],
      includedServices: [
        "Evaluación inicial de los estatutos vigentes.",
        "Identificación de las disposiciones que requieren modificación.",
        "Orientación sobre las alternativas jurídicas disponibles.",
        "Preparación y revisión de documentación societaria.",
        "Asistencia en la formalización de las modificaciones.",
        "Orientación sobre las gestiones registrales que correspondan.",
      ],
      audience: [
        "Sociedades de responsabilidad limitada (SRL).",
        "Sociedades anónimas simplificadas (SAS).",
        "Sociedades anónimas (SA).",
        "Empresas que necesitan actualizar su estructura societaria.",
        "Socios y representantes autorizados.",
      ],
      requirements: [
        "Nombre legal y datos de identificación de la sociedad.",
        "Estatutos sociales vigentes, si están disponibles.",
        "Descripción de las modificaciones solicitadas.",
        "Información sobre los socios y representantes involucrados.",
        "Actas o decisiones societarias relacionadas, si existen.",
        "Documentación adicional que permita evaluar los cambios.",
      ],
      procedure: [
        "Recepción de la solicitud y revisión de la información inicial.",
        "Evaluación de los estatutos actuales y de los cambios solicitados.",
        "Definición de las modificaciones y documentación necesaria.",
        "Preparación y revisión de los documentos correspondientes.",
        "Orientación sobre formalización y gestiones posteriores.",
      ],
      faqs: [
        {
          question: "¿Puedo modificar varios artículos de los estatutos al mismo tiempo?",
          answer:
            "Sí. Es posible evaluar varias modificaciones dentro de una misma gestión, dependiendo de su naturaleza y de los requisitos aplicables.",
        },
        {
          question: "¿Necesito tener los estatutos originales?",
          answer:
            "Es recomendable disponer de una copia de los estatutos vigentes para evaluar correctamente las disposiciones que necesitan modificarse.",
        },
        {
          question: "¿Todos los socios deben estar de acuerdo?",
          answer:
            "La aprobación dependerá del tipo de modificación, de las disposiciones estatutarias y de las reglas legales aplicables a la sociedad.",
        },
        {
          question: "¿La modificación debe registrarse?",
          answer:
            "Dependiendo de los cambios realizados, puede ser necesario formalizar decisiones societarias y realizar gestiones ante las entidades correspondientes.",
        },
      ],
      onlineFormFields: [],
    },
  },

  // 03. REGISTRO Y ACTUALIZACIÓN SOCIETARIA
  {
    slug: "registro-actualizacion-societaria",
    number: "03",
    title: "Registro y actualización de información societaria",
    shortDescription:
      "Gestión y actualización de información legal y registral empresarial.",
    description:
      "Asistencia jurídica para identificar actualizaciones societarias, revisar documentación y acompañar a las empresas en las gestiones correspondientes ante las entidades competentes.",
    modes: ["online", "appointment"],
    details: {
      introduction:
        "La información societaria de una empresa debe mantenerse actualizada para reflejar sus cambios organizativos, administrativos y registrales. Este servicio ofrece orientación y asistencia en la revisión documental y en las gestiones necesarias para actualizar la información de la sociedad ante las instituciones correspondientes.",
      situations: [
        "Cuando han cambiado los representantes o administradores de la sociedad.",
        "Cuando se necesita actualizar información de los socios.",
        "Cuando existen cambios en el domicilio social.",
        "Cuando se requiere actualizar documentos o registros empresariales.",
        "Cuando la empresa necesita revisar su situación registral.",
        "Cuando se detectan inconsistencias en la documentación societaria.",
      ],
      includedServices: [
        "Revisión de la información societaria disponible.",
        "Identificación de datos que requieren actualización.",
        "Evaluación de documentos y antecedentes registrales.",
        "Preparación o revisión de documentación de soporte.",
        "Orientación sobre trámites ante las entidades competentes.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Sociedades comerciales constituidas.",
        "Empresas en proceso de actualización documental.",
        "Administradores y representantes legales.",
        "Socios y accionistas.",
      ],
      requirements: [
        "Nombre y datos de identificación de la sociedad.",
        "Registro mercantil o documentación societaria disponible.",
        "Descripción de los cambios que deben actualizarse.",
        "Documentos que acrediten las modificaciones, si existen.",
        "Datos del representante que solicita el servicio.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Revisión de los documentos societarios disponibles.",
        "Identificación de las actualizaciones necesarias.",
        "Comunicación de requisitos, alcance y honorarios.",
        "Preparación y gestión de la documentación acordada.",
        "Orientación sobre el resultado y las obligaciones posteriores.",
      ],
      faqs: [
        {
          question: "¿Puedo actualizar varios datos de la sociedad en una misma gestión?",
          answer:
            "Es posible evaluar varias actualizaciones conjuntamente. La viabilidad dependerá de la naturaleza de los cambios y de los requisitos de cada trámite.",
        },
        {
          question: "¿Necesito presentar el registro mercantil?",
          answer:
            "Es recomendable disponer del registro mercantil y de los documentos societarios disponibles para realizar una evaluación inicial.",
        },
        {
          question: "¿Este servicio incluye todas las gestiones registrales?",
          answer:
            "El alcance se determina después de revisar los cambios solicitados y los trámites que correspondan.",
        },
      ],
      onlineFormFields: [
        {
          name: "company_name",
          label: "Nombre de la sociedad",
          type: "text",
          required: true,
          placeholder: "Nombre legal de la empresa",
        },
        {
          name: "update_type",
          label: "¿Qué información necesitas actualizar?",
          type: "select",
          required: true,
          options: [
            { label: "Representantes o administradores", value: "representatives" },
            { label: "Socios o accionistas", value: "partners" },
            { label: "Domicilio social", value: "address" },
            { label: "Documentación registral", value: "records" },
            { label: "Varias actualizaciones", value: "multiple" },
            { label: "Otro", value: "other" },
          ],
        },
        {
          name: "update_description",
          label: "Describe los cambios que necesitas realizar",
          type: "textarea",
          required: true,
          placeholder: "Explica brevemente tu situación",
        },
      ],
    },
  },

  // 04. CONTRATOS COMERCIALES
  {
    slug: "contratos-comerciales",
    number: "04",
    title: "Contratos comerciales",
    shortDescription:
      "Elaboración y revisión jurídica de acuerdos comerciales.",
    description:
      "Asistencia jurídica en la elaboración, revisión y evaluación de contratos comerciales, considerando las obligaciones, responsabilidades, condiciones y necesidades de las partes involucradas.",
    modes: ["online", "appointment"],
    details: {
      introduction:
        "Los contratos comerciales permiten establecer las condiciones bajo las cuales empresas, proveedores, clientes y otros participantes desarrollan sus relaciones económicas. Ofrecemos asistencia jurídica para elaborar, revisar y evaluar acuerdos, procurando que sus disposiciones reflejen con claridad los derechos y obligaciones de las partes.",
      situations: [
        "Cuando necesitas formalizar una relación con un proveedor.",
        "Cuando deseas establecer condiciones comerciales con un cliente.",
        "Cuando necesitas revisar un contrato antes de firmarlo.",
        "Cuando deseas modificar o renovar un acuerdo existente.",
        "Cuando necesitas establecer obligaciones, garantías o mecanismos de cumplimiento.",
        "Cuando buscas reducir riesgos contractuales en una operación comercial.",
      ],
      includedServices: [
        "Consulta sobre la operación comercial.",
        "Revisión de contratos y documentos existentes.",
        "Identificación de riesgos y obligaciones contractuales.",
        "Elaboración de propuestas contractuales.",
        "Revisión de cláusulas y condiciones comerciales.",
        "Orientación sobre modificaciones y formalización.",
      ],
      audience: [
        "Empresas y sociedades comerciales.",
        "Emprendedores y comerciantes.",
        "Proveedores y distribuidores.",
        "Prestadores de servicios.",
        "Personas que participan en operaciones comerciales.",
      ],
      requirements: [
        "Descripción de la operación comercial.",
        "Datos de las partes involucradas.",
        "Borrador del contrato, si existe.",
        "Condiciones comerciales acordadas o propuestas.",
        "Objetivos y necesidades que debe cubrir el contrato.",
      ],
      procedure: [
        "Recepción de la solicitud y descripción de la operación.",
        "Revisión de los documentos disponibles.",
        "Identificación de necesidades y riesgos.",
        "Definición del alcance del trabajo jurídico.",
        "Elaboración o revisión del contrato.",
        "Entrega del documento y orientación sobre su formalización.",
      ],
      faqs: [
        {
          question: "¿Pueden revisar un contrato que ya está elaborado?",
          answer:
            "Sí. Podemos evaluar un borrador o contrato existente e identificar aspectos que requieran aclaración, revisión o modificación.",
        },
        {
          question: "¿Pueden elaborar un contrato desde cero?",
          answer:
            "Sí. La elaboración dependerá de la información sobre la operación, las partes y las condiciones que se desean establecer.",
        },
        {
          question: "¿Pueden revisar contratos entre empresas de distintos países?",
          answer:
            "La posibilidad de prestar asistencia dependerá de las jurisdicciones involucradas y del alcance jurídico requerido. Esto se evaluará durante la consulta.",
        },
      ],
      onlineFormFields: [
        {
          name: "contract_type",
          label: "Tipo de contrato",
          type: "select",
          required: true,
          options: [
            { label: "Prestación de servicios", value: "services" },
            { label: "Distribución o suministro", value: "distribution" },
            { label: "Compraventa comercial", value: "sale" },
            { label: "Confidencialidad", value: "confidentiality" },
            { label: "Alianza comercial", value: "partnership" },
            { label: "Otro", value: "other" },
          ],
        },
        {
          name: "contract_request",
          label: "¿Qué necesitas?",
          type: "select",
          required: true,
          options: [
            { label: "Elaborar un contrato", value: "draft" },
            { label: "Revisar un contrato", value: "review" },
            { label: "Modificar un contrato", value: "modify" },
            { label: "Orientación jurídica", value: "consultation" },
          ],
        },
        {
          name: "contract_description",
          label: "Descripción de la operación",
          type: "textarea",
          required: true,
          placeholder: "Describe el acuerdo comercial",
        },
      ],
    },
  },

  // 05. GOBIERNO CORPORATIVO
  {
    slug: "gobierno-corporativo",
    number: "05",
    title: "Gobierno corporativo",
    shortDescription:
      "Organización jurídica de la dirección y administración empresarial.",
    description:
      "Orientación jurídica para revisar y fortalecer las estructuras de administración, supervisión y toma de decisiones de una empresa.",
    modes: ["appointment"],
    details: {
      introduction:
        "El gobierno corporativo comprende las reglas, estructuras y prácticas mediante las cuales una sociedad es dirigida, administrada y supervisada. Este servicio busca orientar a las empresas en la revisión de sus mecanismos internos de decisión, distribución de responsabilidades y organización institucional.",
      situations: [
        "Cuando la empresa necesita definir mejor sus órganos de administración.",
        "Cuando existen dificultades en los procesos de toma de decisiones.",
        "Cuando se busca establecer reglas internas de funcionamiento.",
        "Cuando se necesita organizar las responsabilidades de administradores y directivos.",
        "Cuando la empresa está creciendo y requiere estructuras de supervisión.",
        "Cuando se desea revisar las prácticas de gobierno corporativo existentes.",
      ],
      includedServices: [
        "Evaluación de la estructura de gobierno de la sociedad.",
        "Revisión de disposiciones estatutarias relacionadas con la administración.",
        "Orientación sobre funciones y responsabilidades de los órganos societarios.",
        "Asistencia en la elaboración o revisión de reglamentos internos.",
        "Orientación sobre mecanismos de supervisión y toma de decisiones.",
        "Recomendaciones para fortalecer la organización corporativa.",
      ],
      audience: [
        "Sociedades comerciales.",
        "Empresas familiares.",
        "Empresas en crecimiento.",
        "Consejos de administración y órganos directivos.",
        "Socios y accionistas.",
      ],
      requirements: [
        "Documentos constitutivos y estatutos disponibles.",
        "Descripción de la estructura administrativa actual.",
        "Información sobre los órganos de dirección existentes.",
        "Identificación de las necesidades de organización.",
        "Reglamentos o políticas internas, si existen.",
      ],
      procedure: [
        "Consulta inicial sobre la organización empresarial.",
        "Revisión de la estructura y documentación disponible.",
        "Identificación de oportunidades de mejora.",
        "Presentación de alternativas jurídicas y organizativas.",
        "Definición del alcance de la asistencia.",
        "Acompañamiento en la implementación de las medidas acordadas.",
      ],
      faqs: [
        {
          question: "¿Este servicio es solamente para grandes empresas?",
          answer:
            "No. La organización corporativa puede ser relevante para empresas de diferentes tamaños, dependiendo de su estructura y necesidades.",
        },
        {
          question: "¿Pueden revisar las reglas internas de una empresa familiar?",
          answer:
            "Sí. Se puede evaluar la organización societaria y los mecanismos internos de decisión, atendiendo a la estructura de la empresa.",
        },
        {
          question: "¿El servicio incluye la creación de reglamentos internos?",
          answer:
            "La elaboración o revisión de documentos internos puede formar parte del servicio, según las necesidades identificadas y el alcance acordado.",
        },
      ],
      onlineFormFields: [],
    },
  },

  // 06. ACUERDOS ENTRE SOCIOS
  {
    slug: "acuerdos-entre-socios",
    number: "06",
    title: "Acuerdos entre socios",
    shortDescription:
      "Regulación de derechos, responsabilidades y relaciones entre socios.",
    description:
      "Asistencia jurídica para elaborar, revisar y modificar acuerdos entre socios, atendiendo a la estructura de la sociedad y a los intereses de las partes involucradas.",
    modes: ["online", "appointment"],
    details: {
      introduction:
        "Los acuerdos entre socios permiten establecer reglas adicionales para organizar sus relaciones, definir compromisos y regular determinadas decisiones empresariales. Ofrecemos asistencia jurídica para evaluar, elaborar y revisar estos acuerdos de acuerdo con las características de cada sociedad y los objetivos de sus participantes.",
      situations: [
        "Cuando varios socios desean establecer reglas claras de colaboración.",
        "Cuando se necesita regular la entrada o salida de socios.",
        "Cuando existen diferencias sobre la administración de la empresa.",
        "Cuando se desean establecer reglas para transferir participaciones.",
        "Cuando se necesita regular compromisos económicos o de gestión.",
        "Cuando los socios buscan prevenir conflictos futuros.",
      ],
      includedServices: [
        "Evaluación de la estructura y relación entre los socios.",
        "Identificación de los temas que deben regularse.",
        "Orientación sobre derechos y obligaciones de los participantes.",
        "Elaboración o revisión de acuerdos entre socios.",
        "Revisión de mecanismos de resolución de diferencias.",
        "Orientación sobre la relación entre el acuerdo y los estatutos sociales.",
      ],
      audience: [
        "Socios fundadores.",
        "Accionistas de sociedades comerciales.",
        "Empresas familiares.",
        "Emprendedores que desarrollan proyectos en conjunto.",
        "Sociedades que contemplan incorporar nuevos socios.",
      ],
      requirements: [
        "Datos de identificación de la sociedad.",
        "Información general de los socios involucrados.",
        "Descripción de la estructura de participación.",
        "Objetivos del acuerdo.",
        "Documentos societarios disponibles.",
        "Borrador del acuerdo, si existe.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Evaluación de la estructura societaria y de las necesidades.",
        "Identificación de los asuntos que deben regularse.",
        "Definición de las condiciones del trabajo jurídico.",
        "Elaboración o revisión del acuerdo.",
        "Entrega y orientación sobre su formalización.",
      ],
      faqs: [
        {
          question: "¿Un acuerdo entre socios es lo mismo que los estatutos?",
          answer:
            "No necesariamente. Son instrumentos distintos y su relación jurídica debe evaluarse según su contenido y las normas aplicables.",
        },
        {
          question: "¿Se pueden establecer reglas para la salida de un socio?",
          answer:
            "Sí. Es posible evaluar mecanismos y condiciones para regular la salida o transferencia de participaciones, dentro del marco jurídico aplicable.",
        },
        {
          question: "¿Pueden revisar un acuerdo que ya firmamos?",
          answer:
            "Sí. Se puede revisar el documento para evaluar su contenido, alcance y posibles necesidades de actualización.",
        },
      ],
      onlineFormFields: [
        {
          name: "company_name",
          label: "Nombre de la sociedad o proyecto",
          type: "text",
          required: true,
          placeholder: "Nombre de la empresa",
        },
        {
          name: "partners_count",
          label: "Cantidad de socios involucrados",
          type: "select",
          required: true,
          options: [
            { label: "2 socios", value: "2" },
            { label: "3 a 5 socios", value: "3-5" },
            { label: "Más de 5 socios", value: "5+" },
          ],
        },
        {
          name: "agreement_subject",
          label: "¿Qué deseas regular?",
          type: "select",
          required: true,
          options: [
            { label: "Derechos y obligaciones", value: "rights" },
            { label: "Entrada o salida de socios", value: "entry-exit" },
            { label: "Transferencia de participaciones", value: "transfer" },
            { label: "Administración y decisiones", value: "management" },
            { label: "Prevención de conflictos", value: "conflicts" },
            { label: "Otro", value: "other" },
          ],
        },
        {
          name: "agreement_description",
          label: "Describe tu situación",
          type: "textarea",
          required: true,
          placeholder: "Cuéntanos qué necesitas regular",
        },
      ],
    },
  },

  // 07. ASESORÍA PARA EMPRENDIMIENTOS
  {
    slug: "asesoria-emprendimientos",
    number: "07",
    title: "Asesoría jurídica para emprendimientos",
    shortDescription:
      "Orientación legal para desarrollar y organizar nuevos proyectos empresariales.",
    description:
      "Asesoría jurídica inicial para emprendedores que desean comprender los aspectos legales de sus proyectos y evaluar las alternativas disponibles para su desarrollo.",
    modes: ["appointment"],
    details: {
      introduction:
        "El desarrollo de un emprendimiento implica tomar decisiones que pueden tener consecuencias jurídicas desde sus primeras etapas. Ofrecemos orientación para identificar necesidades legales, evaluar alternativas de formalización y organizar los aspectos societarios y contractuales del proyecto.",
      situations: [
        "Cuando estás desarrollando una idea de negocio.",
        "Cuando deseas formalizar un emprendimiento.",
        "Cuando iniciarás un proyecto con otros participantes.",
        "Cuando necesitas orientación sobre la estructura legal del negocio.",
        "Cuando deseas revisar acuerdos con clientes o proveedores.",
        "Cuando buscas identificar riesgos jurídicos antes de iniciar operaciones.",
      ],
      includedServices: [
        "Consulta sobre el modelo y la estructura del emprendimiento.",
        "Orientación sobre alternativas de formalización.",
        "Identificación de necesidades societarias y contractuales.",
        "Orientación sobre relaciones entre socios.",
        "Evaluación inicial de riesgos jurídicos.",
        "Recomendaciones sobre próximos pasos legales.",
      ],
      audience: [
        "Emprendedores.",
        "Fundadores de startups.",
        "Pequeñas empresas.",
        "Personas con proyectos empresariales en desarrollo.",
        "Equipos que están iniciando una actividad comercial.",
      ],
      requirements: [
        "Descripción de la idea o actividad empresarial.",
        "Etapa actual del emprendimiento.",
        "Información sobre los participantes o socios.",
        "Principales necesidades o dudas jurídicas.",
        "Documentos existentes, si los hay.",
      ],
      procedure: [
        "Solicitud de una cita.",
        "Presentación del proyecto y sus necesidades.",
        "Evaluación inicial de los aspectos jurídicos.",
        "Identificación de alternativas y prioridades.",
        "Presentación del alcance de la asistencia que podría requerirse.",
      ],
      faqs: [
        {
          question: "¿Puedo solicitar asesoría si todavía no he constituido mi empresa?",
          answer:
            "Sí. La orientación inicial puede ayudar a identificar las alternativas jurídicas antes de formalizar el proyecto.",
        },
        {
          question: "¿Necesito tener un plan de negocios terminado?",
          answer:
            "No necesariamente. Es útil contar con una descripción de la idea, actividad y objetivos del emprendimiento.",
        },
        {
          question: "¿Pueden acompañarme durante el crecimiento del negocio?",
          answer:
            "Se puede evaluar la necesidad de asistencia jurídica continua o para asuntos específicos, según el desarrollo de la empresa.",
        },
      ],
      onlineFormFields: [],
    },
  },

  // 08. FUSIONES Y ADQUISICIONES
  {
    slug: "fusiones-adquisiciones-reorganizacion-empresarial",
    number: "08",
    title: "Fusiones, adquisiciones y reorganización empresarial",
    shortDescription:
      "Asistencia jurídica en operaciones de integración, adquisición y reorganización de empresas.",
    description:
      "Acompañamiento jurídico en la evaluación y estructuración de operaciones empresariales que impliquen fusiones, adquisiciones, reorganizaciones o cambios relevantes en la estructura de una sociedad.",
    modes: ["appointment"],
    details: {
      introduction:
        "Las operaciones de fusión, adquisición y reorganización empresarial pueden transformar la estructura, propiedad y funcionamiento de una empresa. Nuestro servicio contempla la evaluación jurídica inicial de la operación, la revisión de documentación y la asistencia en la preparación y formalización de los acuerdos y actuaciones que correspondan.",
      situations: [
        "Cuando una empresa desea adquirir otra sociedad o parte de sus activos.",
        "Cuando dos o más empresas consideran integrarse mediante una fusión.",
        "Cuando se contempla una reorganización de sociedades dentro de un grupo empresarial.",
        "Cuando los socios desean transferir participaciones como parte de una operación.",
        "Cuando se necesita evaluar las implicaciones societarias de una adquisición.",
        "Cuando se requiere estructurar jurídicamente una operación empresarial.",
      ],
      includedServices: [
        "Consulta inicial sobre los objetivos de la operación.",
        "Evaluación de la estructura societaria involucrada.",
        "Revisión jurídica de documentación disponible.",
        "Identificación preliminar de aspectos y riesgos societarios.",
        "Asistencia en la preparación y revisión de acuerdos.",
        "Orientación sobre decisiones y formalidades societarias.",
        "Acompañamiento jurídico en las etapas acordadas de la operación.",
      ],
      audience: [
        "Sociedades comerciales.",
        "Grupos empresariales.",
        "Inversionistas.",
        "Accionistas y socios.",
        "Empresas que contemplan una operación de integración o adquisición.",
      ],
      requirements: [
        "Identificación de las empresas involucradas.",
        "Descripción de la operación propuesta.",
        "Objetivos comerciales de la operación.",
        "Documentos societarios disponibles.",
        "Información preliminar sobre las participaciones o activos involucrados.",
        "Acuerdos o propuestas existentes, si los hay.",
      ],
      procedure: [
        "Solicitud de una consulta inicial.",
        "Presentación de la operación y sus objetivos.",
        "Revisión preliminar de la información disponible.",
        "Identificación del alcance jurídico y documental.",
        "Propuesta de asistencia y definición de etapas.",
        "Desarrollo de las actuaciones jurídicas acordadas.",
      ],
      faqs: [
        {
          question: "¿Pueden asesorar antes de que las empresas acuerden la operación?",
          answer:
            "Sí. Una evaluación jurídica preliminar puede ayudar a identificar aspectos societarios y documentales que deben considerarse antes de avanzar.",
        },
        {
          question: "¿Este servicio incluye la revisión de documentos de la empresa que se desea adquirir?",
          answer:
            "Puede incluir revisión jurídica de la documentación que se acuerde evaluar. El alcance y profundidad de la revisión deberán definirse según la operación.",
        },
        {
          question: "¿Atienden operaciones entre empresas de diferentes países?",
          answer:
            "La viabilidad y el alcance de la asistencia dependerán de las jurisdicciones involucradas y de las cuestiones legales que requiera la operación.",
        },
      ],
      onlineFormFields: [],
    },
  },

  // 09. DISOLUCIÓN Y LIQUIDACIÓN
  {
    slug: "disolucion-liquidacion-sociedades",
    number: "09",
    title: "Disolución y liquidación de sociedades",
    shortDescription:
      "Orientación jurídica para el cierre formal y la liquidación de sociedades comerciales.",
    description:
      "Asistencia jurídica en la evaluación, preparación y gestión de los procedimientos societarios relacionados con la disolución y liquidación de una empresa.",
    modes: ["appointment"],
    details: {
      introduction:
        "El cierre formal de una sociedad comercial requiere evaluar su situación jurídica y atender las decisiones, documentos y actuaciones que correspondan para su disolución y liquidación. Ofrecemos orientación jurídica durante este proceso, tomando en consideración la estructura de la sociedad y las circunstancias particulares de su situación.",
      situations: [
        "Cuando los socios han decidido finalizar las operaciones de la sociedad.",
        "Cuando la empresa ha dejado de desarrollar su actividad comercial.",
        "Cuando se necesita evaluar las alternativas legales para cerrar una sociedad.",
        "Cuando existen activos o pasivos pendientes de liquidación.",
        "Cuando se requiere formalizar decisiones societarias de disolución.",
        "Cuando se necesita orientación sobre las actuaciones posteriores al cierre.",
      ],
      includedServices: [
        "Evaluación inicial de la situación societaria.",
        "Orientación sobre las alternativas jurídicas disponibles.",
        "Revisión de estatutos y documentación societaria.",
        "Asistencia en la preparación de decisiones y documentos de disolución.",
        "Orientación sobre el proceso de liquidación.",
        "Asistencia en las formalidades registrales que correspondan.",
        "Orientación sobre actuaciones posteriores, según el alcance acordado.",
      ],
      audience: [
        "Sociedades comerciales.",
        "Socios y accionistas.",
        "Administradores y representantes legales.",
        "Empresas que han decidido cesar sus operaciones.",
      ],
      requirements: [
        "Nombre y datos de identificación de la sociedad.",
        "Estatutos y documentos constitutivos disponibles.",
        "Registro mercantil o información registral disponible.",
        "Información sobre socios y representantes.",
        "Descripción de la situación actual de la empresa.",
        "Información general sobre activos, pasivos y obligaciones pendientes, si está disponible.",
      ],
      procedure: [
        "Solicitud de consulta inicial.",
        "Revisión de la situación y documentación societaria.",
        "Identificación de las actuaciones jurídicas necesarias.",
        "Comunicación del alcance, requisitos y honorarios.",
        "Preparación de documentos y actuaciones acordadas.",
        "Orientación sobre formalidades y obligaciones posteriores.",
      ],
      faqs: [
        {
          question: "¿Disolver una sociedad significa que deja de existir inmediatamente?",
          answer:
            "La disolución y la liquidación son etapas jurídicamente diferenciadas. El procedimiento y sus efectos deben evaluarse conforme al tipo de sociedad y las normas aplicables.",
        },
        {
          question: "¿Puedo cerrar una sociedad que tiene obligaciones pendientes?",
          answer:
            "La existencia de obligaciones pendientes es un aspecto importante que debe evaluarse antes de determinar las actuaciones correspondientes.",
        },
        {
          question: "¿Necesitan participar todos los socios?",
          answer:
            "Las decisiones y mayorías requeridas dependen del tipo societario, de los estatutos y de las disposiciones legales aplicables.",
        },
      ],
      onlineFormFields: [],
    },
  },

  // 10. REPRESENTACIÓN LEGAL
  {
    slug: "representacion-legal-sociedades-accionistas",
    number: "10",
    title: "Representación legal de sociedades y accionistas",
    shortDescription:
      "Asistencia jurídica y representación en asuntos societarios y corporativos.",
    description:
      "Asistencia jurídica a sociedades, socios y accionistas en asuntos corporativos, actuaciones societarias y gestiones relacionadas con el ejercicio de sus derechos e intereses.",
    modes: ["appointment"],
    details: {
      introduction:
        "Las sociedades, sus administradores y sus accionistas pueden necesitar asistencia jurídica para gestionar asuntos corporativos, ejercer derechos y participar en actuaciones societarias. Este servicio comprende la evaluación de la situación y la posible representación jurídica dentro del alcance que se acuerde con el cliente.",
      situations: [
        "Cuando una sociedad necesita asistencia jurídica en asuntos corporativos.",
        "Cuando un accionista requiere orientación sobre el ejercicio de sus derechos.",
        "Cuando se necesita asistencia en reuniones y decisiones societarias.",
        "Cuando existen diferencias relacionadas con la administración de la sociedad.",
        "Cuando se requiere preparar comunicaciones o actuaciones formales.",
        "Cuando una empresa necesita representación jurídica en un asunto societario específico.",
      ],
      includedServices: [
        "Evaluación inicial del asunto corporativo.",
        "Orientación sobre derechos y obligaciones societarias.",
        "Revisión de estatutos, actas y documentación relacionada.",
        "Preparación de comunicaciones y documentos jurídicos.",
        "Asistencia en actuaciones societarias acordadas.",
        "Representación jurídica cuando sea procedente y expresamente contratada.",
        "Orientación sobre alternativas para abordar controversias corporativas.",
      ],
      audience: [
        "Sociedades comerciales.",
        "Socios y accionistas.",
        "Administradores y representantes legales.",
        "Inversionistas.",
        "Empresas que necesitan asistencia en asuntos societarios.",
      ],
      requirements: [
        "Identificación de la sociedad o de la persona solicitante.",
        "Descripción del asunto para el que se requiere asistencia.",
        "Documentos societarios relacionados.",
        "Información sobre la posición o interés del solicitante.",
        "Actas, comunicaciones o antecedentes disponibles.",
        "Documentación que permita acreditar facultades de representación, cuando corresponda.",
      ],
      procedure: [
        "Solicitud de una consulta.",
        "Identificación del asunto y de las partes involucradas.",
        "Revisión inicial de los antecedentes disponibles.",
        "Evaluación de alternativas y alcance de la representación.",
        "Comunicación de requisitos y honorarios.",
        "Formalización del servicio y desarrollo de las actuaciones acordadas.",
      ],
      faqs: [
        {
          question: "¿Pueden representar tanto a sociedades como a accionistas?",
          answer:
            "La posibilidad de asumir la representación dependerá de la naturaleza del asunto, de las facultades correspondientes y de la evaluación de posibles conflictos de intereses.",
        },
        {
          question: "¿Puedo solicitar orientación si existe un conflicto entre socios?",
          answer:
            "Sí. Se puede evaluar la situación y orientar sobre las alternativas jurídicas disponibles. La representación dependerá del análisis del caso.",
        },
        {
          question: "¿La consulta inicial implica que el despacho asumirá mi representación?",
          answer:
            "No. La consulta permite evaluar el asunto. Cualquier representación requerirá definir y aceptar expresamente el alcance del servicio.",
        },
      ],
      onlineFormFields: [],
    },
  },
];

export function getCorporateService(slug: string) {
  return corporateServices.find((service) => service.slug === slug);
}
