# Richard Tandean's portfolio

A single-page portfolio built with Next.js 15, React 19 and Tailwind CSS 4.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

The live site, https://richardtandean.my.id, runs on Vercel as the project `web-portofolio` in the account `richardtandean`. It isn't connected to GitHub, so a push doesn't publish anything. Deploy from this folder:

```bash
npx vercel@latest deploy --prod --global-config ~/.vercel-richard
```

`.vercelignore` decides which files are uploaded. If you add a file to `public`, check that it isn't listed there.

### On your own server instead

On the server, build and start the site. Use the same command after every update:

```bash
docker compose up -d --build
```

The container listens on port 3000 inside the `webportofolio-network` Docker network and isn't published to the host. The server's reverse proxy handles HTTPS and must be on the same network.

## Update the content

- Text, projects, experience and links: `src/content/site.ts`. Change `updatedOn` in the same file; it sets the "Last updated" line, the sitemap and the structured data
- CV: replace `public/file/CV_Richard Tandean.pdf` and keep the file name
- Images: `public/images`

## Design rules

- Three colours only, set in `src/app/globals.css`: primary `#152036`, secondary `#e3e9e6`, accent `#c2571a`. Softer text is the primary colour at lower opacity.
- The accent is for lines, icons and focus outlines. It doesn't have enough contrast for small text.
- One typeface, Gantari.
- Motion is limited to three things: the lamp switching on, projects opening and closing, and button feedback. Text never waits for an animation.
- Projects use the native `<details>` element, and a shared `name` keeps only one open. The one client component, `src/app/center-on-open.tsx`, glides the opened project to the middle of the screen.

The old `/about`, `/projects`, `/skills` and `/contact` addresses redirect to the matching section.
