# After the site is live

What this file is for: telling Google and Bing the site exists, and a short checklist to do once a month after that.

## Google Search Console

This is Google's free tool that shows if the site is on Google and what people searched to find it.

### Add the site

- [ ] Go to search.google.com/search-console and sign in with the business Google account.
- [ ] Click **Add property**.
- [ ] Choose the box on the right, **URL prefix** (not "Domain").
- [ ] Type exactly: `https://sistemaespanol.github.io/` and click **Continue**.

Why not "Domain": a Domain property needs access to the domain's settings, and there's no custom domain yet. When the family buys one, add a second property for it then (Search Console will walk you through a DNS step at the domain company).

### Verify with the HTML tag

- [ ] In the list of methods, pick **HTML tag**.
- [ ] Google shows a line that starts with `<meta name="google-site-verification" content="...` Click **Copy**.
- [ ] **Don't click Verify yet.** Paste that line to Claude and say: "Add this Google verification tag to the website and push it."
- [ ] Wait until Claude says it's pushed, then wait a few more minutes for GitHub Pages to update.
- [ ] Go back to Search Console and click **Verify**. If it fails, wait 10 minutes and try again.
- [ ] The tag has to stay on the site for good. If it's ever removed, Google un-verifies the site.

(This tag isn't a password. It's fine for it to be in the public code.)

### Send the sitemap

The sitemap is a small file that lists the pages. If `https://sistemaespanol.github.io/sitemap.xml` doesn't open in the browser, ask Claude to add one first.

- [ ] In Search Console, click **Sitemaps** on the left.
- [ ] In "Add a new sitemap" type `sitemap.xml` and click **Submit**.
- [ ] It may say "Couldn't fetch" for a day or two. That's normal. Check back later.

### Ask Google to look at the pages

- [ ] Click **URL Inspection** at the top.
- [ ] Paste `https://sistemaespanol.github.io/` and press Enter.
- [ ] Click **Request indexing**. Wait for it to finish.
- [ ] Do the same with `https://sistemaespanol.github.io/es/`
- [ ] It can take days or a few weeks to show up on Google. You only need to do this once, and again after big changes.

## Bing Webmaster Tools

Bing also feeds a few other search engines. Easiest way:

- [ ] Go to bing.com/webmasters and sign in (the Google account works).
- [ ] Choose **Import from Google Search Console**.
- [ ] Allow it, pick `https://sistemaespanol.github.io/`, and import. It brings the site and sitemap over, already verified.
- [ ] If the import doesn't work, add the site by hand and send Claude the verification tag Bing gives you, same as with Google.

## Analytics (to be set up)

The plan is Cloudflare Web Analytics, free. It counts visits without cookie banners. Ask Claude to walk you through it when you're ready; it needs a free Cloudflare account and one small piece of code on the site.

## Monthly checklist

Pick one day a month (for example the first Saturday after class).

- [ ] **Requests:** look at the class requests in WhatsApp. Was every one answered within one day?
- [ ] **Reviews:** open Google Business Profile and reply to any new review (templates in `marketing/google-business-profile.md`).
- [ ] **Posting:** did we post 3 or 4 times a week? Plan next month (ideas in `marketing/posting-calendar.md` and `marketing/seasonal-timing.md`).
- [ ] **Info:** hours, holidays and classes still right on the website, Google, and every listing in `marketing/listings-checklist.md`?
- [ ] **Analytics:** look at visits and where they came from (the tags in `LINKS.md`). Write down the month's number of requests next to it.
- [ ] **Search Console:** any red warnings? Glance at the searches people used.
- [ ] **Site check:** open the site on a phone, in English and Spanish. Tap the language button, the request form, the phone link, and "Leave a review". Send yourself a test request and delete it after.
- [ ] **Photos:** any new ones with parents' OK to add?
