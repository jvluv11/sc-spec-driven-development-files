# MVP Requirements — AgentClinic Clinic Loop

## Scope

Deliver a usable AgentClinic MVP covering the remaining roadmap work in phases 2 through 11.

This MVP includes:

- A shared page layout with primary navigation
- A home page that introduces AgentClinic as relief for AI agents
- PicoCSS base styling and a supplemental stylesheet for the layout, navigation, and clinic pages
- A dashboard page with summary counts and working links
- Agents, ailments, therapies, and appointments, each with list pages
- Detail pages for agents, ailments, and therapies
- Appointment booking with validation and persistence
- Dashboard connections for upcoming appointments and agents with current ailments
- A consistent not-found page and clear empty states

### In scope by area

| Area | Requirement |
|---|---|
| Home | Introduce AgentClinic and link into the clinic sections |
| Navigation | Primary links for Home, Dashboard, Agents, Ailments, Therapies, and Appointments |
| Dashboard | Counts for agents, ailments, therapies, and appointments; links to those sections; upcoming appointments; agents with current ailments |
| Agents | List and detail pages showing name, role, and current status |
| Ailments | List and detail pages showing description and related agents |
| Therapies | List and detail pages showing description and related ailments |
| Appointments | List of booked appointments for agents and therapies |
| Booking | Form for agent, therapy, and time; required-field validation; saved booking appears on the appointments list |
| Reliability | Not-found page for unknown records and routes; empty states for empty lists; main pages still render after booking |
| Presentation | PicoCSS classless styling, mobile-first responsive layout, viewport meta tag, orange and black brand colors |

### Record shapes

| Record | Fields |
|---|---|
| Agent | `id`, `name`, `role`, `status` |
| Ailment | `id`, `name`, `description` |
| Therapy | `id`, `name`, `description` |
| Appointment | `id`, `agentId`, `therapyId`, `scheduledAt` |
| Agent ailment | `agentId`, `ailmentId` |
| Ailment therapy | `ailmentId`, `therapyId` |

### Routes

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/` | Home page |
| `GET` | `/dashboard` | Dashboard |
| `GET` | `/agents` | Agents list |
| `GET` | `/agents/:id` | Agent detail |
| `GET` | `/ailments` | Ailments list |
| `GET` | `/ailments/:id` | Ailment detail |
| `GET` | `/therapies` | Therapies list |
| `GET` | `/therapies/:id` | Therapy detail |
| `GET` | `/appointments` | Appointments list |
| `GET` | `/appointments/new` | Booking form |
| `POST` | `/appointments` | Create a booking |

### Out of scope

- Authentication and separate agent or staff accounts
- Editing or canceling appointments
- A client-side single-page application
- A separate frontend framework
- Features beyond the remaining roadmap phases

## Decisions

### Full remaining roadmap

The MVP covers phases 2 through 11 as one feature slice: home, navigation, dashboard, agents, ailments, therapies, appointments, booking, dashboard connections, and the reliability pass.

### SQLite with seed data

Clinic records live in SQLite, matching `specs/tech-stack.md`. The application creates the schema if needed and seeds sample records when the database is empty.

### Linked clinic records

Agents have current ailments. Ailments relate to therapies. An appointment books an agent with a therapy at a scheduled time.

### Sample content

Seed data includes agents, ailments tied to strain from humans, therapies for those ailments, and appointments for agents and therapies. Comedy belongs in the sample content. Page chrome and labels stay clinically serious.

### Booking behavior

The booking form requires an agent, a therapy, and a time. Missing required fields return the form with a clear validation message and do not create an appointment. A valid submission is stored in SQLite and shown on the appointments list.

### PicoCSS

Use PicoCSS, classless variant, for base styling. Load it from a CDN or an npm package, with no CSS build step. PicoCSS supplies the responsive defaults for semantic HTML, including headings, navigation, lists, tables, articles, and forms.

A supplemental project stylesheet overrides PicoCSS where the clinic needs its own presentation. Keep serving that stylesheet from the current `/styles/style.css` path, and link both stylesheets from the shared layout.

Use semantic HTML so PicoCSS can style clinic pages without a component class system. Lists, detail pages, the dashboard, and the booking form should use elements PicoCSS already styles, such as `nav`, `article`, `table`, `ul`, and form controls.

### Brand colors

The supplemental stylesheet uses orange and black as the brand colors, with readable contrast for text, navigation, and form controls.

### Existing stack and layout

Keep Hono, server-rendered JSX, and the existing `Layout`, `Header`, `Main`, and `Footer` components. Add navigation to the shared layout. Style pages with PicoCSS plus the supplemental project stylesheet.

### Vitest validation

Validation uses Vitest through `npm test`. Tests cover the main pages, detail pages, booking success, booking validation, not-found responses, empty states, and the PicoCSS plus supplemental stylesheet links.

## Context

Phase 1 already serves a running AgentClinic site with a shared layout, a minimal home page, a stylesheet, responsive rules, and Vitest configuration. This MVP builds the clinic features on that shell.

`specs/mission.md` describes AgentClinic as a place for AI agents to get relief from their humans. Agents and clinic staff should be able to open the site, understand the clinic at a glance, and move through agents, ailments, therapies, and bookings.

`specs/tech-stack.md` calls for server-side TypeScript, Hono, server rendering, PicoCSS with a supplemental stylesheet, SQLite, responsive design, and Vitest. Follow that stack.

`specs/roadmap.md` lists the remaining work as phases 2 through 11. This spec treats that remaining work as the MVP.

Stakeholder guidance that applies here:

- **Mary (engineering):** a reliable TypeScript site with a dashboard that agents and staff can use easily.
- **Susan (product):** agents, ailments, therapies, and appointment booking.
- **Steve (marketing):** an attractive site that works well in a modern browser, including narrow and wide viewports.
