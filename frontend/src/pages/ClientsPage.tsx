import React, { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { clientService } from "../services/clientService";
import type { Client, ClientStatus, CreateClientRequest } from "../types/client";

const emptyForm: CreateClientRequest = {
  name: "",
  company: "",
  email: "",
  phone: "",
  status: "PROSPECT",
  source: "",
  notes: "",
};

const statusVariant = (status: ClientStatus): "success" | "warning" | "danger" | "info" =>
  status === "ACTIVE" ? "success" : status === "INACTIVE" ? "danger" : "warning";

const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState<CreateClientRequest>(emptyForm);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadClients = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await clientService.getClients({ search, status });
      if (response.success && response.data) setClients(response.data);
      else setError(response.message || "Unable to load clients");
    } catch {
      setError("Unable to connect to the clients API");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const openCreateModal = () => {
    setEditingClient(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (client: Client) => {
    setEditingClient(client);
    setForm({
      name: client.name,
      company: client.company,
      email: client.email,
      phone: client.phone,
      status: client.status,
      source: client.source || "",
      notes: client.notes || "",
    });
    setIsModalOpen(true);
  };

  const saveClient = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      if (editingClient) {
        await clientService.updateClient(editingClient.id, form);
        setMessage("Client updated successfully");
      } else {
        await clientService.createClient(form);
        setMessage("Client created successfully");
      }
      setIsModalOpen(false);
      await loadClients();
    } catch {
      setError("Unable to save client");
    }
  };

  const deleteClient = async (client: Client) => {
    if (!window.confirm(`Delete ${client.name}?`)) return;
    await clientService.deleteClient(client.id);
    setMessage("Client deleted successfully");
    await loadClients();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
          <p className="mt-2 text-gray-600">Manage accounts, contacts, status, and ownership.</p>
        </div>
        <Button onClick={openCreateModal}>
          <span className="inline-flex items-center gap-2"><Plus size={18} /> New Client</span>
        </Button>
      </div>

      <Card>
        <div className="grid gap-3 md:grid-cols-[1fr_180px_auto]">
          <Input placeholder="Search by name, company, or email" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="PROSPECT">Prospect</option>
          </select>
          <Button variant="secondary" onClick={loadClients}>Apply</Button>
        </div>
      </Card>

      {message && <p className="rounded-md bg-success-50 p-3 text-sm text-success-700">{message}</p>}
      {error && <p className="rounded-md bg-danger-50 p-3 text-sm text-danger-700">{error}</p>}

      <Card>
        {isLoading ? (
          <p className="text-gray-600">Loading clients...</p>
        ) : clients.length === 0 ? (
          <p className="text-gray-600">No clients found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Company</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td className="py-3 pr-4 font-medium text-gray-900">{client.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{client.company}</td>
                    <td className="py-3 pr-4 text-gray-600">{client.email}</td>
                    <td className="py-3 pr-4"><Badge variant={statusVariant(client.status)}>{client.status}</Badge></td>
                    <td className="py-3 pr-4">
                      <div className="flex justify-end gap-2">
                        <Link className="rounded-md p-2 text-gray-500 hover:bg-gray-100" to={`/clients/${client.id}`} title="View client"><Eye size={18} /></Link>
                        <button className="rounded-md p-2 text-gray-500 hover:bg-gray-100" onClick={() => openEditModal(client)} title="Edit client"><Pencil size={18} /></button>
                        <button className="rounded-md p-2 text-danger-600 hover:bg-danger-50" onClick={() => deleteClient(client)} title="Delete client"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingClient ? "Edit client" : "New client"}>
        <form className="space-y-3" onSubmit={saveClient}>
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ClientStatus })}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="PROSPECT">Prospect</option>
          </select>
          <Input label="Source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
          <textarea className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button type="submit">{editingClient ? "Update client" : "Create client"}</Button>
        </form>
      </Modal>
    </div>
  );
};

export default ClientsPage;
