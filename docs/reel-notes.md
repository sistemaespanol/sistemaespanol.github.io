# Notes from the reel

## What these notes are based on

Claude could not open the reel. Instagram blocks automated access, and Claude Code will hit the same wall. These notes come from two things only:

1. Melissa's screenshot of the reel's caption (`reel-caption-screenshot.png`). Only the bottom half of the caption is visible in it.
2. The article the reel points to, which was readable only up to a "subscribe to continue" wall. 11 of its 23 tools were visible.

Nothing here comes from watching the video itself.

- Reel: https://www.instagram.com/reel/DgsdT4dtrJt/ (posted December 8)
- Article: https://aibuilderspace.substack.com/p/23-tools-to-build-websites-that-arent

## The idea

Websites built by AI tend to look alike. The reel's on-screen text reads "Copy, don't rebuild from scratch." Before asking Claude for a site, give it three helpers: a designer, an animator, and a library of animations that already exist. The article adds a reviewer that checks the result for the usual AI look.

The caption says commenting WEBSITE gets you 9 skills, the sites she takes ideas from, and her starting prompt. That list was not available here, so the tools below are from the article instead.

## Sites the caption credits as examples

- patch by alex (x.com/aliszu)
- ASO Runway concept by Danny Walter (x.com/AjeboDanny)
- era.world, shared by Krithi Nalla (x.com/KrithiNalla)
- Heliotrope template by Scrolltide
- Artistic Parallax Slider by Slider Revolution
- Premotio, Emblematica, Agrumea Farm, Casa Momo, Santal Architecture, 100 Years Without Monet, ThreeUI by Meng To, Details.so

The caption notes that the "AI slop" sites in the video were made up for the video.

These are for inspiration only. Borrow ideas like layout rhythm or one strong moving moment per page. Do not copy another site's design.

## Tools from the article

These are Claude Code skills. Most install with one terminal command. Check each one's page before installing, since details may have changed.

Designer (picks the look):

- Hallmark, by Together AI. Ready-made looks, and it checks the page at several screen widths. https://github.com/Nutlope/hallmark
- Frontend Design, by Anthropic. Decides fonts, colors and layout before building. `npx skills add anthropics/skills --skill frontend-design`
- Taste. `npx skills add Leonxlnx/taste-skill`
- UI UX Pro Max. `npx skills add nextlevelbuilder/ui-ux-pro-max-skill`
- Superdesign. `npx skills add superdesigndev/superdesign-skill`

Animator (adds movement):

- genjutsu. Asks for approval before writing code. https://github.com/AThevon/genjutsu
- GSAP skills, for scroll effects. `npx skills add greensock/gsap-skills`
- Emil Kowalski's skills, for small smooth motion and knowing when to leave motion out. `npx skills add emilkowalski/skills`
- Three.js skills, for 3D. `npx skills add cloudai-x/threejs-skills`

Reviewer (catches the AI look):

- unslop-anything. Scores the site and fixes what it flags. https://github.com/erkamyaman/unslop-anything
- Impeccable. `npx skills add pbakaus/impeccable`

The article's example prompt: "Use Hallmark to build a one-page site for [my business]. Show me three looks that fit and wait for my pick."

## How this applies to the Sistema de Español site

- One designer skill and one reviewer skill are enough. This is a small one-page site for parents, so skip 3D.
- Keep motion light. Many visitors will be on phones, and the site should respect the "reduce motion" setting.
- The content is already written and approved in `index.html`. Use these tools on the look, not on the wording or prices.
- Installing skills from GitHub runs other people's instructions inside Claude Code. Ask Melissa before installing any of them.
