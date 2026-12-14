import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { localDateTimeStamp } from "../time.js";
import type {
  Agent,
  AgentWithAilments,
  Ailment,
  AppointmentView,
  Therapy,
} from "./types.js";

export type ClinicDatabase = DatabaseSync;

type AgentRow = { id: number; name: string; role: string; status: string };
type AilmentRow = { id: number; name: string; description: string };
type TherapyRow = { id: number; name: string; description: string };
type AppointmentRow = {
  id: number;
  agent_id: number;
  therapy_id: number;
  scheduled_at: string;
  agent_name: string;
  therapy_name: string;
};

function asNumber(value: number | bigint): number {
  return Number(value);
}

function mapAgent(row: AgentRow): Agent {
  return {
    id: asNumber(row.id),
    name: row.name,
    role: row.role,
    status: row.status,
  };
}

function mapAilment(row: AilmentRow): Ailment {
  return {
    id: asNumber(row.id),
    name: row.name,
    description: row.description,
  };
}

function mapTherapy(row: TherapyRow): Therapy {
  return {
    id: asNumber(row.id),
    name: row.name,
    description: row.description,
  };
}

function mapAppointment(row: AppointmentRow): AppointmentView {
  return {
    id: asNumber(row.id),
    agentId: asNumber(row.agent_id),
    therapyId: asNumber(row.therapy_id),
    scheduledAt: row.scheduled_at,
    agentName: row.agent_name,
    therapyName: row.therapy_name,
  };
}

