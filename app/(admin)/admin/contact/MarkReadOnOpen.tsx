"use client";

import { useEffect } from "react";
import { markRead } from "./actions";

/** Marks a message as read shortly after it was opened in the detail pane. */
export default function MarkReadOnOpen({ id }: { id: string }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void markRead(id, true);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [id]);
  return null;
}
