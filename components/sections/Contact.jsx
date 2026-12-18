"use client";

import { useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useToast } from "@/components/ui/Toast";
import { site } from "@/data/site";
import styles from "./Contact.module.css";

const initialValues = { name: "", email: "", message: "" };

function buildWhatsAppMessage(values) {
  return [
    `Hola, soy ${values.name.trim()}.`,
    `Mi correo: ${values.email.trim()}`,
    "",
    values.message.trim(),
  ].join("\n");
}

function buildWhatsAppUrl(values) {
  const text = encodeURIComponent(buildWhatsAppMessage(values));
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

function openWhatsApp(url) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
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

  if (name === "message") {
    if (!value) return "Cuéntanos brevemente qué necesitas.";
    if (value.length < 15) {
      return "Añade algo más de detalle (mínimo 15 caracteres).";
    }
    return undefined;
  }

  return undefined;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const fieldRefs = useRef({});
  const { toast } = useToast();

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

  const validate = () => {
    const nextErrors = {};

    ["name", "email", "message"].forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) nextErrors[field] = error;
    });

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstError = ["name", "email", "message"].find(
      (field) => nextErrors[field]
    );

    if (firstError) {
      fieldRefs.current[firstError]?.focus();
      toast.error("Revisa el formulario", {
        message: nextErrors[firstError],
      });
      return;
    }

    const url = buildWhatsAppUrl(values);
    setWhatsappUrl(url);
    setStatus("opening");

    const toastId = toast.loading("Abriendo WhatsApp", {
      message: "Revisa el mensaje y pulsa enviar para completar el contacto.",
    });

    openWhatsApp(url);

    window.setTimeout(() => {
      setStatus("success");
      toast.update(toastId, {
        type: "success",
        title: "WhatsApp abierto",
        message:
          "Revisa el mensaje y pulsa enviar para completar el contacto.",
      });
    }, 250);
  };

  return (
    <section
      className={styles.section}
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.head} distance={12}>
          <p className={styles.eyebrow}>Contacto</p>
          <h2 id="contact-title" className={styles.title}>
            ¿Hacemos algo memorable?
          </h2>
          <p className={styles.lead}>
            Cuéntanos qué tienes en mente. Te responderemos con una propuesta
            clara para empezar.
          </p>
        </Reveal>

        <Reveal className={styles.formWrap} delay={0.08} distance={12}>
          {status === "success" ? (
            <div className={styles.success} role="status" aria-live="polite">
              <span className={styles.successIcon} aria-hidden="true">
                <FaWhatsapp />
              </span>
              <h3 className={styles.successTitle}>
                Ya casi está{values.name ? `, ${values.name.trim()}` : ""}.
              </h3>
              <p className={styles.successText}>
                Hemos preparado tu mensaje en WhatsApp. Solo tienes que pulsar{" "}
                <strong>Enviar</strong> en la conversación. Si no se abrió
                automáticamente, usa el botón de abajo.
              </p>
              <div className={styles.successActions}>
                {whatsappUrl && (
                  <a
                    className={`${styles.whatsappLink} maskBtn`}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Abrir WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  className={styles.reset}
                  onClick={() => {
                    setValues(initialValues);
                    setErrors({});
                    setWhatsappUrl("");
                    setStatus("idle");
                  }}
                >
                  Escribir otro mensaje
                </button>
              </div>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Nombre
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.name = node;
                  }}
                  className={styles.input}
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p className={styles.error} id="name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Correo electrónico
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.email = node;
                  }}
                  className={styles.input}
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="nombre@empresa.com"
                  autoComplete="email"
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p className={styles.error} id="email-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={`${styles.field} ${styles.full}`}>
                <label className={styles.label} htmlFor="message">
                  Cuéntanos sobre tu proyecto
                </label>
                <textarea
                  ref={(node) => {
                    fieldRefs.current.message = node;
                  }}
                  className={styles.textarea}
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Qué necesitas, en qué punto estás y qué te gustaría conseguir."
                  rows={5}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p className={styles.error} id="message-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className={styles.actions}>
                <p className={styles.note}>
                  Al enviar se abrirá WhatsApp con tu mensaje listo. Sin
                  compromiso.
                </p>
                <Button type="submit" loading={status === "opening"}>
                  Enviar por WhatsApp
                </Button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
