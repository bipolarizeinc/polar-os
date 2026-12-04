import type { MetadataRoute } from "next";
import { servicePages } from "./services/service-pages";

const baseUrl = "https://www.polarpaw.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/flagships",
    ...["extraction", "blueprint", "buildout", "funding-readiness", "deployment"].map((slug) => `/flagships/${slug}`),
    "/divisions",
    ...["sav-vidzgen", "dr-docx", "blueprint", "brandforge", "launchpad", "nexus", "pulse", "vault", "cipher"].map((slug) => `/divisions/${slug}`),
    "/services",
    "/shop",
    "/sample-blueprint",
    "/about",
    "/contact",
    "/intake/start",
    "/etsa",
    "/privacy",
    "/terms",
    "/cookies",
    "/refunds",
    "/privacy-requests",
  ];

  const coreRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(["/privacy", "/terms", "/cookies", "/refunds", "/privacy-requests"].includes(route) ? "2026-12-04" : "2026-08-18"),
    changeFrequency: route === "" ? "weekly" : route === "/services" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/intake/start"
          ? 0.95
          : route === "/services"
            ? 0.9
            : route === "/etsa"
              ? 0.85
              : ["/privacy", "/terms", "/cookies", "/refunds", "/privacy-requests"].includes(route)
                ? 0.4
                : 0.8,
  }));

  const serviceRoutes = servicePages.map(({ slug }) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date("2026-08-18"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...coreRoutes, ...serviceRoutes];
}
