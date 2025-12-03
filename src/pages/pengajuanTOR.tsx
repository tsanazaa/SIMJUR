import { Header } from "../components/headerDashboard/headerDashboard";
import { TablePengajuan } from "../components/TabelPengajuan";
import { PengajuanTOR } from "../types/pengajuan";

interface PengajuanTorProps {
  onSelect: (id: string) => void;
}

const dummyData: PengajuanTOR[] = [
  { id: "1", nama: "Budi", judulKegiatan: "Seminar AI", tanggal: "2025-11-10" },
  { id: "2", nama: "Tasya", judulKegiatan: "Workshop UI/UX", tanggal: "2025-11-12" },
];

export const PengajuanTor: React.FC<PengajuanTorProps> = ({ onSelect }) => {
  return (
    <div className="flex-1 flex flex-col bg-white">
      <Header />

      <div className="p-6">
        <h2 className="text-3xl font-[600] tracking-widest mb-6">
          DAFTAR PENGAJUAN TOR
        </h2>

        <TablePengajuan
          data={dummyData}
          onRowClick={(id) => onSelect(id)}
        />
      </div>
    </div>
  );
};
