"use client";

import { useState } from "react";
import { Icon } from "@/components/admin/icons";
import { INPUT_CLASS } from "@/components/admin/ui";

/** Password field with a show/hide toggle. */
export default function PasswordInput({
  id,
  name,
  autoComplete,
  required = true,
  maxLength = 200,
  describedBy,
  invalid,
}: {
  id: string;
  name: string;
  autoComplete: "current-password" | "new-password";
  required?: boolean;
  maxLength?: number;
  describedBy?: string;
  invalid?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
        className={`${INPUT_CLASS} pr-12`}
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-pressed={visible}
        aria-label={visible ? "Passwort verbergen" : "Passwort anzeigen"}
        title={visible ? "Passwort verbergen" : "Passwort anzeigen"}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-800"
      >
        <Icon name={visible ? "eye-off" : "eye"} size={18} />
      </button>
    </div>
  );
}
