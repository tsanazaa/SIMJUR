import { Header } from "../components/headerDashboard/headerDashboard";
import { TablePengajuanLPJ } from "../components/tabelPengajuanLPJ";
import { PengajuanLPJtype as PengajuanLPJType } from "../types/pengajuan";

const dummyDataLPJ: PengajuanLPJType[] = [
  { id: 1, nama: "Muhammad Rangga", judulKegiatan: "Operasi Pelepasan", tanggal: "22 Oktober 2025" },
  { id: 2, nama: "Abdul Halim", judulKegiatan: "Seminar AI", tanggal: "30 November 2025" },
  { id: 3, nama: "Budiono Siregar", judulKegiatan: "Pelatihan Frontend", tanggal: "2 Desember 2025" },
  { id: 4, nama: "Joe Doe", judulKegiatan: "Pengajuan Lomba", tanggal: "7 Desember 2025" },
];

export const PengajuanLPJ = () => {
  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <Header />

      <div className="p-8">
        <h1 className="text-3xl font-bold tracking-widest mb-6">
          DAFTAR PENGAJUAN LPJ
        </h1>

        <TablePengajuanLPJ data={dummyDataLPJ} />
      </div>
    </div>
  );
};
