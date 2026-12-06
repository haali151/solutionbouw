import type { MetadataRoute } from "next";
import { haardenCatalog } from "./DATA/haarden-catalog";
import { wandpanelenCatalog } from "./DATA/wandpanelen-catalog";
import { hexagonCatalog } from "./DATA/hexagon-catalog";
import { suedeCatalog } from "./DATA/suede-catalog";
import { decorCatalog } from "./DATA/decor-catalog";
import { projectPath, wallmadeProjects } from "./lib/wallmade-projects";

const baseUrl = "https://wallmade.nl";

const staticPaths = [
  "/",
  "/cinewalls",
  "/cinewall-kosten",
  "/cinewall-met-haard",
  "/cinewall-zonder-haard",
  "/cinewall-ontwerpen",
  "/cinewall-configurator",
  "/ai-designer",
  "/elektrische-haarden",
  "/wandpanelen",
  "/projecten",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...wallmadeProjects.map(({ slug }) => projectPath(slug)),
    ...haardenCatalog.map(({ slug }) => `/elektrische-haarden/${slug}`),
    ...wandpanelenCatalog.map(({ slug }) => `/wandpanelen/${slug}`),
    ...hexagonCatalog.map(({ slug }) => `/wandpanelen/hexagon/${slug}`),
    ...suedeCatalog.map(({ slug }) => `/wandpanelen/suede/${slug}`),
    ...decorCatalog.map(({ slug }) => `/wandpanelen/decor/${slug}`),
  ];

  return [...new Set(paths)].map((path) => ({ url: path === "/" ? baseUrl : `${baseUrl}${path}` }));
}
