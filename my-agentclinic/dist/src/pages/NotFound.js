import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function NotFound() {
    return (_jsxs(Layout, { title: "Not found \u00B7 AgentClinic", children: [_jsx("h1", { children: "Page not found" }), _jsx("p", { children: "The requested clinic record or page is not available." }), _jsx("p", { children: _jsx("a", { href: "/", children: "Return to the home page" }) })] }));
}
