"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpIcon,
  MessageSquareIcon,
  RotateCcwIcon,
} from "lucide-react";
import { FiX } from "react-icons/fi";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";
import styles from "./ChatWidget.module.css";

const WHATSAPP_URL = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hola, vengo desde la web de Zenkro y quiero cotizar un proyecto."
)}`;

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  content:
    "Hola. Soy el asistente de Zenkro. Puedo contarte qué hacemos, mostrarte proyectos o ayudarte a empezar tu web. ¿Qué tienes en mente?",
};

const CONTEXT_MESSAGES = 12;

export default function ChatWidget({ defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [consentGranted, setConsentGranted] = useState(false);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const abortRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const hasUserMessage = messages.some((message) => message.role === "user");

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !logRef.current) return;
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [isOpen, messages, isLoading, error]);

  const closeChat = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  const sendMessage = async (rawText, { consent = consentGranted } = {}) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };
    const history = [...messages, userMessage];

    setMessages(history);
    setInput("");
    setError("");
    setIsLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: history
            .slice(-CONTEXT_MESSAGES)
            .map(({ role, content }) => ({ role, content })),
          consent,
        }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data.error || "No se pudo obtener respuesta del asistente."
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (requestError) {
      if (requestError.name === "AbortError") return;

      setError(
        requestError.message ||
          "No se pudo obtener respuesta. Escríbenos por WhatsApp."
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setIsLoading(false);
      }
    }
  };

  const resetConversation = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setError("");
    setConsentGranted(false);
    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleAuthorize = () => {
    if (isLoading) return;
    setConsentGranted(true);
    sendMessage("Autorizo enviar mis datos", { consent: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleComposerKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const panelTransition = {
    duration: reduceMotion ? 0 : 0.28,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <div className={styles.root}>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="zenkro-chat"
            id="zenkro-chat"
            className={styles.panel}
            role="dialog"
            aria-label="Asistente de Zenkro"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={panelTransition}
            style={{ transformOrigin: "bottom right" }}
          >
          <header className={styles.header}>
            <div className={styles.headerText}>
              <p className={styles.title}>Asistente Zenkro</p>
              <p className={styles.subtitle}>Respuestas con IA</p>
            </div>
            <div className={styles.headerActions}>
              <button
                type="button"
                className={`${styles.reset} maskBtnReveal`}
                onClick={resetConversation}
                aria-label="Nueva conversación"
                disabled={!hasUserMessage && !isLoading && !error}
              >
                <RotateCcwIcon aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`${styles.close} maskBtnReveal`}
                onClick={closeChat}
                aria-label="Cerrar asistente"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          </header>

          <div
            className={styles.messages}
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Conversación"
          >
            {messages.map((message) => (
              <motion.p
                key={message.id}
                className={`${styles.message} ${
                  message.role === "user"
                    ? styles.userMessage
                    : styles.assistantMessage
                }`}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {message.content}
              </motion.p>
            ))}

            {isLoading && (
              <p className={`${styles.message} ${styles.assistantMessage}`}>
                <span className={styles.typing} aria-label="Escribiendo">
                  <span />
                  <span />
                  <span />
                </span>
              </p>
            )}
          </div>

          {error && (
            <div className={styles.error} role="alert">
              <p>{error}</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablar por WhatsApp
              </a>
            </div>
          )}

          <div className={styles.consentBar}>
            {consentGranted ? (
              <p className={styles.consentGranted}>Datos autorizados para envío.</p>
            ) : (
              <button
                type="button"
                className={styles.consentButton}
                onClick={handleAuthorize}
                disabled={isLoading}
              >
                Autorizo enviar mis datos
              </button>
            )}
            <a
              className={styles.consentLink}
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de datos
            </a>
          </div>

          <form className={styles.composer} onSubmit={handleSubmit}>
            <label className="visuallyHidden" htmlFor="zenkro-chat-input">
              Escribe tu mensaje
            </label>
            <textarea
              ref={inputRef}
              id="zenkro-chat-input"
              className={styles.input}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder="Escribe tu pregunta…"
              rows={1}
              maxLength={1000}
              aria-label="Mensaje para el asistente"
            />
            <Button
              type="submit"
              loading={isLoading}
              disabled={isLoading || !input.trim()}
              className={styles.send}
              aria-label="Enviar mensaje"
            >
              {!isLoading && <ArrowUpIcon aria-hidden="true" />}
            </Button>
          </form>

          <a
            className={styles.whatsappLink}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            ¿Prefieres hablar con una persona? Escríbenos por WhatsApp
          </a>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        className={`${styles.launcher} maskBtnReveal`}
        onClick={() => (isOpen ? closeChat() : setIsOpen(true))}
        aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente de Zenkro"}
        aria-expanded={isOpen}
        aria-controls="zenkro-chat"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "chat"}
            className={styles.launcherIcon}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: isOpen ? -90 : 90, scale: 0.7 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: isOpen ? 90 : -90, scale: 0.7 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            {isOpen ? (
              <FiX aria-hidden="true" />
            ) : (
              <MessageSquareIcon aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
