# Page — Legal & privacy `/legal`

## SEO
- Title: `Legal & privacy — Lorebrary` · Description: `Who runs Lorebrary, how the website handles your data, cookies and terms of use.`

## Layout
`SiteHeader` (active: Legal & privacy) → main → `SiteFooter`. Max width 1200px.
- Eyebrow `Legal`, H1 `Legal & privacy`, then the "last updated" line (17px, `#646451`).
- Two columns: left "On this page" link list (Who runs Lorebrary, Privacy policy, Cookies, Terms of use), right content column max 760px. Columns stack on mobile. The link list is **not** sticky.
- Each H2 section has a hairline above it. H3 = 21px Crimson Pro 500. Body 18px / 1.65, `#57564a`.

## Content rules
- Render the text below **exactly**. Store it in `content/legal.md` and render with the `Prose` component; heading ids as given.
- The operator email appears in several places — keep it in one constant (`content/site.ts → operatorEmail`) and interpolate. It will change to a Lorebrary address later.
- Changing any sentence that is a commitment (retention periods, double opt-in, age 16, 2FA, processors) needs owner approval — each one is a promise to users.
- This text is a carefully researched draft, not reviewed by a lawyer. Owner plans legal review before the app launches. See D-06.

## Implementation duties the text promises (must be true at launch)
- Waitlist uses **Brevo double opt-in**; unconfirmed contacts deleted after 30 days (Brevo automation or scheduled job).
- Every Brevo email has an unsubscribe link.
- **No Brevo form embed or Brevo tracker script** on the site — forms post to our own Pages Functions, so the site sets no Brevo cookies.
- Cloudflare **Web Analytics only** (no other analytics, no other cookies). If Bot Fight Mode is on, `__cf_bm` is the only cookie.
- HTTPS only (HSTS header).
- 2FA on the Brevo and Cloudflare accounts (owner task).

---

## Verbatim copy

Last updated 16 December 2026. This page covers the lorebrary.app website. The Lorebrary app will have its own privacy policy and terms before it launches.

## Who runs Lorebrary {#operator}

Lorebrary and the lorebrary.app website are run by Jovan Sarkanjac, a private individual based in North Macedonia. Lorebrary is not yet a registered company.

Email: john.sarkanjac@gmail.com. Write to this address for any question about this website, these terms or your personal data.

## Privacy policy {#privacy}

This policy explains what personal data the lorebrary.app website collects, why, and what rights you have. It follows the Law on Personal Data Protection of North Macedonia and, for visitors in the European Union, the EU General Data Protection Regulation (GDPR).

### Data controller

Jovan Sarkanjac, North Macedonia, john.sarkanjac@gmail.com. No data protection officer has been appointed, as the law does not require one for processing of this size.

### Joining the waitlist

We collect your email address and the date and time you signed up. We use it only to confirm your sign-up and to tell you when Lorebrary opens. Legal basis: your consent. When you sign up, we send one email asking you to confirm. Unconfirmed sign-ups are deleted after 30 days.

### Writing to us

If you use the contact form or email us, we collect your name, email address and the content of your message. We use it only to reply and to keep a record of the conversation. Legal basis: our legitimate interest in answering messages we receive.

### Visiting the website

Like every website, our host receives technical data when your browser loads a page, such as your IP address, browser type and the page requested. This is used to deliver the site and protect it from abuse. Legal basis: our legitimate interest in running a secure website.

### Visitor statistics

We use Cloudflare Web Analytics to count page views. It sets no cookies, uses no local storage, and does not track or fingerprint individual visitors. We only see totals, such as how many people visited a page.

### Who processes your data for us

Brevo (Sendinblue SAS, Paris, France) stores waitlist and contact details and sends our emails. Brevo stores data on servers in the European Union. Cloudflare, Inc. (USA) hosts the website, protects it and provides visitor statistics. Both act only on our instructions under data processing agreements. We do not sell your data or share it with anyone for advertising.

### Transfers outside your country

Cloudflare runs a global network and may process technical data in the United States. Cloudflare is certified under the EU-U.S. Data Privacy Framework and uses the European Commission’s Standard Contractual Clauses for other transfers. Waitlist and contact data stay with Brevo in the EU.

### How long we keep it

Waitlist data: until you unsubscribe, or at the latest 12 months after we announce Lorebrary’s launch. If the project is stopped, we delete the list within 3 months. Contact messages: 12 months after our last reply, unless we need them longer to settle a legal claim. Technical data: as set by Cloudflare’s security and log retention, usually a few days.

### Your rights

You can ask us to give you a copy of your data, correct it, delete it, restrict how we use it, or send it to you in a portable format. You can object to processing based on our legitimate interest. Where we rely on consent, you can withdraw it at any time, for example with the unsubscribe link in every email. Withdrawing does not affect what we did before. Email john.sarkanjac@gmail.com and we will answer within one month.

### Complaints

You can complain to the Personal Data Protection Agency of North Macedonia (Blvd. Goce Delčev 18, 1000 Skopje, azlp.mk). If you live in the EU, you can also complain to the data protection authority where you live or work.

### No automated decisions

We do not use your data for profiling or automated decisions that affect you.

### Children

This website is not meant for children under 16. If you are under 16, please do not join the waitlist without a parent’s or guardian’s permission. If we learn that we hold a child’s data without such permission, we will delete it.

### Security

The website is served only over an encrypted connection (HTTPS). Only the operator has access to the waitlist and contact messages, and accounts are protected with two-factor authentication.

### Changes

If we change this policy, we will update the date at the top of this page. If a change affects how we use your email, we will tell you by email first.

## Cookies {#cookies}

This website sets no advertising, tracking or analytics cookies, so we do not ask for cookie consent.

To protect the site from bots and attacks, Cloudflare may set one strictly necessary security cookie (__cf_bm). It does not identify you, is not used to track you across sites, and expires after 30 minutes of inactivity. The law allows strictly necessary cookies without consent. You can block cookies in your browser settings; the site will still work.

## Terms of use {#terms}

### About this website

lorebrary.app tells you about Lorebrary, a reading app that is still being built. Using the website is free and does not create an account. By using it, you accept these terms.

### The waitlist

Joining the waitlist is free and creates no obligation for you or for us. It does not guarantee access to the app, a launch date, features or a price. You can leave at any time.

### Content and artwork

All text, drawings, the Lorebrary name and its wordmark belong to Jovan Sarkanjac. You may share links to this website and short quotes with credit. Please ask before reusing anything else.

### Acceptable use

Do not misuse the website: no attempts to break or overload it, no automated scraping, and no spam or unlawful content sent through the contact form.

### No warranty

Information on this website describes an app in development and may change. The website is provided as it is, without guarantees that it will always be available or error-free.

### Liability

We are not liable for losses caused by using this website, except where the law does not allow liability to be limited, including for intent, gross negligence, or death or personal injury caused by negligence.

### Governing law

These terms are governed by the law of North Macedonia. Disputes go to the competent courts in Skopje. If you are a consumer living elsewhere, you keep the protection of the mandatory consumer laws of your country.

### Changes

We may update these terms. The date at the top of this page shows the latest version.
