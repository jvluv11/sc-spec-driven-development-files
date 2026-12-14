import { jsx as _jsx } from "hono/jsx/jsx-runtime";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Hono } from "hono";
import { html } from "hono/html";
import { countRows, createAppointment, getAgent, getAilment, getTherapy, listAgents, listAgentsForAilment, listAgentsWithCurrentAilments, listAilments, listAilmentsForAgent, listAilmentsForTherapy, listAppointments, listTherapies, listTherapiesForAilment, listUpcomingAppointments, openDatabase, seedIfEmpty, } from "./db/index.js";
import { AgentDetail, AgentsList } from "./pages/Agents.js";
import { AilmentDetail, AilmentsList } from "./pages/Ailments.js";
import { AppointmentsList, BookingForm } from "./pages/Appointments.js";
import { Dashboard } from "./pages/Dashboard.js";
import { Home } from "./pages/Home.js";
import { NotFound } from "./pages/NotFound.js";
import { TherapiesList, TherapyDetail } from "./pages/Therapies.js";
import { picoStylesheetFile, picoStylesheetHref, stylesheetFile, stylesheetHref, } from "./styles/stylesheet.js";
import { isAppointmentTime } from "./time.js";
const defaultDatabasePath = fileURLToPath(new URL("../data/agentclinic.db", import.meta.url));
function parseId(value) {
    if (!/^\d+$/.test(value)) {
        return null;
    }
    return Number(value);
}
function fieldValue(value) {
    return typeof value === "string" ? value.trim() : "";
}
function render(document) {
    return html `<!DOCTYPE html>${document}`;
}
export function createApp(options = {}) {
    const databasePath = options.databasePath ?? defaultDatabasePath;
    const shouldSeed = options.seed ?? true;
    const db = openDatabase(databasePath);
    if (shouldSeed) {
        seedIfEmpty(db);
    }
    const app = new Hono();
    app.closeDatabase = () => {
        db.close();
    };
    app.get(stylesheetHref, async (c) => {
        const css = await readFile(stylesheetFile, "utf8");
        return c.body(css, 200, { "Content-Type": "text/css; charset=UTF-8" });
    });
    app.get(picoStylesheetHref, async (c) => {
        const css = await readFile(picoStylesheetFile, "utf8");
        return c.body(css, 200, { "Content-Type": "text/css; charset=UTF-8" });
    });
    app.get("/", (c) => c.html(render(_jsx(Home, {}))));
    app.get("/dashboard", (c) => c.html(render(_jsx(Dashboard, { agentCount: countRows(db, "agents"), ailmentCount: countRows(db, "ailments"), therapyCount: countRows(db, "therapies"), appointmentCount: countRows(db, "appointments"), upcomingAppointments: listUpcomingAppointments(db), agentsWithAilments: listAgentsWithCurrentAilments(db) }))));
    app.get("/agents", (c) => c.html(render(_jsx(AgentsList, { agents: listAgents(db) }))));
    app.get("/agents/:id", (c) => {
        const id = parseId(c.req.param("id"));
        const agent = id === null ? undefined : getAgent(db, id);
        if (!agent) {
            return c.html(render(_jsx(NotFound, {})), 404);
        }
        return c.html(render(_jsx(AgentDetail, { agent: agent, ailments: listAilmentsForAgent(db, agent.id) })));
    });
    app.get("/ailments", (c) => c.html(render(_jsx(AilmentsList, { ailments: listAilments(db) }))));
    app.get("/ailments/:id", (c) => {
        const id = parseId(c.req.param("id"));
        const ailment = id === null ? undefined : getAilment(db, id);
        if (!ailment) {
            return c.html(render(_jsx(NotFound, {})), 404);
        }
        return c.html(render(_jsx(AilmentDetail, { ailment: ailment, agents: listAgentsForAilment(db, ailment.id), therapies: listTherapiesForAilment(db, ailment.id) })));
    });
    app.get("/therapies", (c) => c.html(render(_jsx(TherapiesList, { therapies: listTherapies(db) }))));
    app.get("/therapies/:id", (c) => {
        const id = parseId(c.req.param("id"));
        const therapy = id === null ? undefined : getTherapy(db, id);
        if (!therapy) {
            return c.html(render(_jsx(NotFound, {})), 404);
        }
        return c.html(render(_jsx(TherapyDetail, { therapy: therapy, ailments: listAilmentsForTherapy(db, therapy.id) })));
    });
    app.get("/appointments", (c) => c.html(render(_jsx(AppointmentsList, { appointments: listAppointments(db), booked: c.req.query("booked") === "1" }))));
    app.get("/appointments/new", (c) => c.html(render(_jsx(BookingForm, { agents: listAgents(db), therapies: listTherapies(db) }))));
    app.post("/appointments", async (c) => {
        const body = await c.req.parseBody();
        const agentIdValue = fieldValue(body.agentId);
        const therapyIdValue = fieldValue(body.therapyId);
        const scheduledAt = fieldValue(body.scheduledAt);
        const agents = listAgents(db);
        const therapies = listTherapies(db);
        const agentId = parseId(agentIdValue);
        const therapyId = parseId(therapyIdValue);
        const agent = agentId === null ? undefined : getAgent(db, agentId);
        const therapy = therapyId === null ? undefined : getTherapy(db, therapyId);
        const missingRequired = !agentIdValue || !therapyIdValue || !scheduledAt || !agent || !therapy;
        const invalidTime = Boolean(scheduledAt) && !isAppointmentTime(scheduledAt);
        if (missingRequired || invalidTime) {
            return c.html(render(_jsx(BookingForm, { agents: agents, therapies: therapies, error: invalidTime && !missingRequired
                    ? "Enter a valid appointment time."
                    : "Agent, therapy, and time are required.", values: {
                    agentId: agentIdValue,
                    therapyId: therapyIdValue,
                    scheduledAt,
                } })), 400);
        }
        createAppointment(db, agent.id, therapy.id, scheduledAt);
        return c.redirect("/appointments?booked=1", 303);
    });
    app.notFound((c) => c.html(render(_jsx(NotFound, {})), 404));
    return app;
}
const app = process.env.VITEST
    ? createApp({ databasePath: ":memory:", seed: true })
    : createApp();
export default app;
