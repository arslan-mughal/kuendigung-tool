"use client";

import { useRef, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/admin/icons";
import { buttonClass, type ButtonVariant, type ButtonSize } from "@/components/admin/ui";

/**
 * A button that asks "Are you sure?" in a modal <dialog> before running a
 * Server Action. The action is passed as a (bound) form action.
 */
export default function ConfirmDialog({
  action,
  triggerLabel,
  triggerIcon,
  triggerVariant = "danger",
  triggerSize = "sm",
  iconOnly = false,
  title,
  description,
  confirmLabel,
  confirmVariant = "danger",
  children,
}: {
  action: (formData: FormData) => void | Promise<void>;
  triggerLabel: string;
  triggerIcon?: IconName;
  triggerVariant?: ButtonVariant;
  triggerSize?: ButtonSize;
  /** Show only the icon (the label stays as aria-label/title). */
  iconOnly?: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  confirmVariant?: ButtonVariant;
  /** Extra hidden inputs etc. */
  children?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={iconOnly ? triggerLabel : undefined}
        title={iconOnly ? triggerLabel : undefined}
        className={buttonClass(triggerVariant, triggerSize)}
      >
        {triggerIcon ? <Icon name={triggerIcon} size={15} /> : null}
        {iconOnly ? null : triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        onClick={(event) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-ink-200 bg-white p-0 text-ink-900 shadow-2xl backdrop:bg-ink-900/50 backdrop:backdrop-blur-[2px]"
      >
        <form
          action={action}
          onSubmit={() => dialogRef.current?.close()}
          className="p-6"
        >
          {children}
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Icon name="alert-triangle" size={20} />
            </span>
            <div>
              <h2 className="text-lg font-semibold">{title}</h2>
              <div className="mt-1.5 text-sm text-ink-600">{description}</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonClass("secondary", "md")}
            >
              Abbrechen
            </button>
            <button type="submit" className={buttonClass(confirmVariant === "danger" ? "dark" : confirmVariant, "md")}>
              {confirmLabel}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
