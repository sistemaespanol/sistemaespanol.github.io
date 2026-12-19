# Changing the photos

All photos live in the `img` folder. The site has three places that show photos:

| Where on the page | Files it uses now | Where to change it in `index.html` |
|---|---|---|
| The slideshow at the very top | Computers: `online-lesson.jpg`, `flashcards-reading.jpg`, `sentences.jpg`, `reading-group.jpg`. Phones: `word-search.jpg`, `yellow-bow.jpg`, `writing-boards.jpg`, `math-pair.jpg` | Search for `SLIDESHOW PHOTOS` |
| "In our classes" | 8 photos, `syllables.jpg` to `word-search.jpg` | Search for `CLASS PHOTOS` |
| "About Rosa" | `rosa.jpg` | Search for `PHOTO OF ROSA` |

## The easiest way: swap a photo for a new one

Give the new photo the same file name as the old one and replace the old file in `img`. Nothing else needs to change.

The name has to match exactly, capital letters included: `Reading-Group.JPG` is not the same as `reading-group.jpg`.

You can do this without any code, straight on GitHub:

1. Go to https://github.com/sistemaespanol/sistemaespanol.github.io and open the `img` folder.
2. Click **Add file**, then **Upload files**.
3. Drag in the photo, named exactly like the one it replaces (for example `reading-group.jpg`).
4. Click **Commit changes**. The live site updates in a minute or two. If you still see the old photo after that, refresh the page (on a computer, Ctrl+Shift+R).

If you work on the computer copy instead, replace the file in `img`, then commit and push as usual.

## Add Rosa's photo

Save it as `img/rosa.jpg` and upload it the same way. The dashed placeholder goes away on its own. A tall (portrait) photo looks best. Other shapes work too, they just get cropped to a tall frame.

## Add or remove a photo

In `index.html`, each photo is one line. Open `index.html` in any text editor (Notepad works, or click the file on GitHub and then the pencil icon). Press Ctrl+F to find the words in capitals below.

"Copy a line" means: select the whole line from `<figure` to `</figure>` (or from `<li>` to `</li>`), copy it, paste it on a new line right below, then change the file name after `src="img/` and the description after `alt="`.

For example, this is one slideshow line:

```html
<figure class="slide" data-show="wide"><img src="img/reading-group.jpg" alt="Four students reading their Spanish books around a table" width="960" height="720" loading="lazy" data-focus="center"></figure>
```

A new photo pasted below it might be:

```html
<figure class="slide" data-show="wide"><img src="img/new-photo.jpg" alt="Two students reading together" width="1200" height="900" loading="lazy" data-focus="center"></figure>
```

- **Slideshow:** under `SLIDESHOW PHOTOS`, each photo is a `<figure class="slide">` line. Copy a line and change the file name and the description to add a photo. Delete a line to remove one. Photos show in the order of the lines. The little dots under the slideshow update by themselves.
  - The first line is special: it has `class="slide on"` and `fetchpriority="high"` so it shows right away on computers. If you move a different photo to the top, give it those two and take them off the old first line. The first `data-show="tall"` line has no `loading="lazy"`, so phones get it right away; keep it that way for whichever tall photo comes first.
- **In our classes:** under `CLASS PHOTOS`, each photo is an `<li>` line. Copy or delete lines the same way. Any number works. Even numbers (4, 6, 8) fill the rows best on a computer.

Change the `alt="..."` text too. It describes the photo for people using screen readers, and for Google.

**After any change to `index.html`, ask Claude to run `node scripts/build-es.mjs`** (or run it yourself). It rebuilds the Spanish page at `es/index.html`. For a new photo, Claude adds the Spanish description to the list at the top of that script; the script prints any description that is still missing one.

## When the important part of a photo gets cut off

Photos are cropped to fit their space. Add `data-focus` to the `<img>` to choose which part stays in view:

- `data-focus="very-top"` keeps the very top edge
- `data-focus="top"` keeps the top
- `data-focus="center"` keeps the middle
- `data-focus="bottom"` keeps the bottom
- `data-focus="left"` or `data-focus="right"` for wide photos

Example: `<img src="img/reading-group.jpg" alt="..." data-focus="bottom">`

## Photos for computers and for phones

The slideshow has two sets of photos. Lines with `data-show="wide"` show on computers and other wide screens; use wide (landscape) photos there. Lines with `data-show="tall"` show on phones; use tall (portrait) photos there. That way every photo fills its screen without cutting anyone off. Each set plays in the order of its lines.

Near the top of `index.html` two `<link rel="preload">` lines name the first wide photo (`online-lesson.jpg`) and the first tall photo (`word-search.jpg`), so they load a little sooner. If you change the first photo of either set, change those names too. If you forget, nothing breaks; the page is just a little slower.

## Photo tips

- Use `.jpg` files.
- Keep each file under about 500 KB so the site loads fast on phones. https://squoosh.app shrinks a photo for free in the browser.
- Wide photos (like 4:3) suit the top of the site on a computer. Tall photos suit phones.
- Only use photos of students whose parents agreed to them being public.
- The `width` and `height` numbers in each `<img>` line don't need to match exactly. They only help the page load without jumping.
