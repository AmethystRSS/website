import Hero from "@/assets/Hero.webp";
import HeroDark from "@/assets/HeroDark.webp";
import { AppStoreIcon } from "@/components/Icons";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { ParallaxAurora } from "@/components/Aurora";

export const metadata: Metadata = {
	alternates: { canonical: "/" },
};

export default function Home() {
	return (
		<main className="py-8 sm:py-12 lg:py-16">
			<ParallaxAurora />

			<h1 className="font-black text-4xl lg:text-5xl text-center drop-shadow tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-violet-600 to-violet-800 dark:from-violet-200 dark:to-violet-400">
				RSS, without the mess.
			</h1>

			<p className="text-center text-lg lg:text-xl max-w-xl text-balance mx-auto py-2 pb-4">
				Amethyst is a clean, native RSS reader for iPhone, iPad, Mac,
				Apple Watch, and Apple Vision Pro. Built by a writer, for
				writers.
			</p>

			<a
				className="flex items-center gap-2 rounded-full px-3 py-2 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition ease-in-out group w-fit mx-auto text-center"
				href="https://apps.apple.com/us/app/amethyst-rss-reader/id6758023629"
			>
				<AppStoreIcon className="group-hover:text-violet-300 dark:group-hover:text-violet-700 transition ease-in-out" />
				Download on the App Store
			</a>

			<p className="text-center pt-3">
				<Link
					href="/updates/amethyst-1-2-now-available"
					className="underline dark:hover:text-violet-300 hover:text-violet-700 transition ease-in-out"
				>
					See what&apos;s new in Amethyst 1.2
				</Link>
			</p>

			<HeroImage />

			<section>
				<SectionTitle>New in 1.2</SectionTitle>
				<FeatureGrid features={newFeatures} />
			</section>

			<section id="features" className="mt-12 scroll-mt-20">
				<SectionTitle>Everything else you&apos;d want</SectionTitle>
				<FeatureGrid features={features} />
			</section>

			<section className="mt-12">
				<SectionTitle>Free to read, with Plus for more</SectionTitle>
				<FeatureGrid features={plans} className="md:grid-cols-2" />
			</section>

			<NewsletterSignup />
		</main>
	);
}

// Light and dark renders of the same layout. A <picture> swaps them on
// prefers-color-scheme, which the site's `dark:` styles also follow.
function HeroImage() {
	const common = {
		alt: "Amethyst on iPhone, iPhone Duo, Apple Watch, Mac, iPad, and Apple Vision Pro",
		sizes: "(max-width: 1152px) 100vw, 1152px",
		priority: true,
	};
	const {
		props: { srcSet: darkSrcSet },
	} = getImageProps({ ...common, src: HeroDark });
	const { props: lightProps } = getImageProps({ ...common, src: Hero });

	return (
		<picture>
			<source media="(prefers-color-scheme: dark)" srcSet={darkSrcSet} />
			<img {...lightProps} alt={common.alt} className="py-8" />
		</picture>
	);
}

function SectionTitle({ children }: { children: React.ReactNode }) {
	return (
		<h2 className="font-bold text-2xl lg:text-3xl tracking-tight text-center mb-4">
			{children}
		</h2>
	);
}

function FeatureGrid({
	features,
	className = "md:grid-cols-2 lg:grid-cols-3",
}: {
	features: Feature[];
	className?: string;
}) {
	return (
		<div className={`grid gap-4 ${className}`}>
			{features.map((feature) => (
				<div
					key={feature.title}
					className="rounded-lg backdrop-blur-lg bg-zinc-50/50 dark:bg-zinc-950/50 p-4 hover:scale-[1.01] transition ease-in-out after:absolute after:inset-0 after:border-y-2 after:rounded-lg after:border-t-white/10 after:border-b-black/10 after:-z-10 drop-shadow-sm border border-zinc-300/50 dark:border-zinc-700/50"
				>
					<h3 className="font-bold text-xl lg:text-2xl text-violet-700 dark:text-violet-300">
						{feature.title}
					</h3>
					<p>{feature.description}</p>
				</div>
			))}
		</div>
	);
}

type Feature = {
	title: string;
	description: string;
};

const newFeatures: Feature[] = [
	{
		title: "Columns",
		description:
			"Read multiple feeds side by side on iPad, Mac, Vision Pro, and an iPhone Duo unfolded in landscape.",
	},
	{
		title: "Mac Menu Bar",
		description:
			"Check headlines from any feed in your menu bar, without opening the main window.",
	},
	{
		title: "iPhone Duo",
		description:
			"Unfold in landscape for a full sidebar, with your articles right next to the reader.",
	},
	{
		title: "Article Styles",
		description:
			"Pick between rounded, compact, and immersive styles, or turn images off entirely.",
	},
	{
		title: "Starter Packs",
		description:
			"Add a whole set of sources at once, on topics from Apple to personal finance.",
	},
	{
		title: "Read and Unread",
		description:
			"Mark articles as read one by one or all at once, and hide what you've already read.",
	},
];

const features: Feature[] = [
	{
		title: "Any Feed",
		description:
			"Add RSS, Atom, and JSON feeds, or bring your whole library over from another reader with OPML.",
	},
	{
		title: "Distraction-Free Reader",
		description:
			"Focus on the stories rather than page clutter with our built-in reader.",
	},
	{
		title: "Notifications",
		description:
			"Get a push notification soon after your favorite sources post, even when the app is closed.",
	},
	{
		title: "Groups",
		description:
			"Quickly sort your favorite feeds into groups, so you can focus on what matters.",
	},
	{
		title: "Follow Writers",
		description:
			"Follow your favorite writers at a publication, and read their stories without the noise.",
	},
	{
		title: "iCloud Sync",
		description:
			"Keep your feeds, groups, favorites, and bookmarks in sync across iPhone, iPad, Mac, and Vision Pro.",
	},
	{
		title: "Widgets",
		description:
			"Keep up with your latest stories right from your iPhone or iPad's Home and Lock Screen.",
	},
	{
		title: "Apple Watch",
		description:
			"See the latest headlines on your wrist or watch face, and send a story to your iPhone to read.",
	},
	{
		title: "Bookmarks",
		description:
			"Effortlessly save your favorite articles for later reading or reference.",
	},
];

const plans: Feature[] = [
	{
		title: "Free",
		description:
			"Unlimited feeds, the built-in reader, iCloud sync, widgets, the Apple Watch app, two columns, and notifications for up to four feeds.",
	},
	{
		title: "Amethyst Plus",
		description:
			"Notifications for as many feeds as you'd like, Time Sensitive alerts, writer following, unlimited columns, and more ways to customize the app, including article styles and group icons.",
	},
];
