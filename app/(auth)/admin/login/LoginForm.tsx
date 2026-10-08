"use client";

import { useActionState, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/admin/icons";
import { INPUT_CLASS } from "@/components/admin/ui";
import { loginAction, type LoginState } from "./actions";

const INITIAL_STATE: LoginState = {};

const HIGHLIGHTS = [
  { icon: "lock", title: "Verschlüsselte Sitzung", text: "Der Zugang endet automatisch nach 2 Stunden Inaktivität." } as const,
  { icon: "shield", title: "Schutz vor Angriffen", text: "Wiederholte Fehlversuche werden gesperrt." } as const,
  { icon: "clock", title: "Keine ewige Anmeldung", text: "Beim Schließen des Browsers wirst du abgemeldet." } as const,
];

export default function LoginForm({ expired }: { expired: boolean }) {
  const [state, formAction, isPending] = useActionState(loginAction, INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  function onPasswordKey(event: KeyboardEvent<HTMLInputElement>) {
    setCapsLock(event.getModifierState("CapsLock"));
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-600/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl"
        />

        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-600 text-lg font-bold shadow-lg shadow-accent-900/50">
            K
          </span>
          <span className="text-lg font-semibold">MeinKündigungsschreiben</span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight tracking-tight">
            Dein Content-Cockpit für Blog, SEO und Kontakt.
          </h2>
          <p className="mt-4 text-lg text-ink-300">
            Beiträge schreiben, Seiten optimieren und Anfragen beantworten, alles an einem Ort.
          </p>

          <ul className="mt-10 space-y-5">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-200">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-ink-400">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-ink-500">Geschützter Bereich, nur für Administratoren.</p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center bg-ink-50 px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-600 text-lg font-bold text-white">
              K
            </span>
            <span className="text-lg font-semibold text-ink-900">MeinKündigungsschreiben</span>
          </div>

          <div className="rounded-3xl border border-ink-200/80 bg-white p-7 shadow-xl shadow-ink-900/5 sm:p-9">
            <h1 className="text-2xl font-bold tracking-tight text-ink-900">Willkommen zurück</h1>
            <p className="mt-1.5 text-sm text-ink-500">Melde dich an, um den Admin-Bereich zu öffnen.</p>

            {expired && !state.error ? (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                <Icon name="clock" size={18} className="mt-0.5 shrink-0" />
                <p>Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.</p>
              </div>
            ) : null}

            <form action={formAction} className="mt-7 space-y-5">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-800">
                  E-Mail
                </label>
                <div className="relative">
                  <Icon
                    name="mail"
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoFocus
                    autoComplete="username"
                    inputMode="email"
                    maxLength={254}
                    placeholder="name@beispiel.de"
                    className={`${INPUT_CLASS} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink-800">
                  Passwort
                </label>
                <div className="relative">
                  <Icon
                    name="lock"
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    maxLength={500}
                    onKeyDown={onPasswordKey}
                    onKeyUp={onPasswordKey}
                    onBlur={() => setCapsLock(false)}
                    aria-describedby={capsLock ? "caps-warning" : undefined}
                    className={`${INPUT_CLASS} pl-10 pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                    title={showPassword ? "Passwort verbergen" : "Passwort anzeigen"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-800"
                  >
                    <Icon name={showPassword ? "eye-off" : "eye"} size={18} />
                  </button>
                </div>
                {capsLock ? (
                  <p id="caps-warning" className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-700">
                    <Icon name="alert-triangle" size={14} />
                    Feststelltaste ist aktiv.
                  </p>
                ) : null}
              </div>

              {state.error ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <Icon name="alert-circle" size={18} className="mt-0.5 shrink-0" />
                  <p>{state.error}</p>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isPending}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-600 px-4 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    />
                    Anmelden…
                  </>
                ) : (
                  "Anmelden"
                )}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-ink-500">
            Du wirst nach 2 Stunden Inaktivität oder spätestens nach 12 Stunden automatisch abgemeldet.
          </p>
        </div>
      </main>
    </div>
  );
}
