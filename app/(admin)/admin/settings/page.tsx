import { requireAdmin } from "@/lib/require-admin";
import { getSiteSettings } from "@/lib/site-settings";
import { prisma } from "@/lib/prisma";
import { isMailConfigured } from "@/lib/mailer";
import { PageContainer, PageHeader, formatDateTimeDE } from "@/components/admin/ui";
import SettingsPanels, { type SessionRow } from "./SettingsPanels";

/** "Chrome auf Windows" from a user-agent string (best effort). */
function describeDevice(userAgent: string | null): string {
  if (!userAgent) return "Unbekanntes Gerät";
  const browser = /Edg\//.test(userAgent)
    ? "Edge"
    : /OPR\/|Opera/.test(userAgent)
      ? "Opera"
      : /Firefox\//.test(userAgent)
        ? "Firefox"
        : /Chrome\//.test(userAgent)
          ? "Chrome"
          : /Safari\//.test(userAgent)
            ? "Safari"
            : "Browser";
  const os = /Windows/.test(userAgent)
    ? "Windows"
    : /Android/.test(userAgent)
      ? "Android"
      : /iPhone|iPad|iOS/.test(userAgent)
        ? "iOS"
        : /Mac OS X|Macintosh/.test(userAgent)
          ? "macOS"
          : /Linux/.test(userAgent)
            ? "Linux"
            : "unbekanntem System";
  return `${browser} auf ${os}`;
}

export default async function AdminSettingsPage() {
  const session = await requireAdmin();

  const [settings, sessionRows] = await Promise.all([
    getSiteSettings(),
    prisma.adminSession.findMany({
      where: { userId: session.userId, expiresAt: { gt: new Date() } },
      orderBy: { lastSeenAt: "desc" },
      select: { id: true, createdAt: true, lastSeenAt: true, ip: true, userAgent: true },
    }),
  ]);

  const sessions: SessionRow[] = sessionRows.map((row) => ({
    id: row.id,
    current: row.id === session.sessionId,
    device: describeDevice(row.userAgent),
    ip: row.ip ?? "unbekannt",
    createdAt: formatDateTimeDE(row.createdAt),
    lastSeenAt: formatDateTimeDE(row.lastSeenAt),
  }));

  return (
    <PageContainer width="default">
      <PageHeader
        title="Einstellungen"
        description="Branding, SEO-Standardwerte, Tracking, E-Mail-Versand und Kontosicherheit."
      />
      <SettingsPanels
        initial={{
          siteName: settings.siteName,
          tagline: settings.tagline,
          contactEmail: settings.contactEmail,
          metaDescription: settings.metaDescription,
          metaKeywords: settings.metaKeywords,
          googleAnalyticsId: settings.googleAnalyticsId,
          googleSiteVerification: settings.googleSiteVerification,
        }}
        mailConfigured={isMailConfigured()}
        mailFrom={process.env.MAIL_FROM ?? ""}
        sessions={sessions}
        adminEmail={session.email}
      />
    </PageContainer>
  );
}
