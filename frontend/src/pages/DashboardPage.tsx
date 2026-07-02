import React, { useEffect, useState } from "react";
import { Activity, BriefcaseBusiness, CheckSquare, CircleDollarSign, Users } from "lucide-react";
import { Card } from "../components/ui/Card";
import { dashboardService } from "../services/dashboardService";
import type { DashboardStats } from "../types/dashboard";
import { formatCurrency } from "../utils/formatCurrency";

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await dashboardService.getStats();
        if (response.success && response.data) {
          setStats(response.data);
        } else {
          setError(response.message || "Unable to load dashboard stats");
        }
      } catch {
        setError("Unable to connect to the dashboard API");
      } finally {
        setIsLoading(false);
      }
    };

    loadStats();
  }, []);

  if (isLoading) {
    return <p className="text-gray-600">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="rounded-md bg-danger-50 p-4 text-danger-700">{error}</p>;
  }

  const cards = [
    { label: "Total clients", value: stats?.totalClients ?? 0, icon: Users },
    { label: "Active clients", value: stats?.activeClients ?? 0, icon: Activity },
    { label: "Open leads", value: stats?.openLeads ?? 0, icon: BriefcaseBusiness },
    { label: "Won leads", value: stats?.wonLeads ?? 0, icon: CircleDollarSign },
    { label: "Pipeline value", value: formatCurrency(stats?.pipelineValue ?? 0), icon: CircleDollarSign },
    { label: "Pending tasks", value: stats?.pendingTasks ?? 0, icon: CheckSquare },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Live CRM performance from the backend API.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-900">{item.value}</p>
                </div>
                <div className="rounded-lg bg-primary-50 p-3 text-primary-700">
                  <Icon size={22} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900">Operations snapshot</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Overdue tasks</dt>
              <dd className="font-medium text-gray-900">{stats?.overdueTasks ?? 0}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Clients created this month</dt>
              <dd className="font-medium text-gray-900">{stats?.clientsThisMonth ?? 0}</dd>
            </div>
          </dl>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-gray-900">Next actions</h2>
          <p className="mt-4 text-sm text-gray-600">
            Review pending tasks, move qualified leads through the pipeline, and keep client records current.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
