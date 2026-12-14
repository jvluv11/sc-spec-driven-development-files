import { Layout } from "../components/Layout.js";
import type { AgentWithAilments, AppointmentView } from "../db/types.js";
import { formatAppointmentTime } from "../time.js";

type DashboardProps = {
  agentCount: number;
  ailmentCount: number;
  therapyCount: number;
  appointmentCount: number;
  upcomingAppointments: AppointmentView[];
  agentsWithAilments: AgentWithAilments[];
};

export function Dashboard({
  agentCount,
  ailmentCount,
  therapyCount,
  appointmentCount,
  upcomingAppointments,
  agentsWithAilments,
}: DashboardProps) {
  return (
    <Layout title="Dashboard · AgentClinic">
      <h1>Dashboard</h1>
      <p>Clinic activity at a glance for agents and staff.</p>
      <div class="summary-grid">
        <article>
          <h2>Agents</h2>
          <p>{agentCount}</p>
          <a href="/agents">View agents</a>
        </article>
        <article>
          <h2>Ailments</h2>
          <p>{ailmentCount}</p>
          <a href="/ailments">View ailments</a>
        </article>
        <article>
          <h2>Therapies</h2>
          <p>{therapyCount}</p>
          <a href="/therapies">View therapies</a>
        </article>
        <article>
          <h2>Appointments</h2>
          <p>{appointmentCount}</p>
          <a href="/appointments">View appointments</a>
        </article>
      </div>

      <h2>Upcoming appointments</h2>
      {upcomingAppointments.length === 0 ? (
        <p>No upcoming appointments.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Agent</th>
              <th>Therapy</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {upcomingAppointments.map((appointment) => (
              <tr>
                <td>
                  <a href={`/agents/${appointment.agentId}`}>{appointment.agentName}</a>
                </td>
                <td>
                  <a href={`/therapies/${appointment.therapyId}`}>{appointment.therapyName}</a>
                </td>
                <td class="appointment-time">{formatAppointmentTime(appointment.scheduledAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Agents with current ailments</h2>
      {agentsWithAilments.length === 0 ? (
        <p>No agents currently have ailments.</p>
      ) : (
        <ul>
          {agentsWithAilments.map((agent) => (
            <li>
              <a href={`/agents/${agent.id}`}>{agent.name}</a>
              {": "}
              {agent.ailments.map((ailment, index) => (
                <span>
                  {index > 0 ? ", " : ""}
                  <a href={`/ailments/${ailment.id}`}>{ailment.name}</a>
                </span>
              ))}
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
