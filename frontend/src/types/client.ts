export type ClientStatus = "ACTIVE" | "INACTIVE" | "PROSPECT";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: ClientStatus;
  source: string;
  notes: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientRequest {
  name: string;
  company: string;
  email: string;
  phone: string;
  status?: ClientStatus;
  source?: string;
  notes?: string;
}

export interface UpdateClientRequest extends Partial<CreateClientRequest> {}

export interface ClientsResponse {
  success: boolean;
  data?: Client[];
  message?: string;
}

export interface ClientDetailResponse {
  success: boolean;
  data?: Client & {
    leads?: any[];
    clientNotes?: any[];
  };
  message?: string;
}
