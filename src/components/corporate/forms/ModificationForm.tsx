
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Building2,
  UserRound,
} from "lucide-react";

type FormData = {
  company_name: string;
  company_type: string;
  rnc: string;
  company_address: string;
  constitution_year: string;
  company_status: string;
  modifications: string[];
  other_modification: string;
  modification_description: string;
  partners_agreement: string;
  expected_date: string;
  documents_available: string[];
  previous_process: string;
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
  company_name: "",
  company_type: "",
  rnc: "",
  company_address: "",
  constitution_year: "",
  company_status: "",
  modifications: [],
  other_modification: "",
  modification_description: "",
  partners_agreement: "",
  expected_date: "",
  documents_available: [],
  previous_process: "",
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
    title: "Identificación de la sociedad",
    description: "Cuéntanos sobre la empresa cuyos estatutos deseas modificar.",
    icon: Building2,
  },
  {
    title: "Modificaciones solicitadas",
    description: "Identifica los cambios que deseas realizar.",
    icon: FileText,
  },
  {
    title: "Documentación y detalles",
    description: "Indícanos qué documentos tienes disponibles y la situación actual.",
    icon: FileText,
  },
  {
    title: "Tus datos de contacto",
    description: "Completa tus datos para que podamos comunicarnos contigo.",
    icon: UserRound,
  },
];

const modificationOptions = [
  "Nombre de la sociedad",
  "Objeto social",
  "Domicilio social",
  "Capital social",
  "Distribución de participaciones o acciones",
  "Administración o gerencia",
  "Duración de la sociedad",
  "Otras disposiciones estatutarias",
];

const documentOptions = [
  "Estatutos sociales actuales",
  "Actas o decisiones societarias",
  "Documentos de identificación de los socios",
  "Documentación registral",
  "Otros documentos relacionados",
];

export default function ModificationForm() {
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

  function toggleOption(
    name: "modifications" | "documents_available",
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [name]: previous[name].includes(value)
        ? previous[name].filter((item) => item !== value)
        : [...previous[name], value],
    }));
  }

  function validateStep() {
    const requiredByStep: (keyof FormData)[][] = [
      [
        "company_name",
        "company_type",
        "company_address",
        "company_status",
      ],
      [
        "modification_description",
        "partners_agreement",
      ],
      [
        "previous_process",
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

    if (step === 1 && formData.modifications.length === 0) {
      missing.push("modifications");
    }

    if (
      step === 1 &&
      formData.modifications.includes("Otras disposiciones estatutarias") &&
      !formData.other_modification.trim()
    ) {
      missing.push("other_modification");
    }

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

  function renderOptionalInput(
    name: keyof FormData,
    label: string,
    placeholder: string,
    type = "text"
  ) {
    return (
      <label className="constitution-field">
        <span>{label}</span>
        <input
          type={type}
          value={String(formData[name])}
          placeholder={placeholder}
          onChange={(event) => updateField(name, event.target.value)}
        />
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
    placeholder: string,
    required = false
  ) {
    return (
      <label className="constitution-field constitution-field-full">
        <span>
          {label} {required && <b>*</b>}
        </span>
        <textarea
          value={String(formData[name])}
          placeholder={placeholder}
          rows={4}
          onChange={(event) => updateField(name, event.target.value)}
          aria-invalid={fieldError(name)}
        />
        {fieldError(name) && (
          <small>Este campo es obligatorio.</small>
        )}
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
            modificación de estatutos.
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
          <h1>Solicitud de modificación de estatutos</h1>
          <p>
            Cuéntanos qué cambios deseas realizar en tu sociedad
            para que podamos evaluar tu solicitud.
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
                "company_name",
                "Nombre legal de la sociedad",
                "Nombre registrado de la empresa"
              )}

              {renderSelect(
                "company_type",
                "Tipo de sociedad",
                ["SRL", "SAS", "SA", "EIRL", "Otro"]
              )}

              {renderOptionalInput(
                "rnc",
                "RNC (opcional)",
                "Número de RNC"
              )}

              {renderInput(
                "company_address",
                "Domicilio social",
                "Provincia o dirección de la sociedad"
              )}

              {renderOptionalInput(
                "constitution_year",
                "Año de constitución (opcional)",
                "Ej. 2020",
                "number"
              )}

              {renderSelect(
                "company_status",
                "¿La sociedad está operando actualmente?",
                ["Sí", "No", "Está temporalmente inactiva"]
              )}
            </div>
          )}

          {step === 1 && (
            <div className="constitution-fields-grid">
              <div className="constitution-field constitution-field-full">
                <span>¿Qué deseas modificar? <b>*</b></span>

                <div className="modification-options">
                  {modificationOptions.map((option) => (
                    <label key={option}>
                      <input
                        type="checkbox"
                        checked={formData.modifications.includes(option)}
                        onChange={() => toggleOption("modifications", option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>

                {fieldError("modifications") && (
                  <small>Selecciona al menos una modificación.</small>
                )}
              </div>

              {formData.modifications.includes(
                "Otras disposiciones estatutarias"
              ) && (
                <div className="constitution-field constitution-field-full">
                  {renderTextarea(
                    "other_modification",
                    "Especifica qué otras disposiciones deseas modificar",
                    "Describe las disposiciones..."
                  )}
                </div>
              )}

              {renderTextarea(
                "modification_description",
                "Describe los cambios que deseas realizar",
                "Explica brevemente las modificaciones solicitadas.",
                true
              )}

              {renderSelect(
                "partners_agreement",
                "¿Los socios están de acuerdo con las modificaciones?",
                [
                  "Sí, todos están de acuerdo",
                  "No, existen desacuerdos",
                  "Todavía no se ha decidido",
                ]
              )}

              {renderOptionalInput(
                "expected_date",
                "Fecha prevista para realizar los cambios (opcional)",
                "",
                "date"
              )}
            </div>
          )}

          {step === 2 && (
            <div className="constitution-fields-grid">
              <div className="constitution-field constitution-field-full">
                <span>¿Qué documentación tienes disponible?</span>

                <div className="modification-options">
                  {documentOptions.map((option) => (
                    <label key={option}>
                      <input
                        type="checkbox"
                        checked={formData.documents_available.includes(option)}
                        onChange={() =>
                          toggleOption("documents_available", option)
                        }
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {renderSelect(
                "previous_process",
                "¿Has iniciado anteriormente alguna gestión relacionada?",
                [
                  "No, todavía no",
                  "Sí, está en proceso",
                  "Sí, pero no se ha completado",
                  "Sí, ya se realizó una gestión anterior",
                ]
              )}

              {renderTextarea(
                "additional_details",
                "¿Hay algún plazo o situación especial que debamos conocer?",
                "Añade cualquier información que consideres relevante."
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
                "Tu relación con la sociedad",
                [
                  "Propietario",
                  "Socio",
                  "Representante autorizado",
                  "Gerente o administrador",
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
