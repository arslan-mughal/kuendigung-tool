import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

/** Hervorgehobener Folge-Link (z. B. vom Ratgeber zum passenden Werkzeug). */
export default function ToolCta({
  href,
  title,
  description,
  external = false,
}: {
  href: string;
  title: string;
  description: string;
  /** Externer Link: öffnet in einem neuen Tab (noopener). */
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-accent-200 bg-gradient-to-br from-accent-50 to-white p-5 shadow-sm transition-colors hover:border-accent-600"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-serif text-lg font-bold leading-snug text-accent-900">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-700">{description}</span>
      </span>
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-700 text-white transition-transform group-hover:translate-x-0.5"
      >
        <ArrowRightIcon size={18} />
      </span>
    </Link>
  );
}
