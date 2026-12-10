import { CustomMDX } from "@/components/CustomMDX";
import { AppStoreIcon } from "@/components/Icons";
import { articles } from "@/lib/articles";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateMetadata({
	params,
}: {
	params: { slug: string };
}): Metadata {
	const article = articles.find((a) => a.slug === params.slug);
	if (!article) return notFound();

	const url = `/blog/${article.slug}`;
	return {
		title: article.title,
		description: article.summary,
		alternates: { canonical: url },
		openGraph: {
			type: "article",
			title: article.title,
			description: article.summary,
			url,
			siteName: "Amethyst",
			publishedTime: article.date.toISOString(),
			modifiedTime: (article.updated ?? article.date).toISOString(),
		},
	};
}

export function generateStaticParams() {
	// Static export fails on an empty list, so until something is published
	// this builds one placeholder page that renders as a 404
	if (articles.length === 0) return [{ slug: "empty" }];

	return articles.map((article) => ({
		slug: article.slug,
	}));
}

export default function Article({ params }: { params: { slug: string } }) {
	const article = articles.find((a) => a.slug === params.slug);
	if (!article) return notFound();

	const structuredData = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: article.title,
		description: article.summary,
		datePublished: article.date.toISOString(),
		dateModified: (article.updated ?? article.date).toISOString(),
		mainEntityOfPage: `https://amethyst.news/blog/${article.slug}`,
		author: {
			"@type": "Person",
			name: "Michael Burkhardt",
			url: "https://amethyst.news/about",
		},
	};

	return (
		<main className="prose dark:prose-invert mx-auto prose-zinc [overflow-wrap:anywhere] dark:hover:prose-a:text-violet-300 hover:prose-a:text-violet-700 prose-a:transition prose-a:ease-in-out">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(
						/</g,
						"\\u003c"
					),
				}}
			/>

			<p className="my-0">
				<time dateTime={article.date.toISOString()}>
					{article.date.toLocaleDateString("en-US", {
						dateStyle: "long",
						timeZone: "America/New_York",
					})}
				</time>{" "}
				by <Link href="/about">Michael Burkhardt</Link>
				{article.updated && (
					<>
						, updated{" "}
						<time dateTime={article.updated.toISOString()}>
							{article.updated.toLocaleDateString("en-US", {
								dateStyle: "long",
						timeZone: "America/New_York",
							})}
						</time>
					</>
				)}
			</p>

			<h1>{article.title}</h1>

			<CustomMDX code={article.mdx} />

			<aside className="not-prose mt-12 pt-6 border-t border-zinc-300 dark:border-zinc-700">
				<p className="mb-4">
					Amethyst is a free RSS reader for iPhone, iPad, Mac, Apple
					Watch, and Apple Vision Pro.
				</p>
				<a
					className="flex items-center gap-2 rounded-full px-3 py-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition ease-in-out group w-fit"
					href="https://apps.apple.com/us/app/amethyst-rss-reader/id6758023629"
				>
					<AppStoreIcon className="group-hover:text-violet-300 dark:group-hover:text-violet-700 transition ease-in-out" />
					Download on the App Store
				</a>
			</aside>
		</main>
	);
}
