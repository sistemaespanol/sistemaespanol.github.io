# Links to use in each place

What this file is for: the exact website link to paste in each place, so later you can tell where each visit and class request came from.

> **When the domain is bought:** every link here starts with `https://sistemaespanol.github.io/`. Once the new domain works, replace that part with the new domain in this file, in every profile, and on anything you print after that. GitHub normally forwards the old github.io address to the new domain, so flyers already printed should keep working. Scan one old QR code after the switch to make sure.

## What the tags are

The part after the `?` in each link is a set of tags. They don't change the page. They only label the visit:

- `utm_source` says where the link was (flyer, instagram, google...)
- `utm_medium` says what kind of link it was (qr, bio, group_post, email...)
- `utm_campaign` says which push it belongs to (print, back_to_school...)

The `#request` at the end jumps straight to the request form. Links without it open the top of the page.

Where to see them: in the website analytics tool once it is set up (the plan is Cloudflare Web Analytics, see `marketing/after-launch.md`). Some analytics tools hide everything after the `?`. If that happens, ask Claude to make the request form save the tag with each request, so it shows up next to the request itself.

Rules if you make a new link: lower case only, no spaces (use `_`), and keep the same words already used below so the numbers add up.

## Print

| Where | English page | Spanish page |
|---|---|---|
| Flyer QR code | `https://sistemaespanol.github.io/?utm_source=flyer&utm_medium=qr&utm_campaign=print#request` | `https://sistemaespanol.github.io/es/?utm_source=flyer&utm_medium=qr&utm_campaign=print#request` |
| Referral card QR code | `https://sistemaespanol.github.io/?utm_source=referral_card&utm_medium=qr&utm_campaign=print#request` | `https://sistemaespanol.github.io/es/?utm_source=referral_card&utm_medium=qr&utm_campaign=print#request` |

Use the English link on the English flyer and the Spanish link on the Spanish flyer. A free QR code maker works fine. Test every QR code with your phone before printing.

## Social media bios

Each app has one link box, so pick one page. The site has a language button either way.

| Where | Link |
|---|---|
| Instagram bio | `https://sistemaespanol.github.io/?utm_source=instagram&utm_medium=bio&utm_campaign=profile` |
| Instagram bio (if you'd rather open in Spanish) | `https://sistemaespanol.github.io/es/?utm_source=instagram&utm_medium=bio&utm_campaign=profile` |
| TikTok bio | `https://sistemaespanol.github.io/?utm_source=tiktok&utm_medium=bio&utm_campaign=profile` |
| TikTok bio (Spanish) | `https://sistemaespanol.github.io/es/?utm_source=tiktok&utm_medium=bio&utm_campaign=profile` |

## Facebook groups and Nextdoor

Use the English link in English posts and the Spanish link in Spanish posts.

| Where | English page | Spanish page |
|---|---|---|
| Facebook group post | `https://sistemaespanol.github.io/?utm_source=facebook&utm_medium=group_post&utm_campaign=community#request` | `https://sistemaespanol.github.io/es/?utm_source=facebook&utm_medium=group_post&utm_campaign=community#request` |
| Nextdoor post | `https://sistemaespanol.github.io/?utm_source=nextdoor&utm_medium=post&utm_campaign=community#request` | `https://sistemaespanol.github.io/es/?utm_source=nextdoor&utm_medium=post&utm_campaign=community#request` |

For seasonal posts, change only the end of `utm_campaign`:

- January and February test prep: `utm_campaign=ap_sat_tsi`
- May summer classes: `utm_campaign=summer`
- August back to school: `utm_campaign=back_to_school`

Example: `https://sistemaespanol.github.io/es/?utm_source=facebook&utm_medium=group_post&utm_campaign=back_to_school#request`

## Business listings

These boxes usually take one website. Use the English page (it has the language button).

| Where | Link |
|---|---|
| Google Business Profile, website box | `https://sistemaespanol.github.io/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Google Business Profile, appointment link box (if offered) | `https://sistemaespanol.github.io/?utm_source=google&utm_medium=organic&utm_campaign=gbp_booking#request` |
| Bing Places | `https://sistemaespanol.github.io/?utm_source=bing&utm_medium=organic&utm_campaign=bing_places` |
| Apple Business Connect | `https://sistemaespanol.github.io/?utm_source=apple&utm_medium=organic&utm_campaign=apple_business` |
| Yelp | `https://sistemaespanol.github.io/?utm_source=yelp&utm_medium=organic&utm_campaign=yelp` |
| Facebook business page | `https://sistemaespanol.github.io/?utm_source=facebook&utm_medium=profile&utm_campaign=facebook_page` |
| Nextdoor business page | `https://sistemaespanol.github.io/?utm_source=nextdoor&utm_medium=profile&utm_campaign=nextdoor_page` |
| Foursquare | `https://sistemaespanol.github.io/?utm_source=foursquare&utm_medium=organic&utm_campaign=listing` |
| Yellow Pages | `https://sistemaespanol.github.io/?utm_source=yellowpages&utm_medium=organic&utm_campaign=listing` |

## Outreach emails

One link per email. Use the Spanish page when you write in Spanish.

| Who | English page | Spanish page |
|---|---|---|
| School counselors | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=counselors` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=counselors` |
| Math and Spanish teachers | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=teachers` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=teachers` |
| AP teachers | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=ap_teachers` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=ap_teachers` |
| Churches | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=churches` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=churches` |
| Libraries | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=libraries` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=libraries` |
| Pediatric offices | `https://sistemaespanol.github.io/?utm_source=outreach&utm_medium=email&utm_campaign=pediatric` | `https://sistemaespanol.github.io/es/?utm_source=outreach&utm_medium=email&utm_campaign=pediatric` |

## Paid boost (only if you try it)

| Ad | Link |
|---|---|
| English ad | `https://sistemaespanol.github.io/?utm_source=meta&utm_medium=paid_social&utm_campaign=boost_test_1#request` |
| Spanish ad | `https://sistemaespanol.github.io/es/?utm_source=meta&utm_medium=paid_social&utm_campaign=boost_test_1#request` |

If you run a second test later, change `boost_test_1` to `boost_test_2`.
