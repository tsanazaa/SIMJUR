import React from "react";
import { Home, FileText, BookOpen } from "lucide-react";

interface Props {
  onNavigate: (page: "dashboard" | "tor" | "lpj") => void;
}

export const Sidebar = ({ onNavigate }: Props) => {
  return (
    <div className="w-64 bg-gradient-to-b from-[#0b3a4b] to-[#138b72] text-white p-6">
      <h1 className="text-2xl font-bold mb-10">SIMJUR</h1>

      <div className="space-y-6">
        {/* DASHBOARD */}
        <button
          onClick={() => onNavigate("dashboard")}
          className="flex items-center space-x-3 hover:text-gray-300"
        >
          <Home size={20} />
          <span>Dashboard</span>
        </button>

        {/* PENGAJUAN TOR */}
        <button
          onClick={() => onNavigate("tor")}
          className="flex items-center space-x-3 hover:text-gray-300"
        >
          <FileText size={20} />
          <span>Pengajuan TOR</span>
        </button>

        {/* PENGAJUAN LPJ */}
        <button
          onClick={() => onNavigate("lpj")}
          className="flex items-center space-x-3 hover:text-gray-300"
        >
          <BookOpen size={20} />
          <span>Pengajuan LPJ</span>
        </button>
      </div>
    </div>
  );
};
