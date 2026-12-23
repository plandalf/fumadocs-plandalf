# Plandalf for Fumadocs

Add a Buy button, inline Checkout or Deadline timer to MDX. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

The browser loads Plandalf’s async script from `https://<host>/js/plandalf-sdk.js` once per document on the first page with an element. It stays loaded during client navigation. The SDK can fetch Checkout and timer data and additional scripts. No server requests to Plandalf or API keys are needed.

## Install

In a [Fumadocs](https://fumadocs.dev/docs/next/manual-installation) App Router project run

    npm install https://github.com/plandalf/fumadocs-plandalf/releases/download/v1.0.0/fumadocs-plandalf-1.0.0.tgz

Follow [example](example). Copy plandalf.js and replace the sample host with your shop host. Pass the three components to your MDX content in app/[[...slug]]/page.jsx. Passing page.path as shown is optional; it adds the filename to error messages. Include SiteScript in the root layout. Use one configuration throughout the site. Build with `next build`.

    <BuyButton slug="course" label="Join now" />
    <InlineCheckout slug="course" />
    <DeadlineTimer slug="spring" />

## Options

- Plandalf host (`host`) defaults to admin.plandalf.dev. Use a subdomain of plandalf.dev. Deadline timers need your shop’s own host. Load on every page (`loadOnEveryPage`) defaults to false.
- Checkout link (`slug`) takes a slug or the final path segment of a pasted HTTP or HTTPS link. Timer slug is `slug` on DeadlineTimer and optional `timer` on BuyButton. Use letters, numbers, underscores and hyphens.
- Button text (`label`) defaults to Buy now. CSS class (`className`) defaults to plandalf-button. Alignment (`align`) accepts left, center or right.
- Opens as (`frame`) accepts modal (Centred box), slideout (Panel from the side), bottom (Sheet from the bottom) or fullscreen (Full screen). Checkout size (`size`) accepts standard, compact, wide or fullscreen.
- Shows as (`frame` on DeadlineTimer) accepts inline (In the page), bar (Floating bar) or banner (Strip at the top of the page).
- Mode (`mode`) accepts live or test. Leave out for the site default (initially live). For Test, add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account; without both the checkout is live even when you choose Test.

[Content security policy](https://plandalf.com/docs/help/troubleshooting#csp)

Setup guide with screenshots: https://plandalf.com/docs/frameworks/fumadocs

Remove the MDX elements and configuration imports before uninstalling. MIT licence.

Tested with Fumadocs Core and UI 17.0.4 and Fumadocs MDX 16.1.6, Next.js 16.5.3, React 19.3.1, Node 24.15.0 and TypeScript 5.9.3. Ran npm test, npm run lint and a static export with four local pages. In Chrome at 1280 and 390 pixels, moved between pages through the sidebar, opened and closed a Checkout and loaded an inline one. No test payment was made.
