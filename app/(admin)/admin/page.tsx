import Link from "next/link";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { analyzeSeo, type SeoCheck } from "@/lib/seo-analysis";
import { STATIC_PAGES } from "@/lib/static-pages";
import { Icon } from "@/components/admin/icons";
import ScoreRing from "@/components/admin/ScoreRing";
import {
  Avatar,
  Badge,
  Card,
  CardHeader,
  EmptyState,
  PageContainer,
  StatCard,
  buttonClass,
  formatDateTimeDE,
  scoreTone,
  timeAgoDE,
} from "@/components/admin/ui";

const TIME_ZONE = "Europe/Berlin";
const CHART_DAYS = 14;

function greeting(now: Date): string {
  const hour = Number(
    now.toLocaleString("de-DE", { hour: "numeric", hour12: false, timeZone: TIME_ZONE }),
  );
  if (hour < 11) return "Guten Morgen";
  if (hour < 18) return "Guten Tag";
  return "Guten Abend";
}

function dayKey(date: Date): string {
  return date.toLocaleDateString("sv-SE", { timeZone: TIME_ZONE }); // YYYY-MM-DD
}

function worstCheck(checks: SeoCheck[]): SeoCheck | undefined {
  const bad = checks.filter((c) => c.status === "bad").sort((a, b) => b.weight - a.weight);
  if (bad.length > 0) return bad[0];
  return checks.filter((c) => c.status === "warn").sort((a, b) => b.weight - a.weight)[0];
}

