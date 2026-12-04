
export type FamilyServiceMode = "online" | "appointment";


export interface FamilyServiceFAQ {
  question: string;
  answer: string;
}

export interface FamilyServiceDetails {
  introduction: string;
  serviceTypes: string[];
  situations: string[];
  includedServices: string[];
  audience: string[];
  requirements: string[];
  procedure: string[];
  faqs: FamilyServiceFAQ[];
}

export interface FamilyService {
  slug: string;
  number: string;
  category: "Procesos familiares" | "Sucesiones y patrimonio familiar";
  title: string;
  shortDescription: string;
  description: string;
  modes: FamilyServiceMode[];
  details?: FamilyServiceDetails;
}


export const familyServices: FamilyService[] = [
  
{
  slug: "divorcios",
  number: "01",
  category: "Procesos familiares",
  title: "Divorcios",
  shortDescription:
    "Asistencia jurídica en procesos de divorcio y disolución del vínculo matrimonial.",
  description:
    "Orientación y acompañamiento jurídico durante las distintas etapas del proceso de divorcio, considerando las circunstancias personales, familiares y patrimoniales de cada caso.",
  modes: ["appointment"],

  details: {
    introduction:
      "El divorcio es el procedimiento jurídico mediante el cual se disuelve el vínculo matrimonial conforme a las disposiciones legales aplicables. Cada proceso presenta circunstancias particulares que deben evaluarse para determinar la vía correspondiente y las implicaciones familiares y patrimoniales.",

    serviceTypes: [
      "Divorcio por mutuo consentimiento: cuando ambos cónyuges están de acuerdo con la disolución del matrimonio y con las condiciones correspondientes.",
      "Divorcio por causa determinada: cuando uno de los cónyuges solicita el divorcio invocando una de las causas legalmente reconocidas.",
      "Evaluación jurídica previa: análisis de la situación matrimonial para identificar la vía de divorcio que podría corresponder."
    ],

    situations: [
      "Cuando ambos cónyuges han decidido poner fin al matrimonio de común acuerdo.",
      "Cuando uno de los cónyuges desea solicitar el divorcio por una causa legalmente reconocida.",
      "Cuando existen hijos menores de edad y deben considerarse sus necesidades y derechos.",
      "Cuando es necesario abordar cuestiones relacionadas con la guarda, visitas o pensión alimentaria.",
      "Cuando existen bienes comunes que requieren evaluación jurídica.",
      "Cuando se necesita orientación sobre las consecuencias legales de la disolución matrimonial."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias del matrimonio.",
      "Orientación sobre las modalidades y vías legales de divorcio.",
      "Revisión de la documentación necesaria.",
      "Preparación y revisión de documentos jurídicos.",
      "Asistencia y representación durante las actuaciones que correspondan.",
      "Orientación sobre las consecuencias familiares y patrimoniales del divorcio.",
      "Seguimiento del procedimiento conforme al alcance acordado."
    ],

    audience: [
      "Cónyuges que desean divorciarse de mutuo consentimiento.",
      "Personas que necesitan iniciar un procedimiento de divorcio.",
      "Personas que requieren orientación sobre las consecuencias jurídicas del divorcio.",
      "Cónyuges que tienen hijos menores de edad.",
      "Personas que necesitan evaluar cuestiones patrimoniales relacionadas con el matrimonio."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de matrimonio, si está disponible.",
      "Información general sobre la fecha y lugar de celebración del matrimonio.",
      "Documentación de identificación de los cónyuges.",
      "Actas de nacimiento de los hijos, cuando corresponda.",
      "Información sobre bienes comunes, cuando sea relevante.",
      "Documentación adicional relacionada con la situación matrimonial."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión de las circunstancias particulares del matrimonio.",
      "Identificación de la modalidad de divorcio que podría corresponder.",
      "Evaluación de los documentos y requisitos aplicables.",
      "Preparación de la documentación y actuaciones jurídicas necesarias.",
      "Acompañamiento durante el procedimiento correspondiente."
    ],

    faqs: [
      {
        question: "¿Cuáles son las principales modalidades de divorcio?",
        answer:
          "En República Dominicana existen distintas vías, entre ellas el divorcio por mutuo consentimiento y el divorcio por causa determinada. La vía aplicable depende de las circunstancias del caso."
      },
      {
        question: "¿Qué sucede si ambos cónyuges están de acuerdo?",
        answer:
          "Cuando existe acuerdo entre ambos, puede evaluarse la vía de divorcio por mutuo consentimiento y los requisitos necesarios para formalizarlo."
      },
      {
        question: "¿Puedo divorciarme si tenemos hijos menores de edad?",
        answer:
          "Sí. Sin embargo, deberán considerarse los asuntos relacionados con los derechos y necesidades de los menores, incluyendo guarda, comunicación y obligaciones alimentarias cuando corresponda."
      },
      {
        question: "¿Qué sucede con los bienes adquiridos durante el matrimonio?",
        answer:
          "Las consecuencias patrimoniales dependen del régimen matrimonial y de las circunstancias de adquisición de los bienes. Es recomendable realizar una evaluación jurídica específica."
      },
      {
        question: "¿Cuánto tiempo tarda un proceso de divorcio?",
        answer:
          "El tiempo depende de la modalidad del procedimiento, la documentación disponible, las circunstancias del caso y las actuaciones judiciales o administrativas correspondientes."
      },
      {
        question: "¿Necesito una consulta antes de iniciar el proceso?",
        answer:
          "Sí. Una evaluación inicial permite conocer las circunstancias del caso, identificar la vía que podría corresponder y determinar la documentación necesaria."
      }
    ]
  }
},

  
{
  slug: "guarda-y-cuidado-de-menores",
  number: "02",
  category: "Procesos familiares",
  title: "Guarda y cuidado de menores",
  shortDescription:
    "Asesoría y acompañamiento jurídico en asuntos relacionados con la guarda y el cuidado personal de menores.",
  description:
    "Asistencia jurídica en procedimientos relacionados con la guarda y el cuidado personal de niños, niñas y adolescentes, considerando sus derechos, necesidades y el interés superior del menor.",
  modes: ["appointment"],

  details: {
    introduction:
      "La guarda y el cuidado de menores comprenden las responsabilidades relacionadas con su protección, atención y desarrollo. Cuando existen desacuerdos familiares, separaciones o cambios en las circunstancias de los progenitores, puede ser necesario establecer o revisar las condiciones legales de cuidado. Cada situación requiere una evaluación individual que priorice el interés superior del menor.",

    serviceTypes: [
      "Establecimiento de guarda: orientación jurídica para determinar quién asumirá el cuidado personal del menor.",
      "Modificación de guarda: evaluación de solicitudes para revisar las condiciones de cuidado previamente establecidas.",
      "Acuerdos de guarda: asistencia en la preparación y revisión de acuerdos entre los progenitores.",
      "Evaluación de situaciones familiares: análisis jurídico de circunstancias que puedan afectar el bienestar del menor."
    ],

    situations: [
      "Cuando los progenitores se separan y necesitan establecer quién tendrá el cuidado personal de sus hijos.",
      "Cuando existen desacuerdos sobre las responsabilidades de cuidado.",
      "Cuando las condiciones familiares han cambiado y es necesario revisar la guarda establecida.",
      "Cuando uno de los progenitores considera que las condiciones actuales no responden al bienestar del menor.",
      "Cuando se necesita formalizar un acuerdo sobre el cuidado de los hijos.",
      "Cuando existen decisiones judiciales o acuerdos anteriores que requieren revisión."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias familiares.",
      "Orientación sobre los derechos y responsabilidades de los progenitores.",
      "Análisis de las alternativas jurídicas disponibles.",
      "Revisión de acuerdos y decisiones anteriores sobre guarda.",
      "Preparación y revisión de documentación jurídica.",
      "Asistencia y representación en los procedimientos correspondientes.",
      "Orientación sobre las medidas relacionadas con la protección y el bienestar del menor."
    ],

    audience: [
      "Madres y padres que necesitan establecer acuerdos de guarda.",
      "Progenitores que desean solicitar una modificación de las condiciones de cuidado.",
      "Personas que participan legalmente en la protección y cuidado de un menor.",
      "Familias que necesitan resolver desacuerdos sobre responsabilidades parentales."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de nacimiento del menor o menores involucrados.",
      "Información general sobre los progenitores.",
      "Descripción de las circunstancias familiares actuales.",
      "Acuerdos o decisiones judiciales anteriores, si existen.",
      "Documentación relacionada con la situación que motiva la solicitud, cuando corresponda."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Análisis de las circunstancias familiares y de las necesidades del menor.",
      "Revisión de los acuerdos o decisiones anteriores, si existen.",
      "Identificación de las alternativas y vías jurídicas aplicables.",
      "Preparación de la documentación necesaria.",
      "Acompañamiento durante las actuaciones legales correspondientes."
    ],

    faqs: [
      {
        question: "¿Qué significa tener la guarda de un menor?",
        answer:
          "Se refiere a las responsabilidades relacionadas con el cuidado personal y la atención del menor, conforme a las disposiciones legales y decisiones aplicables."
      },
      {
        question: "¿La guarda puede modificarse después de haber sido establecida?",
        answer:
          "Puede solicitarse una revisión cuando existen circunstancias que justifican evaluar un cambio. La procedencia dependerá de las condiciones del caso y de las disposiciones legales aplicables."
      },
      {
        question: "¿La guarda significa que el otro progenitor pierde sus derechos?",
        answer:
          "No necesariamente. La guarda y las responsabilidades parentales son cuestiones distintas. Deben evaluarse los derechos y deberes de ambos progenitores conforme al caso."
      },
      {
        question: "¿Se toma en cuenta la opinión del menor?",
        answer:
          "La opinión del menor puede ser considerada de acuerdo con su edad, madurez y las disposiciones legales aplicables, siempre atendiendo a su interés superior."
      },
      {
        question: "¿Qué sucede si los progenitores no llegan a un acuerdo?",
        answer:
          "Cuando no existe acuerdo, puede ser necesario acudir a las vías legales correspondientes para que la situación sea evaluada por la autoridad competente."
      },
      {
        question: "¿Puedo solicitar una evaluación antes de iniciar un procedimiento?",
        answer:
          "Sí. Una consulta inicial permite analizar las circunstancias familiares, revisar la documentación disponible y conocer las alternativas jurídicas."
      }
    ]
  }
},

  
{
  slug: "regimen-de-visitas",
  number: "03",
  category: "Procesos familiares",
  title: "Régimen de visitas y comunicación",
  shortDescription:
    "Asesoría jurídica para establecer, modificar y dar seguimiento a acuerdos de visitas y comunicación familiar.",
  description:
    "Orientación y acompañamiento jurídico en asuntos relacionados con el contacto, las visitas y la comunicación entre niños, niñas y adolescentes y sus familiares, considerando sus derechos y el interés superior del menor.",
  modes: ["appointment"],

  details: {
    introduction:
      "El régimen de visitas y comunicación permite organizar las condiciones en que los niños, niñas y adolescentes mantienen contacto con sus progenitores u otros familiares, según corresponda legalmente. Cuando existen separaciones, desacuerdos o cambios en las circunstancias familiares, puede ser necesario establecer, revisar o solicitar el cumplimiento de las condiciones de visitas. Cada situación requiere una evaluación individual que priorice la seguridad, estabilidad y bienestar del menor.",

    serviceTypes: [
      "Establecimiento de régimen de visitas: orientación para definir las condiciones de contacto y comunicación familiar.",
      "Modificación del régimen de visitas: evaluación de solicitudes para actualizar acuerdos o decisiones existentes.",
      "Acuerdos de visitas y comunicación: asistencia en la preparación y revisión de acuerdos entre los progenitores.",
      "Incumplimiento del régimen de visitas: orientación sobre las alternativas jurídicas cuando no se respetan las condiciones establecidas.",
      "Visitas supervisadas: evaluación jurídica de situaciones en las que podrían requerirse condiciones especiales de contacto.",
      "Comunicación a distancia: orientación sobre acuerdos de comunicación telefónica o por medios digitales cuando las circunstancias familiares lo requieren."
    ],

    situations: [
      "Cuando los progenitores se separan y necesitan establecer un régimen de visitas.",
      "Cuando existen desacuerdos sobre los días, horarios o condiciones de contacto con el menor.",
      "Cuando uno de los progenitores desea modificar un régimen previamente establecido.",
      "Cuando las visitas acordadas o determinadas no se están cumpliendo.",
      "Cuando uno de los progenitores cambia de residencia y es necesario reorganizar la comunicación familiar.",
      "Cuando existen circunstancias que requieren evaluar condiciones especiales para las visitas.",
      "Cuando se necesita formalizar un acuerdo de visitas y comunicación."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias familiares.",
      "Orientación sobre derechos y responsabilidades relacionados con las visitas.",
      "Análisis de acuerdos y decisiones judiciales anteriores.",
      "Asistencia en la preparación y revisión de acuerdos de comunicación familiar.",
      "Evaluación de solicitudes de establecimiento o modificación de visitas.",
      "Orientación jurídica ante posibles incumplimientos.",
      "Preparación y revisión de documentación legal.",
      "Asistencia y representación en las actuaciones correspondientes.",
      "Orientación sobre alternativas que prioricen el interés superior del menor."
    ],

    audience: [
      "Madres y padres que necesitan establecer un régimen de visitas.",
      "Progenitores que desean modificar las condiciones de contacto con sus hijos.",
      "Personas que enfrentan dificultades para cumplir o ejercer un régimen de visitas.",
      "Familias que necesitan formalizar acuerdos de comunicación.",
      "Familiares que requieren orientación sobre posibles derechos de contacto, cuando corresponda legalmente."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de nacimiento del menor o menores involucrados.",
      "Información general sobre los progenitores.",
      "Descripción de la situación familiar y de las condiciones actuales de comunicación.",
      "Acuerdos de visitas anteriores, si existen.",
      "Decisiones judiciales relacionadas con la guarda o las visitas, si existen.",
      "Documentación relevante sobre las circunstancias que motivan la solicitud.",
      "Información sobre cambios de residencia u otras circunstancias importantes, cuando corresponda."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Análisis de la situación familiar y de las necesidades del menor.",
      "Revisión de acuerdos o decisiones anteriores, cuando existan.",
      "Identificación de las alternativas jurídicas aplicables.",
      "Evaluación de las condiciones de visitas o comunicación solicitadas.",
      "Preparación de acuerdos o documentación jurídica, según corresponda.",
      "Acompañamiento en las actuaciones legales necesarias.",
      "Orientación sobre el cumplimiento de las condiciones establecidas."
    ],

    faqs: [
      {
        question: "¿Qué es un régimen de visitas?",
        answer:
          "Es el conjunto de condiciones que organiza el contacto y la comunicación entre un menor y sus progenitores u otros familiares, cuando corresponda. Su establecimiento debe considerar las circunstancias particulares y el interés superior del menor."
      },
      {
        question: "¿Puedo solicitar visitas si no tengo la guarda de mi hijo?",
        answer:
          "La guarda y el régimen de visitas son cuestiones distintas. El hecho de no tener la guarda no implica necesariamente la pérdida del derecho de comunicación. Cada situación debe evaluarse conforme a las disposiciones legales aplicables."
      },
      {
        question: "¿Se puede modificar un régimen de visitas ya establecido?",
        answer:
          "Sí, puede solicitarse una revisión cuando existen circunstancias que justifican evaluar cambios. La procedencia dependerá de las condiciones del caso y de las decisiones o acuerdos vigentes."
      },
      {
        question: "¿Qué sucede si el otro progenitor impide las visitas?",
        answer:
          "Cuando existe un acuerdo o una decisión judicial sobre visitas y se presentan dificultades para su cumplimiento, pueden evaluarse las alternativas jurídicas correspondientes. Es importante revisar la documentación y las circunstancias antes de iniciar actuaciones."
      },
      {
        question: "¿Las visitas pueden ser supervisadas?",
        answer:
          "En determinadas circunstancias pueden evaluarse medidas especiales de contacto, incluidas visitas supervisadas, cuando resulten procedentes conforme a la normativa y a las decisiones de las autoridades competentes."
      },
      {
        question: "¿Se puede establecer un régimen de comunicación por videollamadas?",
        answer:
          "Las condiciones de comunicación pueden contemplar medios telefónicos o digitales cuando sean adecuados a las circunstancias familiares y compatibles con el bienestar del menor."
      },
      {
        question: "¿Qué sucede si uno de los progenitores vive en otro país?",
        answer:
          "La distancia geográfica puede requerir acuerdos específicos de comunicación y visitas. La evaluación jurídica dependerá de la residencia de las partes, las decisiones existentes y las normas aplicables."
      },
      {
        question: "¿Es necesario acudir a una cita antes de iniciar un procedimiento?",
        answer:
          "La consulta inicial permite revisar la situación familiar, identificar acuerdos o decisiones anteriores y determinar las alternativas jurídicas disponibles."
      }
    ]
  }
},

  
{
  slug: "pension-alimentaria",
  number: "04",
  category: "Procesos familiares",
  title: "Pensión alimentaria",
  shortDescription:
    "Asistencia jurídica en solicitudes, modificación y cumplimiento de obligaciones alimentarias.",
  description:
    "Orientación y acompañamiento jurídico en asuntos relacionados con la determinación, modificación y cumplimiento de las obligaciones alimentarias, considerando las necesidades de los beneficiarios y las circunstancias de las personas obligadas.",
  modes: ["appointment"],

  details: {
    introduction:
      "La pensión alimentaria constituye una obligación destinada a contribuir a la manutención y bienestar de quienes tienen derecho a recibir alimentos conforme a la legislación aplicable. Su determinación puede considerar necesidades de los beneficiarios, posibilidades económicas de las personas obligadas y otras circunstancias relevantes. El despacho ofrece orientación jurídica para evaluar cada situación y determinar las alternativas legales disponibles.",

    serviceTypes: [
      "Solicitud de pensión alimentaria: orientación y asistencia para iniciar el procedimiento correspondiente.",
      "Modificación de pensión alimentaria: evaluación de solicitudes para revisar el monto o las condiciones de una obligación previamente establecida.",
      "Cumplimiento de obligaciones alimentarias: orientación ante situaciones de incumplimiento de acuerdos o decisiones existentes.",
      "Acuerdos alimentarios: asistencia en la preparación y revisión de acuerdos relacionados con las obligaciones de manutención.",
      "Evaluación de obligaciones alimentarias: análisis de las circunstancias económicas y familiares relevantes para el caso."
    ],

    situations: [
      "Cuando se necesita solicitar una pensión alimentaria para un hijo menor de edad.",
      "Cuando existe una obligación alimentaria y no se está cumpliendo.",
      "Cuando han cambiado las necesidades del beneficiario.",
      "Cuando han cambiado las circunstancias económicas de la persona obligada.",
      "Cuando se necesita revisar un acuerdo o una decisión anterior.",
      "Cuando los progenitores desean formalizar un acuerdo sobre manutención.",
      "Cuando existen dudas sobre el alcance de las obligaciones alimentarias."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias familiares y económicas.",
      "Orientación sobre derechos y obligaciones alimentarias.",
      "Análisis de las necesidades del beneficiario.",
      "Revisión de acuerdos y decisiones anteriores.",
      "Orientación sobre la documentación económica necesaria.",
      "Preparación y revisión de documentos jurídicos.",
      "Asistencia en solicitudes de establecimiento o modificación de pensiones.",
      "Orientación ante situaciones de incumplimiento.",
      "Asistencia y representación en los procedimientos correspondientes."
    ],

    audience: [
      "Madres y padres que necesitan solicitar una pensión alimentaria.",
      "Personas responsables de menores que requieren asistencia para gestionar obligaciones alimentarias.",
      "Personas beneficiarias que necesitan orientación sobre el cumplimiento de una pensión.",
      "Personas obligadas al pago que necesitan evaluar una modificación.",
      "Progenitores que desean formalizar acuerdos de manutención."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de nacimiento del beneficiario, cuando corresponda.",
      "Información general sobre la persona obligada al pago.",
      "Descripción de las necesidades del beneficiario.",
      "Información disponible sobre ingresos y gastos relevantes.",
      "Comprobantes de gastos relacionados con alimentación, educación, salud y otras necesidades, cuando correspondan.",
      "Acuerdos o decisiones judiciales anteriores, si existen.",
      "Comprobantes de pagos o documentación relacionada con posibles incumplimientos, cuando corresponda."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Análisis de las circunstancias familiares y económicas.",
      "Identificación de la obligación alimentaria y de las personas involucradas.",
      "Revisión de la documentación disponible.",
      "Evaluación de las alternativas jurídicas aplicables.",
      "Preparación de la documentación y actuaciones necesarias.",
      "Asistencia durante el procedimiento correspondiente.",
      "Orientación sobre las medidas legales relacionadas con el cumplimiento de la obligación."
    ],

    faqs: [
      {
        question: "¿Quién puede solicitar una pensión alimentaria?",
        answer:
          "La solicitud puede realizarse por las personas legitimadas para reclamar alimentos en favor de quienes tienen derecho a recibirlos, conforme a las disposiciones legales aplicables."
      },
      {
        question: "¿Cómo se determina el monto de una pensión alimentaria?",
        answer:
          "La determinación depende de las necesidades del beneficiario, las posibilidades económicas de la persona obligada y las circunstancias particulares evaluadas conforme a la legislación aplicable."
      },
      {
        question: "¿Se puede modificar una pensión alimentaria?",
        answer:
          "Puede solicitarse una revisión cuando existen cambios relevantes en las necesidades del beneficiario o en las circunstancias económicas de las personas involucradas."
      },
      {
        question: "¿Qué sucede si la persona obligada no paga?",
        answer:
          "Ante el incumplimiento de una obligación alimentaria pueden existir vías legales para reclamar su cumplimiento. Es importante revisar el acuerdo o la decisión que establece la obligación."
      },
      {
        question: "¿La pensión alimentaria cubre únicamente los alimentos?",
        answer:
          "Las obligaciones alimentarias pueden comprender distintas necesidades esenciales del beneficiario, según las circunstancias y las disposiciones legales aplicables."
      },
      {
        question: "¿Es posible llegar a un acuerdo entre los progenitores?",
        answer:
          "Puede evaluarse la formalización de acuerdos alimentarios, siempre que respeten los derechos del beneficiario y los requisitos legales correspondientes."
      },
      {
        question: "¿Qué documentos debo llevar a la consulta?",
        answer:
          "Es recomendable llevar documentos de identidad, actas de nacimiento, información económica disponible y cualquier acuerdo o decisión anterior relacionada con la obligación alimentaria."
      },
      {
        question: "¿Necesito una consulta antes de iniciar el procedimiento?",
        answer:
          "La evaluación inicial permite conocer las circunstancias del caso, identificar las alternativas disponibles y determinar la documentación necesaria."
      }
    ]
  }
},

  
{
  slug: "filiacion-y-reconocimiento",
  number: "05",
  category: "Procesos familiares",
  title: "Filiación y reconocimiento de hijos",
  shortDescription:
    "Asistencia jurídica en asuntos relacionados con el reconocimiento y la determinación de filiación.",
  description:
    "Orientación y acompañamiento jurídico en procedimientos relacionados con el establecimiento, reconocimiento o impugnación de la filiación, considerando los derechos de los niños, niñas y adolescentes y de las personas involucradas.",
  modes: ["appointment"],

  details: {
    introduction:
      "La filiación es el vínculo jurídico que determina la relación de parentesco entre padres e hijos y del cual se derivan importantes derechos y obligaciones familiares. Cuando existen dudas, desacuerdos o situaciones que requieren formalización, puede ser necesario acudir a mecanismos legales para establecer, reconocer o cuestionar una relación de filiación. Cada caso requiere una evaluación individual de los antecedentes y documentos disponibles.",

    serviceTypes: [
      "Reconocimiento voluntario de hijos: orientación sobre las vías y formalidades aplicables para reconocer legalmente una relación de filiación.",
      "Determinación de filiación: asistencia jurídica en procedimientos destinados a establecer legalmente el vínculo de parentesco.",
      "Impugnación de filiación: orientación sobre las vías legales para cuestionar una filiación previamente establecida, cuando existan fundamentos jurídicos.",
      "Rectificación de información registral: evaluación de situaciones en las que los datos relativos a la filiación requieren revisión o corrección conforme a los procedimientos aplicables.",
      "Asesoría sobre derechos derivados de la filiación: orientación sobre las consecuencias jurídicas del reconocimiento o determinación del vínculo familiar."
    ],

    situations: [
      "Cuando se necesita formalizar el reconocimiento legal de un hijo.",
      "Cuando existen dudas o controversias sobre la filiación de una persona.",
      "Cuando se requiere determinar legalmente un vínculo de parentesco.",
      "Cuando se necesita evaluar una posible impugnación de filiación.",
      "Cuando existen inconsistencias en los documentos relacionados con la filiación.",
      "Cuando se requiere orientación sobre los derechos y obligaciones derivados de la relación paterno-filial.",
      "Cuando es necesario revisar los antecedentes registrales de una persona."
    ],

    includedServices: [
      "Evaluación inicial de los antecedentes familiares y registrales.",
      "Orientación sobre las vías legales de reconocimiento y determinación de filiación.",
      "Revisión de actas y documentos relacionados con el estado civil.",
      "Análisis de las alternativas jurídicas disponibles.",
      "Orientación sobre los procedimientos y pruebas que podrían resultar pertinentes.",
      "Preparación y revisión de documentación jurídica.",
      "Asistencia y representación en los procedimientos correspondientes.",
      "Orientación sobre las consecuencias jurídicas del establecimiento o modificación de la filiación."
    ],

    audience: [
      "Madres y padres que necesitan formalizar el reconocimiento de sus hijos.",
      "Personas que requieren determinar legalmente un vínculo de filiación.",
      "Personas que necesitan orientación ante controversias relacionadas con la filiación.",
      "Representantes legales de niños, niñas y adolescentes, cuando corresponda.",
      "Personas que necesitan revisar información registral relacionada con su filiación."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de nacimiento de la persona cuya filiación se encuentra involucrada, si está disponible.",
      "Información general sobre las personas relacionadas con el caso.",
      "Documentos registrales o familiares disponibles.",
      "Descripción de las circunstancias que motivan la solicitud.",
      "Decisiones judiciales o administrativas anteriores, si existen.",
      "Documentación adicional que pueda contribuir a evaluar el caso."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión de los antecedentes familiares y documentos registrales.",
      "Identificación de la situación jurídica y de la vía aplicable.",
      "Evaluación de la documentación y de los elementos probatorios disponibles.",
      "Determinación de las actuaciones y requisitos correspondientes.",
      "Preparación de la documentación jurídica necesaria.",
      "Asistencia durante el procedimiento ante las autoridades competentes."
    ],

    faqs: [
      {
        question: "¿Qué significa establecer legalmente la filiación?",
        answer:
          "Significa determinar jurídicamente el vínculo de parentesco entre una persona y sus progenitores, del cual pueden derivarse derechos y obligaciones familiares."
      },
      {
        question: "¿Cómo puede realizarse el reconocimiento de un hijo?",
        answer:
          "Existen mecanismos legales y registrales para formalizar el reconocimiento. La vía aplicable dependerá de las circunstancias del caso y de los requisitos establecidos por las autoridades competentes."
      },
      {
        question: "¿Qué sucede si existe una controversia sobre la paternidad?",
        answer:
          "La situación requiere una evaluación jurídica para identificar los mecanismos legales disponibles y los elementos probatorios que podrían ser pertinentes."
      },
      {
        question: "¿Puede impugnarse una filiación ya establecida?",
        answer:
          "La impugnación puede estar prevista legalmente en determinados supuestos, pero su procedencia depende de las circunstancias, la legitimación y los plazos aplicables."
      },
      {
        question: "¿Se pueden utilizar pruebas científicas en estos procedimientos?",
        answer:
          "Dependiendo del procedimiento, pueden resultar pertinentes pruebas científicas, como las de ADN, siempre conforme a las reglas legales y probatorias aplicables."
      },
      {
        question: "¿Qué derechos pueden derivarse de la filiación?",
        answer:
          "La filiación puede producir efectos relacionados con la identidad, los alimentos, la sucesión y otras responsabilidades y derechos familiares conforme a la legislación."
      },
      {
        question: "¿Qué documentos debo llevar a la consulta?",
        answer:
          "Es recomendable llevar documentos de identidad, actas de nacimiento, documentos registrales disponibles y cualquier decisión o documentación relacionada con la situación."
      },
      {
        question: "¿Es necesario acudir a una cita antes de iniciar el procedimiento?",
        answer:
          "Sí. Una evaluación inicial permite revisar los antecedentes, identificar la vía jurídica correspondiente y determinar los requisitos del caso."
      }
    ]
  }
},

  
{
  slug: "autorizacion-de-viaje-de-menores",
  number: "06",
  category: "Procesos familiares",
  title: "Autorizaciones de viaje para menores",
  shortDescription:
    "Asistencia jurídica en la preparación y gestión de autorizaciones de viaje para niños, niñas y adolescentes.",
  description:
    "Orientación y acompañamiento jurídico para gestionar las autorizaciones y documentos necesarios para viajes internacionales de menores de edad, considerando las circunstancias familiares y los requisitos de las autoridades competentes.",
  modes: ["appointment"],

  details: {
    introduction:
      "Los viajes internacionales de niños, niñas y adolescentes pueden requerir autorizaciones y documentación específica, dependiendo de quién acompaña al menor, las circunstancias familiares y las disposiciones legales aplicables. Una preparación adecuada permite identificar los requisitos necesarios y evitar inconvenientes durante el proceso de salida del país.",

    serviceTypes: [
      "Autorización de viaje con uno de los progenitores: orientación sobre los requisitos aplicables cuando el menor viaja acompañado por uno de sus padres.",
      "Autorización de viaje con terceros: asistencia para evaluar la documentación necesaria cuando el menor viaja acompañado por una persona distinta de sus progenitores.",
      "Viajes sin acompañamiento de los progenitores: orientación sobre los procedimientos y autorizaciones que podrían corresponder.",
      "Evaluación de situaciones especiales: asesoría cuando existen circunstancias familiares, decisiones judiciales o dificultades para obtener el consentimiento requerido.",
      "Revisión documental: evaluación de las autorizaciones y documentos necesarios antes del viaje."
    ],

    situations: [
      "Cuando un menor viajará al extranjero acompañado únicamente por uno de sus progenitores.",
      "Cuando un menor viajará acompañado por familiares u otras personas.",
      "Cuando se necesita preparar una autorización para un viaje internacional.",
      "Cuando existen dudas sobre los documentos requeridos para la salida del menor.",
      "Cuando uno de los progenitores no puede comparecer para otorgar su consentimiento.",
      "Cuando existen desacuerdos entre los progenitores sobre la autorización del viaje.",
      "Cuando se necesita orientación ante circunstancias familiares especiales."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias del viaje.",
      "Orientación sobre los requisitos de autorización aplicables.",
      "Revisión de documentos de identidad y actas de nacimiento.",
      "Orientación sobre los consentimientos necesarios.",
      "Preparación y revisión de documentos jurídicos, según corresponda.",
      "Asistencia en la gestión de autorizaciones ante las autoridades competentes.",
      "Orientación sobre situaciones en las que no se obtiene el consentimiento requerido.",
      "Verificación orientativa de la documentación antes del viaje."
    ],

    audience: [
      "Madres y padres que necesitan gestionar viajes internacionales de sus hijos menores.",
      "Progenitores que necesitan otorgar o gestionar una autorización de viaje.",
      "Familiares que acompañarán a un menor durante un viaje.",
      "Representantes legales de menores de edad.",
      "Personas que necesitan orientación ante desacuerdos o circunstancias especiales relacionadas con un viaje."
    ],

    requirements: [
      "Documento de identidad del progenitor o representante solicitante.",
      "Acta de nacimiento del menor.",
      "Documento de identidad o pasaporte del menor, según corresponda.",
      "Información del destino y las fechas previstas del viaje.",
      "Datos de la persona que acompañará al menor, cuando corresponda.",
      "Documentos de identidad de los progenitores o representantes legales.",
      "Autorizaciones o consentimientos disponibles, si existen.",
      "Decisiones judiciales u otros documentos relevantes, cuando corresponda."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión de las circunstancias del viaje y de la situación familiar.",
      "Identificación de los requisitos y autorizaciones aplicables.",
      "Revisión de los documentos disponibles.",
      "Preparación de la documentación necesaria.",
      "Orientación sobre las gestiones ante las autoridades competentes.",
      "Revisión final de la documentación antes del viaje."
    ],

    faqs: [
      {
        question: "¿Un menor necesita autorización para viajar al extranjero?",
        answer:
          "Dependiendo de quién acompaña al menor y de las circunstancias del viaje, pueden requerirse autorizaciones específicas conforme a las disposiciones dominicanas aplicables."
      },
      {
        question: "¿Qué sucede si el menor viaja solamente con uno de sus padres?",
        answer:
          "Puede requerirse el consentimiento del progenitor que no acompaña al menor, conforme a los requisitos establecidos por las autoridades competentes y las circunstancias particulares."
      },
      {
        question: "¿Qué ocurre si el menor viaja con otro familiar?",
        answer:
          "Es necesario evaluar los requisitos de autorización y la documentación de la persona que acompañará al menor para determinar las gestiones correspondientes."
      },
      {
        question: "¿Qué sucede si uno de los progenitores no está de acuerdo con el viaje?",
        answer:
          "La situación requiere una evaluación jurídica específica para identificar las alternativas legales disponibles y las actuaciones que podrían corresponder."
      },
      {
        question: "¿Qué documentos debo preparar?",
        answer:
          "Generalmente es conveniente disponer del acta de nacimiento del menor, documentos de identidad, información del viaje y documentación de los progenitores o representantes. Los requisitos definitivos deben confirmarse con la autoridad competente."
      },
      {
        question: "¿Puedo gestionar la autorización poco antes del viaje?",
        answer:
          "Es recomendable iniciar la gestión con suficiente anticipación para revisar los requisitos y evitar inconvenientes relacionados con la documentación."
      },
      {
        question: "¿La autorización tiene que estar notarizada?",
        answer:
          "Las formalidades dependen del procedimiento aplicable y de los requisitos de las autoridades competentes. Es necesario verificar qué formalización corresponde en cada situación."
      },
      {
        question: "¿Es necesario acudir a una consulta?",
        answer:
          "La consulta permite revisar las circunstancias del viaje, identificar los requisitos correspondientes y determinar la documentación necesaria."
      }
    ]
  }
},

  
{
  slug: "declaratoria-de-herederos",
  number: "07",
  category: "Sucesiones y patrimonio familiar",
  title: "Declaratoria de herederos y sucesiones",
  shortDescription:
    "Asesoría jurídica en la identificación de herederos y la gestión de trámites sucesorales.",
  description:
    "Orientación y acompañamiento jurídico en procedimientos relacionados con la determinación de herederos, la documentación sucesoral y las gestiones necesarias para organizar jurídicamente el patrimonio de una persona fallecida.",
  modes: ["appointment"],

  details: {
    introduction:
      "El fallecimiento de una persona puede dar lugar a un proceso sucesoral mediante el cual se identifican sus herederos, se determina el patrimonio hereditario y se realizan las actuaciones jurídicas y administrativas correspondientes. La gestión de una sucesión requiere revisar los vínculos familiares, la documentación disponible, las obligaciones pendientes y la naturaleza de los bienes involucrados. El despacho ofrece acompañamiento jurídico para orientar a los interesados durante las distintas etapas del procedimiento.",

    serviceTypes: [
      "Determinación de herederos: evaluación de los vínculos familiares y de los documentos necesarios para identificar a las personas con derechos sucesorales.",
      "Gestiones de declaratoria de herederos: asistencia en las actuaciones documentales, notariales, registrales o judiciales que correspondan.",
      "Sucesiones con testamento: orientación sobre los efectos y formalidades de las disposiciones testamentarias existentes.",
      "Sucesiones sin testamento: asesoría sobre las reglas de sucesión legal aplicables.",
      "Regularización documental de la sucesión: revisión y preparación de documentos necesarios para los trámites sucesorales.",
      "Orientación sobre obligaciones fiscales sucesorales: identificación de las gestiones tributarias que podrían corresponder ante las autoridades competentes."
    ],

    situations: [
      "Cuando una persona ha fallecido y sus familiares necesitan iniciar los trámites sucesorales.",
      "Cuando es necesario identificar legalmente a los herederos.",
      "Cuando existen bienes inmuebles, cuentas bancarias u otros activos pertenecientes a una persona fallecida.",
      "Cuando los familiares necesitan organizar la documentación de una sucesión.",
      "Cuando existen dudas sobre los derechos hereditarios de determinadas personas.",
      "Cuando se necesita revisar un testamento.",
      "Cuando los herederos desean conocer las obligaciones legales y fiscales relacionadas con la sucesión.",
      "Cuando existen dificultades documentales o registrales que impiden avanzar con los trámites hereditarios."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias de la sucesión.",
      "Identificación preliminar de las personas con posibles derechos hereditarios.",
      "Revisión de actas de estado civil y documentos familiares.",
      "Orientación sobre sucesiones testamentarias e intestadas.",
      "Identificación de los trámites notariales, judiciales o administrativos que correspondan.",
      "Preparación y revisión de documentación sucesoral.",
      "Orientación sobre la identificación y documentación de bienes hereditarios.",
      "Asistencia en las gestiones sucesorales ante las entidades competentes.",
      "Orientación sobre las obligaciones tributarias relacionadas con la sucesión.",
      "Acompañamiento jurídico durante las actuaciones acordadas."
    ],

    audience: [
      "Hijos y descendientes de una persona fallecida.",
      "Cónyuges sobrevivientes que necesitan orientación sucesoral.",
      "Familiares con posibles derechos hereditarios.",
      "Personas beneficiarias de disposiciones testamentarias.",
      "Herederos que necesitan regularizar documentación relacionada con una sucesión.",
      "Personas que requieren asistencia para gestionar bienes hereditarios."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de defunción de la persona fallecida.",
      "Actas de nacimiento de los posibles herederos, cuando correspondan.",
      "Acta de matrimonio de la persona fallecida, si resulta pertinente.",
      "Documentos de identidad de los interesados.",
      "Testamento, si existe y está disponible.",
      "Documentos relacionados con bienes inmuebles, vehículos, cuentas u otros activos, cuando estén disponibles.",
      "Información sobre posibles deudas u obligaciones del patrimonio.",
      "Documentación sucesoral o registral anterior, si existe.",
      "Otros documentos que permitan establecer vínculos familiares o derechos sucesorales."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión de las circunstancias del fallecimiento y de los vínculos familiares.",
      "Identificación preliminar de los posibles herederos y del patrimonio involucrado.",
      "Evaluación de la documentación disponible y de los requisitos aplicables.",
      "Determinación de las actuaciones sucesorales necesarias.",
      "Preparación y revisión de la documentación jurídica correspondiente.",
      "Orientación sobre las gestiones fiscales, notariales, judiciales o registrales que procedan.",
      "Acompañamiento durante la tramitación sucesoral.",
      "Orientación sobre las etapas posteriores relacionadas con la administración o partición de los bienes."
    ],

    faqs: [
      {
        question: "¿Qué es una declaratoria de herederos?",
        answer:
          "Es una expresión utilizada para referirse a las actuaciones destinadas a establecer o acreditar quiénes tienen derechos hereditarios respecto de una persona fallecida. La documentación y el procedimiento concreto dependen de las circunstancias de la sucesión."
      },
      {
        question: "¿Quiénes pueden heredar cuando una persona fallece?",
        answer:
          "Los derechos sucesorales dependen de las reglas legales aplicables, los vínculos familiares y la existencia de disposiciones testamentarias válidas. Es necesario evaluar cada caso para determinar las personas con derechos hereditarios."
      },
      {
        question: "¿Qué sucede si la persona falleció sin dejar testamento?",
        answer:
          "Cuando no existe testamento, la sucesión puede regirse por las disposiciones legales que determinan quiénes son llamados a heredar y en qué condiciones."
      },
      {
        question: "¿Es necesario realizar trámites si los herederos están de acuerdo?",
        answer:
          "Aunque exista acuerdo entre los interesados, pueden ser necesarias actuaciones documentales, fiscales, notariales o registrales para regularizar la situación jurídica de los bienes hereditarios."
      },
      {
        question: "¿Qué sucede si existen propiedades a nombre de la persona fallecida?",
        answer:
          "Es necesario evaluar la documentación de los inmuebles, los derechos hereditarios y las gestiones sucesorales, tributarias y registrales que correspondan antes de realizar determinadas operaciones sobre esos bienes."
      },
      {
        question: "¿Las sucesiones tienen obligaciones fiscales?",
        answer:
          "En República Dominicana pueden existir obligaciones de declaración y tributación sucesoral ante la Dirección General de Impuestos Internos. Su aplicación, plazos y posibles tratamientos especiales deben verificarse según el caso y la normativa vigente."
      },
      {
        question: "¿Qué sucede si uno de los herederos vive en el extranjero?",
        answer:
          "La residencia en otro país puede requerir documentación, poderes u otras formalidades para determinadas actuaciones. Es recomendable evaluar la situación particular antes de iniciar las gestiones."
      },
      {
        question: "¿Es lo mismo determinar los herederos que repartir los bienes?",
        answer:
          "No necesariamente. La identificación de los herederos y la partición del patrimonio son cuestiones relacionadas, pero pueden requerir actuaciones diferentes. La distribución de los bienes se aborda específicamente mediante los procedimientos de partición que correspondan."
      },
      {
        question: "¿Qué documentos debo llevar a la primera consulta?",
        answer:
          "Es recomendable llevar el acta de defunción, los documentos de identidad, las actas familiares disponibles y cualquier documento relacionado con el patrimonio o con un posible testamento."
      },
      {
        question: "¿Cuánto tiempo puede durar una sucesión?",
        answer:
          "La duración depende de la documentación disponible, la cantidad y naturaleza de los bienes, la existencia de acuerdos o controversias y las actuaciones necesarias ante las autoridades competentes."
      }
    ]
  }
},

  
{
  slug: "particion-de-bienes-hereditarios",
  number: "08",
  category: "Sucesiones y patrimonio familiar",
  title: "Partición de bienes hereditarios",
  shortDescription:
    "Asistencia jurídica en la distribución y adjudicación de bienes pertenecientes a una sucesión.",
  description:
    "Orientación y acompañamiento jurídico en procedimientos relacionados con la división, distribución y adjudicación del patrimonio hereditario entre las personas con derechos sucesorales.",
  modes: ["appointment"],

  details: {
    introduction:
      "La partición de bienes hereditarios es el proceso mediante el cual se distribuyen y adjudican los bienes que integran una sucesión entre las personas que tienen derechos hereditarios. Su realización requiere identificar el patrimonio, determinar los derechos de los interesados y evaluar las alternativas legales para efectuar una distribución conforme a las disposiciones aplicables. El despacho ofrece acompañamiento jurídico durante las distintas etapas de este proceso.",

    serviceTypes: [
      "Partición amigable: orientación para organizar la distribución de los bienes cuando existe acuerdo entre los interesados.",
      "Partición judicial: asistencia jurídica en procedimientos de división cuando existen desacuerdos que requieren intervención judicial.",
      "Distribución de bienes inmuebles: evaluación de alternativas jurídicas para distribuir o adjudicar propiedades hereditarias.",
      "Adjudicación de bienes: orientación sobre la atribución de bienes determinados a los herederos, conforme a sus derechos.",
      "Evaluación de patrimonio hereditario: revisión de los bienes, derechos y obligaciones que integran la sucesión.",
      "Formalización registral: orientación sobre las actuaciones necesarias para documentar e inscribir las adjudicaciones correspondientes."
    ],

    situations: [
      "Cuando varios herederos necesitan distribuir los bienes de una persona fallecida.",
      "Cuando existe acuerdo entre los herederos y desean formalizar la partición.",
      "Cuando existen desacuerdos sobre la distribución del patrimonio hereditario.",
      "Cuando una sucesión incluye propiedades inmobiliarias y otros activos.",
      "Cuando los herederos desean adjudicarse bienes específicos.",
      "Cuando es necesario evaluar la venta o distribución de determinados bienes.",
      "Cuando existen dificultades para formalizar o registrar adjudicaciones hereditarias.",
      "Cuando se necesita orientación sobre los derechos de cada heredero en la partición."
    ],

    includedServices: [
      "Evaluación inicial de las circunstancias de la sucesión.",
      "Revisión de la documentación que acredita los derechos hereditarios.",
      "Identificación y análisis de los bienes que integran el patrimonio.",
      "Orientación sobre las alternativas de partición disponibles.",
      "Asistencia en la preparación y revisión de acuerdos entre herederos.",
      "Preparación y revisión de documentación jurídica relacionada con la partición.",
      "Asistencia y representación en procedimientos judiciales, cuando corresponda.",
      "Orientación sobre adjudicaciones y formalidades registrales.",
      "Acompañamiento jurídico durante las actuaciones acordadas."
    ],

    audience: [
      "Herederos que necesitan distribuir un patrimonio hereditario.",
      "Familias que desean formalizar acuerdos de partición.",
      "Personas que tienen desacuerdos sobre la distribución de una herencia.",
      "Herederos de propiedades inmobiliarias y otros activos.",
      "Personas que necesitan orientación para adjudicarse determinados bienes.",
      "Interesados que requieren asistencia jurídica en una partición judicial."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de defunción de la persona fallecida.",
      "Documentación que permita acreditar la calidad de heredero.",
      "Documentos relacionados con la declaratoria o determinación de herederos, si existen.",
      "Títulos de propiedad y certificaciones registrales de los inmuebles involucrados.",
      "Documentación de vehículos, cuentas u otros activos, cuando corresponda.",
      "Información disponible sobre el valor y la situación jurídica de los bienes.",
      "Acuerdos anteriores entre los herederos, si existen.",
      "Decisiones judiciales o documentos sucesorales relacionados con la partición."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión de los antecedentes de la sucesión y de los derechos hereditarios.",
      "Identificación de los bienes que integran el patrimonio hereditario.",
      "Evaluación de la situación jurídica y registral de los activos.",
      "Análisis de las alternativas de distribución y adjudicación.",
      "Preparación de los acuerdos o documentos necesarios, cuando corresponda.",
      "Asistencia durante las actuaciones notariales o judiciales aplicables.",
      "Orientación sobre las gestiones registrales posteriores a la partición."
    ],

    faqs: [
      {
        question: "¿Qué significa realizar una partición de bienes hereditarios?",
        answer:
          "Es el procedimiento mediante el cual se distribuyen y adjudican los bienes que integran una herencia entre las personas que tienen derechos sucesorales."
      },
      {
        question: "¿Es necesario que todos los herederos estén de acuerdo?",
        answer:
          "El acuerdo facilita una partición amigable. Cuando existen desacuerdos, puede ser necesario evaluar las vías legales disponibles para solicitar una partición judicial."
      },
      {
        question: "¿Se pueden adjudicar propiedades específicas a determinados herederos?",
        answer:
          "Puede evaluarse la adjudicación de bienes determinados, considerando los derechos hereditarios, el valor de los activos y las condiciones legales de la partición."
      },
      {
        question: "¿Qué sucede cuando una herencia incluye varios inmuebles?",
        answer:
          "Es necesario revisar los títulos, la situación registral, la valoración y las características de cada inmueble para determinar las alternativas de distribución."
      },
      {
        question: "¿Qué ocurre si uno de los herederos no quiere participar en el acuerdo?",
        answer:
          "La falta de acuerdo puede requerir la evaluación de mecanismos legales de partición y, según las circunstancias, la intervención de la autoridad judicial competente."
      },
      {
        question: "¿Se pueden vender los bienes hereditarios en lugar de dividirlos?",
        answer:
          "Dependiendo de la naturaleza de los bienes, los derechos de los interesados y las condiciones legales, puede evaluarse una venta y la distribución de su producto."
      },
      {
        question: "¿Es necesario haber identificado previamente a los herederos?",
        answer:
          "Es fundamental determinar quiénes tienen derechos sucesorales y acreditar esa condición antes de realizar las actuaciones de partición que correspondan."
      },
      {
        question: "¿Qué documentos debo llevar a la consulta?",
        answer:
          "Es recomendable llevar los documentos de identidad, actas familiares, documentos sucesorales, títulos de propiedad y cualquier acuerdo o decisión anterior."
      },
      {
        question: "¿La partición debe registrarse?",
        answer:
          "Cuando la partición comprende bienes sujetos a registro, pueden ser necesarias formalidades adicionales para documentar e inscribir las adjudicaciones correspondientes."
      },
      {
        question: "¿Puedo solicitar una evaluación antes de iniciar la partición?",
        answer:
          "Sí. Una consulta inicial permite revisar los bienes, los derechos de los herederos y las alternativas jurídicas disponibles."
      }
    ]
  }
},

  
{
  slug: "liquidacion-de-comunidad-de-bienes",
  number: "09",
  category: "Sucesiones y patrimonio familiar",
  title: "Liquidación de comunidad de bienes",
  shortDescription:
    "Asesoría jurídica para la identificación, distribución y liquidación de bienes comunes.",
  description:
    "Orientación y acompañamiento jurídico en procedimientos relacionados con la determinación y liquidación del patrimonio común, especialmente en situaciones derivadas de la disolución del matrimonio.",
  modes: ["appointment"],

  details: {
    introduction:
      "La liquidación de la comunidad de bienes comprende las actuaciones destinadas a identificar, evaluar y distribuir los bienes, derechos y obligaciones que integran un patrimonio común. En el contexto matrimonial, puede resultar necesaria tras un divorcio o cuando corresponde poner fin al régimen de comunidad. Cada situación requiere examinar el régimen matrimonial, el origen de los bienes y las circunstancias patrimoniales de las partes.",

    serviceTypes: [
      "Identificación de bienes comunes: evaluación de los activos y derechos que podrían formar parte de la comunidad.",
      "Liquidación posterior al divorcio: orientación sobre las actuaciones necesarias para determinar y distribuir el patrimonio común.",
      "Evaluación de bienes inmuebles: revisión de propiedades y documentación registral relacionadas con la comunidad.",
      "Distribución de activos y obligaciones: análisis de las alternativas para organizar la liquidación del patrimonio común.",
      "Acuerdos de liquidación: asistencia en la preparación y revisión de acuerdos patrimoniales entre las partes.",
      "Controversias patrimoniales: orientación jurídica cuando existen desacuerdos sobre la titularidad, composición o distribución de los bienes."
    ],

    situations: [
      "Cuando una pareja se ha divorciado y necesita liquidar los bienes comunes.",
      "Cuando existen propiedades adquiridas durante el matrimonio y es necesario determinar su situación jurídica.",
      "Cuando los cónyuges necesitan identificar los bienes que integran la comunidad.",
      "Cuando existen desacuerdos sobre la distribución del patrimonio común.",
      "Cuando una de las partes considera que determinados bienes deben incluirse o excluirse de la liquidación.",
      "Cuando se necesita formalizar un acuerdo sobre la distribución de los bienes.",
      "Cuando existen obligaciones o deudas que deben evaluarse dentro de la liquidación.",
      "Cuando se requiere orientación sobre las consecuencias patrimoniales de la disolución matrimonial."
    ],

    includedServices: [
      "Evaluación inicial del régimen matrimonial.",
      "Revisión de la documentación relacionada con el matrimonio.",
      "Identificación preliminar de los bienes y obligaciones comunes.",
      "Revisión de títulos de propiedad y documentos patrimoniales.",
      "Orientación sobre bienes propios y bienes comunes.",
      "Análisis de alternativas de distribución y liquidación.",
      "Preparación y revisión de acuerdos patrimoniales.",
      "Asistencia y representación en los procedimientos correspondientes.",
      "Orientación sobre formalidades notariales y registrales, cuando procedan."
    ],

    audience: [
      "Personas que han iniciado o concluido un proceso de divorcio.",
      "Cónyuges que necesitan determinar los bienes que integran una comunidad.",
      "Personas que desean formalizar acuerdos de distribución patrimonial.",
      "Personas que tienen desacuerdos sobre bienes adquiridos durante el matrimonio.",
      "Personas que necesitan orientación sobre derechos patrimoniales derivados del matrimonio."
    ],

    requirements: [
      "Documento de identidad de la persona solicitante.",
      "Acta de matrimonio, si está disponible.",
      "Acta o sentencia de divorcio, cuando corresponda.",
      "Capitulaciones matrimoniales, si existen.",
      "Títulos de propiedad y certificaciones registrales de los inmuebles.",
      "Documentación de vehículos, cuentas u otros activos relevantes.",
      "Información disponible sobre deudas y obligaciones patrimoniales.",
      "Documentos relacionados con la adquisición de bienes.",
      "Acuerdos o decisiones judiciales anteriores, si existen."
    ],

    procedure: [
      "Solicitud de una cita para evaluación jurídica inicial.",
      "Revisión del régimen matrimonial y de las circunstancias de su disolución.",
      "Identificación de los bienes y obligaciones que podrían integrar la comunidad.",
      "Revisión de títulos, documentos y antecedentes patrimoniales.",
      "Evaluación de las alternativas jurídicas de liquidación.",
      "Preparación de acuerdos o documentos correspondientes, cuando proceda.",
      "Asistencia durante las actuaciones notariales o judiciales necesarias.",
      "Orientación sobre la formalización y registro de las adjudicaciones."
    ],

    faqs: [
      {
        question: "¿Qué es la comunidad de bienes?",
        answer:
          "Es un régimen patrimonial matrimonial bajo el cual determinados bienes y derechos pueden integrar un patrimonio común, conforme a las disposiciones legales y a las circunstancias de adquisición."
      },
      {
        question: "¿La liquidación de bienes se realiza después del divorcio?",
        answer:
          "La liquidación puede requerirse como consecuencia de la disolución del régimen matrimonial. El momento y las actuaciones necesarias dependen de las circunstancias y del procedimiento aplicable."
      },
      {
        question: "¿Todos los bienes de los cónyuges forman parte de la comunidad?",
        answer:
          "No necesariamente. Es importante distinguir entre bienes comunes y bienes propios, considerando el régimen matrimonial, el origen de los bienes y las disposiciones legales aplicables."
      },
      {
        question: "¿Qué sucede si uno de los cónyuges no está de acuerdo con la distribución?",
        answer:
          "Cuando no existe acuerdo, puede ser necesario evaluar las vías legales disponibles para resolver las controversias relacionadas con la liquidación."
      },
      {
        question: "¿Las deudas también se consideran durante la liquidación?",
        answer:
          "Las obligaciones económicas pueden ser relevantes para determinar la situación patrimonial. Su tratamiento depende de su naturaleza, origen y de las reglas aplicables."
      },
      {
        question: "¿Se pueden adjudicar propiedades a uno de los cónyuges?",
        answer:
          "Puede evaluarse la adjudicación de bienes determinados, considerando los derechos de las partes, la valoración de los activos y las condiciones legales correspondientes."
      },
      {
        question: "¿Qué sucede si existen bienes que no están registrados a nombre de ambos?",
        answer:
          "La titularidad registral es un elemento importante, pero también pueden resultar relevantes otros documentos y circunstancias de adquisición. Cada bien debe analizarse individualmente."
      },
      {
        question: "¿Necesito presentar las capitulaciones matrimoniales?",
        answer:
          "Si existen, es recomendable presentarlas porque pueden ser determinantes para identificar el régimen patrimonial y evaluar los derechos de cada parte."
      },
      {
        question: "¿Qué documentos debo llevar a la consulta?",
        answer:
          "Es recomendable llevar documentos de identidad, acta de matrimonio, documentación del divorcio, capitulaciones matrimoniales si existen y documentos relacionados con los bienes y obligaciones."
      },
      {
        question: "¿Es posible llegar a un acuerdo sin acudir a un proceso judicial?",
        answer:
          "Dependiendo de las circunstancias y de los derechos involucrados, puede evaluarse una solución acordada y su formalización mediante los instrumentos jurídicos correspondientes."
      }
    ]
  }
},

  {
  slug: "testamentos-y-planificacion-sucesoral",
  number: "10",
  category: "Sucesiones y patrimonio familiar",
  title: "Testamentos y planificación sucesoral",
  shortDescription:
    "Asesoría para organizar la transmisión del patrimonio y preparar disposiciones sucesorales conforme a la legislación aplicable.",
  description:
    "Acompañamos a las personas que desean organizar anticipadamente sus asuntos patrimoniales y establecer disposiciones sobre la transmisión de sus bienes, procurando claridad jurídica y prevención de conflictos familiares.",
  modes: ["appointment"],
  details: {
    introduction:
      "La planificación sucesoral permite analizar la situación patrimonial de una persona y estudiar las alternativas jurídicas disponibles para organizar la transmisión de sus bienes. Una planificación adecuada puede contribuir a reducir incertidumbres y prevenir desacuerdos entre familiares.",
    serviceTypes: [
      "Asesoría para la preparación de testamentos.",
      "Revisión y análisis jurídico de testamentos existentes.",
      "Planificación de la transmisión del patrimonio familiar.",
      "Orientación sobre derechos de herederos y beneficiarios.",
      "Evaluación de alternativas jurídicas para organizar los bienes.",
    ],
    situations: [
      "Desea dejar organizadas sus disposiciones patrimoniales.",
      "Tiene bienes o propiedades en distintos lugares.",
      "Quiere comprender cómo se distribuiría su patrimonio después de su fallecimiento.",
      "Necesita revisar un testamento que ya fue preparado.",
      "Desea prevenir posibles conflictos familiares relacionados con una futura sucesión.",
    ],
    includedServices: [
      "Evaluación inicial de la situación patrimonial y familiar.",
      "Identificación de los bienes y derechos que podrían formar parte del patrimonio sucesoral.",
      "Orientación sobre las alternativas legales de planificación.",
      "Asesoría para la preparación o revisión de disposiciones testamentarias.",
      "Análisis de los requisitos y formalidades aplicables.",
      "Orientación sobre los derechos sucesorales y las limitaciones legales correspondientes.",
    ],
    audience: [
      "Personas que desean organizar anticipadamente su patrimonio.",
      "Propietarios de bienes muebles e inmuebles.",
      "Personas que desean preparar o revisar un testamento.",
      "Familias interesadas en planificar la transmisión de su patrimonio.",
    ],
    requirements: [
      "Documento de identidad del solicitante.",
      "Información general sobre los bienes y derechos que integran su patrimonio.",
      "Documentación disponible de propiedades y otros activos relevantes.",
      "Información familiar necesaria para evaluar la planificación sucesoral.",
      "Copia de cualquier testamento anterior, si existe.",
    ],
    procedure: [
      "Coordinación de una consulta con el equipo legal.",
      "Evaluación de la situación personal, familiar y patrimonial.",
      "Identificación de los objetivos de planificación sucesoral.",
      "Análisis de las alternativas jurídicas y de sus requisitos.",
      "Preparación o revisión de las disposiciones correspondientes.",
      "Orientación sobre las formalidades necesarias para su validez y documentación.",
    ],
    faqs: [
      {
        question: "¿Es necesario tener muchos bienes para preparar un testamento?",
        answer:
          "No necesariamente. La conveniencia de preparar un testamento depende de las circunstancias personales, familiares y patrimoniales de cada persona.",
      },
      {
        question: "¿Puedo decidir libremente quién recibe todos mis bienes?",
        answer:
          "La libertad para disponer del patrimonio puede estar sujeta a límites y derechos sucesorales establecidos por la legislación aplicable. Es necesario evaluar cada situación antes de preparar las disposiciones testamentarias.",
      },
      {
        question: "¿Puedo modificar un testamento que ya preparé?",
        answer:
          "La posibilidad y las formalidades para modificar o sustituir un testamento dependen de su naturaleza y de las disposiciones legales aplicables. El equipo legal puede revisar el documento y orientarte.",
      },
      {
        question: "¿Qué sucede si fallece una persona sin dejar testamento?",
        answer:
          "La sucesión se tramita conforme a las reglas legales aplicables a las sucesiones intestadas, que determinan quiénes pueden tener derechos sobre el patrimonio.",
      },
      {
        question: "¿La consulta inicial obliga a preparar un testamento?",
        answer:
          "No. La consulta permite evaluar tu situación y conocer las alternativas disponibles antes de decidir cómo proceder.",
      },
    ],
  },
},
];

export function getFamilyService(slug: string) {
  return familyServices.find((service) => service.slug === slug);
}
