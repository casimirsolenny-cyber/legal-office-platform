
export interface DocumentLegalizationFAQ {
  question: string;
  answer: string;
}

export interface DocumentLegalizationDetails {
  introduction: string;
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: DocumentLegalizationFAQ[];
}

export interface DocumentLegalizationService {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  details: DocumentLegalizationDetails;
}

export const documentLegalizationServices: DocumentLegalizationService[] = [
  // 01. DOCUMENTOS NOTARIALES
  {
    slug: "legalizacion-documentos-notariales",
    number: "01",
    title: "Legalización de documentos notariales",
    shortDescription:
      "Asistencia en la formalización y legalización de documentos notariales.",
    description:
      "Orientación jurídica para revisar y gestionar las formalidades necesarias para la utilización y presentación de documentos notariales.",
    details: {
      introduction:
        "Los documentos notariales pueden requerir determinadas formalidades para acreditar su autenticidad y permitir su presentación ante instituciones o autoridades. Este servicio comprende la evaluación de los documentos y la orientación sobre los procedimientos de certificación y legalización que correspondan.",
      situations: [
        "Cuando necesitas presentar un acto notarial ante una institución.",
        "Cuando un documento notarial será utilizado fuera del país.",
        "Cuando necesitas verificar las formalidades de un acto notarial.",
        "Cuando una autoridad solicita certificación adicional de un documento.",
        "Cuando necesitas preparar documentación notarial para un trámite administrativo o jurídico.",
      ],
      includedServices: [
        "Revisión inicial del documento notarial.",
        "Evaluación de las formalidades requeridas.",
        "Orientación sobre certificaciones y legalizaciones.",
        "Asistencia en la preparación documental.",
        "Orientación sobre las autoridades competentes.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Personas físicas.",
        "Empresas y sociedades comerciales.",
        "Representantes legales.",
        "Personas que necesitan utilizar documentos notariales en el extranjero.",
      ],
      requirements: [
        "Documento notarial que se desea legalizar.",
        "Identificación del solicitante.",
        "Finalidad de utilización del documento.",
        "País o institución donde será presentado.",
        "Requisitos adicionales comunicados por la entidad destinataria, si existen.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Revisión del documento y su finalidad.",
        "Identificación de las formalidades necesarias.",
        "Comunicación de requisitos y honorarios.",
        "Gestión de las actuaciones acordadas.",
        "Orientación sobre la presentación del documento.",
      ],
      faqs: [
        {
          question: "¿Todos los documentos notariales necesitan legalización?",
          answer:
            "No necesariamente. Las formalidades dependen del tipo de documento, de su finalidad y de la institución o país donde será presentado.",
        },
        {
          question: "¿Puedo utilizar un documento notarial dominicano en otro país?",
          answer:
            "Puede ser posible, pero deben verificarse los requisitos del país de destino y el procedimiento de autenticación que corresponda.",
        },
        {
          question: "¿Necesito presentar el documento original?",
          answer:
            "Dependerá del procedimiento aplicable y de los requisitos de la autoridad competente.",
        },
      ],
    },
  },

  // 02. APOSTILLA
  {
    slug: "apostilla-de-documentos",
    number: "02",
    title: "Apostilla de documentos",
    shortDescription:
      "Orientación y asistencia para la apostilla de documentos destinados al extranjero.",
    description:
      "Asistencia en la revisión documental y orientación sobre el procedimiento de apostilla para documentos que serán utilizados en países donde resulte aplicable este mecanismo.",
    details: {
      introduction:
        "La apostilla es un mecanismo de autenticación internacional que permite certificar el origen de determinados documentos públicos para su utilización en otros Estados vinculados al Convenio de la Apostilla. Ofrecemos orientación para identificar si el documento puede acogerse a este procedimiento y cuáles formalidades deben cumplirse.",
      situations: [
        "Cuando necesitas presentar documentos dominicanos en un país extranjero.",
        "Cuando una universidad extranjera solicita documentos apostillados.",
        "Cuando necesitas utilizar certificados oficiales fuera del país.",
        "Cuando una autoridad extranjera solicita apostilla de un documento público.",
        "Cuando necesitas verificar si el país de destino acepta documentos apostillados.",
      ],
      includedServices: [
        "Evaluación inicial del documento.",
        "Orientación sobre la aplicabilidad de la apostilla.",
        "Identificación de certificaciones previas necesarias.",
        "Revisión de requisitos documentales.",
        "Orientación sobre el procedimiento ante la autoridad competente.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Estudiantes y profesionales.",
        "Personas que emigran o trasladan su residencia.",
        "Empresas y representantes legales.",
        "Personas que realizan trámites internacionales.",
        "Instituciones que necesitan presentar documentos en el extranjero.",
      ],
      requirements: [
        "Documento que se desea apostillar.",
        "Identificación del solicitante.",
        "País donde se utilizará el documento.",
        "Institución destinataria.",
        "Información sobre requisitos adicionales, si existen.",
      ],
      procedure: [
        "Solicitud de evaluación.",
        "Identificación del tipo de documento.",
        "Verificación del país de destino y del mecanismo aplicable.",
        "Revisión de certificaciones previas necesarias.",
        "Orientación o gestión del procedimiento acordado.",
        "Verificación de la documentación resultante.",
      ],
      faqs: [
        {
          question: "¿La apostilla sirve para cualquier país?",
          answer:
            "No. Su utilización depende de que el país de destino esté vinculado al Convenio de la Apostilla y de que se cumplan sus condiciones de aplicación.",
        },
        {
          question: "¿Todos los documentos pueden apostillarse?",
          answer:
            "No. El mecanismo se aplica a determinadas categorías de documentos públicos. Es necesario evaluar la naturaleza del documento.",
        },
        {
          question: "¿La apostilla certifica el contenido del documento?",
          answer:
            "No. Su función es autenticar el origen del documento público, como la firma, la calidad en que actuó el firmante y, cuando corresponda, el sello.",
        },
      ],
    },
  },

  // 03. LEGALIZACIÓN CONSULAR
  {
    slug: "legalizacion-consular-documentos",
    number: "03",
    title: "Legalización consular de documentos",
    shortDescription:
      "Asistencia para documentos que requieren formalidades consulares internacionales.",
    description:
      "Orientación jurídica y documental para identificar y gestionar las formalidades consulares que pueden exigirse para utilizar documentos en determinadas jurisdicciones extranjeras.",
    details: {
      introduction:
        "Cuando un documento debe utilizarse en un país donde no resulta aplicable el procedimiento de apostilla, puede ser necesario cumplir una cadena de autenticaciones y legalizaciones ante autoridades competentes y representaciones consulares. Este servicio ofrece orientación sobre los pasos que correspondan según el documento y el país de destino.",
      situations: [
        "Cuando el país de destino no utiliza el sistema de apostilla.",
        "Cuando una autoridad extranjera solicita legalización consular.",
        "Cuando se requiere presentar documentos comerciales en otro país.",
        "Cuando una institución exige autenticaciones sucesivas.",
        "Cuando necesitas conocer los pasos previos a una gestión consular.",
      ],
      includedServices: [
        "Evaluación del documento y país de destino.",
        "Identificación de la cadena de autenticaciones requerida.",
        "Orientación sobre autoridades competentes.",
        "Revisión de requisitos consulares.",
        "Asistencia en la preparación documental.",
        "Acompañamiento en las gestiones previamente acordadas.",
      ],
      audience: [
        "Personas físicas.",
        "Empresas y sociedades comerciales.",
        "Instituciones educativas.",
        "Profesionales.",
        "Personas que realizan trámites internacionales.",
      ],
      requirements: [
        "Documento que será presentado en el extranjero.",
        "País de destino.",
        "Identificación del solicitante.",
        "Institución o autoridad destinataria.",
        "Instrucciones o requisitos consulares disponibles.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Evaluación del documento y país de destino.",
        "Identificación de las autoridades y formalidades aplicables.",
        "Comunicación de requisitos y costos.",
        "Gestión de las actuaciones acordadas.",
        "Orientación para la presentación del documento.",
      ],
      faqs: [
        {
          question: "¿Cuándo necesito legalización consular en lugar de apostilla?",
          answer:
            "Puede ser necesaria cuando el país de destino no está vinculado al Convenio de la Apostilla o cuando existen requisitos específicos que deben verificarse.",
        },
        {
          question: "¿Debo acudir personalmente al consulado?",
          answer:
            "Dependerá de las reglas de la representación consular y del tipo de documento. Esto se verificará antes de iniciar el procedimiento.",
        },
        {
          question: "¿El procedimiento es igual para todos los países?",
          answer:
            "No. Las formalidades varían según el país de destino, el documento y las autoridades involucradas.",
        },
      ],
    },
  },

  // 04. CERTIFICACIÓN Y AUTENTICACIÓN
  {
    slug: "certificacion-autenticacion-documentos",
    number: "04",
    title: "Certificación y autenticación de documentos",
    shortDescription:
      "Orientación sobre la verificación de autenticidad y certificación documental.",
    description:
      "Asistencia en la evaluación de documentos que requieren certificación, autenticación de firmas o verificación de formalidades para su presentación ante terceros.",
    details: {
      introduction:
        "La certificación y autenticación documental comprenden diferentes procedimientos destinados a verificar determinados aspectos de un documento, una firma o una copia. Orientamos sobre el mecanismo que corresponde según la naturaleza del documento y la finalidad para la cual será utilizado.",
      situations: [
        "Cuando una institución solicita una copia certificada.",
        "Cuando necesitas verificar la autenticidad de una firma.",
        "Cuando debes presentar documentos ante una autoridad.",
        "Cuando necesitas certificar documentación empresarial.",
        "Cuando se requieren formalidades adicionales para utilizar una copia documental.",
      ],
      includedServices: [
        "Evaluación de la documentación.",
        "Identificación del tipo de certificación necesaria.",
        "Orientación sobre autenticación de firmas.",
        "Asistencia en la preparación de copias y documentos.",
        "Orientación sobre las autoridades competentes.",
        "Revisión de requisitos de presentación.",
      ],
      audience: [
        "Personas físicas.",
        "Empresas y sociedades comerciales.",
        "Representantes legales.",
        "Profesionales.",
        "Instituciones y organizaciones.",
      ],
      requirements: [
        "Documento original o copia disponible.",
        "Identificación del solicitante.",
        "Finalidad de la certificación.",
        "Institución que solicita el documento.",
        "Requisitos específicos comunicados por la entidad destinataria.",
      ],
      procedure: [
        "Recepción del documento.",
        "Identificación de la certificación requerida.",
        "Verificación de las formalidades aplicables.",
        "Comunicación de requisitos y honorarios.",
        "Gestión de las actuaciones acordadas.",
        "Orientación sobre el uso del documento.",
      ],
      faqs: [
        {
          question: "¿Una copia certificada tiene el mismo valor que el original?",
          answer:
            "Su valor y aceptación dependen del procedimiento de certificación y de las reglas de la institución que recibe el documento.",
        },
        {
          question: "¿Pueden autenticar cualquier firma?",
          answer:
            "La autenticación debe realizarse mediante el procedimiento y ante la autoridad competente según la naturaleza del documento.",
        },
        {
          question: "¿La certificación y la apostilla son lo mismo?",
          answer:
            "No. Son mecanismos distintos y cumplen funciones diferentes. La apostilla puede requerir que previamente se cumplan determinadas formalidades de autenticación.",
        },
      ],
    },
  },

  // 05. DOCUMENTOS ACADÉMICOS
  {
    slug: "legalizacion-documentos-academicos",
    number: "05",
    title: "Legalización de documentos académicos",
    shortDescription:
      "Asistencia documental para títulos, certificaciones y expedientes académicos.",
    description:
      "Orientación sobre los procedimientos de certificación y legalización de documentos académicos destinados a estudios, homologaciones o trámites profesionales.",
    details: {
      introduction:
        "Los documentos académicos pueden requerir certificaciones y formalidades adicionales para ser aceptados por universidades, centros educativos, organismos de homologación o instituciones extranjeras. Ofrecemos orientación para identificar los requisitos correspondientes según el documento y la institución destinataria.",
      situations: [
        "Cuando una universidad extranjera solicita documentos académicos legalizados.",
        "Cuando necesitas presentar un título en otro país.",
        "Cuando vas a realizar un proceso de homologación.",
        "Cuando necesitas presentar certificaciones de estudios.",
        "Cuando una institución solicita documentos académicos autenticados.",
      ],
      includedServices: [
        "Evaluación de títulos y certificaciones académicas.",
        "Orientación sobre validaciones institucionales previas.",
        "Identificación de formalidades de legalización.",
        "Orientación sobre apostilla o legalización consular.",
        "Revisión de requisitos de la institución destinataria.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Estudiantes.",
        "Graduados universitarios.",
        "Profesionales.",
        "Personas que solicitan admisión en instituciones extranjeras.",
        "Personas que realizan procesos de homologación.",
      ],
      requirements: [
        "Título, certificado o documento académico.",
        "Identificación del solicitante.",
        "Nombre de la institución educativa emisora.",
        "País y universidad o institución de destino.",
        "Requisitos documentales de la institución destinataria.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Identificación del documento y finalidad académica.",
        "Evaluación de los requisitos institucionales.",
        "Determinación de las formalidades aplicables.",
        "Orientación o gestión de las actuaciones acordadas.",
        "Verificación de los documentos preparados.",
      ],
      faqs: [
        {
          question: "¿Puedo legalizar un título universitario para estudiar fuera del país?",
          answer:
            "Se puede evaluar el título y los requisitos de la institución de destino para identificar las certificaciones y legalizaciones que correspondan.",
        },
        {
          question: "¿La legalización garantiza que una universidad extranjera acepte mi título?",
          answer:
            "No. La legalización acredita determinadas formalidades documentales, pero la admisión y homologación dependen de los criterios de la institución o autoridad competente.",
        },
        {
          question: "¿También pueden orientarme con certificaciones de notas?",
          answer:
            "Sí. Se pueden evaluar certificados de notas y otros documentos académicos, según los requisitos del trámite.",
        },
      ],
    },
  },

  // 06. DOCUMENTOS COMERCIALES Y SOCIETARIOS
  {
    slug: "legalizacion-documentos-comerciales-societarios",
    number: "06",
    title: "Legalización de documentos comerciales y societarios",
    shortDescription:
      "Asistencia para formalizar documentación empresarial y societaria.",
    description:
      "Orientación y asistencia documental para la certificación y legalización de documentos relacionados con sociedades comerciales, representación empresarial y operaciones mercantiles.",
    details: {
      introduction:
        "Las empresas pueden necesitar presentar documentos societarios y comerciales ante instituciones, entidades financieras, autoridades o contrapartes extranjeras. Este servicio comprende la revisión de la documentación y la orientación sobre las formalidades necesarias para su presentación y utilización.",
      situations: [
        "Cuando una sociedad debe presentar documentos corporativos en el extranjero.",
        "Cuando se requieren actas o certificaciones societarias formalizadas.",
        "Cuando una empresa participa en operaciones internacionales.",
        "Cuando una entidad financiera solicita documentos empresariales certificados.",
        "Cuando se necesitan documentos de representación para una operación comercial.",
      ],
      includedServices: [
        "Revisión de documentos societarios.",
        "Orientación sobre certificación de actas y documentos empresariales.",
        "Evaluación de formalidades notariales y registrales.",
        "Orientación sobre apostilla o legalización consular.",
        "Asistencia en la preparación de documentación.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Sociedades comerciales.",
        "Empresas nacionales e internacionales.",
        "Representantes legales.",
        "Socios y accionistas.",
        "Departamentos administrativos y jurídicos.",
      ],
      requirements: [
        "Documento societario o comercial.",
        "Identificación de la empresa.",
        "Datos del representante solicitante.",
        "País o institución donde se utilizará el documento.",
        "Finalidad de la presentación.",
      ],
      procedure: [
        "Solicitud de evaluación documental.",
        "Revisión de la documentación empresarial.",
        "Identificación de formalidades requeridas.",
        "Comunicación de requisitos y alcance.",
        "Preparación o gestión de los documentos acordados.",
        "Orientación sobre la presentación final.",
      ],
      faqs: [
        {
          question: "¿Pueden ayudarme a formalizar actas de una sociedad?",
          answer:
            "Sí. Podemos evaluar el documento y orientar sobre las formalidades que correspondan según su naturaleza y finalidad.",
        },
        {
          question: "¿Pueden prepararse documentos empresariales para utilizarlos en otro país?",
          answer:
            "Sí. Se puede evaluar el país de destino y determinar qué formalidades podrían ser necesarias.",
        },
        {
          question: "¿Este servicio sustituye la constitución o actualización de una sociedad?",
          answer:
            "No. Se enfoca en la formalización documental. Los cambios societarios que correspondan deberán gestionarse mediante los procedimientos aplicables.",
        },
      ],
    },
  },

  // 07. DOCUMENTOS PARA USO EN EL EXTRANJERO
  {
    slug: "documentos-para-uso-en-el-extranjero",
    number: "07",
    title: "Documentos para uso en el extranjero",
    shortDescription:
      "Orientación integral sobre formalidades documentales para trámites internacionales.",
    description:
      "Asistencia para identificar los requisitos de autenticación, certificación, apostilla o legalización necesarios para presentar documentos dominicanos fuera del país.",
    details: {
      introduction:
        "La utilización de documentos dominicanos en el extranjero puede requerir diferentes formalidades según el país de destino, la naturaleza del documento y la institución que lo recibirá. Este servicio permite evaluar el trámite de manera integral e identificar la ruta documental adecuada.",
      situations: [
        "Cuando debes presentar documentos personales en otro país.",
        "Cuando necesitas utilizar documentos empresariales internacionalmente.",
        "Cuando una institución extranjera solicita documentos formalizados.",
        "Cuando necesitas presentar documentación para trámites migratorios.",
        "Cuando debes cumplir requisitos documentales para operaciones internacionales.",
      ],
      includedServices: [
        "Evaluación del conjunto de documentos.",
        "Identificación del país y entidad destinataria.",
        "Orientación sobre apostilla o legalización consular.",
        "Identificación de certificaciones previas.",
        "Revisión de requisitos documentales.",
        "Acompañamiento en las gestiones acordadas.",
      ],
      audience: [
        "Personas que realizan trámites internacionales.",
        "Estudiantes y profesionales.",
        "Empresas y empresarios.",
        "Familias que necesitan formalizar documentos.",
        "Personas que trasladan su residencia al extranjero.",
      ],
      requirements: [
        "Documentos que se utilizarán en el extranjero.",
        "País de destino.",
        "Institución o autoridad destinataria.",
        "Finalidad del trámite.",
        "Requisitos o instrucciones recibidos del destinatario.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Identificación del país y finalidad del trámite.",
        "Revisión de los documentos disponibles.",
        "Determinación de las formalidades aplicables.",
        "Comunicación de requisitos y alcance.",
        "Acompañamiento en las actuaciones acordadas.",
      ],
      faqs: [
        {
          question: "¿Pueden revisar varios documentos para un mismo trámite internacional?",
          answer:
            "Sí. Es posible evaluar un conjunto de documentos y organizar las formalidades necesarias para cada uno.",
        },
        {
          question: "¿El procedimiento depende del país donde presentaré los documentos?",
          answer:
            "Sí. El país de destino y la institución destinataria son elementos fundamentales para determinar las formalidades aplicables.",
        },
        {
          question: "¿Pueden garantizar que la institución extranjera acepte mis documentos?",
          answer:
            "No. La aceptación final corresponde a la institución destinataria. El servicio busca orientar sobre los requisitos documentales identificados.",
        },
      ],
    },
  },

  // 08. TRADUCCIÓN Y FORMALIZACIÓN DOCUMENTAL
  {
    slug: "traduccion-y-formalizacion-documental",
    number: "08",
    title: "Traducción y formalización documental",
    shortDescription:
      "Orientación para coordinar traducciones y formalidades de documentos destinados a trámites oficiales.",
    description:
      "Asistencia para identificar cuándo se requiere una traducción oficial o certificada y qué formalidades adicionales pueden exigirse para presentar documentos ante instituciones nacionales o extranjeras.",
    details: {
      introduction:
        "Determinados trámites requieren que los documentos se presenten en un idioma específico y cumplan formalidades de traducción, certificación o legalización. Este servicio ofrece orientación sobre las condiciones documentales aplicables y la coordinación de los pasos necesarios, según los requisitos de la institución destinataria.",
      situations: [
        "Cuando una institución extranjera solicita documentos traducidos.",
        "Cuando necesitas presentar documentos en otro idioma ante una autoridad.",
        "Cuando un expediente requiere traducciones oficiales o certificadas.",
        "Cuando se necesita coordinar traducción y apostilla.",
        "Cuando existen requisitos específicos sobre el traductor o la certificación de una traducción.",
      ],
      includedServices: [
        "Revisión de los requisitos lingüísticos del trámite.",
        "Orientación sobre traducciones oficiales o certificadas.",
        "Identificación de formalidades adicionales.",
        "Coordinación documental según el alcance acordado.",
        "Orientación sobre la relación entre traducción y legalización.",
        "Revisión de requisitos de presentación.",
      ],
      audience: [
        "Estudiantes y profesionales.",
        "Empresas con operaciones internacionales.",
        "Personas que realizan trámites migratorios.",
        "Personas que presentan documentos ante autoridades extranjeras.",
        "Instituciones y organizaciones.",
      ],
      requirements: [
        "Documento original o copia disponible.",
        "Idioma de origen.",
        "Idioma requerido.",
        "País e institución destinataria.",
        "Instrucciones sobre traducción y certificación, si existen.",
      ],
      procedure: [
        "Recepción de la solicitud.",
        "Revisión del documento y de los requisitos lingüísticos.",
        "Identificación del tipo de traducción requerida.",
        "Evaluación de formalidades adicionales.",
        "Coordinación de las actuaciones acordadas.",
        "Orientación sobre la presentación del documento.",
      ],
      faqs: [
        {
          question: "¿Toda traducción debe ser realizada por un traductor oficial?",
          answer:
            "No necesariamente. El requisito depende del país, de la institución destinataria y del tipo de trámite. Debe verificarse antes de realizar la traducción.",
        },
        {
          question: "¿Una traducción sustituye la apostilla del documento original?",
          answer:
            "No. La traducción y la apostilla cumplen funciones distintas. La institución destinataria puede exigir una o ambas formalidades.",
        },
        {
          question: "¿Puedo presentar una traducción realizada por cualquier persona?",
          answer:
            "Dependerá de los requisitos del trámite. Algunas instituciones exigen traducciones realizadas o certificadas por profesionales habilitados.",
        },
      ],
    },
  },
];

export function getDocumentLegalizationService(slug: string) {
  return documentLegalizationServices.find(
    (service) => service.slug === slug
  );
}
