"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PillTabs from "@/components/admin/PillTabs";
import { Icon } from "@/components/admin/icons";
import { Badge, Card, EmptyState, INPUT_CLASS, buttonClass } from "@/components/admin/ui";

export interface StaticRow {
  path: string;
  label: string;
  group: string;
  groupLabel: string;
  /** Effective title (override, else default); "" = from layout. */
  title: string;
  description: string;
  customized: boolean;
  editHref: string;
}

export interface DynamicRow {
  id: string;
  slug: string;
  pageName: string;
  metaTitle: string;
  faqCount: number;
  updated: string;
}

type Filter = "all" | "custom" | string;

function StaticList({ rows, groups }: { rows: StaticRow[]; groups: Array<{ id: string; label: string }> }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (filter === "custom" && !row.customized) return false;
      if (filter !== "all" && filter !== "custom" && row.group !== filter) return false;
      if (!needle) return true;
      return (
        row.label.toLowerCase().includes(needle) ||
        row.path.toLowerCase().includes(needle) ||
        row.title.toLowerCase().includes(needle)
      );
    });
  }, [rows, query, filter]);

  const customCount = rows.filter((row) => row.customized).length;
  const chips: Array<{ id: Filter; label: string; count: number }> = [
    { id: "all", label: "Alle", count: rows.length },
    { id: "custom", label: "Angepasst", count: customCount },
    ...groups.map((group) => ({
      id: group.id,
      label: group.label,
      count: rows.filter((row) => row.group === group.id).length,
    })),
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 basis-64">
          <Icon
            name="search"
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Seite, URL oder Titel suchen…"
            aria-label="Seiten durchsuchen"
            className={`${INPUT_CLASS} pl-10`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              aria-pressed={filter === chip.id}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === chip.id
                  ? "bg-ink-900 text-white"
                  : "bg-white text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
              }`}
            >
              {chip.label}
              <span className={`text-xs tabular-nums ${filter === chip.id ? "text-ink-300" : "text-ink-400"}`}>
                {chip.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon="search" title="Keine Seite gefunden" description="Versuche einen anderen Suchbegriff oder Filter." />
      ) : (
        <Card padded={false}>
          <ul className="divide-y divide-ink-100">
            {visible.map((row) => (
              <li key={row.path}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-ink-50/70">
                  <div className="min-w-0 flex-1 basis-72">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-ink-900">{row.label}</p>
                      <Badge tone="neutral">{row.groupLabel}</Badge>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-ink-500">{row.path}</p>
                    <p className="mt-1.5 line-clamp-1 text-sm text-ink-700">
                      {row.title || <span className="text-ink-400">Titel aus dem Layout</span>}
                    </p>
                    {row.description ? (
                      <p className="line-clamp-1 text-xs text-ink-500">{row.description}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2">
                    {row.customized ? (
                      <Badge tone="accent" dot>
                        Angepasst
                      </Badge>
                    ) : (
                      <Badge tone="neutral">Standard</Badge>
                    )}
                    <a
                      href={row.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-2 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-800"
                      title="Seite ansehen"
                    >
                      <Icon name="external-link" size={16} />
                      <span className="sr-only">{row.label} ansehen (öffnet in neuem Tab)</span>
                    </a>
                    <Link href={row.editHref} className={buttonClass("secondary", "sm")}>
                      <Icon name="edit" size={14} />
                      Edit
                      <span className="sr-only"> {row.label}</span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

function DynamicList({ rows }: { rows: DynamicRow[] }) {
  if (rows.length === 0) {
    return (
      <EmptyState
        icon="file-text"
        title="Noch keine eigenen Seiten angelegt"
        description="Lege die erste Seite an, um Meta Title, Meta Description, H1 und FAQ-Schema für eine Seite unter /kuendigung/… zu verwalten."
        action={
          <Link href="/admin/pages/new" className={buttonClass("primary")}>
            <Icon name="plus" size={16} />
            Neue Page Anlegen
          </Link>
        }
      />
    );
  }
  return (
    <Card padded={false}>
      <ul className="divide-y divide-ink-100">
        {rows.map((row) => (
          <li key={row.id}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-ink-50/70">
              <div className="min-w-0 flex-1 basis-72">
                <p className="font-mono text-sm font-medium text-ink-900">/kuendigung/{row.slug}</p>
                <p className="mt-0.5 text-xs text-ink-500">{row.pageName}</p>
                <p className="mt-1.5 line-clamp-1 text-sm text-ink-700">{row.metaTitle}</p>
              </div>
              <div className="flex items-center gap-2">
                {row.faqCount > 0 ? <Badge tone="blue">{row.faqCount} FAQ</Badge> : <Badge tone="neutral">Kein FAQ</Badge>}
                <span className="hidden text-xs text-ink-400 sm:inline">{row.updated}</span>
                <a
                  href={`/kuendigung/${row.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-800"
                  title="Seite ansehen"
                >
                  <Icon name="external-link" size={16} />
                  <span className="sr-only">{row.slug} ansehen (öffnet in neuem Tab)</span>
                </a>
                <Link href={`/admin/pages/${encodeURIComponent(row.slug)}`} className={buttonClass("secondary", "sm")}>
                  <Icon name="edit" size={14} />
                  Edit
                  <span className="sr-only"> {row.slug}</span>
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function SeoPagesBrowser({
  staticRows,
  dynamicRows,
  groups,
}: {
  staticRows: StaticRow[];
  dynamicRows: DynamicRow[];
  groups: Array<{ id: string; label: string }>;
}) {
  return (
    <PillTabs
      label="Seitenarten"
      tabs={[
        {
          id: "existing",
          label: "Bestehende Seiten & Tools",
          icon: "globe",
          badge: staticRows.length,
          content: <StaticList rows={staticRows} groups={groups} />,
        },
        {
          id: "custom",
          label: "Eigene Seiten",
          icon: "file-text",
          badge: dynamicRows.length,
          content: <DynamicList rows={dynamicRows} />,
        },
      ]}
    />
  );
}
