# victormunozwork.github.io
Personal website - digital operations and systems support.

## Google Analytics 4

The **Professional Website** web stream uses measurement ID `G-J7QBG5107W` at `https://victormunozwork.github.io/`. Each published page references `assets/analytics.js` once and has a footer mount point for Cookie settings. Preserve both when publishing a new page. The current site has 14 English pages. For future Spanish pages set `<html lang="es">`, keep the same script and mount point, and use the same web stream.

On the published HTTPS origin the script loads Google's `gtag.js` after opt-in and configures the stream once per document. GA4 sends the initial `page_view` automatically. Keep this automatic behavior and use ordinary link navigation. Avoid adding a manual `page_view` or a second Google tag, including through Google Tag Manager. Enhanced measurement is managed in the web stream and can collect scrolls, outbound clicks and supported file downloads. Contact, service, portfolio, language, social and CV-specific events can be added later. Gate future custom events on the current analytics preference, avoid overlap with enhanced measurement, and keep personal information out of URLs and event parameters.

### Privacy and consent

Cookie settings uses [Basic Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode). A dialog shows equally styled Allow and Decline options on the first visit. Cookie settings in the footer reopens the dialog. The site stores the choice in first-party browser storage. Dismissing the dialog without choosing leaves analytics off. GA4 stays off before opt-in and on local previews. On withdrawal, the script disables measurement and removes the site's GA cookies. Advertising consent remains denied, and the tag disables Google signals and ad personalization signals.

Prior opt-in is the site's default for all visitors. [CNIL's audience measurement guidance](https://www.cnil.fr/fr/node/677) and the [UK ICO's statistical purposes exception](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/) describe different conditions for using analytics without consent. Before publishing, review the site's full privacy notice for the jurisdictions it serves, including controller contact, Google as a recipient, retention, international transfers, and visitor rights. Verify the GA4 property's data retention, sharing and redaction settings against that notice. Existing Google Fonts requests are independent of analytics consent.

### Verify after deployment

1. Verify that the Pages deployment succeeded and that `assets/analytics.js` is served on the production URL.
2. Open the published site in a clean browser profile with extensions disabled. In DevTools **Network**, enable **Preserve log** and filter for `gtag/js` and `g/collect`. On a fresh visit and after declining, verify that neither analytics request occurs. Reload to confirm the decline persists.
3. Open Cookie settings and allow analytics. Confirm one `gtag/js` load and one `page_view` for the current document. Inspect the collection request for `tid=G-J7QBG5107W` and `en=page_view` (in the request URL or body). Follow links to a top-level page and a nested service page, and test a Spanish route once published. Expect one page view per full navigation. Reopen Cookie settings and decline. Confirm that collection stops, the GA cookies are cleared, and reloading shows no analytics requests.
4. In Google Analytics, open **Admin → Data streams → Professional Website** and confirm the measurement ID and Enhanced measurement. With consent granted, use **Reports → Realtime** to check for activity and **Admin → DebugView** with [Tag Assistant](https://tagassistant.google.com/) to inspect individual page views and their URLs. Test an external link for enhanced outbound measurement. Standard reports may take 24–48 hours to populate. See [Google's collection verification guide](https://support.google.com/analytics/answer/9333790).
