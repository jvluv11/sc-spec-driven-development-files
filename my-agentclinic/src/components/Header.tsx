import type { FC } from "hono/jsx";

export const Header: FC = () => (
  <header>
    <nav>
      <ul>
        <li>
          <strong>
            <a href="/">AgentClinic</a>
          </strong>
        </li>
      </ul>
      <ul>
        <li>
          <a href="/">Home</a>
        </li>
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
    </nav>
  </header>
);
