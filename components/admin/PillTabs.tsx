"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/admin/icons";

export interface PillTab {
  id: string;
  label: string;
  icon?: IconName;
  /** Small count/label shown inside the pill. */
  badge?: string | number;
  content: ReactNode;
}

/**
 * Pill-shaped tabs. Every panel stays mounted (just hidden), so form fields
 * on inactive tabs keep their values and still submit with the form.
 */
export default function PillTabs({
  tabs,
  defaultTab,
  label,
  size = "md",
  fullWidth = false,
}: {
  tabs: PillTab[];
  defaultTab?: string;
  label: string;
  size?: "sm" | "md";
  fullWidth?: boolean;
}) {
  const baseId = useId();
  const [active, setActive] = useState(defaultTab && tabs.some((t) => t.id === defaultTab) ? defaultTab : tabs[0]?.id);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function focusTab(index: number) {
    const tab = tabs[(index + tabs.length) % tabs.length];
    if (!tab) return;
    setActive(tab.id);
    buttonRefs.current[tab.id]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(tabs.length - 1);
    }
  }

  return (
    <div>
      <div className="-mx-1 overflow-x-auto px-1 pb-1">
        <div
          role="tablist"
          aria-label={label}
          className={`inline-flex gap-1 rounded-full bg-ink-100 p-1 ${fullWidth ? "flex w-full" : ""}`}
        >
          {tabs.map((tab, index) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  buttonRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={[
                  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all",
                  size === "sm" ? "px-3.5 py-1.5 text-sm" : "px-4 py-2 text-sm",
                  fullWidth ? "flex-1" : "",
                  selected
                    ? "bg-white text-ink-900 shadow-sm ring-1 ring-ink-200/70"
                    : "text-ink-600 hover:bg-white/60 hover:text-ink-900",
                ].join(" ")}
              >
                {tab.icon ? <Icon name={tab.icon} size={15} /> : null}
                {tab.label}
                {tab.badge !== undefined ? (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-xs leading-none tabular-nums ${
                      selected ? "bg-accent-50 text-accent-800" : "bg-ink-200/70 text-ink-600"
                    }`}
                  >
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== active}
          className="pt-5"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}

export interface PillLinkItem {
  href: string;
  label: string;
  count?: number;
  active: boolean;
}

/** Pill-shaped filter links (server-driven, e.g. ?filter=unread). */
export function PillLinks({ items, label }: { items: PillLinkItem[]; label: string }) {
  return (
    <nav aria-label={label} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="inline-flex gap-1 rounded-full bg-ink-100 p-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              scroll={false}
              className={[
                "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all",
                item.active
                  ? "bg-white text-ink-900 shadow-sm ring-1 ring-ink-200/70"
                  : "text-ink-600 hover:bg-white/60 hover:text-ink-900",
              ].join(" ")}
            >
              {item.label}
              {item.count !== undefined ? (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs leading-none tabular-nums ${
                    item.active ? "bg-accent-50 text-accent-800" : "bg-ink-200/70 text-ink-600"
                  }`}
                >
                  {item.count}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
