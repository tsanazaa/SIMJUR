import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Perencanaan", value: 30 },
  { name: "Pengajuan", value: 25 },
  { name: "Persetujuan", value: 18 },
  { name: "Realisasi", value: 12 },
  { name: "Laporan", value: 9 },
];

export const ChartRealisasi = () => {
  return (
    <div className="w-full h-64 bg-white shadow rounded-lg p-4">
      <h3 className="font-semibold mb-4">Grafik Realisasi Dana Jurusan</h3>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
