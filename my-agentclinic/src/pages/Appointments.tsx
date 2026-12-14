import { Layout } from "../components/Layout.js";
import type { Agent, AppointmentView, Therapy } from "../db/types.js";
import { formatAppointmentTime } from "../time.js";

type AppointmentsListProps = {
  appointments: AppointmentView[];
  booked?: boolean;
};

export function AppointmentsList({ appointments, booked = false }: AppointmentsListProps) {
  return (
    <Layout title="Appointments · AgentClinic">
      <h1>Appointments</h1>
      {booked ? <p class="confirmation-message">The appointment was booked.</p> : null}
      <p>
        <a href="/appointments/new">Book an appointment</a>
      </p>
      {appointments.length === 0 ? (
        <p>No appointments are currently booked.</p>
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
            {appointments.map((appointment) => (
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
    </Layout>
  );
}

type BookingFormValues = {
  agentId?: string;
  therapyId?: string;
  scheduledAt?: string;
};

type BookingFormProps = {
  agents: Agent[];
  therapies: Therapy[];
  error?: string;
  values?: BookingFormValues;
};

export function BookingForm({ agents, therapies, error, values }: BookingFormProps) {
  return (
    <Layout title="Book appointment · AgentClinic">
      <h1>Book an appointment</h1>
      {error ? (
        <p class="validation-message" role="alert">
          {error}
        </p>
      ) : null}
      <form method="post" action="/appointments">
        <label>
          Agent
          <select name="agentId" required>
            <option value="">Select an agent</option>
            {agents.map((agent) => (
              <option value={String(agent.id)} selected={values?.agentId === String(agent.id)}>
                {agent.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Therapy
          <select name="therapyId" required>
            <option value="">Select a therapy</option>
            {therapies.map((therapy) => (
              <option value={String(therapy.id)} selected={values?.therapyId === String(therapy.id)}>
                {therapy.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Time
          <input type="datetime-local" name="scheduledAt" required value={values?.scheduledAt ?? ""} />
        </label>
        <button type="submit">Book appointment</button>
      </form>
    </Layout>
  );
}
