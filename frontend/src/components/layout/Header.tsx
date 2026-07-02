import React from "react";
import { useAuth } from "../../context/AuthContext";

export const Header: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-bold text-gray-900">Welcome back!</h2>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium text-gray-900">{user?.name}</p>
          <p className="text-sm text-gray-500">{user?.role}</p>
        </div>
        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
          {user?.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </div>
  );
};
