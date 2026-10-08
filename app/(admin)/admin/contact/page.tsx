import Link from "next/link";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { isMailConfigured } from "@/lib/mailer";
import { Icon } from "@/components/admin/icons";
import { PillLinks } from "@/components/admin/PillTabs";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import {
  Avatar,
  Badge,
  Card,
  CardHeader,
  EmptyState,
  PageContainer,
  PageHeader,
  buttonClass,
  cx,
  formatDateTimeDE,
  timeAgoDE,
} from "@/components/admin/ui";
import { deleteMessageForm, markReadForm, toggleArchiveForm, toggleStarForm } from "./actions";
import MarkReadOnOpen from "./MarkReadOnOpen";
import ReplyComposer from "./ReplyComposer";

const FILTERS = ["all", "unread", "starred", "answered", "archived"] as const;
type Filter = (typeof FILTERS)[number];

function parseFilter(value: string | undefined): Filter {
  return FILTERS.find((filter) => filter === value) ?? "all";
}

function where(filter: Filter, q: string): Prisma.ContactMessageWhereInput {
  const base: Prisma.ContactMessageWhereInput =
    filter === "archived"
      ? { archived: true }
      : filter === "unread"
        ? { archived: false, read: false }
        : filter === "starred"
          ? { archived: false, starred: true }
          : filter === "answered"
            ? { archived: false, repliedAt: { not: null } }
            : { archived: false };
  if (!q) return base;
  return {
    AND: [
      base,
      {
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { email: { contains: q, mode: "insensitive" } },
          { message: { contains: q, mode: "insensitive" } },
        ],
      },
    ],
  };
}

function href(filter: Filter, q: string, id?: string): string {
  const params = new URLSearchParams();
  if (filter !== "all") params.set("filter", filter);
  if (q) params.set("q", q);
  if (id) params.set("id", id);
  const query = params.toString();
  return `/admin/contact${query ? `?${query}` : ""}`;
}

