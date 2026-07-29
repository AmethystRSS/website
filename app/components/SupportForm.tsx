"use client";

import { useState, FormEvent } from "react";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const SUPPORT_EMAIL = "support@amethyst.news";

type Status = "idle" | "loading" | "success" | "error";

const CATEGORIES = [
	{
		value: "Bug report",
		description: "Something isn't working right",
	},
	{
		value: "Suggestion",
		description: "An idea to make Amethyst better",
	},
] as const;

type Category = (typeof CATEGORIES)[number]["value"];

const inputClasses =
	"w-full rounded-lg px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 dark:focus:ring-violet-400 disabled:opacity-50 transition ease-in-out";

const labelClasses = "block font-medium mb-1";

export default function SupportForm() {
	const [category, setCategory] = useState<Category>("Bug report");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState<Status>("idle");
	const [errorMessage, setErrorMessage] = useState("");

	function resetForm() {
		setCategory("Bug report");
		setName("");
		setEmail("");
		setSubject("");
		setMessage("");
		setStatus("idle");
		setErrorMessage("");
	}

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();

		// Honeypot — bots fill hidden fields, humans never see them.
		const formData = new FormData(e.currentTarget);
		if (formData.get("botcheck")) return;

		setStatus("loading");
		setErrorMessage("");

		try {
			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({
					access_key: ACCESS_KEY,
					subject: `[${category}] ${subject}`,
					from_name: "Amethyst Support",
					replyto: email,
					name,
					email,
					category,
					message,
				}),
			});

			const data = await res.json();

			if (res.ok && data.success) {
				setStatus("success");
			} else {
				setStatus("error");
				setErrorMessage(
					"We couldn't send your message. Please try again, or email us directly."
				);
			}
		} catch {
			setStatus("error");
			setErrorMessage(
				"We couldn't send your message. Please check your connection and try again."
			);
		}
	}

	// Without a configured access key the form can't deliver anything, so point
	// people at email rather than silently dropping their message.
	if (!ACCESS_KEY) {
		return (
			<Card>
				<p className="text-center text-zinc-600 dark:text-zinc-400">
					The support form isn&apos;t available right now. Please email
					us at{" "}
					<a
						href={`mailto:${SUPPORT_EMAIL}`}
						className="underline text-violet-700 dark:text-violet-300"
					>
						{SUPPORT_EMAIL}
					</a>{" "}
					and we&apos;ll get back to you.
				</p>
			</Card>
		);
	}

	if (status === "success") {
		return (
			<Card>
				<div role="status" className="text-center">
					<h2 className="font-bold text-2xl lg:text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-violet-600 to-violet-800 dark:from-violet-200 dark:to-violet-400">
						Message sent
					</h2>
					<p className="text-zinc-600 dark:text-zinc-400 mt-2">
						Thanks for reaching out — we read every message and will
						reply to <span className="font-medium">{email}</span> as
						soon as we can.
					</p>
					<button
						type="button"
						onClick={resetForm}
						className="mt-5 rounded-full px-5 py-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition ease-in-out font-medium"
					>
						Send another message
					</button>
				</div>
			</Card>
		);
	}

	const isLoading = status === "loading";

	return (
		<Card>
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">
				<input
					type="checkbox"
					name="botcheck"
					className="hidden"
					tabIndex={-1}
					autoComplete="off"
				/>

				<fieldset disabled={isLoading} className="disabled:opacity-50">
					<legend className={labelClasses}>
						What can we help with?
					</legend>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
						{CATEGORIES.map((option) => (
							<label key={option.value} className="block">
								<input
									type="radio"
									name="category"
									value={option.value}
									checked={category === option.value}
									onChange={() => setCategory(option.value)}
									className="peer sr-only"
								/>
								<span className="block cursor-pointer rounded-lg px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500 peer-checked:border-violet-600 dark:peer-checked:border-violet-400 peer-checked:bg-violet-50 dark:peer-checked:bg-violet-950/40 peer-checked:text-violet-800 dark:peer-checked:text-violet-200 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-500 dark:peer-focus-visible:ring-violet-400 transition ease-in-out">
									<span className="block font-medium">
										{option.value}
									</span>
									<span className="block text-sm text-zinc-600 dark:text-zinc-400">
										{option.description}
									</span>
								</span>
							</label>
						))}
					</div>
				</fieldset>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div>
						<label htmlFor="support-name" className={labelClasses}>
							Name
						</label>
						<input
							id="support-name"
							name="name"
							type="text"
							required
							maxLength={100}
							autoComplete="name"
							placeholder="Your name"
							value={name}
							onChange={(e) => setName(e.target.value)}
							disabled={isLoading}
							className={inputClasses}
						/>
					</div>

					<div>
						<label htmlFor="support-email" className={labelClasses}>
							Email
						</label>
						<input
							id="support-email"
							name="email"
							type="email"
							required
							maxLength={200}
							autoComplete="email"
							placeholder="you@example.com"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							disabled={isLoading}
							className={inputClasses}
						/>
					</div>
				</div>

				<div>
					<label htmlFor="support-subject" className={labelClasses}>
						Subject
					</label>
					<input
						id="support-subject"
						name="subject"
						type="text"
						required
						maxLength={150}
						placeholder={
							category === "Bug report"
								? "Crash when refreshing a feed"
								: "Add a reading progress indicator"
						}
						value={subject}
						onChange={(e) => setSubject(e.target.value)}
						disabled={isLoading}
						className={inputClasses}
					/>
				</div>

				<div>
					<label htmlFor="support-message" className={labelClasses}>
						{category === "Bug report" ? "What happened?" : "Details"}
					</label>
					<textarea
						id="support-message"
						name="message"
						required
						rows={7}
						maxLength={5000}
						placeholder={
							category === "Bug report"
								? "Tell us what went wrong, what you expected instead, and the steps to reproduce it. Your device and Amethyst version help a lot too."
								: "Tell us what you'd like to see and how it would fit into the way you read."
						}
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						disabled={isLoading}
						className={`${inputClasses} resize-y min-h-32`}
					/>
					<p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 text-right">
						{message.length}/5000
					</p>
				</div>

				<div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
					<button
						type="submit"
						disabled={isLoading}
						className="rounded-full px-5 py-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition ease-in-out font-medium disabled:opacity-50 whitespace-nowrap"
					>
						{isLoading ? "Sending..." : "Send message"}
					</button>

					<p className="text-sm text-zinc-600 dark:text-zinc-400">
						Goes straight to{" "}
						<a
							href={`mailto:${SUPPORT_EMAIL}`}
							className="underline hover:text-violet-700 dark:hover:text-violet-300 transition ease-in-out"
						>
							{SUPPORT_EMAIL}
						</a>
					</p>
				</div>

				<p aria-live="polite" className="sr-only">
					{isLoading ? "Sending your message" : ""}
				</p>

				{status === "error" && (
					<p
						role="alert"
						className="text-center text-red-600 dark:text-red-400 text-sm"
					>
						{errorMessage}
					</p>
				)}
			</form>
		</Card>
	);
}

function Card(props: { children: React.ReactNode }) {
	return (
		<div className="rounded-lg backdrop-blur-lg bg-zinc-50/50 dark:bg-zinc-950/50 p-6 sm:p-8 border border-zinc-300/50 dark:border-zinc-700/50 after:absolute after:inset-0 after:border-y-2 after:rounded-lg after:border-t-white/10 after:border-b-black/10 after:-z-10 drop-shadow-sm relative not-prose">
			{props.children}
		</div>
	);
}
