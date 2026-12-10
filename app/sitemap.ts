import { articles } from "@/lib/articles";
import { allPosts } from "content-collections";
import { MetadataRoute } from "next";

const site = "https://amethyst.news";

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ["", "/updates", "/about", "/support", "/privacy"];
	if (articles.length > 0) pages.push("/blog");

	return [
		...pages.map((path) => ({ url: `${site}${path}` })),
		...allPosts.map((post) => ({
			url: `${site}/updates/${post._meta.path}`,
			lastModified: post.date,
		})),
		...articles.map((article) => ({
			url: `${site}/blog/${article.slug}`,
			lastModified: article.updated ?? article.date,
		})),
	];
}
