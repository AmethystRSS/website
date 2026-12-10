import { articles } from "@/lib/articles";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
	title: "Blog",
	description:
		"Guides to RSS, following the news, and reading on Apple devices, from the developer of Amethyst.",
	alternates: { canonical: "/blog" },
};

export default function Blog() {
	// The blog stays hidden until the first article is published
	if (articles.length === 0) return notFound();

	return (
		<main className="prose dark:prose-invert mx-auto prose-zinc dark:hover:prose-a:text-violet-300 hover:prose-a:text-violet-700 prose-a:transition prose-a:ease-in-out">
			<h1 className="mb-0 tracking-tight font-bold">Blog</h1>

			<p className="text-zinc-800 dark:text-zinc-200 my-2">
				Guides to RSS, following the news, and reading on Apple devices.
				For what&apos;s new in the app, see{" "}
				<Link
					href="/updates"
					className="underline dark:hover:text-violet-300 hover:text-violet-700 transition ease-in-out"
				>
					Updates
				</Link>
				.
			</p>

			<ul className="not-prose text-black dark:text-white">
				{articles.map((article) => (
					<li key={article.slug} className="group">
						<Link href={`/blog/${article.slug}`}>
							<article className="p-4 transition ease-in-out rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 max-w-xl">
								{article.draft ? (
									<span className="text-violet-700 dark:text-violet-300">
										Draft
									</span>
								) : (
									<time
										dateTime={article.date.toISOString()}
										className="text-zinc-700 dark:text-zinc-300"
									>
										{article.date.toLocaleDateString(
											"en-US",
											{
												dateStyle: "long",
												timeZone: "America/New_York",
											}
										)}
									</time>
								)}
								<h2 className="font-bold text-2xl">
									{article.title}
								</h2>
								<p>{article.summary}</p>
							</article>
						</Link>

						<div className="px-4 my-1 max-w-xl">
							<hr className="border-t border-zinc-300 dark:border-zinc-700 group-last:hidden" />
						</div>
					</li>
				))}
			</ul>
		</main>
	);
}
