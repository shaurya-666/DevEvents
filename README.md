# DevEvents

DevEvents is a directory for discovering and sharing developer events such as hackathons, meetups, and conferences. Visitors can browse event details, book a spot, and submit new events.

## Features

- Homepage event listings loaded from MongoDB
- Event detail pages with agendas, tags, organizer information, and similar events
- Event creation form with PNG image uploads to Cloudinary
- Booking form for event attendees
- Responsive layout with a WebGL-powered animated background
- Optional PostHog analytics and server log export

## Technology

- Next.js App Router, React, and TypeScript
- Tailwind CSS
- MongoDB with Mongoose
- Cloudinary image storage
- PostHog analytics and OpenTelemetry logs

## Requirements

- Node.js and npm
- A MongoDB database
- A Cloudinary account for event image uploads

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root and configure the required environment variables:

   ```dotenv
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   NEXT_PUBLIC_BASE_URL=http://localhost:3000

   CLOUDINARY_CLOUD_NAME=<cloud-name>
   CLOUDINARY_API_KEY=<api-key>
   CLOUDINARY_API_SECRET=<api-secret>

   # Optional: enable PostHog analytics and server log export
   NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=<project-token>
   NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
   ```

   Cloudinary can also be configured with `CLOUDINARY_URL` instead of the three individual Cloudinary variables. Do not commit `.env.local` or expose database and Cloudinary credentials.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

`MONGODB_URI`, `NEXT_PUBLIC_BASE_URL`, and Cloudinary credentials are needed for the database-backed event features. `NEXT_PUBLIC_BASE_URL` should be the site's origin without a trailing slash. PostHog variables are optional.

## Routes

| Route | Description |
| --- | --- |
| `/` | Browse featured events |
| `/events/create` | Create an event |
| `/events/[slug]` | View an event and book a spot |
| `GET /api/events` | List events |
| `POST /api/events` | Create an event and upload its image |
| `GET /api/events/[slug]` | Fetch an event by slug |

Event creation requires an image in PNG format. The form limits the image to 4 MB. Event fields include title, description, overview, venue, location, date, time, mode, audience, organizer, agenda, and tags.

## Environment variables on Vercel

Set the required variables in **Project Settings → Environment Variables** for each deployment environment you use. Set `NEXT_PUBLIC_BASE_URL` to the deployed site's origin and provide either `CLOUDINARY_URL` or all three Cloudinary credentials. Redeploy after changing environment variables so the deployment picks them up.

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
  api/events/              Event list and creation API
  api/events/[slug]/       Fetch a single event
  events/[slug]/           Event detail route
  events/create/           Event creation route
  globals.css              Global styles
  layout.tsx               Root layout, navigation, and background
  page.tsx                 Homepage and event listings
components/
  BookEvent.tsx            Event booking form
  EventCard.tsx            Event preview card
  EventDetails.tsx         Event details and related events
  EventForm.tsx            Event creation form
  Navbar.tsx               Site navigation
  FluxLines.jsx            Animated background
database/
  booking.model.ts         Booking schema
  event.model.ts           Event schema
lib/
  actions/                 Server actions
  mongodb.ts               MongoDB connection
public/
  icons/                   Interface icons and logo
  images/                  Image assets
```