export default async function AdminContactInboxPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; q?: string; id?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const filter = parseFilter(params.filter);
  const q = (params.q ?? "").trim().slice(0, 100);

  const [messages, total, unread, starred, answered, archived] = await Promise.all([
    prisma.contactMessage.findMany({
      where: where(filter, q),
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.contactMessage.count({ where: { archived: false } }),
    prisma.contactMessage.count({ where: { archived: false, read: false } }),
    prisma.contactMessage.count({ where: { archived: false, starred: true } }),
    prisma.contactMessage.count({ where: { archived: false, repliedAt: { not: null } } }),
    prisma.contactMessage.count({ where: { archived: true } }),
  ]);

  const selectedId = params.id ?? messages[0]?.id;
  const selected = selectedId
    ? await prisma.contactMessage.findUnique({
        where: { id: selectedId },
        include: { replies: { orderBy: { createdAt: "asc" } } },
      })
    : null;

  const counts: Record<Filter, number> = { all: total, unread, starred, answered, archived };
  const labels: Record<Filter, string> = {
    all: "Alle",
    unread: "Ungelesen",
    starred: "Markiert",
    answered: "Beantwortet",
    archived: "Archiv",
  };
  const mailConfigured = isMailConfigured();

  return (
    <PageContainer>
      <PageHeader
        title="Kontakt-Postfach"
        description="Nachrichten aus dem Kontaktformular lesen und direkt per E-Mail beantworten."
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <PillLinks
          label="Postfach filtern"
          items={FILTERS.map((item) => ({
            href: href(item, q),
            label: labels[item],
            count: counts[item],
            active: item === filter,
          }))}
        />
        <form action="/admin/contact" method="get" role="search" className="relative w-full lg:w-72">
          {filter !== "all" ? <input type="hidden" name="filter" value={filter} /> : null}
          <label htmlFor="inbox-search" className="sr-only">
            Nachrichten durchsuchen
          </label>
          <Icon name="search" size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            id="inbox-search"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Name, E-Mail oder Text…"
            className="w-full rounded-full border border-ink-300 bg-white py-2 pl-10 pr-4 text-sm placeholder:text-ink-400 focus:border-accent-600"
          />
        </form>
      </div>

      {messages.length === 0 ? (
        <EmptyState
          icon="inbox"
          title={q ? "Keine Treffer" : filter === "all" ? "Noch keine Nachrichten" : "Hier ist nichts"}
          description={
            q
              ? "Zu deiner Suche gibt es keine Nachrichten."
              : "Neue Nachrichten aus dem Kontaktformular erscheinen hier automatisch."
          }
        />
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <Card padded={false} className="overflow-hidden">
            <ul className="max-h-[calc(100vh-18rem)] divide-y divide-ink-100 overflow-y-auto">
              {messages.map((message) => {
                const active = message.id === selected?.id;
                return (
                  <li key={message.id}>
                    <Link
                      href={href(filter, q, message.id)}
                      scroll={false}
                      aria-current={active ? "true" : undefined}
                      className={cx(
                        "flex gap-3 border-l-4 px-4 py-3.5 transition-colors",
                        active ? "border-accent-600 bg-accent-50/60" : "border-transparent hover:bg-ink-50",
                      )}
                    >
                      <Avatar name={message.name} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className={cx("truncate text-sm", message.read ? "text-ink-700" : "font-semibold text-ink-900")}>
                            {message.name}
                          </p>
                          <span className="shrink-0 text-xs text-ink-400">{timeAgoDE(message.createdAt)}</span>
                        </div>
                        <p className="line-clamp-2 text-sm text-ink-500">{message.message}</p>
                        <div className="mt-1.5 flex items-center gap-1.5">
                          {!message.read ? <Badge tone="accent" dot>Neu</Badge> : null}
                          {message.repliedAt ? <Badge tone="green">Beantwortet</Badge> : null}
                          {message.starred ? <Icon name="star" size={13} className="text-amber-500" /> : null}
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>

          {selected ? (
            <div className="space-y-5">
              {!selected.read ? <MarkReadOnOpen id={selected.id} /> : null}

              <Card>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={selected.name} size={44} />
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-ink-900">{selected.name}</h2>
                      <a href={`mailto:${selected.email}`} className="truncate text-sm text-accent-700 hover:underline">
                        {selected.email}
                      </a>
                      <p className="text-xs text-ink-500">{formatDateTimeDE(selected.createdAt)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <form action={toggleStarForm}>
                      <input type="hidden" name="id" value={selected.id} />
                      <button
                        type="submit"
                        className={buttonClass("secondary", "sm")}
                        aria-pressed={selected.starred}
                      >
                        <Icon name="star" size={15} className={selected.starred ? "text-amber-500" : undefined} />
                        {selected.starred ? "Markiert" : "Markieren"}
                      </button>
                    </form>
                    <form action={markReadForm}>
                      <input type="hidden" name="id" value={selected.id} />
                      <input type="hidden" name="read" value={selected.read ? "false" : "true"} />
                      <button type="submit" className={buttonClass("secondary", "sm")}>
                        <Icon name="mail" size={15} />
                        {selected.read ? "Als ungelesen" : "Als gelesen"}
                      </button>
                    </form>
                    <form action={toggleArchiveForm}>
                      <input type="hidden" name="id" value={selected.id} />
                      <button type="submit" className={buttonClass("secondary", "sm")}>
                        <Icon name="archive" size={15} />
                        {selected.archived ? "Wiederherstellen" : "Archivieren"}
                      </button>
                    </form>
                    <ConfirmDialog
                      action={deleteMessageForm}
                      triggerLabel="Löschen"
                      triggerIcon="trash"
                      title="Nachricht löschen?"
                      description={`Die Nachricht von ${selected.name} und alle gesendeten Antworten werden endgültig gelöscht.`}
                      confirmLabel="Endgültig löschen"
                    >
                      <input type="hidden" name="id" value={selected.id} />
                    </ConfirmDialog>
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap rounded-xl bg-ink-50 p-4 text-sm leading-relaxed text-ink-800">
                  {selected.message}
                </div>
              </Card>

              {selected.replies.length > 0 ? (
                <Card>
                  <CardHeader icon="reply" title="Gesendete Antworten" />
                  <ul className="space-y-3">
                    {selected.replies.map((reply) => (
                      <li key={reply.id} className="rounded-xl border border-accent-200 bg-accent-50/50 p-4">
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-500">
                          <span className="font-medium text-ink-800">{reply.subject}</span>
                          <span>{formatDateTimeDE(reply.createdAt)}</span>
                        </div>
                        <p className="whitespace-pre-wrap text-sm text-ink-700">{reply.body}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : null}

              <Card>
                <CardHeader icon="send" title="Antworten" description="Die Antwort geht per E-Mail direkt an den Absender." />
                <ReplyComposer
                  key={selected.id}
                  messageId={selected.id}
                  name={selected.name}
                  email={selected.email}
                  originalMessage={selected.message}
                  mailConfigured={mailConfigured}
                />
              </Card>
            </div>
          ) : (
            <EmptyState icon="inbox" title="Nachricht auswählen" description="Wähle links eine Nachricht aus." />
          )}
        </div>
      )}
    </PageContainer>
  );
}
