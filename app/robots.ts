import { MetadataRoute } from "next";

// Cloudflare adds its managed crawler rules above these
export default function robots(): MetadataRoute.Robots {
	return {
		rules: { userAgent: "*", allow: "/" },
		sitemap: "https://amethyst.news/sitemap.xml",
	};
}
