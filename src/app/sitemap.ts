import type { MetadataRoute } from "next";
import { machines, filters, engines } from "@/lib/catalog";
import { crossSlug, slugify } from "@/lib/dimensions";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/machines", "/filters", "/engines", "/couplers", "/garage", "/sources"];
  const crossReferences = filters.flatMap((filter) => filter.crossReferences.map((reference) => ({ filter, reference })));
  const routes = [
    ...staticRoutes.map((path) => ({ url: new URL(path, SITE_URL).toString(), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...machines.map((machine) => ({ url: new URL(`/machines/${machine.slug}`, SITE_URL).toString(), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...filters.map((filter) => ({ url: new URL(`/filters/${filter.slug}`, SITE_URL).toString(), changeFrequency: "monthly" as const, priority: 0.65 })),
    ...engines.map((engine) => ({ url: new URL(`/engines/${engine.slug}`, SITE_URL).toString(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...crossReferences.map(({ reference }) => ({ url: new URL(`/aftermarket/${slugify(reference.toPartNumber)}`, SITE_URL).toString(), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...crossReferences.map(({ reference }) => ({ url: new URL(`/cross/${crossSlug(reference.fromPartNumber, reference.toPartNumber)}`, SITE_URL).toString(), changeFrequency: "monthly" as const, priority: 0.5 }))
  ];
  return [...new Map(routes.map((route) => [route.url, route])).values()];
}
