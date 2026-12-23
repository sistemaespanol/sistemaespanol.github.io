# Sistema de Español website

Handoff from a Claude chat on 2026-12-18. Melissa Elizondo is building this site for her mom's tutoring business. This folder is the starting point for the real site.

## What is in this folder

- `index.html` is the site: all the content and the JavaScript. Treat it as the source of truth for content.
- `css/` holds the look: `tokens.css` (colours, fonts, sizes), `base.css` (Hallmark base rules), `site.css` (everything else, including the small movements).
- `docs/photos.md` explains how to swap, add or remove photos. Keep it current when photo markup changes.
- `img/` holds the logo (plus `logo-small.png` for the header), the class photos, the share pictures for links (`share.jpg`, `share-es.jpg`) and the icons.
- `es/index.html` is the Spanish page, made from `index.html` by `scripts/build-es.mjs`. Never edit it by hand. **After every change to `index.html`, run `node scripts/build-es.mjs`** (Node is installed at C:\Program Files\nodejs). The script also rebuilds the FAQ search data in both pages from the FAQ section, and holds the Spanish photo descriptions and the Spanish page title and description.
- `robots.txt`, `sitemap.xml` and `404.html` are for search engines and broken links. `_config.yml` keeps the notes folders off the public site.
- `LINKS.md` has the tracked links for each profile and print piece. `marketing/` holds the marketing kit (Google Business Profile steps, listings, posts, print text, research) and `marketing/print/` the flyer, referral card and QR codes.
- When a custom domain is bought, replace `https://sistemaespanol.github.io/` in `index.html` (head), `scripts/build-es.mjs`, `robots.txt`, `sitemap.xml` and `LINKS.md`, then rebuild the Spanish page and the QR codes.
- `docs/reel-notes.md` is the design advice Melissa wants applied (from an Instagram reel and the article behind it).
- `docs/reel-caption-screenshot.png` is her screenshot of the reel's caption.

## The business

- Name: Sistema de Español R. Elizondo. Legal name: Sistemaespanolrelizondo, LLC.
- Teacher and director: Rosa I. Elizondo. Teaching since 1992. Bilingual. Bachelor's in Education, Master's in Psychopedagogy.
- Location: McAllen, Texas, plus online classes.
- Students: kids, teens and adults.
- Subjects: math at every level in English or Spanish (grades 1 and 2 academic support, STAAR Math from grade 3 through Algebra I), Spanish (where it started), AP Spanish Language and Culture, AP Spanish Literature, English at all levels, Credit by Exam for Spanish 1, 2 and 3 through UT High School (grades 3 to 12, two exams per level, A and B; no level 4), SAT Math, TSI Math (math only), CLEP Spanish (the site does not state a score). AP and Credit by Exam matter more than CLEP and come before it.
- AP record (from Melissa, 2026-12-18): about 50 students prepared for AP exams, all passed. Shown in the Results panel and the FAQ.
- Phone (call or text): (956) 739-8492
- Email: Sistemaespanol@gmail.com
- TikTok: https://www.tiktok.com/@sistemadeespanol
- Instagram: https://www.instagram.com/sistemaespanolr.elizondo/
- Address: 711 W Nolana Ave, Suite 103J, McAllen, TX 78504. Hours: Monday to Friday 4 to 8 pm, Saturday 10 am to 1 pm. Reply promise: "We reply within one day."
- Prices: only one starting price, in the FAQ ("From $110 a month", plus annual enrollment and materials with no amounts), approved by Rosa on 2026-12-22. No price table. Group size (4 at most, can start with one), class length (1 hour a week) and the AP result are in `index.html`, mostly in the FAQ. Do not change them without asking Melissa.
- No referral discount or reward. WhatsApp was approved by Rosa on 2026-12-22, on (956) 739-8492.
- Until now the business has grown only by word of mouth. This is its first website. Social media promotion comes after the site is live.

## Requirements Melissa set

1. English and Spanish, with a language switch. Every piece of text needs both versions. The draft does this with `data-lang="en"` and `data-lang="es"` spans.
2. Free hosting that does not depend on Claude. The plan is GitHub Pages from a GitHub repo.
3. Easy to change later. Keep it simple: plain HTML, CSS and a little JavaScript. No build step or framework unless Melissa asks for one.
4. Class requests go to WhatsApp: the form writes the message and the visitor presses Send (Rosa chose this on 2026-12-22 instead of the Google Form). Settings: `WHATSAPP_NUMBER` and `SAVE_TO_GOOGLE_FORM` (off) in `index.html`.
5. Parent reviews are collected through a Google Form and shown on the site once approved.
6. Real photos of classes and of Rosa.
7. Site text must read like a person wrote it. No em dashes, no "not only... but also", no tidy three-item lists for effect, no stock marketing words. Plain and varied phrasing, in both languages.
8. Works well on phones. Most parents will open it from a text or social media link.

## What is finished and what is not

Finished in the draft:

