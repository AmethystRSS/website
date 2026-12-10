# [Amethyst Website](https://amethyst.news)

![Screen shot of Amethyst Website](https://github.com/user-attachments/assets/29029660-276f-4e6e-acb3-5cee2df8eeb5)

Website for Amethyst, a news app for Apple platforms. Designed and developed by [Nick Oates](https://nickoates.com).

Built with:

-   [Next.js](https://nextjs.org)
-   [Tailwind CSS](https://tailwindcss.com)
-   [Content Collections](https://www.content-collections.dev/)

## Writing

-   `posts/` holds release posts, shown at `/updates`.
-   `articles/` holds blog articles, shown at `/blog`. The blog stays hidden until there's at
    least one.
-   `articles/drafts/` is gitignored, and its articles only show up in `next dev`. To publish
    one, move it up into `articles/`. The build fails if it still has TODO notes.

## Support form

`/support` posts bug reports and suggestions to [Web3Forms](https://web3forms.com), which
emails them on to support@amethyst.news. The site is a static export, so there is no
server to send mail from — the browser posts directly to the Web3Forms API.

To set it up:

1.  Create an access key at [web3forms.com](https://web3forms.com) using **support@amethyst.news**.
    Web3Forms sends submissions to whichever address the key is registered to.
2.  Add the key as a repository secret named `WEB3FORMS_ACCESS_KEY`. The publish
    workflow passes it to the build as `NEXT_PUBLIC_WEB3FORMS_KEY`.
3.  For local development, copy `.env.example` to `.env.local` and fill in the key.

If the key is missing, the form is replaced by a `mailto:` fallback instead of failing
silently.
