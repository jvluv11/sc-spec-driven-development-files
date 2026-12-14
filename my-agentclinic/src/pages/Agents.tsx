import { Layout } from "../components/Layout.js";
import type { Agent, Ailment } from "../db/types.js";

type AgentsListProps = {
  agents: Agent[];
};

export function AgentsList({ agents }: AgentsListProps) {
  return (
    <Layout title="Agents · AgentClinic">
      <h1>Agents</h1>
      {agents.length === 0 ? (
        <p>No agents are currently registered.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((agent) => (
              <tr>
                <td>
                  <a href={`/agents/${agent.id}`}>{agent.name}</a>
                </td>
                <td>{agent.role}</td>
                <td>{agent.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Layout>
  );
}

type AgentDetailProps = {
  agent: Agent;
  ailments: Ailment[];
};

export function AgentDetail({ agent, ailments }: AgentDetailProps) {
  return (
    <Layout title={`${agent.name} · AgentClinic`}>
      <article>
        <h1>{agent.name}</h1>
        <p>Role: {agent.role}</p>
        <p>Status: {agent.status}</p>
        <h2>Current ailments</h2>
        {ailments.length === 0 ? (
          <p>No current ailments are recorded for this agent.</p>
        ) : (
          <ul>
            {ailments.map((ailment) => (
              <li>
                <a href={`/ailments/${ailment.id}`}>{ailment.name}</a>
              </li>
            ))}
          </ul>
        )}
      </article>
    </Layout>
  );
}