- All sections: top section (headline "Math and Spanish tutoring in McAllen, TX" under the rainbow name), classes (math and Spanish first), results, about, photo gallery, reviews with numbers, questions (FAQ), request form with address and hours, footer.
- Spanish page at `/es/` with its own address for Google, search tags, share pictures, icons, sitemap (local-search update, 2026-12-18).
- Language switch: links between `/` and `/es/` and remembers the choice.
- Redesign (2026-12-18, Hallmark custom route, modelled on the layout of a site Melissa likes, no flowers): the name huge in the logo's seven colours over a photo slideshow, a floating "Schedule a class" pill and round menu button that stay on screen, colour panels with round tops. Fonts: League Spartan and Nunito. Lenis smooth scrolling, Atropos tilt on the class photos (mouse only), small movements that all switch off under reduced motion.
- "Leave a review" button linked to the review Google Form.
- Reviews (done 2026-12-18): the review form's responses sheet has an `Aprobadas` tab, published to the web as CSV (only that tab), and `REVIEWS_CSV_URL` points to it. The site shows its rows in order: first 6, then "See all". A row with a rating and no comment shows as stars only. Approving a review means copying its row from "Form Responses 1" into `Aprobadas`; no code change. Keep reviews in the writer's own words. The original always shows first; since 2026-12-18 a button shows a Google translation (columns P to R of `Aprobadas` hold formulas that detect the language and translate). Reviews show the class, and the role, grade and result once the review form asks for them (columns G to I of `Aprobadas` have headers waiting), and since 2026-12-22 the reviewer's name (Rosa says they agreed; `SHOW_REVIEW_NAMES` turns names off). The numbers above the reviews (average rating, count, subjects) are worked out from the approved rows, nothing typed in.

- Class requests (changed 2026-12-22): the form opens WhatsApp with the message written in the language of the page, with a text message link as backup. A WhatsApp button also stays on screen. The old "Class-Request" Google Form is still in the settings block, switched off. To use it again, its answer choices must match the site's <option> text word for word and its phone or email question must not be required.
- Rosa's photo is `img/rosa.jpg` (800 by 1000).
- Review form (2026-12-18) also asks student or parent, grade or level, result, and a website-permission checkbox. In the sheet those land in columns G, H, I and J of both tabs. Only approve reviews that ticked the permission box.
- Answers from the teacher (2026-12-18, updated 2026-12-22): she replies within one day, usually by text. Missed classes are rescheduled within the same month with 24 hours' notice. Do not promise a report after each class; parents can contact her with questions. Every CLEP and credit by exam student has passed. She prepares students for Credit by Exam; registration and the exam go through the school or the institution that offers it.

Not finished (see the settings block near the top of the `<script>` in `index.html`):

- No custom domain yet. See the hosting plan below.

Ask Melissa for the Google Form and Sheet details. Do not invent them.

## Hosting and workflow plan (decided)

- Melissa is working in the Claude Code desktop app (the Code tab), starting on this computer with a local session in this folder.
- All code lives in one GitHub repo. That repo is the single real copy. Two devices will each keep their own copy and pull and push on their own.
- Start of every session: pull the latest. End of every session: commit and push. Do not leave unpushed work on a device.
- The site is published with GitHub Pages from that repo. On a free GitHub account that means the repo is public.
- Done on 2026-12-18: the repo is https://github.com/sistemaespanol/sistemaespanol.github.io (public, owned by the `sistemaespanol` account), and Pages serves it from `main` at https://sistemaespanol.github.io/.
- Commits use the repo-local identity "Sistema de Español R. Elizondo" with the GitHub noreply email `370916392+sistemaespanol@users.noreply.github.com`. Set the same on any new clone (`git config user.name` / `user.email`, without `--global`) so no personal name or email goes into the public history.
- `docs/reel-caption-screenshot.png` is kept out of the repo on purpose (it shows Melissa's Instagram profile). It is in `.gitignore`.
- Parents agreed to the student photos being public (confirmed by Melissa on 2026-12-18).
- Still to do: on the second device, clone the repo and set the identity above.
- A custom domain is planned but not bought yet. When Melissa has one: add it in the repo's Pages settings first, then add the DNS records GitHub lists at the registrar, then turn on "Enforce HTTPS". Buying the domain and logging in to the registrar are Melissa's steps. Relative paths like `img/logo.png` already work on both the `github.io` address and a custom domain, so keep paths relative.

## Design direction

Melissa saw a reel about making AI-built sites look less generic and wants that applied here. Read `docs/reel-notes.md` first.

The suggested path is to keep the draft's content and its rainbow look, since it matches the logo, and polish it: a stronger top section, better spacing and type, a few small animations. The same chat also sketched three alternative looks (bright "Fiesta", chalkboard-green "Pizarrón", black-and-white "Limpio" with one blue accent). Melissa has not picked between polishing and restyling, so ask her before a full restyle.

## Working rules

- Preview locally and check at phone width before pushing.
- After changing anything in `css/`, raise the `?v=` number on `css/site.css` (in `index.html` and `404.html`) and on the two `@import` lines at the top of `site.css`, then run the build. Otherwise visitors keep the old styles cached for a while.
- Show Melissa a change before pushing it to the live site.
- The repo will be public if it uses free GitHub Pages. Keep passwords, private notes and anything not meant for the public out of it.
- Some photos show students. Before launch, confirm with Melissa that parents are fine with those photos being public.
- Never add made-up reviews, numbers or claims. Leave a visible placeholder and ask.
