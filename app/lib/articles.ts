import { allArticles } from "content-collections";

const showDrafts = process.env.NODE_ENV === "development";

export const articles = allArticles
	.filter((article) => showDrafts || !article.draft)
	.sort((a, b) => b.date.getTime() - a.date.getTime());

// Outline notes are marked TODO, so an unfinished article fails the build
for (const article of articles) {
	if (!article.draft && /TODO/.test(article.summary + article.content)) {
		throw new Error(
			`articles/${article._meta.filePath} is published but still has TODO notes`
		);
	}
}
