import { Header } from "../../components/header";
import { ChartRealisasi } from "../../components/chart/ChartRealisasi";

export const Dashboard = () => {
  return (
    <div className="flex-1 flex flex-col bg-gray-100">

      <Header />

      <div className="p-8">
        <h1 className="text-3xl font-bold tracking-widest mb-6">
          DASHBOARD
        </h1>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-500">Total Anggaran</p>
            <h2 className="text-2xl font-bold mt-2">Rp 0</h2>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-500">Realisasi Dana</p>
            <h2 className="text-2xl font-bold mt-2">Rp 0</h2>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-500">Persentase Realisasi</p>
            <h2 className="text-2xl font-bold mt-2">0%</h2>
          </div>
        </div>

        <ChartRealisasi />
      </div>
    </div>
  );
};
