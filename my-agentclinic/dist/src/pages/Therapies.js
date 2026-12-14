import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function TherapiesList({ therapies }) {
    return (_jsxs(Layout, { title: "Therapies \u00B7 AgentClinic", children: [_jsx("h1", { children: "Therapies" }), therapies.length === 0 ? (_jsx("p", { children: "No therapies are currently listed." })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Name" }), _jsx("th", { children: "Description" })] }) }), _jsx("tbody", { children: therapies.map((therapy) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("a", { href: `/therapies/${therapy.id}`, children: therapy.name }) }), _jsx("td", { children: therapy.description })] }))) })] }))] }));
}
export function TherapyDetail({ therapy, ailments }) {
    return (_jsx(Layout, { title: `${therapy.name} · AgentClinic`, children: _jsxs("article", { children: [_jsx("h1", { children: therapy.name }), _jsx("p", { children: therapy.description }), _jsx("h2", { children: "Related ailments" }), ailments.length === 0 ? (_jsx("p", { children: "No ailments are currently associated with this therapy." })) : (_jsx("ul", { children: ailments.map((ailment) => (_jsx("li", { children: _jsx("a", { href: `/ailments/${ailment.id}`, children: ailment.name }) }))) }))] }) }));
}
