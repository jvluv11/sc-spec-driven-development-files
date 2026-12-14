import { Layout } from "../components/Layout.js";
import type { Ailment, Therapy } from "../db/types.js";

type TherapiesListProps = {
  therapies: Therapy[];
};

export function TherapiesList({ therapies }: TherapiesListProps) {
  return (
    <Layout title="Therapies · AgentClinic">
      <h1>Therapies</h1>
      {therapies.length === 0 ? (
        <p>No therapies are currently listed.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {therapies.map((therapy) => (
              <tr>
                <td>
                  <a href={`/therapies/${therapy.id}`}>{therapy.name}</a>
                </td>
                <td>{therapy.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Layout>
  );
}

type TherapyDetailProps = {
  therapy: Therapy;
  ailments: Ailment[];
};

export function TherapyDetail({ therapy, ailments }: TherapyDetailProps) {
  return (
    <Layout title={`${therapy.name} · AgentClinic`}>
      <article>
        <h1>{therapy.name}</h1>
        <p>{therapy.description}</p>
        <h2>Related ailments</h2>
        {ailments.length === 0 ? (
          <p>No ailments are currently associated with this therapy.</p>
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
