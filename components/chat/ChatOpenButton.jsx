"use client";

import Button from "@/components/ui/Button";

export const OPEN_CHAT_EVENT = "zenkro:open-chat";

export default function ChatOpenButton({
  children,
  variant = "amber",
  className = "",
}) {
  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
    >
      {children}
    </Button>
  );
}
