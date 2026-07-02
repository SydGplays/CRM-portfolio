import React, { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { clientService } from "../services/clientService";
import type { Client } from "../types/client";
import type { Lead } from "../types/lead";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/formatDate";

interface ClientDetail extends Client {
  leads?: Lead[];
  clientNotes?: Array<{ id: string; content: string; createdAt: string }>;
}

const ClientDetailPage: React.FC = () => {
  const { id } = useParams();
  const [client, setClient] = useState<ClientDetail | null>(null);
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadClient = async () => {
    if (!id) return;
    setIsLoading(true);
    setError("");
    try {
      const response = await clientService.getClientById(id);
      if (response.success && response.data) setClient(response.data);
      else setError(response.message || "Unable to load client");
    } catch {
      setError("Unable to connect to the client API");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadClient();
  }, [id]);

  const saveNote = async (event: FormEvent) => {
    event.preventDefault();
    if (!id || !note.trim()) return;
    await clientService.createClientNote(id, note.trim());
    setNote("");
    setIsNoteModalOpen(false);
    setMessage("Note added successfully");
    await loadClient();
  };

  if (isLoading) return <p className="text-gray-600">Loading client...</p>;
  if (error) return <p className="rounded-md bg-danger-50 p-4 text-danger-700">{error}</p>;
  if (!client) return <p className="text-gray-600">Client not found.</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900" to="/clients">
            <ArrowLeft size={16} /> Back to clients
          </Link>
          <h1 className="mt-3 text-3xl font-bold text-gray-900">{client.name}</h1>
          <p className="mt-2 text-gray-600">{client.company}</p>
        </div>
        <Button onClick={() => setIsNoteModalOpen(true)}>
          <span className="inline-flex items-center gap-2"><Plus size={18} /> Add Note</span>
        </Button>
      </div>

      {message && <p className="rounded-md bg-success-50 p-3 text-sm text-success-700">{message}</p>}

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900">Client profile</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-sm text-gray-500">Email</dt><dd className="font-medium text-gray-900">{client.email}</dd></div>
            <div><dt className="text-sm text-gray-500">Phone</dt><dd className="font-medium text-gray-900">{client.phone}</dd></div>
            <div><dt className="text-sm text-gray-500">Source</dt><dd className="font-medium text-gray-900">{client.source || "Not set"}</dd></div>
            <div><dt className="text-sm text-gray-500">Status</dt><dd><Badge variant={client.status === "ACTIVE" ? "success" : client.status === "INACTIVE" ? "danger" : "warning"}>{client.status}</Badge></dd></div>
          </dl>
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-900">Internal notes</h3>
            <p className="mt-2 text-sm text-gray-600">{client.notes || "No internal notes yet."}</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-gray-900">Timeline notes</h2>
          <div className="mt-4 space-y-4">
            {client.clientNotes?.length ? (
              client.clientNotes.map((item) => (
                <div key={item.id} className="rounded-lg border border-gray-200 p-3">
                  <p className="text-sm text-gray-700">{item.content}</p>
                  <p className="mt-2 text-xs text-gray-500">{formatDate(item.createdAt)}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-600">No notes found.</p>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-gray-900">Related leads</h2>
        <div className="mt-4 overflow-x-auto">
          {client.leads?.length ? (
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-3 pr-4">Title</th>
                  <th className="py-3 pr-4">Value</th>
                  <th className="py-3 pr-4">Stage</th>
                  <th className="py-3 pr-4">Probability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {client.leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-3 pr-4 font-medium text-gray-900">{lead.title}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatCurrency(lead.value)}</td>
                    <td className="py-3 pr-4"><Badge>{lead.stage}</Badge></td>
                    <td className="py-3 pr-4 text-gray-600">{lead.probability}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-gray-600">No related leads found.</p>
          )}
        </div>
      </Card>

      <Modal isOpen={isNoteModalOpen} onClose={() => setIsNoteModalOpen(false)} title="Add note">
        <form className="space-y-3" onSubmit={saveNote}>
          <textarea className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write a client note" required />
          <Button type="submit">Save note</Button>
        </form>
      </Modal>
    </div>
  );
};

export default ClientDetailPage;
