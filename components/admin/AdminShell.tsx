"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/(auth)/admin/login/actions";
import { Icon, type IconName } from "@/components/admin/icons";

interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  /** Show the unread-messages counter on this item. */
  badge?: "unread";
}

interface NavGroup {
  label: string | null;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: null,
    items: [{ href: "/admin", label: "Übersicht", icon: "dashboard" }],
  },
  {
    label: "Inhalte",
    items: [
      { href: "/admin/blog", label: "Blog", icon: "pen-line" },
      { href: "/admin/media", label: "Medien", icon: "image" },
      { href: "/admin/pages", label: "SEO & Tool-Seiten", icon: "target" },
    ],
  },
  {
    label: "Wachstum",
    items: [{ href: "/admin/monetization", label: "Monetarisierung", icon: "dollar" }],
  },
  {
    label: "Kommunikation",
    items: [{ href: "/admin/contact", label: "Kontakt-Postfach", icon: "inbox", badge: "unread" }],
  },
  {
    label: "System",
    items: [{ href: "/admin/settings", label: "Einstellungen", icon: "settings" }],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

const COLLAPSE_KEY = "admin-sidebar-collapsed";
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToDesktop(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/** true on >= lg. Server snapshot is `true` so SSR renders the desktop layout. */
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );
}

