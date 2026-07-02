import React, { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { clientService } from "../services/clientService";
import { leadService } from "../services/leadService";
import type { Client } from "../types/client";
import type { CreateLeadRequest, Lead, LeadStage } from "../types/lead";
import { formatCurrency } from "../utils/formatCurrency";

const stages: LeadStage[] = ["NEW", "CONTACTED", "PROPOSAL", "NEGOTIATION", "WON", "LOST"];

const LeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [stage, setStage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<CreateLeadRequest>({
    title: "",
    value: 0,
    probability: 25,
    stage: "NEW",
    clientId: "",
  });

  const loadLeads = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await leadService.getLeads({ stage });
      if (response.success && response.data) setLeads(response.data);
      else setError(response.message || "Unable to load leads");
    } catch {
      setError("Unable to connect to the leads API");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
    clientService.getClients().then((response) => {
      if (response.success && response.data) {
        setClients(response.data);
        setForm((current) => ({ ...current, clientId: current.clientId || response.data?.[0]?.id || "" }));
      }
    });
  }, []);

  const saveLead = async (event: FormEvent) => {
    event.preventDefault();
    await leadService.createLead({ ...form, value: Number(form.value), probability: Number(form.probability) });
    setIsModalOpen(false);
    setMessage("Lead created successfully");
    await loadLeads();
  };

  const updateStage = async (lead: Lead, nextStage: LeadStage) => {
    await leadService.updateLead(lead.id, { stage: nextStage });
    setMessage("Lead stage updated");
    await loadLeads();
  };

  const deleteLead = async (lead: Lead) => {
    if (!window.confirm(`Delete ${lead.title}?`)) return;
    await leadService.deleteLead(lead.id);
    setMessage("Lead deleted successfully");
    await loadLeads();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
          <p className="mt-2 text-gray-600">Track opportunities through the sales pipeline.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <span className="inline-flex items-center gap-2"><Plus size={18} /> New Lead</span>
        </Button>
      </div>

      <Card>
        <div className="grid gap-3 sm:grid-cols-[220px_auto]">
          <select className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={stage} onChange={(e) => setStage(e.target.value)}>
            <option value="">All stages</option>
            {stages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <Button variant="secondary" onClick={loadLeads}>Apply</Button>
        </div>
      </Card>

      {message && <p className="rounded-md bg-success-50 p-3 text-sm text-success-700">{message}</p>}
      {error && <p className="rounded-md bg-danger-50 p-3 text-sm text-danger-700">{error}</p>}

      <div className="grid gap-4 xl:grid-cols-3">
        {isLoading ? (
          <Card><p className="text-gray-600">Loading leads...</p></Card>
        ) : leads.length === 0 ? (
          <Card><p className="text-gray-600">No leads found.</p></Card>
        ) : (
          leads.map((lead) => (
            <Card key={lead.id}>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-gray-900">{lead.title}</h2>
                    <p className="text-sm text-gray-500">{lead.client?.company || "No client"}</p>
                  </div>
                  <button className="rounded-md p-2 text-danger-600 hover:bg-danger-50" onClick={() => deleteLead(lead)} title="Delete lead">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900">{formatCurrency(lead.value)}</span>
                  <Badge variant={lead.stage === "WON" ? "success" : lead.stage === "LOST" ? "danger" : "info"}>{lead.stage}</Badge>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-500">Probability</label>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div className="h-2 rounded-full bg-primary-600" style={{ width: `${lead.probability}%` }} />
                  </div>
                </div>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={lead.stage} onChange={(e) => updateStage(lead, e.target.value as LeadStage)}>
                  {stages.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
            </Card>
          ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New lead">
        <form className="space-y-3" onSubmit={saveLead}>
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Value" type="number" min="0" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} required />
          <Input label="Probability" type="number" min="0" max="100" value={form.probability} onChange={(e) => setForm({ ...form, probability: Number(e.target.value) })} />
          <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value as LeadStage })}>
            {stages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} required>
            {clients.map((client) => <option key={client.id} value={client.id}>{client.company}</option>)}
          </select>
          <Button type="submit" disabled={!form.clientId}>Create lead</Button>
        </form>
      </Modal>
    </div>
  );
};

export default LeadsPage;
