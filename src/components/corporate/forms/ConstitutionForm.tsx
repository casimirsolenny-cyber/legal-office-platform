
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  UserRound,
} from "lucide-react";

type FormData = {
  proposed_company_name: string;
  alternative_company_name: string;
  company_type: string;
  partners_count: string;
  partners_type: string;
  foreign_partner: string;
  business_activity: string;
  operating_province: string;
  company_status: string;
  capital_defined: string;
  estimated_capital: string;
  capital_contribution: string;
  service_needed: string;
  additional_details: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  applicant_role: string;
  contact_preference: string;
  privacy_consent: boolean;
};

const initialData: FormData = {
  proposed_company_name: "",
  alternative_company_name: "",
  company_type: "",
  partners_count: "",
  partners_type: "",
  foreign_partner: "",
  business_activity: "",
  operating_province: "",
  company_status: "",
  capital_defined: "",
  estimated_capital: "",
  capital_contribution: "",
  service_needed: "",
  additional_details: "",
  full_name: "",
  email: "",
  phone: "",
  country: "República Dominicana",
  city: "",
  applicant_role: "",
  contact_preference: "",
  privacy_consent: false,
};

const steps = [
  {
    title: "Tu proyecto empresarial",
    description: "Cuéntanos sobre la empresa que deseas constituir.",
    icon: ClipboardList,
  },
  {
    title: "Estructura societaria",
    description: "Conozcamos cómo estará organizada la sociedad.",
    icon: FileText,
  },
  {
    title: "Información económica",
    description: "Indícanos tus necesidades y los detalles del proyecto.",
    icon: FileText,
  },
  {
    title: "Tus datos de contacto",
    description: "Completa tus datos para que podamos comunicarnos contigo.",
    icon: UserRound,
  },
];

export default function ConstitutionForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<string[]>([]);

  const [submissionStatus, setSubmissionStatus] = useState<
  "idle" | "sending" | "success"