export default async function AdminDashboardPage() {
  const session = await requireAdmin();
  const now = new Date();
  const since = new Date(now.getTime() - CHART_DAYS * 24 * 60 * 60 * 1000);

  const [posts, unreadCount, totalMessages, recentMessages, chartMessages, overrideCount, customPageCount, mediaCount] =
    await Promise.all([
      prisma.blogPost.findMany({
        orderBy: { updatedAt: "desc" },
        select: {
          id: true,
          title: true,
          slug: true,
          published: true,
          updatedAt: true,
          metaTitle: true,
          metaDescription: true,
          focusKeyword: true,
          featuredImage: true,
          featuredImageAlt: true,
          contentMarkdown: true,
        },
      }),
      prisma.contactMessage.count({ where: { read: false, archived: false } }),
      prisma.contactMessage.count({ where: { archived: false } }),
      prisma.contactMessage.findMany({
        where: { archived: false },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, email: true, message: true, read: true, createdAt: true, repliedAt: true },
      }),
      prisma.contactMessage.findMany({
        where: { createdAt: { gte: since } },
        select: { createdAt: true },
      }),
      prisma.staticPageSetting.count(),
      prisma.pageSetting.count(),
      prisma.mediaAsset.count(),
    ]);

  const analyzed = posts.map((post) => ({
    post,
    report: analyzeSeo({
      title: post.title,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      slug: post.slug,
      focusKeyword: post.focusKeyword,
      markdown: post.contentMarkdown,
      featuredImage: post.featuredImage,
      featuredImageAlt: post.featuredImageAlt,
    }),
  }));

  const published = analyzed.filter((item) => item.post.published);
  const drafts = analyzed.length - published.length;
  const averageScore =
    published.length > 0
      ? Math.round(published.reduce((sum, item) => sum + item.report.score, 0) / published.length)
      : null;
  const needsWork = [...published]
    .filter((item) => item.report.score < 80)
    .sort((a, b) => a.report.score - b.report.score)
    .slice(0, 5);
  const withoutKeyword = published.filter((item) => !item.post.focusKeyword.trim()).length;

  // Messages per day for the bar chart.
  const perDay = new Map<string, number>();
  for (const message of chartMessages) {
    const key = dayKey(message.createdAt);
    perDay.set(key, (perDay.get(key) ?? 0) + 1);
  }
  const days = Array.from({ length: CHART_DAYS }, (_, index) => {
    const date = new Date(now.getTime() - (CHART_DAYS - 1 - index) * 24 * 60 * 60 * 1000);
    const key = dayKey(date);
    return {
      key,
      count: perDay.get(key) ?? 0,
      label: date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", timeZone: TIME_ZONE }),
    };
  });
  const maxCount = Math.max(1, ...days.map((day) => day.count));
  const messagesInPeriod = days.reduce((sum, day) => sum + day.count, 0);

  const dateLabel = now.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  });

  return (
    <PageContainer>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-800 via-accent-700 to-accent-600 p-6 text-white shadow-lg shadow-accent-900/20 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-accent-300/20 blur-2xl"
        />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-accent-100">{dateLabel}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{greeting(now)} 👋</h1>
            <p className="mt-2 max-w-xl text-accent-100">
              {unreadCount > 0
                ? `Du hast ${unreadCount} ungelesene ${unreadCount === 1 ? "Nachricht" : "Nachrichten"}.`
                : "Keine ungelesenen Nachrichten."}{" "}
              {needsWork.length > 0
                ? `${needsWork.length} veröffentlichte${needsWork.length === 1 ? "r Beitrag hat" : " Beiträge haben"} SEO-Potenzial.`
                : published.length > 0
                  ? "Alle veröffentlichten Beiträge sind SEO-seitig gut aufgestellt."
                  : ""}
            </p>
            {session.lastLoginAt ? (
              <p className="mt-3 text-xs text-accent-200">
                Letzte Anmeldung: {formatDateTimeDE(session.lastLoginAt)}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/blog/new"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-accent-800 shadow-sm transition-colors hover:bg-accent-50"
            >
              <Icon name="plus" size={16} />
              Neuer Beitrag
            </Link>
            <Link
              href="/admin/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/25"
            >
              <Icon name="inbox" size={16} />
              Postfach
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Kennzahlen" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Veröffentlichte Beiträge"
          value={published.length}
          hint={`${drafts} ${drafts === 1 ? "Entwurf" : "Entwürfe"}`}
          icon="pen-line"
          href="/admin/blog"
        />
        <StatCard
          label="Ungelesene Nachrichten"
          value={unreadCount}
          hint={`${totalMessages} im Postfach`}
          icon="mail"
          href="/admin/contact?filter=unread"
          tone="amber"
        />
        <StatCard
          label="Angepasste Seiten"
          value={overrideCount + customPageCount}
          hint={`${overrideCount} von ${STATIC_PAGES.length} Bestandsseiten · ${customPageCount} eigene`}
          icon="target"
          href="/admin/pages"
          tone="blue"
        />
        <StatCard label="Medien" value={mediaCount} hint="Bilder in der Bibliothek" icon="image" href="/admin/media" tone="ink" />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* SEO health */}
        <Card className="lg:col-span-2">
          <CardHeader
            icon="trending-up"
            title="SEO-Gesundheit der Beiträge"
            description="Durchschnitt aller veröffentlichten Beiträge, live berechnet."
            action={
              <Link href="/admin/blog" className={buttonClass("secondary", "sm")}>
                Alle Beiträge
              </Link>
            }
          />

          {published.length === 0 ? (
            <EmptyState
              icon="pen-line"
              title="Noch keine veröffentlichten Beiträge"
              description="Sobald ein Beitrag veröffentlicht ist, siehst du hier seine SEO-Bewertung."
              action={
                <Link href="/admin/blog/new" className={buttonClass("primary")}>
                  Ersten Beitrag schreiben
                </Link>
              }
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-[auto_1fr]">
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-ink-50 px-8 py-6">
                <ScoreRing score={averageScore ?? 0} size={104} stroke={9} />
                <p className={`text-sm font-semibold ${scoreTone(averageScore ?? 0).text}`}>
                  {scoreTone(averageScore ?? 0).label}
                </p>
                <p className="text-center text-xs text-ink-500">
                  Ø über {published.length} {published.length === 1 ? "Beitrag" : "Beiträge"}
                </p>
              </div>

              <div className="min-w-0">
                {withoutKeyword > 0 ? (
                  <p className="mb-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    <Icon name="alert-triangle" size={16} className="shrink-0" />
                    {withoutKeyword} veröffentlichte{withoutKeyword === 1 ? "r Beitrag hat" : " Beiträge haben"} kein
                    Fokus-Keyword.
                  </p>
                ) : null}

                {needsWork.length === 0 ? (
                  <p className="flex items-center gap-2 text-sm text-accent-800">
                    <Icon name="check-circle" size={18} />
                    Alle veröffentlichten Beiträge erreichen mindestens 80 Punkte.
                  </p>
                ) : (
                  <>
                    <p className="mb-2 text-sm font-medium text-ink-700">Hier lohnt sich Nacharbeit:</p>
                    <ul className="divide-y divide-ink-100">
                      {needsWork.map(({ post, report }) => {
                        const issue = worstCheck(report.checks);
                        return (
                          <li key={post.id}>
                            <Link
                              href={`/admin/blog/${post.id}/edit`}
                              className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-ink-50"
                            >
                              <ScoreRing score={report.score} size={40} stroke={4} />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-ink-900 group-hover:text-accent-700">
                                  {post.title}
                                </p>
                                {issue ? (
                                  <p className="truncate text-xs text-ink-500">
                                    {issue.label}: {issue.detail}
                                  </p>
                                ) : null}
                              </div>
                              <Icon name="chevron-right" size={16} className="shrink-0 text-ink-300" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
              </div>
            </div>
          )}
        </Card>

        {/* Messages */}
        <Card>
          <CardHeader
            icon="mail"
            title="Nachrichten"
            description={`${messagesInPeriod} in den letzten ${CHART_DAYS} Tagen`}
          />
          <div className="flex h-20 items-end gap-1" role="img" aria-label={`Nachrichten pro Tag, letzte ${CHART_DAYS} Tage`}>
            {days.map((day) => (
              <div
                key={day.key}
                title={`${day.label}: ${day.count}`}
                className={`flex-1 rounded-t-md ${day.count > 0 ? "bg-accent-600" : "bg-ink-100"}`}
                style={{ height: `${day.count > 0 ? Math.max(14, (day.count / maxCount) * 100) : 6}%` }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-ink-400" aria-hidden="true">
            <span>{days[0]?.label}</span>
            <span>heute</span>
          </div>

          {recentMessages.length === 0 ? (
            <p className="mt-5 text-sm text-ink-500">Noch keine Nachrichten.</p>
          ) : (
            <ul className="mt-5 divide-y divide-ink-100">
              {recentMessages.map((message) => (
                <li key={message.id}>
                  <Link
                    href={`/admin/contact?id=${message.id}`}
                    className="flex items-start gap-3 rounded-xl px-1 py-2.5 transition-colors hover:bg-ink-50"
                  >
                    <Avatar name={message.name} size={34} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`truncate text-sm ${message.read ? "text-ink-700" : "font-semibold text-ink-900"}`}>
                          {message.name}
                        </p>
                        {!message.read ? (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-label="ungelesen" />
                        ) : null}
                        <span className="ml-auto shrink-0 text-xs text-ink-400">{timeAgoDE(message.createdAt, now)}</span>
                      </div>
                      <p className="truncate text-xs text-ink-500">{message.message}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Recent posts */}
      <Card className="mt-6" padded={false}>
        <div className="p-5 pb-0 sm:p-6 sm:pb-0">
          <CardHeader
            icon="file-text"
            title="Zuletzt bearbeitet"
            action={
              <Link href="/admin/blog/new" className={buttonClass("primary", "sm")}>
                <Icon name="plus" size={15} />
                Neuer Beitrag
              </Link>
            }
          />
        </div>
        {analyzed.length === 0 ? (
          <p className="px-6 pb-6 text-sm text-ink-500">Noch keine Beiträge.</p>
        ) : (
          <ul className="divide-y divide-ink-100 pb-2">
            {analyzed.slice(0, 5).map(({ post, report }) => (
              <li key={post.id}>
                <Link
                  href={`/admin/blog/${post.id}/edit`}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 transition-colors hover:bg-ink-50 sm:px-6"
                >
                  <div className="min-w-0 flex-1 basis-64">
                    <p className="truncate text-sm font-medium text-ink-900">{post.title}</p>
                    <p className="truncate font-mono text-xs text-ink-500">/blog/{post.slug}</p>
                  </div>
                  <Badge tone={post.published ? "green" : "amber"} dot>
                    {post.published ? "Veröffentlicht" : "Entwurf"}
                  </Badge>
                  <Badge tone={scoreTone(report.score).badge}>SEO {report.score}</Badge>
                  <span className="w-24 text-right text-xs text-ink-400">{timeAgoDE(post.updatedAt, now)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </PageContainer>
  );
}
