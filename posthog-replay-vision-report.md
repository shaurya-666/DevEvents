# Replay vision report for DevEvents

> ⚠️ **Needs your attention**
> - **Check production env vars.** Nothing changed in code this run, so there is nothing new to deploy. But session replay only records if `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` are set in production. The existing init in `instrumentation-client.ts` reads both.
> - **No recordings yet.** The project has 0 recordings in the last 30 days, so your scanners start with the first recording. If people already use the app, the version they run may not include the PostHog SDK yet.

## Where things stand

- **Session replay is enabled** in this project (it was already on). The existing `posthog.init` in `instrumentation-client.ts` doesn't disable it, so I made no code changes.
- **Scanners cost nothing until recordings arrive.** There are 0 recordings and 0 scannable sessions, so no scanning or spend has happened.
- All three scanners are enabled and set to **free credits only**. They pause if your organization's free credits run out. Turn off "Free credits only" on the scanner page to keep them scanning.
- No scanner could be checked against real sessions, because none exist yet. A monthly credit estimate isn't possible until recordings arrive, so I give none. Run setup again once traffic flows and the scanners will be sized to it.

## Scanners watching DevEvents

| Scanner | Type | What it watches | Query scope | Sampling |
|---|---|---|---|---|
| **DevEvents event booking problems** | Monitor | Moments where the product broke for the user or the user got stuck. This covers the event page loading ("Loading event details..."), missing event pages, the "Book Your Spot" form, "Similar Events" and "Explore Events". | All recordings (no filters) | 33% |
| **DevEvents event booking outcome** | Classifier | How each session went for the key flow: finding an event and booking a spot with an email. | All recordings (no filters) | 33% |
| **DevEvents session summaries** | Summarizer | What visitors did, in plain language: browsing featured events, exploring events, opening an event page, booking a spot. | All recordings (no filters) | 16% |

- **Created or updated this run:** only the session summaries scanner, updated in place with refreshed wording for the event cards, event pages and booking flow.
- **Left as they were:** the other two scanners already matched the product and the app code, so nothing changed. A needless update would only bump the scanner version.
- **Skipped:** no second problems scanner and no extra scanners. There are no older breakage or frustration monitors, so nothing overlaps.

## Where to look first

Open the **Replay vision** page: https://us.posthog.com/project/801364/replay-vision. The first observations appear there as new recordings complete. Rate observations thumbs up or down; that feedback is how the scanners get better.

## Things I noticed in the app (not changed)

- `components/BookEvent.tsx` sends `email` in the `event_booked` event properties. That is personal data. It belongs on the person through `identify()`, not on the event.
- `components/BookEvent.tsx` calls `setSubmitted(true)` after 1 second even when the booking fails, so the "Thank you for signing up!" confirmation can show on failure. The booking-outcome classifier will help surface this once there are recordings.
