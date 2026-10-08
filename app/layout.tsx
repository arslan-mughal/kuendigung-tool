import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

/**
 * Root layout: deliberately minimal. It owns <html>/<body> and global CSS
 * only. Everything visible (header, footer, tracking, JSON-LD) lives in the
 * route-group layouts so the admin area never inherits public UI:
 *
 *   app/(frontend)/layout.tsx        -> public Header + Footer
 *   app/(admin)/admin/layout.tsx     -> admin sidebar shell (auth required)
 *   app/(auth)/admin/login/...       -> bare layout for the login screen
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
