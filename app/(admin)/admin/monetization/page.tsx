import { requireAdmin } from "@/lib/require-admin";
import { readAdsConfig } from "@/lib/ads";
import { PageContainer, PageHeader } from "@/components/admin/ui";
import MonetizationForm from "./MonetizationForm";

export default async function AdminMonetizationPage() {
  await requireAdmin();
  const config = await readAdsConfig();
  return (
    <PageContainer>
      <PageHeader
        title="Monetarisierung"
        description="Google AdSense verbinden und festlegen, wo auf Startseite, Tool-Seiten und im Blog Werbung erscheint."
      />
      <MonetizationForm initial={config} />
    </PageContainer>
  );
}
