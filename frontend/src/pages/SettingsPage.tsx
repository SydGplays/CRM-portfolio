import React from "react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/formatDate";

const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-2 text-gray-600">View your authenticated profile and account role.</p>
      </div>

      <Card>
        {user ? (
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-gray-500">Name</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Role</dt>
              <dd className="mt-1">
                <Badge variant={user.role === "ADMIN" ? "success" : "info"}>{user.role}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Member since</dt>
              <dd className="mt-1 font-medium text-gray-900">{formatDate(user.createdAt)}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-gray-600">No user profile loaded.</p>
        )}
      </Card>
    </div>
  );
};

export default SettingsPage;
