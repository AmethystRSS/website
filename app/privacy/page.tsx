export default function PrivacyPolicy() {
	return (
		<main className="prose dark:prose-invert mx-auto prose-zinc dark:hover:prose-a:text-violet-300 hover:prose-a:text-violet-700 prose-a:transition prose-a:ease-in-out">
			<h1 className="mb-0 tracking-tight font-bold">Privacy Policy</h1>

			<p>
				<strong>Last updated on December 31st, 2026.</strong>
			</p>

			<p>
				I believe in user privacy, and Amethyst is built with privacy
				at its core. This policy covers Amethyst on iPhone, iPad, Mac,
				Apple Vision Pro, Apple Watch, and Android.
			</p>

			<p>
				On Apple devices without Amethyst Sync turned on, features like
				bookmark sync and group syncing across devices are handled on
				iCloud, and that data isn&apos;t accessible to us. On Android,
				your local library and settings can be backed up to your Google
				account through Android Auto Backup (we can&apos;t read those
				backups; session tokens, article caches, and sync cursors are
				excluded).
			</p>

			<p>
				Amethyst also offers free, opt-in cross-platform syncing
				(Amethyst Sync) so your library can stay in step across Apple
				and Android devices. Signing in alone never turns Amethyst Sync
				on—it stays off until you explicitly enable it. When you turn
				Amethyst Sync on, our server stores your feeds, groups,
				ordering, favorites, per-feed preferences, bookmarks, followed
				writers, read state, podcast playback positions, profile
				reading activity, your Today layout, saved searches and
				interests, and podcast suggestions you&apos;ve turned down so
				your devices can sync. Cached article bodies, offline
				downloads, and device-specific appearance or delivery settings
				are never synced. You can turn Amethyst Sync off at any time.
				What&apos;s already in your account then stays on our server
				until you delete your account.
			</p>

			<p>
				To show reading stats on your profile, Amethyst counts how many
				articles you open from each source each day (with the
				source&apos;s name and address) and when you add sources.
				Without Amethyst Sync, those counts live only on your device
				(and on Apple devices, in your private iCloud database, which
				we can&apos;t see), and stay there even after you remove a
				source or delete your Amethyst account until you erase
				Amethyst&apos;s iCloud data or app data and delete the app.
				With Amethyst Sync on, those counts are stored on our server so
				they sync across devices and are deleted when you delete your
				account.
			</p>

			<p>
				Some analytical data may be collected in Amethyst through
				TelemetryDeck to help improve the experience, but all such data
				is collected anonymously using a hashed per-install identifier
				with no identifying information, feed URLs, or article content
				tied to it.
			</p>

			<p>
				Crash and error reports are a separate case. They go to
				Sentry, and on Apple devices if you&apos;re signed in they
				carry your Amethyst account ID (on Android, a random
				installation ID), along with device details and a short trail
				of what the app was doing, so we can track down the problem.
				Addresses and URLs are scrubbed from crash messages before
				sending. They&apos;re only used to fix bugs.
			</p>

			<p>
				Our server also sends its own error reports to Sentry and keeps
				logs. These don&apos;t include the addresses of your feeds, only
				the feed&apos;s website domain and an internal ID. Error reports
				made by earlier versions of our server may still contain full
				feed addresses, including the access tokens in private feed
				addresses, until they expire or are deleted.
			</p>

			<p>
				If you sign up for the newsletter, in the app or on this site,
				your email address goes to Buttondown, which sends it. If you
				write in through the support form on this site, your email and
				message go to Web3Forms, which passes them on to us. Amethyst
				Plus purchases are handled by Apple, Google Play, and
				RevenueCat. When you&apos;re signed in on a production build,
				your Amethyst account ID is shared with RevenueCat so a single
				Plus subscription carries across Apple and Android devices, and
				our server keeps whether you have Plus and when it renews or
				ends so it can turn on the features that need it.
			</p>

			<p>
				When you share an article on Apple devices, Amethyst sends its
				address to our link service to make a short amethyst.news link,
				and may do so as soon as the share options appear so the link
				is ready. On Android, shared links use the original article URL
				directly.
			</p>

			<p>
				To show feed icons, Amethyst asks Google&apos;s favicon service
				(www.google.com/s2/favicons) for the icon of each source&apos;s
				website, so Google receives that website&apos;s domain along
				with your device&apos;s IP address and network information.
				Domains that are private or on your local network are never
				sent to Google. Notification icons work the same way: our
				server puts a Google favicon link for the source&apos;s public
				domain in the notification, and your device loads it.
			</p>

			<p>
				Amethyst&apos;s in-app browser keeps website data such as
				cookies on your device, so you stay signed in to sites you log
				into through it. None of it is sent to us. When Amethyst
				fetches your feeds, or looks for a feed on a link you add, it
				doesn&apos;t store or send cookies.
			</p>

			<p>
				Offline reading, which is on by default, downloads the articles
				your feeds link to in the background so they&apos;re ready
				without a connection, including ones you never open. Some pages
				are loaded in a hidden browser view with scripts turned on. That
				view uses its own temporary cookie store, kept in memory and
				separate from the in-app browser. The sites those articles live
				on see these requests, including your device&apos;s IP address,
				just as if you&apos;d opened them. You can turn offline reading
				off in Settings.
			</p>

			<p>
				Amethyst lets you sign in with Apple or Google (and optionally
				link both to the same account) to get real-time push
				notifications from our server and optional Amethyst Sync. We
				never match or merge accounts by email address. If you sign in,
				we store your provider identifier, display name (if provided or
				set in Profile), verified email (if provided), the sources you
				turn notifications on for, and your device&apos;s push
				notification token (Apple Push Notification service on Apple
				devices, or Firebase Cloud Messaging on Android). Your other
				sources stay private to us unless you turn on Amethyst Sync or
				text Amethyst on iMessage (more on that below). With every
				request, the app also tells our server its build number and
				which platform it&apos;s running on (iOS, macOS, visionOS,
				watchOS, or Android). The server keeps the latest build your
				account used on each platform, and roughly when each one last
				connected (updated about once a day). These are deleted with
				your account.
			</p>

			<p>
				Quiet Hours lets you silence article notifications on a
				schedule. To know when it&apos;s quiet where you are, our
				server stores your device&apos;s time zone with its push
				notification token whenever you&apos;re signed in, even if you
				haven&apos;t set up any quiet hours. If you do, it also stores
				your schedules: their names, days and times, and the feeds and
				groups they cover. Groups are stored as anonymous IDs, without
				their names. Feeds you don&apos;t have notifications on for are
				included only if you&apos;ve turned on Amethyst Sync. All of
				this is deleted with your account.
			</p>

			<p>
				On Apple devices, Muted Words hides headlines with the words or
				phrases you choose. When you&apos;re signed in, that list is
				also stored on our server, so it can filter your notifications
				and the texts Amethyst sends you on iMessage. Filtering them is
				part of Amethyst Plus, but the list is stored for free accounts
				too. It stays there until you change it or delete your account.
			</p>

			<p>
				On Apple devices, Amethyst Plus subscribers can also get
				notifications about a story they follow on Today. While
				they&apos;re on, our server stores the story&apos;s name, the
				words it uses to recognize new coverage, and up to 12 of the
				story&apos;s headlines, and checks your feeds for more. Private
				feeds, such as ones whose address contains a password or access
				token, are left out. All of it is deleted when you turn those
				notifications off, stop following the story, sign out on the
				device you followed it on, or delete your account. It&apos;s
				also deleted once the app hasn&apos;t connected for a month, or
				for a week if there&apos;s been nothing new. If you mute a story
				from one of its notifications, only an ID for it is kept, so
				your other devices stay quiet too, for up to 90 days after the
				app last checks on it. Stories you follow on Today without
				notifications aren&apos;t sent to our server for this.
			</p>

			<p>
				Amethyst Plus subscribers can also text Amethyst on iMessage,
				to get digests of their feeds, headlines, and updates on
				developing stories, and to ask about the news. If you connect,
				our server stores your phone number or iMessage address, the
				Amethyst line you&apos;re assigned, the last 30 days of your
				conversation (both sides), your digests, your time zone and
				your quiet hours. The texts are delivered by Photon, our
				messaging provider. Each time you text, Anthropic&apos;s Claude
				receives your message along with your last 20 messages, your
				time zone and preferences, your digests&apos; names and what
				they cover, the stories you follow, and the names of up to 300
				of your feeds with their groups, so it can reply. It also
				receives the articles from your feeds that go into a digest or
				answer. None of this is sent with your phone number or account
				details. Text STOP anytime to pause every message, and START to
				turn them back on.
			</p>

			<p>
				For people connected on iMessage, headlines and short
				summaries from the feeds they follow are also sent to Anthropic
				to group coverage of the same event into developing stories,
				and to write the one-line story summaries that get texted to
				them. Articles from feeds whose address contains a password or
				access token are left out of this.
			</p>

			<p>
				Links in the texts Amethyst sends you (digests, headlines, story
				offers and updates, and replies) are your own copy of a short
				amethyst.news link. When you open one, our server records your
				account, the article&apos;s address, title, author and feed,
				the time, and whether it opened in the app or on the web. Those
				records are kept for 180 days and are used to put what you tend
				to read first in your digests. The records themselves aren&apos;t
				sent to Anthropic, but if you ask why something was in a digest,
				the reasons can be, such as that you often open a particular
				feed. You can ask Amethyst to stop ordering digests by what you
				open. That changes the order, but links are still recorded as
				long as you get texts. To stop the recording entirely, text
				STOP or delete your account.
			</p>

			<p>
				You can delete your Amethyst account in the app (Settings
				&rarr; Account &rarr; Delete Account) or online at{" "}
				<a href="https://apns.amethyst.news/account/delete">
					apns.amethyst.news/account/delete
				</a>
				. Deletion is immediate and permanent: it removes your account,
				linked Apple and Google sign-in methods, notification sources,
				synced library data, device tokens, quiet hours, muted words,
				followed stories, and if you texted Amethyst on iMessage, your
				conversation, digests and link records. A connected iMessage line is released
				from Photon on a best-effort basis. Local copies on your devices
				remain until you clear app data or uninstall Amethyst. Purchase
				records stay with Apple, Google Play, and RevenueCat after you
				delete your account, and deleting your Amethyst account does
				not cancel an active App Store or Google Play subscription.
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
