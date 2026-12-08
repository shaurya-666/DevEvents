# DevEvents

DevEvents is a web app for discovering developer events, including hackathons, meetups, and conferences. The homepage features a selection of event cards over an animated FluxLines background.

## Features

- Responsive homepage with featured event cards
- Shared navigation for the home and event sections
- Interactive animated background
- Local event images and icons

Event listings live in `lib/constants.ts` and use image assets from `public/images/`. Dates and schedules can change; confirm details with event organizers.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- WebGL2-powered FluxLines background

## Getting started

You'll need Node.js and npm installed.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

Run `npm run build` before `npm run start`.

## Project structure

```text
app/
  globals.css       Global styles
  layout.tsx        Root layout, navigation, and background
  page.tsx          Homepage and featured event cards
components/
  EventCard.tsx     Featured event card
  ExploreBtn.tsx   Homepage explore button
  FluxLines.jsx     Animated background component
  Navbar.tsx        Site navigation
lib/
  constants.ts      Featured event data
public/
  icons/            Interface icons and logo
  images/           Event artwork
```

To change the featured events, edit the `events` array in `lib/constants.ts`. Event images are stored in `public/images/`.
