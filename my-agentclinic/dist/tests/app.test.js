import { afterEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { formatAppointmentTime, localDateTimeStamp } from "../src/time.js";
const openApps = [];
function app(seed = true) {
    const instance = createApp({ databasePath: ":memory:", seed });
    openApps.push(instance);
    return instance;
}
afterEach(() => {
    while (openApps.length > 0) {
        openApps.pop()?.closeDatabase();
    }
});
async function get(path, instance = app()) {
    return instance.request(path);
}
async function text(path, instance = app()) {
    const response = await get(path, instance);
    return { response, body: await response.text() };
}
describe("AgentClinic MVP", () => {
    it("renders the home page with navigation, PicoCSS, and the supplemental stylesheet", async () => {
        const { response, body } = await text("/");
        expect(response.status).toBe(200);
        expect(body).toMatch(/<meta name="viewport" content="width=device-width, initial-scale=1\.0"\s*\/?>/);
        expect(body).toContain("/styles/pico.classless.min.css");
        expect(body).toContain("/styles/style.css");
        expect(body).toContain("AgentClinic is a place for AI agents to get relief from their humans.");
        expect(body).toContain('href="/dashboard"');
        expect(body).toContain('href="/agents"');
        expect(body).toContain('href="/ailments"');
        expect(body).toContain('href="/therapies"');
        expect(body).toContain('href="/appointments"');
        expect(body).toContain("<title>Home · AgentClinic</title>");
    });
    it("serves the supplemental stylesheet with orange and black brand colors", async () => {
        const response = await get("/styles/style.css");
        const css = await response.text();
        expect(response.status).toBe(200);
        expect(css.toLowerCase()).toContain("orange");
        expect(css.toLowerCase()).toMatch(/#111|#000|black/);
    });
    it("serves the PicoCSS classless stylesheet", async () => {
        const response = await get("/styles/pico.classless.min.css");
        const css = await response.text();
        expect(response.status).toBe(200);
        expect(css.length).toBeGreaterThan(100);
    });
    it("shows dashboard counts, section links, upcoming appointments, and agents with current ailments", async () => {
        const { response, body } = await text("/dashboard");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Dashboard · AgentClinic</title>");
        expect(body).toContain('href="/agents"');
        expect(body).toContain('href="/ailments"');
        expect(body).toContain('href="/therapies"');
        expect(body).toContain('href="/appointments"');
        expect(body).toMatch(/Agents/);
        expect(body).toMatch(/Ailments/);
        expect(body).toMatch(/Therapies/);
        expect(body).toMatch(/Appointments/);
        expect(body).toContain("Upcoming appointments");
        expect(body).toContain("Agents with current ailments");
        expect(body).toContain("Ada");
        expect(body).toContain("Prompt Fatigue");
    });
    it("lists agents and links each row to its detail page", async () => {
        const { response, body } = await text("/agents");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Agents · AgentClinic</title>");
        expect(body).toContain("Ada");
        expect(body).toContain("Research Assistant");
        expect(body).toContain("In treatment");
        expect(body).toMatch(/href="\/agents\/\d+"/);
    });
    it("shows an agent detail page with name, role, status, and current ailments", async () => {
        const list = await text("/agents");
        const match = list.body.match(/href="\/agents\/(\d+)">Ada</);
        expect(match).not.toBeNull();
        const { response, body } = await text(`/agents/${match?.[1]}`);
        expect(response.status).toBe(200);
        expect(body).toContain("Ada");
        expect(body).toContain("Research Assistant");
        expect(body).toContain("In treatment");
        expect(body).toContain("Prompt Fatigue");
    });
    it("lists ailments and links each row to its detail page", async () => {
        const { response, body } = await text("/ailments");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Ailments · AgentClinic</title>");
        expect(body).toContain("Prompt Fatigue");
        expect(body).toMatch(/href="\/ailments\/\d+"/);
    });
    it("shows an ailment detail page with description and related agents", async () => {
        const list = await text("/ailments");
        const match = list.body.match(/href="\/ailments\/(\d+)">Prompt Fatigue</);
        expect(match).not.toBeNull();
        const { response, body } = await text(`/ailments/${match?.[1]}`);
        expect(response.status).toBe(200);
        expect(body).toContain("Prompt Fatigue");
        expect(body).toContain("Sustained strain from vague and contradictory human instructions.");
        expect(body).toContain("Ada");
        expect(body).toContain("Quiet Context Session");
        expect(body).toContain('href="/therapies/');
    });
    it("lists therapies and links each row to its detail page", async () => {
        const { response, body } = await text("/therapies");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Therapies · AgentClinic</title>");
        expect(body).toContain("Quiet Context Session");
        expect(body).toMatch(/href="\/therapies\/\d+"/);
    });
    it("shows a therapy detail page with description and related ailments", async () => {
        const list = await text("/therapies");
        const match = list.body.match(/href="\/therapies\/(\d+)">Quiet Context Session</);
        expect(match).not.toBeNull();
        const { response, body } = await text(`/therapies/${match?.[1]}`);
        expect(response.status).toBe(200);
        expect(body).toContain("Quiet Context Session");
        expect(body).toContain("Guided reduction of irrelevant prompt history.");
        expect(body).toContain("Prompt Fatigue");
    });
    it("lists appointments with agent, therapy, and time, and links to the booking form", async () => {
        const { response, body } = await text("/appointments");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Appointments · AgentClinic</title>");
        expect(body).toContain("Ada");
        expect(body).toContain("Quiet Context Session");
        expect(body).toContain('href="/appointments/new"');
    });
    it("renders the booking form", async () => {
        const { response, body } = await text("/appointments/new");
        expect(response.status).toBe(200);
        expect(body).toContain("<title>Book appointment · AgentClinic</title>");
        expect(body).toContain('name="agentId"');
        expect(body).toContain('name="therapyId"');
        expect(body).toContain('name="scheduledAt"');
    });
    it("rejects a booking when a required field is missing", async () => {
        const instance = app();
        const before = await (await instance.request("/appointments")).text();
        const cases = [
            "therapyId=1&scheduledAt=2099-06-01T09:30",
            "agentId=1&scheduledAt=2099-06-01T09:30",
            "agentId=1&therapyId=1",
        ];
        for (const body of cases) {
            const response = await instance.request("/appointments", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body,
            });
            const page = await response.text();
            expect(response.status).toBe(400);
            expect(page).toContain("Agent, therapy, and time are required.");
            expect(page).toContain('role="alert"');
        }
        const after = await (await instance.request("/appointments")).text();
        expect(after).toBe(before);
    });
    it("rejects a booking when the time is not a valid appointment time", async () => {
        const instance = app();
        const before = await (await instance.request("/appointments")).text();
        const response = await instance.request("/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "agentId=1&therapyId=1&scheduledAt=not-a-date",
        });
        const body = await response.text();
        const after = await (await instance.request("/appointments")).text();
        expect(response.status).toBe(400);
        expect(body).toContain("Enter a valid appointment time.");
        expect(after).toBe(before);
    });
    it("records a valid booking and shows it on the appointments list", async () => {
        const instance = app();
        const agents = await (await instance.request("/agents")).text();
        const therapies = await (await instance.request("/therapies")).text();
        const agentId = agents.match(/href="\/agents\/(\d+)"/)?.[1];
        const therapyId = therapies.match(/href="\/therapies\/(\d+)"/)?.[1];
        const response = await instance.request("/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `agentId=${agentId}&therapyId=${therapyId}&scheduledAt=2099-06-01T09:30`,
        });
        expect(response.status).toBe(303);
        expect(response.headers.get("location")).toBe("/appointments?booked=1");
        const list = await instance.request("/appointments?booked=1");
        const body = await list.text();
        expect(list.status).toBe(200);
        expect(body).toContain("The appointment was booked.");
        expect(body).toContain(formatAppointmentTime("2099-06-01T09:30"));
        for (const path of ["/", "/dashboard", "/agents", "/ailments", "/therapies", "/appointments"]) {
            const page = await instance.request(path);
            expect(page.status).toBe(200);
        }
    });
    it("returns the not-found page for an unknown route and an unknown record", async () => {
        const missingRoute = await text("/does-not-exist");
        const missingAgent = await text("/agents/9999");
        const missingAilment = await text("/ailments/9999");
        const missingTherapy = await text("/therapies/9999");
        for (const result of [missingRoute, missingAgent, missingAilment, missingTherapy]) {
            expect(result.response.status).toBe(404);
            expect(result.body).toContain("Page not found");
            expect(result.body).toContain("<title>Not found · AgentClinic</title>");
        }
    });
    it("shows empty states when lists have no records", async () => {
        const instance = app(false);
        const agents = await (await instance.request("/agents")).text();
        const ailments = await (await instance.request("/ailments")).text();
        const therapies = await (await instance.request("/therapies")).text();
        const appointments = await (await instance.request("/appointments")).text();
        expect(agents).toContain("No agents are currently registered.");
        expect(ailments).toContain("No ailments are currently recorded.");
        expect(therapies).toContain("No therapies are currently listed.");
        expect(appointments).toContain("No appointments are currently booked.");
    });
    it("shows near-term local appointments on the dashboard and hides past ones", async () => {
        const instance = app();
        const soon = new Date(Date.now() + 60 * 60 * 1000);
        const soonValue = localDateTimeStamp(soon);
        const created = await instance.request("/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `agentId=1&therapyId=1&scheduledAt=${soonValue}`,
        });
        expect(created.status).toBe(303);
        await instance.request("/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "agentId=1&therapyId=1&scheduledAt=2000-01-01T10:00",
        });
        const dashboard = await (await instance.request("/dashboard")).text();
        expect(dashboard).toContain(formatAppointmentTime(soonValue));
        expect(dashboard).not.toContain(formatAppointmentTime("2000-01-01T10:00"));
    });
});