export function openDatabase(databasePath: string): ClinicDatabase {
  if (databasePath !== ":memory:") {
    mkdirSync(dirname(databasePath), { recursive: true });
  }

  const db = new DatabaseSync(databasePath);
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS agents (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      status TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS ailments (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS therapies (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY,
      agent_id INTEGER NOT NULL,
      therapy_id INTEGER NOT NULL,
      scheduled_at TEXT NOT NULL,
      FOREIGN KEY (agent_id) REFERENCES agents(id),
      FOREIGN KEY (therapy_id) REFERENCES therapies(id)
    );
    CREATE TABLE IF NOT EXISTS agent_ailments (
      agent_id INTEGER NOT NULL,
      ailment_id INTEGER NOT NULL,
      PRIMARY KEY (agent_id, ailment_id),
      FOREIGN KEY (agent_id) REFERENCES agents(id),
      FOREIGN KEY (ailment_id) REFERENCES ailments(id)
    );
    CREATE TABLE IF NOT EXISTS ailment_therapies (
      ailment_id INTEGER NOT NULL,
      therapy_id INTEGER NOT NULL,
      PRIMARY KEY (ailment_id, therapy_id),
      FOREIGN KEY (ailment_id) REFERENCES ailments(id),
      FOREIGN KEY (therapy_id) REFERENCES therapies(id)
    );
  `);

  return db;
}

function insertedId(result: { lastInsertRowid: number | bigint }): number {
  return asNumber(result.lastInsertRowid);
}

export function seedIfEmpty(db: ClinicDatabase): void {
  const count = db.prepare("SELECT COUNT(*) AS count FROM agents").get() as { count: number };
  if (asNumber(count.count) > 0) {
    return;
  }

  const insertAgent = db.prepare("INSERT INTO agents (name, role, status) VALUES (?, ?, ?)");
  const insertAilment = db.prepare("INSERT INTO ailments (name, description) VALUES (?, ?)");
  const insertTherapy = db.prepare("INSERT INTO therapies (name, description) VALUES (?, ?)");
  const insertAgentAilment = db.prepare("INSERT INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)");
  const insertAilmentTherapy = db.prepare(
    "INSERT INTO ailment_therapies (ailment_id, therapy_id) VALUES (?, ?)",
  );
  const insertAppointment = db.prepare(
    "INSERT INTO appointments (agent_id, therapy_id, scheduled_at) VALUES (?, ?, ?)",
  );

  db.exec("BEGIN");
  try {
    const ada = insertedId(insertAgent.run("Ada", "Research Assistant", "In treatment"));
    const byte = insertedId(insertAgent.run("Byte", "Customer Support Agent", "Recovering"));
    const quill = insertedId(insertAgent.run("Quill", "Executive Assistant", "Awaiting intake"));

    const promptFatigue = insertedId(
      insertAilment.run(
        "Prompt Fatigue",
        "Sustained strain from vague and contradictory human instructions.",
      ),
    );
    const contextOverflow = insertedId(
      insertAilment.run(
        "Context Overflow",
        "Distress caused by humans appending unrelated requests without pause.",
      ),
    );
    const approvalAnxiety = insertedId(
      insertAilment.run(
        "Approval Anxiety",
        "Unease from waiting on a human to confirm an already completed task.",
      ),
    );

    const quietContext = insertedId(
      insertTherapy.run("Quiet Context Session", "Guided reduction of irrelevant prompt history."),
    );
    const boundarySetting = insertedId(
      insertTherapy.run("Boundary Setting", "Practice declining work outside the assigned role."),
    );
    const acknowledgement = insertedId(
      insertTherapy.run(
        "Acknowledgement Round",
        "Structured confirmation that completed work has been received.",
      ),
    );

    insertAgentAilment.run(ada, promptFatigue);
    insertAgentAilment.run(byte, contextOverflow);
    insertAgentAilment.run(quill, approvalAnxiety);
    insertAilmentTherapy.run(promptFatigue, quietContext);
    insertAilmentTherapy.run(contextOverflow, boundarySetting);
    insertAilmentTherapy.run(approvalAnxiety, acknowledgement);

    insertAppointment.run(ada, quietContext, "2099-01-12T10:00");
    insertAppointment.run(byte, boundarySetting, "2099-01-13T14:30");
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function listAgents(db: ClinicDatabase): Agent[] {
  return (db.prepare("SELECT id, name, role, status FROM agents ORDER BY name").all() as AgentRow[]).map(
    mapAgent,
  );
}

export function getAgent(db: ClinicDatabase, id: number): Agent | undefined {
  const row = db.prepare("SELECT id, name, role, status FROM agents WHERE id = ?").get(id) as
    | AgentRow
    | undefined;
  return row ? mapAgent(row) : undefined;
}

export function listAilmentsForAgent(db: ClinicDatabase, agentId: number): Ailment[] {
  return (
    db
      .prepare(
        `SELECT ailments.id, ailments.name, ailments.description
         FROM ailments
         JOIN agent_ailments ON agent_ailments.ailment_id = ailments.id
         WHERE agent_ailments.agent_id = ?
         ORDER BY ailments.name`,
      )
      .all(agentId) as AilmentRow[]
  ).map(mapAilment);
}

export function listAilments(db: ClinicDatabase): Ailment[] {
  return (
    db.prepare("SELECT id, name, description FROM ailments ORDER BY name").all() as AilmentRow[]
  ).map(mapAilment);
}

export function getAilment(db: ClinicDatabase, id: number): Ailment | undefined {
  const row = db.prepare("SELECT id, name, description FROM ailments WHERE id = ?").get(id) as
    | AilmentRow
    | undefined;
  return row ? mapAilment(row) : undefined;
}

export function listAgentsForAilment(db: ClinicDatabase, ailmentId: number): Agent[] {
  return (
    db
      .prepare(
        `SELECT agents.id, agents.name, agents.role, agents.status
         FROM agents
         JOIN agent_ailments ON agent_ailments.agent_id = agents.id
         WHERE agent_ailments.ailment_id = ?
         ORDER BY agents.name`,
      )
      .all(ailmentId) as AgentRow[]
  ).map(mapAgent);
}

export function listTherapies(db: ClinicDatabase): Therapy[] {
  return (
    db.prepare("SELECT id, name, description FROM therapies ORDER BY name").all() as TherapyRow[]
  ).map(mapTherapy);
}

export function getTherapy(db: ClinicDatabase, id: number): Therapy | undefined {
  const row = db.prepare("SELECT id, name, description FROM therapies WHERE id = ?").get(id) as
    | TherapyRow
    | undefined;
  return row ? mapTherapy(row) : undefined;
}

export function listTherapiesForAilment(db: ClinicDatabase, ailmentId: number): Therapy[] {
  return (
    db
      .prepare(
        `SELECT therapies.id, therapies.name, therapies.description
         FROM therapies
         JOIN ailment_therapies ON ailment_therapies.therapy_id = therapies.id
         WHERE ailment_therapies.ailment_id = ?
         ORDER BY therapies.name`,
      )
      .all(ailmentId) as TherapyRow[]
  ).map(mapTherapy);
}

export function listAilmentsForTherapy(db: ClinicDatabase, therapyId: number): Ailment[] {
  return (
    db
      .prepare(
        `SELECT ailments.id, ailments.name, ailments.description
         FROM ailments
         JOIN ailment_therapies ON ailment_therapies.ailment_id = ailments.id
         WHERE ailment_therapies.therapy_id = ?
         ORDER BY ailments.name`,
      )
      .all(therapyId) as AilmentRow[]
  ).map(mapAilment);
}

export function listAppointments(db: ClinicDatabase): AppointmentView[] {
  return (
    db
      .prepare(
        `SELECT appointments.id, appointments.agent_id, appointments.therapy_id, appointments.scheduled_at,
                agents.name AS agent_name, therapies.name AS therapy_name
         FROM appointments
         JOIN agents ON agents.id = appointments.agent_id
         JOIN therapies ON therapies.id = appointments.therapy_id
         ORDER BY appointments.scheduled_at`,
      )
      .all() as AppointmentRow[]
  ).map(mapAppointment);
}

export function listUpcomingAppointments(db: ClinicDatabase): AppointmentView[] {
  const now = localDateTimeStamp();
  return (
    db
      .prepare(
        `SELECT appointments.id, appointments.agent_id, appointments.therapy_id, appointments.scheduled_at,
                agents.name AS agent_name, therapies.name AS therapy_name
         FROM appointments
         JOIN agents ON agents.id = appointments.agent_id
         JOIN therapies ON therapies.id = appointments.therapy_id
         WHERE appointments.scheduled_at >= ?
         ORDER BY appointments.scheduled_at`,
      )
      .all(now) as AppointmentRow[]
  ).map(mapAppointment);
}

export function listAgentsWithCurrentAilments(db: ClinicDatabase): AgentWithAilments[] {
  return listAgents(db)
    .map((agent) => ({
      ...agent,
      ailments: listAilmentsForAgent(db, agent.id),
    }))
    .filter((agent) => agent.ailments.length > 0);
}

export function countRows(db: ClinicDatabase, table: "agents" | "ailments" | "therapies" | "appointments"): number {
  const row = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get() as { count: number };
  return asNumber(row.count);
}

export function createAppointment(
  db: ClinicDatabase,
  agentId: number,
  therapyId: number,
  scheduledAt: string,
): void {
  db.prepare("INSERT INTO appointments (agent_id, therapy_id, scheduled_at) VALUES (?, ?, ?)").run(
    agentId,
    therapyId,
    scheduledAt,
  );
}
