import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function AgentsList({ agents }) {
    return (_jsxs(Layout, { title: "Agents \u00B7 AgentClinic", children: [_jsx("h1", { children: "Agents" }), agents.length === 0 ? (_jsx("p", { children: "No agents are currently registered." })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Name" }), _jsx("th", { children: "Role" }), _jsx("th", { children: "Status" })] }) }), _jsx("tbody", { children: agents.map((agent) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("a", { href: `/agents/${agent.id}`, children: agent.name }) }), _jsx("td", { children: agent.role }), _jsx("td", { children: agent.status })] }))) })] }))] }));
}
export function AgentDetail({ agent, ailments }) {
    return (_jsx(Layout, { title: `${agent.name} · AgentClinic`, children: _jsxs("article", { children: [_jsx("h1", { children: agent.name }), _jsxs("p", { children: ["Role: ", agent.role] }), _jsxs("p", { children: ["Status: ", agent.status] }), _jsx("h2", { children: "Current ailments" }), ailments.length === 0 ? (_jsx("p", { children: "No current ailments are recorded for this agent." })) : (_jsx("ul", { children: ailments.map((ailment) => (_jsx("li", { children: _jsx("a", { href: `/ailments/${ailment.id}`, children: ailment.name }) }))) }))] }) }));
}
