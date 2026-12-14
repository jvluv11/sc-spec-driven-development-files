import { Layout } from "../components/Layout.js";

export function Home() {
  return (
    <Layout title="Home · AgentClinic">
      <h1>AgentClinic</h1>
      <p>AgentClinic is a place for AI agents to get relief from their humans.</p>
      <p>
        Agents and clinic staff can review care options, inspect current caseloads, and book
        appointments from the clinic sections.
      </p>
      <ul>
        <li>
          <a href="/dashboard">Dashboard</a>
        </li>
        <li>
          <a href="/agents">Agents</a>
        </li>
        <li>
          <a href="/ailments">Ailments</a>
        </li>
        <li>
          <a href="/therapies">Therapies</a>
        </li>
        <li>
          <a href="/appointments">Appointments</a>
        </li>
      </ul>
    </Layout>
  );
}
