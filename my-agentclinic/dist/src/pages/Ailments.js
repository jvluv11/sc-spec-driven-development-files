import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function AilmentsList({ ailments }) {
    return (_jsxs(Layout, { title: "Ailments \u00B7 AgentClinic", children: [_jsx("h1", { children: "Ailments" }), ailments.length === 0 ? (_jsx("p", { children: "No ailments are currently recorded." })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Name" }), _jsx("th", { children: "Description" })] }) }), _jsx("tbody", { children: ailments.map((ailment) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("a", { href: `/ailments/${ailment.id}`, children: ailment.name }) }), _jsx("td", { children: ailment.description })] }))) })] }))] }));
}
export function AilmentDetail({ ailment, agents }) {
    return (_jsx(Layout, { title: `${ailment.name} · AgentClinic`, children: _jsxs("article", { children: [_jsx("h1", { children: ailment.name }), _jsx("p", { children: ailment.description }), _jsx("h2", { children: "Related agents" }), agents.length === 0 ? (_jsx("p", { children: "No agents are currently associated with this ailment." })) : (_jsx("ul", { children: agents.map((agent) => (_jsx("li", { children: _jsx("a", { href: `/agents/${agent.id}`, children: agent.name }) }))) }))] }) }));
}
