import { Layout } from "../components/Layout.js";
import type { Agent, Ailment } from "../db/types.js";

type AilmentsListProps = {
  ailments: Ailment[];
};

export function AilmentsList({ ailments }: AilmentsListProps) {
  return (
    <Layout title="Ailments · AgentClinic">
      <h1>Ailments</h1>
      {ailments.length === 0 ? (
        <p>No ailments are currently recorded.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {ailments.map((ailment) => (
              <tr>
                <td>
                  <a href={`/ailments/${ailment.id}`}>{ailment.name}</a>
                </td>
                <td>{ailment.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Layout>
  );
}

type AilmentDetailProps = {
  ailment: Ailment;
  agents: Agent[];
};

export function AilmentDetail({ ailment, agents }: AilmentDetailProps) {
  return (
    <Layout title={`${ailment.name} · AgentClinic`}>
      <article>
        <h1>{ailment.name}</h1>
        <p>{ailment.description}</p>
        <h2>Related agents</h2>
        {agents.length === 0 ? (
          <p>No agents are currently associated with this ailment.</p>
        ) : (
          <ul>
            {agents.map((agent) => (
              <li>
                <a href={`/agents/${agent.id}`}>{agent.name}</a>
              </li>
            ))}
          </ul>
        )}
      </article>
    </Layout>
  );
}
