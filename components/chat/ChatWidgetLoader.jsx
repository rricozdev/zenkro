"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageSquareIcon } from "lucide-react";
import WhatsAppFloatButton from "./WhatsAppFloatButton";
import styles from "./ChatWidget.module.css";

const ChatWidget = dynamic(() => import("./ChatWidget"), {
  ssr: false,
  loading: () => null,
});

export default function ChatWidgetLoader() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const handleOpen = () => setActivated(true);
    window.addEventListener("zenkro:open-chat", handleOpen);
    return () => window.removeEventListener("zenkro:open-chat", handleOpen);
  }, []);

  if (activated) {
    return <ChatWidget defaultOpen />;
  }

  return (
    <div className={styles.root}>
      <WhatsAppFloatButton />
      <button
        type="button"
        className={`${styles.launcher} maskBtnReveal`}
        onClick={() => setActivated(true)}
        aria-label="Abrir asistente de Zenkro"
        aria-expanded="false"
        aria-controls="zenkro-chat"
      >
        <span className={styles.launcherIcon}>
          <MessageSquareIcon aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
