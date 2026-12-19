# Changing the photos

All photos live in the `img` folder. The site has three places that show photos:

| Where on the page | Files it uses now | Where to change it in `index.html` |
|---|---|---|
| The slideshow at the very top | `rosa-class.jpg`, `markers.jpg`, `reading-arturo.jpg`, `tablet-lesson.jpg` | Search for `SLIDESHOW PHOTOS` |
| "In our classes" | 8 photos, `syllables.jpg` to `word-search.jpg` | Search for `CLASS PHOTOS` |
| "About Rosa" | `rosa.jpg` | Search for `PHOTO OF ROSA` |

## The easiest way: swap a photo for a new one

Give the new photo the same file name as the old one and replace the old file in `img`. Nothing else needs to change.

The name has to match exactly, capital letters included: `Reading-Arturo.JPG` is not the same as `reading-arturo.jpg`.

You can do this without any code, straight on GitHub:

1. Go to https://github.com/sistemaespanol/sistemaespanol.github.io and open the `img` folder.
2. Click **Add file**, then **Upload files**.
3. Drag in the photo, named exactly like the one it replaces (for example `reading-arturo.jpg`).
4. Click **Commit changes**. The live site updates in a minute or two. If you still see the old photo after that, refresh the page (on a computer, Ctrl+Shift+R).

If you work on the computer copy instead, replace the file in `img`, then commit and push as usual.

## Add Rosa's photo

Save it as `img/rosa.jpg` and upload it the same way. The dashed placeholder goes away on its own. A tall (portrait) photo looks best. Other shapes work too, they just get cropped to a tall frame.

## Add or remove a photo

In `index.html`, each photo is one line. Open `index.html` in any text editor (Notepad works, or click the file on GitHub and then the pencil icon). Press Ctrl+F to find the words in capitals below.

"Copy a line" means: select the whole line from `<figure` to `</figure>` (or from `<li>` to `</li>`), copy it, paste it on a new line right below, then change the file name after `src="img/` and the description after `alt="`.

For example, this is one slideshow line:

```html
<figure class="slide"><img src="img/tablet-lesson.jpg" alt="A student waving next to her tablet and math workbook during a lesson" width="1600" height="1200" loading="lazy" data-focus="center"></figure>
```

A new photo pasted below it might be:

```html
<figure class="slide"><img src="img/reading-group.jpg" alt="Two students reading together" width="1200" height="900" loading="lazy" data-focus="center"></figure>
```

- **Slideshow:** under `SLIDESHOW PHOTOS`, each photo is a `<figure class="slide">` line. Copy a line and change the file name and the description to add a photo. Delete a line to remove one. Photos show in the order of the lines. The little dots under the slideshow update by themselves.
  - The first line is special: it has `class="slide on"` and `fetchpriority="high"` so it shows right away. If you move a different photo to the top, give it those two and take them off the old first line. Other lines keep `loading="lazy"`.
- **In our classes:** under `CLASS PHOTOS`, each photo is an `<li>` line. Copy or delete lines the same way. Any number works. Even numbers (4, 6, 8) fill the rows best on a computer.

Change the `alt="..."` text too. It describes the photo for people using screen readers, and for Google.

**After any change to `index.html`, ask Claude to run `node scripts/build-es.mjs`** (or run it yourself). It rebuilds the Spanish page at `es/index.html`. For a new photo, Claude adds the Spanish description to the list at the top of that script; the script prints any description that is still missing one.

## When the important part of a photo gets cut off

Photos are cropped to fit their space. Add `data-focus` to the `<img>` to choose which part stays in view:

- `data-focus="top"` keeps the top
- `data-focus="center"` keeps the middle
- `data-focus="bottom"` keeps the bottom
- `data-focus="left"` or `data-focus="right"` for wide photos

Example: `<img src="img/reading-arturo.jpg" alt="..." data-focus="bottom">`

## Which photo phones see first

Phones are tall, so the slideshow starts with a tall photo there. That photo has `data-phone-first` on its `<figure>`. Move `data-phone-first` to another line to change which one phones see first.

Near the top of `index.html` two `<link rel="preload">` lines name the first photo for computers (`rosa-class.jpg`) and for phones (`markers.jpg`), so they load a little sooner. If you change the first slide or move `data-phone-first`, change those two names too. If you forget, nothing breaks; the page is just a little slower. Also leave `loading="lazy"` off the phone-first photo.

## Photo tips

- Use `.jpg` files.
- Keep each file under about 500 KB so the site loads fast on phones. https://squoosh.app shrinks a photo for free in the browser.
- Wide photos (like 4:3) suit the top of the site on a computer. Tall photos suit phones.
- Only use photos of students whose parents agreed to them being public.
- The `width` and `height` numbers in each `<img>` line don't need to match exactly. They only help the page load without jumping.
