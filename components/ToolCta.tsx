import Link from "next/link";

export default function ToolCta({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-accent-200 bg-accent-50 p-5 hover:border-accent-400 transition"
    >
      <p className="font-semibold text-accent-900">{title}</p>
      <p className="text-sm text-accent-800 mt-1">{description}</p>
    </Link>
  );
}
