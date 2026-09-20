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
      className="block rounded-xl border border-blue-200 bg-blue-50 p-5 hover:border-blue-400 transition"
    >
      <p className="font-semibold text-blue-900">{title} →</p>
      <p className="text-sm text-blue-800 mt-1">{description}</p>
    </Link>
  );
}
