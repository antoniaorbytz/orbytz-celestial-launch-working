# Orbytz — founder guide

## Where to edit content

| What | File |
| --- | --- |
| All site copy, flavours, navigation, Instagram handles, footer links | `src/content/orbytz.ts` |
| Privacy / Terms / Cookies / Accessibility wording | `src/content/legal.ts` |
| Images (cans, hero, atmosphere) | `src/assets/` |
| Brand colours, fonts, spacing | `src/styles.css` |

Replacing a can image: drop your own file into `src/assets/` using the same
filename (transparent PNG works best). Nothing else needs to change.

## Mailing list signups

Signups are saved to the `subscribers` table in Lovable Cloud. Open the
backend from the editor (More → Cloud → Database → `subscribers`) to view
them, and use the table's export option to download a CSV.

Stored per subscriber: `first_name`, `email` (lowercased, duplicates blocked),
`source`, `marketing_consent`, `consent_timestamp`, `status`, `created_at`,
`welcome_email_sent_at`.

The table has row-level security with no public policies, so the list can only
be read from the server — never from the browser.

## Remaining setup before launch

1. **Welcome email — not yet sending.** The code hook is marked in
   `src/lib/subscribers.server.ts`. It needs a verified sender domain to be
   configured first.
2. **Legal copy** in `src/content/legal.ts` is placeholder wording and should
   be replaced with your final policies.
3. **Contact address** `hello@orbytz.com` in `src/content/orbytz.ts` should be
   set to your real inbox.
4. **Social share image** — add an Open Graph image once final brand artwork
   is signed off.

## Moving to Klaviyo / Mailchimp / Shopify Email later

`saveSubscriber()` in `src/lib/subscribers.server.ts` is the single entry
point for every signup. Add the provider API call there; no UI changes needed.

## Shopify readiness

The site is built from modular components in `src/components/orbytz/`.
`FlavourCard` is the reusable product/collection card and already accepts an
optional `action` prop for a future "Discover" or "Shop" button, plus a
`status` field for inventory states. No shopping controls are shown while the
brand is pre-launch.