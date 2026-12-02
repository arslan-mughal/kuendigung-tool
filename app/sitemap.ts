import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/arbeitsrecht/kuendigungsfrist-rechner",
    "/arbeitsrecht/kuendigungsschreiben-generator",
    "/arbeitsrecht/aufhebungsvertrag-generator",
    "/wohnen/mietkuendigung-rechner",
    "/wohnen/mietkuendigung-generator",
    "/gewerbe",
    "/gewerbe/gewerbemietkuendigungsfrist-rechner",
    "/arbeitsrecht/stundenlohn-rechner",
    "/arbeitsrecht/ueberstunden-rechner",
    "/arbeitsrecht/abfindungsrechner",
    "/arbeitsrecht/elternzeitrechner",
    "/arbeitsrecht/resturlaubsrechner",
    "/arbeitsrecht/urlaubsabgeltung-rechner",
    "/arbeitsrecht/kuendigungsschreiben-muster",
    "/kuendigung",
    "/kuendigung-probezeit",
    "/kuendigung-minijob",
    "/fristlose-kuendigung",
    "/aufhebungsvertrag-muster",
    "/fitnessstudio-kuendigen",
    "/handyvertrag-kuendigen",
    "/wohnen/mietkuendigung-muster",
    "/ueber-uns",
    "/en",
    "/en/notice-period-calculator",
    "/en/resignation-letter-generator",
    "/blog",
    "/kontakt",
    "/impressum",
    "/datenschutz",
  ];

  const toolRoutes = new Set([
    "/arbeitsrecht/kuendigungsfrist-rechner",
    "/arbeitsrecht/kuendigungsschreiben-generator",
    "/arbeitsrecht/aufhebungsvertrag-generator",
    "/wohnen/mietkuendigung-rechner",
    "/wohnen/mietkuendigung-generator",
    "/gewerbe/gewerbemietkuendigungsfrist-rechner",
    "/arbeitsrecht/stundenlohn-rechner",
    "/arbeitsrecht/ueberstunden-rechner",
    "/arbeitsrecht/abfindungsrechner",
    "/arbeitsrecht/elternzeitrechner",
    "/arbeitsrecht/resturlaubsrechner",
    "/arbeitsrecht/urlaubsabgeltung-rechner",
    "/en/notice-period-calculator",
    "/en/resignation-letter-generator",
  ]);
  const legalRoutes = new Set(["/impressum", "/datenschutz"]);

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => {
    let priority = 0.7; // content/Ratgeber pages
    if (route === "") priority = 1;
    else if (route === "/en") priority = 0.9;
    else if (toolRoutes.has(route)) priority = 0.9;
    else if (legalRoutes.has(route)) priority = 0.2;
    else if (route === "/kontakt") priority = 0.3;

    return {
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority,
    };
  });

  const [posts, pageSettings] = await Promise.all([
    prisma.blogPost.findMany({
      where: { published: true, noindex: false },
      select: { slug: true, updatedAt: true },
    }),
    prisma.pageSetting.findMany({
      select: { slug: true, updatedAt: true },
      orderBy: { slug: "asc" },
    }),
  ]);

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const toolPageEntries: MetadataRoute.Sitemap = pageSettings.map((page) => ({
    url: `${siteConfig.url}/kuendigung/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...toolPageEntries, ...postEntries];
}
