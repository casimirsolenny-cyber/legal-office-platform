
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Phone,
  X,
  MapPin,
} from "lucide-react";

interface AppointmentFormProps {
  serviceName: string;
  areaName: string;
}

export default function AppointmentForm({
  serviceName,
  areaName,
}: AppointmentFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [minimumDate, setMinimumDate] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    modality: "presencial",
    date: "",
    time: "",
    message: "",
  });

  // Calcular la fecha mínima únicamente en el navegador.
  useEffect(() => {
    const today = new Date();

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMinimumDate(formattedDate);
  }, []);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  function closeForm() {
    if (loading) return;

    setIsOpen(false);

    window.setTimeout(() => {
      setSubmitted(false);
    }, 200);
  }

  return (
    <>
      <button
        type="button"
        className="appointment-open-button"
        onClick={() => setIsOpen(true)}
      >
        Agendar cita
        <CalendarDays size={17} />
      </button>

      {isOpen && (
        <div
          className="appointment-overlay"
          onClick={closeForm}
        >
          <div
            className="appointment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="appointment-close"
              onClick={closeForm}
              aria-label="Cerrar formulario"
              disabled={loading}
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <>
                <div className="appointment-header">
                  <span>SOLICITUD DE ATENCIÓN</span>

                  <h2 id="appointment-title">
                    Agenda una cita
                  </h2>

                  <p>
                    Completa los siguientes datos para solicitar
                    una cita con nuestro equipo legal.
                  </p>
                </div>

                <div className="appointment-service-info">
                  <span>ÁREA JURÍDICA</span>
                  <strong>{areaName}</strong>

                  <span>SERVICIO SOLICITADO</span>
                  <strong>{serviceName}</strong>
                </div>

                <form
                  className="appointment-form"
                  onSubmit={handleSubmit}
                >
                  <div className="appointment-field">
                    <label htmlFor="appointment-name">
                      Nombre completo
                    </label>

                    <input
                      id="appointment-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="appointment-form-grid">
                    <div className="appointment-field">
                      <label htmlFor="appointment-email">
                        Correo electrónico
                      </label>

                      <input
                        id="appointment-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="correo@ejemplo.com"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="appointment-field">
                      <label htmlFor="appointment-phone">
                        Teléfono
                      </label>

                      <input
                        id="appointment-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 809 000 0000"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>

                  <div className="appointment-field">
                    <label>Modalidad de atención</label>

                    <div className="appointment-modality">
                      <label>
                        <input
                          type="radio"
                          name="modality"
                          value="presencial"
                          checked={form.modality === "presencial"}
                          onChange={handleChange}
                        />

                        <MapPin size={17} />
                        Presencial
                      </label>

                      <label>
                        <input
                          type="radio"
                          name="modality"
                          value="telefonica"
                          checked={form.modality === "telefonica"}
                          onChange={handleChange}
                        />

                        <Phone size={17} />
                        Telefónica
                      </label>
                    </div>
                  </div>

                  <div className="appointment-form-grid">
                    <div className="appointment-field">
                      <label htmlFor="appointment-date">
                        Fecha preferida
                      </label>

                      <input
                        id="appointment-date"
                        type="date"
                        name="date"
                        min={minimumDate || undefined}
                        value={form.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="appointment-field">
                      <label htmlFor="appointment-time">
                        Horario preferido
                      </label>

                      <select
                        id="appointment-time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">
                          Seleccionar horario
                        </option>

                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="appointment-field">
                    <label htmlFor="appointment-message">
                      Motivo de la consulta
                    </label>

                    <textarea
                      id="appointment-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe brevemente el motivo de tu consulta..."
                      rows={3}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="appointment-submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Procesando solicitud..."
                      : "Enviar solicitud"}

                    {!loading && <CalendarDays size={17} />}
                  </button>

                  <p className="appointment-disclaimer">
                    Esta es una demostración del formulario.
                    Tus datos no se transmiten ni se almacenan.
                  </p>
                </form>
              </>
            ) : (
              <div className="appointment-success">
                <CheckCircle2 size={55} />

                <span>DEMOSTRACIÓN COMPLETADA</span>

                <h2>¡Gracias por tu interés!</h2>

                <p>
                  Has completado la demostración del formulario.
                  Actualmente no se ha enviado ninguna solicitud
                  real ni se ha reservado una cita.
                </p>

                <button
                  type="button"
                  onClick={closeForm}
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
