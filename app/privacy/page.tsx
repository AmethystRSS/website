export default function PrivacyPolicy() {
	return (
		<main className="prose dark:prose-invert mx-auto prose-zinc dark:hover:prose-a:text-violet-300 hover:prose-a:text-violet-700 prose-a:transition prose-a:ease-in-out">
			<h1 className="mb-0 tracking-tight font-bold">Privacy Policy</h1>

			<p>
				<strong>Last updated on October 9th, 2026.</strong>
			</p>

			<p>
				I believe in user privacy, and Amethyst is built with privacy
				at its core.
			</p>

			<p>
				Features like bookmark sync and group syncing across devices is
				handled entirely on iCloud, and that data isn&apos;t accessible
				to us.
			</p>

			<p>
				Some analytical data may be collected in Amethyst to help
				improve the experience, but all such data is collected
				anonymously - with no identifying information being tied to
				such analytics.
			</p>

			<p>
				Crash and error reports are a separate case. They go to
				Sentry, and if you&apos;re signed in they carry your Amethyst
				account ID, along with a short trail of what the app was doing,
				so we can track down the problem. They&apos;re only used to fix
				bugs.
			</p>

			<p>
				If you sign up for the newsletter, in the app or on this site,
				your email address goes to Buttondown, which sends it. If you
				write in through the support form on this site, your email and
				message go to Web3Forms, which passes them on to us. Amethyst
				Plus purchases are handled by Apple and RevenueCat, and our
				server keeps whether your account has Plus so it can turn on
				the features that need it.
			</p>

			<p>
				When you share an article, Amethyst sends its address to our
				link service to make a short amethyst.news link, and may do so
				as soon as the share options appear so the link is ready.
			</p>

			<p>
				Amethyst&apos;s in-app browser keeps website data such as
				cookies on your device, so you stay signed in to sites you log
				into through it. None of it is sent to us.
			</p>

			<p>
				Amethyst lets you sign in to get real-time push notifications
				from our server. If you use that feature, the email you share
				with Sign in with Apple may be tied to some feed data, though
				we&apos;ll only be
				able to see which sources you chose to enable notifications
				for. Your other sources stay private to us, except when you
				ask for a news briefing with Summaries with Claude turned on
				(more on that below).
			</p>

			<p>
				Amethyst Plus subscribers can also have Claude, made by
				Anthropic, write their news briefings. This is called
				Summaries with Claude. It&apos;s off by default, and you can
				turn it off anytime in Settings. When it&apos;s on and you ask
				for a briefing, Amethyst sends the headlines, snippets, and
				article text from the source you&apos;re catching up on, along
				with the source&apos;s name and your device language, to our
				server. The server passes them to Anthropic to write the
				summary, without any of your account details. Briefings on
				Apple Watch go through your iPhone the same way.
			</p>

			<p>
				Our server doesn&apos;t store what&apos;s in your briefings. It
				only keeps a count of how many briefings each account asks
				for in a day, so it can enforce a daily limit, and that count
				is deleted within about three days. Anthropic handles the
				briefing content under its{" "}
				<a href="https://www.anthropic.com/legal/commercial-terms">
					commercial terms
				</a>{" "}
				with us.
			</p>

			<p>
				Lastly, since Amethyst is a news app - news providers may
				receive some limited device and network information from your
				device when you make a request, such as timezone, IP address,
				and screen size.
			</p>
		</main>
	);
}
