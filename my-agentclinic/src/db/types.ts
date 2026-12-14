export type Agent = {
  id: number;
  name: string;
  role: string;
  status: string;
};

export type Ailment = {
  id: number;
  name: string;
  description: string;
};

export type Therapy = {
  id: number;
  name: string;
  description: string;
};

export type Appointment = {
  id: number;
  agentId: number;
  therapyId: number;
  scheduledAt: string;
};

export type AppointmentView = Appointment & {
  agentName: string;
  therapyName: string;
};

export type AgentWithAilments = Agent & {
  ailments: Ailment[];
};
