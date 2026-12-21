# Project Echo website

The website of Project Echo, a TU Delft student team and official RSA project. Built with [Docusaurus](https://docusaurus.io) and hosted on GitHub Pages.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm ci
npm start
```

The site opens at http://localhost:3000 and updates while you edit.

Pictures in `media/` are converted to WebP when you start. After adding a picture, stop the site and run `npm start` again.

## Add a team member

1. Put the photo in `media/team/`, for example `media/team/jane-doe.jpg`. Any size or shape works. It is cropped to a square automatically, around the most prominent part of the picture.
2. Open `src/data/team.json` and add a line to the right department:

   ```json
   {"name": "Jane Doe", "role": "Embedded engineer", "photo": "jane-doe.jpg"}
   ```

Every line except the last one in a department ends with a comma. No photo yet? Write `"photo": "TODO"` to show the logo as a placeholder.

**Team photo:** put it in `media/photos/` and set `"groupPhoto"` at the top of `team.json` to its file name.

## Add a partner

1. Put the logo in `media/partners/`, for example `media/partners/acme.png`. Use a PNG without empty space around the logo, at least 480 pixels wide.
2. Add a line to `src/data/partners.json`:

   ```json
   {"name": "Acme", "url": "https://www.acme.com", "logo": "acme.png", "contribution": "Motor drivers"}
   ```

`contribution` is the short line under the logo: what this partner gives the team. Logos appear in the order of the file and are scaled to look equally large.

## Change other content

| What | Where |
|---|---|
| Robots | `src/data/robots.json`, pictures in `media/robots/` |
| Email, social media and wiki links | `src/data/site.json` |
| RoboCup Rescue tasks | `src/data/rescueTasks.json` |
| RoboCup Rescue photos | `src/data/rescuePhotos.json`, pictures in `media/rescue/` |
| Mission, vision and goal | `src/data/mission.json` |
| What a partner gets, and the 2027 dates | `src/data/partnerOffer.ts` |
| Other text | The section's file in `src/components/` |

## Add a docs page

Create a Markdown file in `docs/`, for example `docs/arm.md`:

```md
---
title: The arm
---

Your text.
```

It appears in the sidebar at `/docs` automatically. The menu bar does not link to `/docs` yet. To add it, put `{to: '/docs', label: 'Docs', position: 'right'}` in the `items` list in `docusaurus.config.ts`.

Everything in `docs/` is public.

## Check your changes

```bash
npm test
npm run typecheck
npm run build
```

`npm test` tells you when a photo or logo is missing or a file name is misspelled. `npm run build` fails on broken internal links.

## Deploy

Every push to `main` runs the checks and publishes the site at https://project-echo-git.github.io. If a check fails, the old version stays online. Progress is shown in the **Actions** tab on GitHub.

This needs one setting, once: in the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
