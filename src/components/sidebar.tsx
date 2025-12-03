import React from "react";

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-gradient-to-b from-[#003B46] to-[#158467] text-white p-6">
      <h1 className="text-xl font-bold mb-10 tracking-widest">SIMJUR</h1>

      <nav className="space-y-6">
        <div className="cursor-pointer hover:text-gray-300">Dashboard</div>
        <div className="cursor-pointer font-semibold underline underline-offset-4">
          Pengajuan TOR
        </div>
        <div className="cursor-pointer hover:text-gray-300">Pengajuan LPJ</div>
      </nav>
    </aside>
  );
};
