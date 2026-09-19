import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/kuendigungsfristrechner",
    "/kuendigungsschreiben-generator",
    "/aufhebungsvertrag-generator",
    "/impressum",
    "/datenschutz",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.includes("impressum") || route.includes("datenschutz") ? 0.2 : 0.9,
  }));
}
