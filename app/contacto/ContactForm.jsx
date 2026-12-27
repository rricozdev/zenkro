"use client";

import { useRef, useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon, MessageCircleIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";
import styles from "./ContactForm.module.css";

const projectTypes = [
  "Diseño y desarrollo web",
  "Comercio electrónico",
  "Software a medida",
  "Automatización de procesos",
  "Inteligencia artificial",
  "Otro",
];

const initialValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  description: "",
};

function buildWhatsAppMessage(values) {
  return [
    `Hola, soy ${values.name.trim()}.`,
    `Correo: ${values.email.trim()}`,
    values.company.trim() ? `Empresa: ${values.company.trim()}` : null,
    `Tipo de proyecto: ${values.projectType}`,
    values.budget.trim()
      ? `Presupuesto estimado: ${values.budget.trim()}`
      : null,
    "",
    values.description.trim(),
  ]
    .filter(Boolean)
    .join("\n");
}

function buildWhatsAppUrl(values) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    buildWhatsAppMessage(values)
  )}`;
}

function validateField(name, rawValue) {
  const value = rawValue.trim();

  if (name === "name") {
    if (!value) return "Escribe tu nombre.";
    if (value.length < 2) return "El nombre es demasiado corto.";
    return undefined;
  }

  if (name === "email") {
    if (!value) return "Escribe tu correo electrónico.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return "Revisa el formato del correo electrónico.";
    }
    return undefined;
  }

  if (name === "projectType") {
    if (!value) return "Elige el tipo de proyecto.";
    return undefined;
  }

  if (name === "description") {
    if (!value) return "Cuéntanos qué necesitas construir o mejorar.";
    if (value.length < 20) {
      return "Añade un poco más de contexto (mínimo 20 caracteres).";
    }
    return undefined;
  }

  return undefined;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const fieldRefs = useRef({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validateField(name, value);
    setErrors((current) => ({ ...current, [name]: error }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};
    const requiredFields = ["name", "email", "projectType", "description"];

    requiredFields.forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) nextErrors[field] = error;
    });

    setErrors(nextErrors);

    const firstError = requiredFields.find((field) => nextErrors[field]);

    if (firstError) {
      fieldRefs.current[firstError]?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    setWhatsappUrl("");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (response.ok && data?.ok) {
        setStatus("success");
        return;
      }

      setWhatsappUrl(buildWhatsAppUrl(values));
      setErrorMessage(
        data?.error ||
          "No pudimos enviar tu mensaje en este momento. Escríbenos por WhatsApp para no perder tu solicitud."
      );
      setStatus("error");
    } catch {
      setWhatsappUrl(buildWhatsAppUrl(values));
      setErrorMessage(
        "No pudimos conectar con el formulario. Revisa tu conexión o escríbenos por WhatsApp."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span className={styles.successIcon} aria-hidden="true">
          <CheckCircle2Icon />
        </span>
        <h3 className={styles.successTitle}>
          Gracias{values.name.trim() ? `, ${values.name.trim()}` : ""}. Tu
          mensaje fue enviado.
        </h3>
        <p className={styles.successText}>
          Revisaremos la información que compartiste y nos pondremos en
          contacto para conversar sobre tu proyecto.
        </p>
        <button
          type="button"
          className={styles.resetButton}
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setStatus("idle");
          }}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-name">
          Nombre <span aria-hidden="true">*</span>
        </label>
        <input
          ref={(node) => {
            fieldRefs.current.name = node;
          }}
          className={styles.input}
          id="contact-name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tu nombre"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p className={styles.error} id="contact-name-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-email">
          Correo electrónico <span aria-hidden="true">*</span>
        </label>
        <input
          ref={(node) => {
            fieldRefs.current.email = node;
          }}
          className={styles.input}
          id="contact-email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="nombre@empresa.com"
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email && (
          <p className={styles.error} id="contact-email-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-company">
          Empresa <span className={styles.optional}>(opcional)</span>
        </label>
        <input
          className={styles.input}
          id="contact-company"
          name="company"
          type="text"
          value={values.company}
          onChange={handleChange}
          placeholder="Nombre de tu empresa o negocio"
          autoComplete="organization"
        />
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>
          Tipo de proyecto <span aria-hidden="true">*</span>
        </legend>
        <div
          className={styles.options}
          role="radiogroup"
          aria-required="true"
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={
            errors.projectType ? "contact-projectType-error" : undefined
          }
        >
          {projectTypes.map((type) => (
            <label
              key={type}
              className={`${styles.option} ${
                values.projectType === type ? styles.optionSelected : ""
              }`}
            >
              <input
                ref={
                  type === projectTypes[0]
                    ? (node) => {
                        fieldRefs.current.projectType = node;
                      }
                    : undefined
                }
                type="radio"
                name="projectType"
                value={type}
                checked={values.projectType === type}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
        {errors.projectType && (
          <p className={styles.error} id="contact-projectType-error" role="alert">
            {errors.projectType}
          </p>
        )}
      </fieldset>

      <div className={`${styles.field} ${styles.full}`}>
        <label className={styles.label} htmlFor="contact-budget">
          Presupuesto estimado <span className={styles.optional}>(opcional)</span>
        </label>
        <input
          className={styles.input}
          id="contact-budget"
          name="budget"
          type="text"
          value={values.budget}
          onChange={handleChange}
          placeholder="Rango o monto aproximado en COP"
        />
      </div>

      <div className={`${styles.field} ${styles.full}`}>
        <label className={styles.label} htmlFor="contact-description">
          Descripción del proyecto <span aria-hidden="true">*</span>
        </label>
        <textarea
          ref={(node) => {
            fieldRefs.current.description = node;
          }}
          className={styles.textarea}
          id="contact-description"
          name="description"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Qué necesitas construir, mejorar o automatizar. Cuéntanos en qué punto estás y qué te gustaría conseguir."
          rows={6}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "contact-description-error" : undefined
          }
        />
        {errors.description && (
          <p className={styles.error} id="contact-description-error" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      {status === "error" && (
        <div className={styles.formError} role="alert">
          <p>{errorMessage}</p>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappFallback}
            >
              <FaWhatsapp aria-hidden="true" />
              Continuar por WhatsApp
            </a>
          )}
        </div>
      )}

      <div className={styles.actions}>
        <p className={styles.note}>
          Usamos tus datos solo para responder sobre este proyecto.{" "}
          <a href="/privacidad" target="_blank" rel="noopener noreferrer">
            Política de datos
          </a>
          .
        </p>
        <Button
          type="submit"
          variant="dark"
          loading={status === "submitting"}
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Enviando…" : "Enviar mensaje"}
          {status !== "submitting" && (
            <ArrowRightIcon aria-hidden="true" />
          )}
        </Button>
      </div>

      {status === "error" && (
        <p className={styles.fallbackHint}>
          <MessageCircleIcon aria-hidden="true" />
          Si prefieres, también puedes escribirnos directo por WhatsApp o correo.
        </p>
      )}
    </form>
  );
}
