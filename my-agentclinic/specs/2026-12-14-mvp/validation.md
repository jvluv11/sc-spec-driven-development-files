# MVP Validation — AgentClinic Clinic Loop

## Definition of done

This MVP can be merged when every check below passes.

## Automated checks

### Typecheck

```
npm run typecheck
```

The command exits with code 0 and reports no TypeScript errors.

### Build

```
npm run build
```

The command exits with code 0.

### Tests

```
npm test
```

The command exits with code 0. Vitest checks cover:

- The home page, shared navigation, and PicoCSS plus supplemental stylesheet links
- The dashboard counts, section links, upcoming appointments, and agents with current ailments
- Agents, ailments, and therapies list and detail pages
- The appointments list
- A successful booking that appears on the appointments list
- Booking validation when agent, therapy, or time is missing
- The not-found page for an unknown route and an unknown record
- Empty states for empty lists

### Home page response

With the development server running:

```
curl -s -D - http://localhost:3000/
```

The response status is `200`. The body is HTML. The document includes the viewport meta tag, a PicoCSS stylesheet link, the supplemental project stylesheet link, primary navigation, and an introduction of AgentClinic as relief for AI agents.

### Clinic page responses

With the development server running, these routes return status `200` and HTML for the matching page:

- `/dashboard`
- `/agents`
- `/ailments`
- `/therapies`
- `/appointments`
- `/appointments/new`

A seeded agent, ailment, and therapy detail URL returns status `200`. An unknown path and an unknown record id return the not-found page.

### Stylesheet response

With the development server running:

```
curl -s -D - http://localhost:3000/styles/style.css
```

The response status is `200`. The supplemental CSS uses orange and black brand colors.

The home page HTML links PicoCSS. If PicoCSS is served by the application rather than a CDN, that PicoCSS URL returns status `200`.

## Manual checks

1. Run the development start command. The server starts without errors and listens on port 3000.
2. Open `http://localhost:3000/` in a modern browser. The home page loads with PicoCSS applied and navigation to the clinic sections. Body text uses PicoCSS styling rather than unstyled browser defaults.
3. Open the dashboard. Summary counts appear, and the counts link to agents, ailments, therapies, and appointments. Upcoming appointments and agents with current ailments are visible.
4. Open the agents list and follow a row to an agent detail page. The detail page shows the agent's name, role, and current status.
5. Open the ailments list and follow a row to an ailment detail page. The detail page shows the description and related agents.
6. Open the therapies list and follow a row to a therapy detail page. The detail page shows the description and related ailments.
7. Open the appointments list. Sample appointments show the agent, therapy, and time.
8. Open the booking form, submit it with a required field missing, and confirm the appointment is not created and a validation message is shown.
9. Submit a complete booking. The new appointment appears on the appointments list, and the main pages still render afterward.
10. Open an unknown route and confirm the not-found page appears.
11. Resize the browser to a narrow width and a wide width. The layout, navigation, lists, dashboard, and form remain readable, with no horizontal overflow of the page content.

## Tone check

Page labels, navigation, and form copy stay clinically serious. Comedy appears in the sample agents, ailments, therapies, and related clinic content.

## Merge criteria

- SQLite stores agents, ailments, therapies, appointments, and their relationships, with sample seed data.
- Home, dashboard, agents, ailments, therapies, appointments, and booking pages are available through navigation.
- Agents have current ailments, ailments relate to therapies, and a booking records an agent, a therapy, and a time.
- Dashboard summaries link to the clinic sections and show upcoming appointments and agents with current ailments.
- Unknown routes and records show the not-found page, and empty lists show a clear empty state.
- Pages load PicoCSS plus the supplemental stylesheet, use orange and black brand colors, and remain usable on narrow and wide screens.
- Typecheck, build, and `npm test` succeed.
- Scope stays within the MVP described in `requirements.md`.
