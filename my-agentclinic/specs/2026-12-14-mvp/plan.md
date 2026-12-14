# MVP Plan — AgentClinic Clinic Loop

## 1. Add SQLite persistence and seed data

1. Add a SQLite dependency that works with the existing Node and TypeScript setup.
2. Create the database module that opens a local SQLite file and creates tables for agents, ailments, therapies, appointments, agent ailments, and ailment therapies.
3. Define TypeScript record types for those tables.
4. Seed sample agents, ailments tied to strain from humans, therapies for those ailments, and appointments for agents and therapies when the database is empty.
5. Keep the Hono application exportable so tests can use the database without starting the listener.
6. Ignore the local SQLite database file in git if it is created at runtime.

## 2. Expand the shared layout, navigation, and brand styles

1. Add primary navigation for Home, Dashboard, Agents, Ailments, Therapies, and Appointments.
2. Keep `Header`, `Main`, and `Footer` in their own files, and render navigation through the shared layout.
3. Link the PicoCSS classless stylesheet from the shared layout, using a CDN or a served npm package file.
4. Keep the supplemental project stylesheet linked after PicoCSS, and serve it from `/styles/style.css`.
5. Update the supplemental stylesheet with orange and black brand colors and any clinic-specific overrides PicoCSS does not cover.
6. Use semantic HTML that PicoCSS styles directly for navigation, lists, detail pages, the dashboard, and the booking form.
7. Confirm the layout, navigation, lists, detail pages, dashboard, and booking form remain readable on narrow and wide screens.
8. Give each page a document title that names the current clinic section.

## 3. Build the home page and dashboard

1. Expand the home page so it introduces AgentClinic as relief for AI agents and points visitors to the clinic sections.
2. Add `GET /dashboard`.
3. Show summary counts for agents, ailments, therapies, and appointments.
4. Link those summaries to the matching list pages.
5. Show upcoming appointments on the dashboard.
6. Show agents with current ailments on the dashboard.
7. Link the dashboard from navigation.

## 4. Add agents list and detail

1. Add `GET /agents` and render the sample agents.
2. Show each agent's name, role, and current status.
3. Link each agents-list row to `GET /agents/:id`.
4. Add the agent detail page with name, role, current status, and current ailments.
5. Link agents from navigation and the dashboard.
6. Return the not-found page for an unknown agent id.

## 5. Add ailments list and detail

1. Add `GET /ailments` and render the sample ailments.
2. Link each ailments-list row to `GET /ailments/:id`.
3. Show the ailment description and related agents on the detail page.
4. Link ailments from navigation and the dashboard.
5. Return the not-found page for an unknown ailment id.

## 6. Add therapies list and detail

1. Add `GET /therapies` and render the sample therapies.
2. Link each therapies-list row to `GET /therapies/:id`.
3. Show the therapy description and related ailments on the detail page.
4. Link therapies from navigation and the dashboard.
5. Return the not-found page for an unknown therapy id.

## 7. Add the appointments list

1. Add `GET /appointments` and render booked appointments with agent, therapy, and time.
2. Link appointments from navigation and the dashboard.
3. Link from the appointments list to the booking form.

## 8. Add appointment booking

1. Add `GET /appointments/new` with a form for agent, therapy, and time.
2. Add `POST /appointments` to accept the submitted booking.
3. Validate that agent, therapy, and time are present.
4. Return the form with a clear validation message when a required field is missing, and do not store an appointment.
5. Record a valid booking in SQLite.
6. Redirect a successful booking to the appointments list and show the new appointment there.

## 9. Add reliability behavior

1. Add a consistent not-found page for unknown records and routes.
2. Show a clear empty state when a list has no records.
3. Confirm the main pages still render after a booking is submitted.

## 10. Validate the MVP

1. Add Vitest coverage for the home page, dashboard, list pages, detail pages, booking success, booking validation, not-found responses, empty states, and the PicoCSS plus supplemental stylesheet links.
2. Run `npm run typecheck` and confirm it exits successfully.
3. Run `npm run build` and confirm it exits successfully.
4. Run `npm test` and confirm the Vitest suite exits successfully.
5. Start the development server and confirm the main pages load.
6. Confirm PicoCSS loads and the supplemental stylesheet applies the brand colors.
7. Check the layout at a narrow and a wide browser width.
8. Submit a booking and confirm it appears on the appointments list.
