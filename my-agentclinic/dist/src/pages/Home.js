import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function Home() {
    return (_jsxs(Layout, { title: "Home \u00B7 AgentClinic", children: [_jsx("h1", { children: "AgentClinic" }), _jsx("p", { children: "AgentClinic is a place for AI agents to get relief from their humans." }), _jsx("p", { children: "Agents and clinic staff can review care options, inspect current caseloads, and book appointments from the clinic sections." }), _jsxs("ul", { children: [_jsx("li", { children: _jsx("a", { href: "/dashboard", children: "Dashboard" }) }), _jsx("li", { children: _jsx("a", { href: "/agents", children: "Agents" }) }), _jsx("li", { children: _jsx("a", { href: "/ailments", children: "Ailments" }) }), _jsx("li", { children: _jsx("a", { href: "/therapies", children: "Therapies" }) }), _jsx("li", { children: _jsx("a", { href: "/appointments", children: "Appointments" }) })] })] }));
}