export default function AdminShell({
  children,
  unreadMessages,
  userEmail,
}: {
  children: ReactNode;
  unreadMessages: number;
  userEmail: string;
}) {
  const pathname = usePathname();
  const isDesktop = useIsDesktop();

  // Two independent states: a drawer on small screens, a collapsible
  // column on large ones. The hamburger toggles whichever one is active.
  const [mobileOpen, setMobileOpen] = useState(false);
  // Desktop: expanded (16rem) or an icon rail (4.5rem). Remembered per browser.
  const [desktopOpen, setDesktopOpen] = useState(true);
  const collapsed = isDesktop && !desktopOpen;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(COLLAPSE_KEY) === "1") setDesktopOpen(false);
    } catch {
      /* storage unavailable: stay expanded */
    }
  }, []);

  function setDesktop(open: boolean) {
    setDesktopOpen(open);
    try {
      window.localStorage.setItem(COLLAPSE_KEY, open ? "0" : "1");
    } catch {
      /* ignore */
    }
  }

  // Ctrl/Cmd + B toggles the desktop sidebar.
  useEffect(() => {
    if (!isDesktop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setDesktop(!desktopOpen);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isDesktop, desktopOpen]);

  // Escape closes the drawer; page scroll is locked while it is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  function isActive(href: string) {
    return href === "/admin" ? pathname === href : pathname.startsWith(href);
  }

  const currentItem = ALL_ITEMS.find((item) => isActive(item.href));
  const initial = (userEmail.charAt(0) || "A").toUpperCase();

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        inert={isDesktop ? false : !mobileOpen}
        className={[
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-ink-900 text-ink-300",
          "transition-[transform,width] duration-200 ease-out motion-reduce:transition-none",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
          collapsed ? "lg:w-[4.5rem]" : "lg:w-64",
        ].join(" ")}
      >
        <div className={["flex h-16 items-center gap-3", collapsed ? "justify-center px-0" : "px-5"].join(" ")}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-600 text-base font-bold text-white shadow-lg shadow-accent-900/40"
          >
            K
          </span>
          {collapsed ? null : (
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">Admin</p>
              <p className="text-xs text-ink-300">Content &amp; SEO</p>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Menü schließen"
            className="ml-auto rounded-lg p-1.5 text-ink-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        <nav
          aria-label="Admin-Navigation"
          className={["flex-1 space-y-5 overflow-y-auto py-4", collapsed ? "px-2" : "px-3"].join(" ")}
        >
          {NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.label ?? `group-${groupIndex}`}>
              {group.label && collapsed ? (
                groupIndex > 0 ? <div aria-hidden="true" className="mx-3 mb-3 border-t border-white/10" /> : null
              ) : group.label ? (
                <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-300">
                  {group.label}
                </p>
              ) : null}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  const count = item.badge === "unread" ? unreadMessages : 0;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      aria-label={collapsed ? item.label : undefined}
                      title={collapsed ? item.label : undefined}
                      className={[
                        "group relative flex items-center rounded-xl py-2.5 text-sm transition-colors",
                        collapsed ? "justify-center px-0" : "gap-3 px-3",
                        active
                          ? "bg-accent-600 font-medium text-white shadow-md shadow-accent-900/30"
                          : "text-ink-300 hover:bg-white/8 hover:text-white",
                      ].join(" ")}
                    >
                      <Icon
                        name={item.icon}
                        size={18}
                        className={active ? "text-white" : "text-ink-300 group-hover:text-white"}
                      />
                      {collapsed ? null : <span className="flex-1">{item.label}</span>}
                      {count > 0 && collapsed ? (
                        <span aria-hidden="true" className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-ink-900" />
                      ) : null}
                      {count > 0 && !collapsed ? (
                        <span
                          className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-xs font-semibold leading-none tabular-nums ${
                            active ? "bg-white text-accent-800" : "bg-amber-400 text-ink-900"
                          }`}
                        >
                          {count > 99 ? "99+" : count}
                          <span className="sr-only"> ungelesen</span>
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className={["space-y-2 border-t border-white/10", collapsed ? "p-2" : "p-3"].join(" ")}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title={collapsed ? "Website ansehen" : undefined}
            aria-label={collapsed ? "Website ansehen" : undefined}
            className={[
              "flex items-center rounded-xl py-2.5 text-sm text-ink-300 transition-colors hover:bg-white/8 hover:text-white",
              collapsed ? "justify-center" : "gap-3 px-3",
            ].join(" ")}
          >
            <Icon name="external-link" size={18} className="text-ink-300" />
            {collapsed ? null : "Website ansehen"}
            <span className="sr-only">(öffnet in neuem Tab)</span>
          </a>
          <div
            className={[
              "flex items-center rounded-xl bg-white/5",
              collapsed ? "flex-col gap-2 p-2" : "gap-3 p-2.5",
            ].join(" ")}
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-100 text-sm font-bold text-accent-800"
            >
              {initial}
            </span>
            {collapsed ? null : (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white" title={userEmail}>
                  {userEmail}
                </p>
                <p className="text-xs text-ink-300">Administrator</p>
              </div>
            )}
            <form action={logoutAction}>
              <button
                type="submit"
                aria-label="Abmelden"
                title="Abmelden"
                className="rounded-lg p-2 text-ink-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="log-out" size={18} />
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink-900/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Content column: shifts right while the sidebar is open on desktop */}
      <div
        className={[
          "flex min-h-screen min-w-0 flex-col transition-[padding] duration-200 motion-reduce:transition-none",
          collapsed ? "lg:pl-[4.5rem]" : "lg:pl-64",
        ].join(" ")}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-200/80 bg-white/80 px-4 backdrop-blur-md sm:px-6">
          <button
            type="button"
            onClick={() => (isDesktop ? setDesktop(!desktopOpen) : setMobileOpen((v) => !v))}
            aria-label={isDesktop ? (collapsed ? "Seitenleiste einblenden" : "Seitenleiste ausblenden") : mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isDesktop ? !collapsed : mobileOpen}
            aria-controls="admin-sidebar"
            title={isDesktop ? `${collapsed ? "Seitenleiste einblenden" : "Seitenleiste ausblenden"} (Strg+B)` : "Menü"}
            className="group flex h-9 items-center gap-2 rounded-lg border border-ink-200 bg-white px-2.5 text-ink-600 shadow-sm transition-colors hover:border-accent-300 hover:bg-accent-50 hover:text-accent-800 focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            <Icon name="panel-left" size={18} />
            <kbd className="hidden rounded border border-ink-200 bg-ink-50 px-1.5 py-0.5 font-sans text-[10px] font-medium text-ink-500 group-hover:border-accent-200 lg:inline">
              Strg B
            </kbd>
          </button>
          <span aria-hidden="true" className="hidden h-5 w-px bg-ink-200 sm:block" />
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="text-ink-400">Admin</span>
            {currentItem && currentItem.href !== "/admin" ? (
              <>
                <Icon name="chevron-right" size={14} className="text-ink-300" />
                <span className="truncate font-medium text-ink-800">{currentItem.label}</span>
              </>
            ) : null}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {unreadMessages > 0 ? (
              <Link
                href="/admin/contact?filter=unread"
                className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-100"
              >
                <Icon name="mail" size={15} />
                {unreadMessages} neu
                <span className="sr-only"> ungelesene Nachrichten</span>
              </Link>
            ) : null}
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-100 text-sm font-bold text-accent-800"
            >
              {initial}
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
