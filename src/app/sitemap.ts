import type { MetadataRoute } from "next"; import { siteUrl } from "@/lib/env"; import { themes } from "@/lib/themes";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const paths = ["", "/galeries", "/a-propos", "/contact", "/mentions-legales", "/confidentialite", ...themes.map(t => `/galeries/${t.slug}`)]; return paths.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), changeFrequency: path.includes("galeries") ? "weekly" : "monthly", priority: path === "" ? 1 : .7 })); }