>("idle");

  function updateField(name: keyof FormData, value: string | boolean) {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function validateStep() {
    const requiredByStep: (keyof FormData)[][] = [
      [
        "proposed_company_name",
        "business_activity",
        "operating_province",
        "company_status",
      ],
      [
        "company_type",
        "partners_count",
        "partners_type",
        "foreign_partner",
      ],
      [
        "capital_defined",
        "capital_contribution",
        "service_needed",
      ],
      [
        "full_name",
        "email",
        "phone",
        "country",
        "city",
        "applicant_role",
        "contact_preference",
      ],
    ];

    const missing = requiredByStep[step].filter((field) => {
      return !String(formData[field]).trim();
    });

    if (step === 3 && !formData.privacy_consent) {
      missing.push("privacy_consent");
    }

    setErrors(missing.map(String));

    return missing.length === 0;
  }

  function nextStep() {
    if (!validateStep()) return;

    setErrors([]);
    setStep((current) => Math.min(current + 1, 3));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previousStep() {
    setErrors([]);
    setStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (!validateStep()) return;

  setErrors([]);
  setSubmissionStatus("sending");

  setTimeout(() => {
    setSubmissionStatus("success");
  }, 2000);
}

  function fieldError(name: keyof FormData) {
    return errors.includes(String(name));
  }

  function renderInput(
    name: keyof FormData,
    label: string,
    placeholder: string,
    type = "text"
  ) {
    return (
      <label className="constitution-field">
        <span>{label} <b>*</b></span>
        <input
          type={type}
          value={String(formData[name])}
          placeholder={placeholder}
          onChange={(event) => updateField(name, event.target.value)}
          aria-invalid={fieldError(name)}
        />
        {fieldError(name) && (
          <small>Este campo es obligatorio.</small>
        )}
      </label>
    );
  }

  function renderSelect(
    name: keyof FormData,
    label: string,
    options: string[]
  ) {
    return (
      <label className="constitution-field">
        <span>{label} <b>*</b></span>
        <select
          value={String(formData[name])}
          onChange={(event) => updateField(name, event.target.value)}
          aria-invalid={fieldError(name)}
        >
          <option value="">Selecciona una opción</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldError(name) && (
          <small>Selecciona una opción.</small>
        )}
      </label>
    );
  }

  function renderTextarea(
    name: keyof FormData,
    label: string,
    placeholder: string
  ) {
    return (
      <label className="constitution-field constitution-field-full">
        <span>{label}</span>
        <textarea
          value={String(formData[name])}
          placeholder={placeholder}
          rows={4}
          onChange={(event) => updateField(name, event.target.value)}
        />
      </label>
    );
  }

  const CurrentIcon = steps[step].icon;

  
  if (submissionStatus === "sending") {
    return (
      <main className="constitution-form-page">
        <div className="constitution-feedback">
          <div className="constitution-loading-spinner" />

          <span className="constitution-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h1>Enviando tu solicitud</h1>

          <p>
            Estamos procesando la información que nos has proporcionado.
            Por favor, espera un momento.
          </p>
        </div>
      </main>
    );
  }

  if (submissionStatus === "success") {
    return (
      <main className="constitution-form-page">
        <div className="constitution-feedback">
          <div className="constitution-success-icon">
            <CheckCircle2 size={38} />
          </div>

          <span className="constitution-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h1>¡Solicitud enviada!</h1>

          <p>
            Gracias por contactar con nuestro despacho.
            Hemos completado la recepción de tu solicitud de
            constitución de sociedad comercial.
          </p>

          <span className="constitution-feedback-note">
            Fin del proceso de solicitud.
          </span>
        </div>
      </main>
    );
  }


  return (
    <main className="constitution-form-page">
      <div className="constitution-form-container">

        <div className="constitution-form-heading">
          <span className="constitution-eyebrow">
            MONTALVO & ASOCIADOS · DERECHO CORPORATIVO
          </span>
          <h1>Solicitud de constitución de sociedades</h1>
          <p>
            Completa este formulario para que nuestro equipo
            conozca tu proyecto y pueda evaluar tu solicitud.
          </p>
        </div>

        <div className="constitution-progress">
          <div className="constitution-progress-top">
            <span>PASO {step + 1} DE 4</span>
            <span>{Math.round(((step + 1) / 4) * 100)}% COMPLETADO</span>
          </div>

          <div className="constitution-progress-track">
            <div
              className="constitution-progress-fill"
              style={{ width: `${((step + 1) / 4) * 100}%` }}
            />
          </div>

          <div className="constitution-step-labels">
            {steps.map((item, index) => (
              <span
                key={item.title}
                className={index <= step ? "active" : ""}
              >
                {index + 1}
              </span>
            ))}
          </div>
        </div>

        <form
          className="constitution-form-card"
          onSubmit={handleSubmit}
        >
          <div className="constitution-form-section-heading">
            <div className="constitution-form-icon">
              <CurrentIcon size={22} />
            </div>

            <div>
              <span>INFORMACIÓN DE LA SOLICITUD</span>
              <h2>{steps[step].title}</h2>
              <p>{steps[step].description}</p>
            </div>
          </div>

          {step === 0 && (
            <div className="constitution-fields-grid">
              {renderInput(
                "proposed_company_name",
                "Nombre propuesto para la sociedad",
                "Ej. Inversiones Montalvo, SRL"
              )}

              {renderInput(
                "alternative_company_name",
                "Nombre alternativo (opcional)",
                "Otra opción de nombre"
              )}

              {renderTextarea(
                "business_activity",
                "Actividad comercial principal",
                "Describe los productos o servicios que ofrecerá la empresa."
              )}

              {renderInput(
                "operating_province",
                "Provincia donde operará la empresa",
                "Ej. Santo Domingo"
              )}

              {renderSelect(
                "company_status",
                "¿La empresa ya está operando?",
                [
                  "Sí",
                  "No",
                  "Está en proceso de iniciar operaciones",
                ]
              )}
            </div>
          )}

          {step === 1 && (
            <div className="constitution-fields-grid">
              {renderSelect(
                "company_type",
                "Tipo de sociedad que deseas constituir",
                ["SRL", "SAS", "SA", "EIRL", "No estoy seguro; necesito orientación"]
              )}

              {renderSelect(
                "partners_count",
                "Número aproximado de socios",
                ["1", "2", "3 a 5", "6 o más", "Todavía no está definido"]
              )}

              {renderSelect(
                "partners_type",
                "¿Quiénes serán los socios?",
                ["Personas físicas", "Empresas", "Personas físicas y empresas", "Todavía no está definido"]
              )}

              {renderSelect(
                "foreign_partner",
                "¿Participará algún socio extranjero?",
                ["Sí", "No", "Todavía no está definido"]
              )}

              {renderTextarea(
                "additional_details",
                "Información adicional sobre los socios (opcional)",
                "Puedes añadir detalles que consideres importantes."
              )}
            </div>
          )}

          {step === 2 && (
            <div className="constitution-fields-grid">
              {renderSelect(
                "capital_defined",
                "¿Se ha definido el capital inicial?",
                ["Sí", "No", "Necesito orientación"]
              )}

              {renderInput(
                "estimated_capital",
                "Capital estimado (opcional)",
                "Indica el monto y la moneda"
              )}

              {renderSelect(
                "capital_contribution",
                "¿Cómo serán los aportes?",
                ["Monetarios", "En bienes", "Combinación de dinero y bienes", "Todavía no está definido"]
              )}

              {renderSelect(
                "service_needed",
                "¿Qué necesitas del despacho?",
                [
                  "Orientación sobre el tipo de sociedad",
                  "Constitución completa",
                  "Preparación de documentación",
                  "Asistencia durante el proceso",
                  "No estoy seguro; necesito orientación",
                ]
              )}

              {renderTextarea(
                "additional_details",
                "¿Hay alguna necesidad adicional? (opcional)",
                "Cuéntanos cualquier otro detalle relevante."
              )}
            </div>
          )}

          {step === 3 && (
            <div className="constitution-fields-grid">
              {renderInput(
                "full_name",
                "Nombre completo",
                "Tu nombre y apellidos"
              )}

              {renderInput(
                "email",
                "Correo electrónico",
                "nombre@correo.com",
                "email"
              )}

              {renderInput(
                "phone",
                "Número de teléfono",
                "+1 809 000 0000",
                "tel"
              )}

              {renderInput(
                "country",
                "País de residencia",
                "República Dominicana"
              )}

              {renderInput(
                "city",
                "Provincia o ciudad",
                "Tu ciudad"
              )}

              {renderSelect(
                "applicant_role",
                "Tu relación con el proyecto",
                [
                  "Propietario",
                  "Socio",
                  "Representante autorizado",
                  "Emprendedor",
                  "Otro",
                ]
              )}

              {renderSelect(
                "contact_preference",
                "Medio de contacto preferido",
                ["Correo electrónico", "Teléfono", "WhatsApp"]
              )}

              <label className="constitution-consent">
                <input
                  type="checkbox"
                  checked={formData.privacy_consent}
                  onChange={(event) =>
                    updateField("privacy_consent", event.target.checked)
                  }
                />
                <span>
                  Acepto el tratamiento de mis datos personales
                  para gestionar esta solicitud y autorizo al
                  despacho a contactarme.
                  <b> *</b>
                </span>
              </label>

              {fieldError("privacy_consent") && (
                <small className="constitution-consent-error">
                  Debes aceptar para continuar.
                </small>
              )}
            </div>
          )}

          {errors.length > 0 && (
            <p className="constitution-validation-message">
              Revisa los campos obligatorios antes de continuar.
            </p>
          )}

          <div className="constitution-form-actions">
            {step > 0 ? (
              <button
                type="button"
                className="constitution-back-button"
                onClick={previousStep}
              >
                <ArrowLeft size={17} />
                Anterior
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                className="constitution-next-button"
                onClick={nextStep}
              >
                Continuar
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="submit"
                className="constitution-next-button"
              >
                Enviar solicitud
                <CheckCircle2 size={17} />
              </button>
            )}
          </div>
        </form>

        <p className="constitution-form-disclaimer">
          El envío de este formulario constituye una solicitud
          inicial de asesoría. No implica aceptación automática
          del caso ni el inicio de una representación legal.
        </p>

      </div>
    </main>
  );
}
