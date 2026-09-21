import { logoutAction } from "@/app/admin/login/actions";

const navItems = [
  { href: "/admin", label: "Übersicht" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/contact", label: "Kontakt-Postfach" },
  { href: "/admin/settings", label: "Einstellungen" },
];

export default function AdminSidebar() {
  return (
    <aside className="w-56 shrink-0 border-r border-ink-200 bg-white min-h-screen flex flex-col">
      <div className="px-5 py-5 border-b border-ink-100">
        <p className="font-semibold text-ink-900 text-sm">Admin</p>
      </div>
      <nav className="flex-1 py-3">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block px-5 py-2.5 text-sm text-ink-700 hover:bg-ink-50 hover:text-accent-700"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-ink-100">
        <form action={logoutAction}>
          <button type="submit" className="text-sm text-ink-500 hover:text-ink-800">
            Abmelden
          </button>
        </form>
      </div>
    </aside>
  );
}
