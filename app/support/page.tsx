import { Metadata } from "next";
import SupportForm from "@/components/SupportForm";

export const metadata: Metadata = {
	title: "Support",
	description:
		"Report a bug or send a suggestion to the Amethyst team. We read every message.",
};

export default function Support() {
	return (
		<main className="prose dark:prose-invert mx-auto prose-zinc dark:hover:prose-a:text-violet-300 hover:prose-a:text-violet-700 prose-a:transition prose-a:ease-in-out">
			<h1 className="mb-0 tracking-tight font-bold">Support</h1>

			<p>
				Run into a bug, or have an idea that would make Amethyst better?
				Send it our way. Every message goes straight to the team, and
				we&apos;ll reply by email.
			</p>

			<SupportForm />

			<p className="text-sm text-zinc-600 dark:text-zinc-400">
				Prefer another way to reach us? Email{" "}
				<a href="mailto:support@amethyst.news">support@amethyst.news</a>{" "}
				directly, or find us on{" "}
				<a href="https://x.com/AmethystApp">X</a>.
			</p>
		</main>
	);
}
