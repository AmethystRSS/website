import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import remarkGfm from "remark-gfm";

const posts = defineCollection({
	name: "posts",
	directory: "../../posts",
	include: "**/*.{md,mdx}",
	schema: (z) => ({
		title: z.string(),
		summary: z.string().optional(),
		date: z.coerce.date(),
	}),
	transform: async (document, context) => {
		const mdx = await compileMDX(context, document);
		return {
			...document,
			mdx,
		};
	},
});

// Blog articles, separate from release posts. Anything in articles/drafts is
// gitignored and only shows up in `next dev`.
const articles = defineCollection({
	name: "articles",
	directory: "../../articles",
	include: "**/*.{md,mdx}",
	schema: (z) => ({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
	}),
	transform: async (document, context) => {
		const mdx = await compileMDX(context, document, {
			remarkPlugins: [remarkGfm], // Markdown tables
		});
		return {
			...document,
			slug: document._meta.path.replace(/^drafts\//, ""),
			draft: document._meta.path.startsWith("drafts/"),
			mdx,
		};
	},
});

export default defineConfig({
	collections: [posts, articles],
});
