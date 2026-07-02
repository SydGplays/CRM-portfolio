export type LeadStage = "NEW" | "CONTACTED" | "PROPOSAL" | "NEGOTIATION" | "WON" | "LOST";

export interface Lead {
  id: string;
  title: string;
  value: number;
  stage: LeadStage;
  probability: number;
  clientId: string;
  client?: {
    id: string;
    name: string;
    company: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeadRequest {
  title: string;
  value: number;
  stage?: LeadStage;
  probability?: number;
  clientId: string;
}

export interface UpdateLeadRequest extends Partial<CreateLeadRequest> {}

export interface LeadsResponse {
  success: boolean;
  data?: Lead[];
  message?: string;
}
