import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { markAsRead, deleteMessage } from "./actions";

function formatDateTimeDE(date: Date): string {
  return date.toLocaleString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminContactInboxPage() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-xl font-bold text-slate-900 mb-6">Kontakt-Postfach</h1>

      {messages.length === 0 ? (
        <p className="text-slate-500">Noch keine Nachrichten.</p>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl border p-4 ${
                msg.read
                  ? "border-slate-200 bg-white"
                  : "border-blue-300 bg-blue-50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-900">
                    {msg.name} — {msg.email}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDateTimeDE(msg.createdAt)}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {!msg.read && (
                    <form action={markAsRead.bind(null, msg.id)}>
                      <button
                        type="submit"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-white"
                      >
                        Gelesen
                      </button>
                    </form>
                  )}
                  <form action={deleteMessage.bind(null, msg.id)}>
                    <button
                      type="submit"
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
                    >
                      Löschen
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-700 whitespace-pre-wrap">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
