import { PengajuanLPJtype } from "../types/pengajuan";

interface Props {
  data: PengajuanLPJtype[];
}

export const TablePengajuanLPJ = ({ data }: Props) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#8BC6A8] text-gray-800 font-semibold">
            <th className="p-3 w-16">NO</th>
            <th className="p-3">Nama</th>
            <th className="p-3">Judul Kegiatan</th>
            <th className="p-3">Tanggal</th>
            <th className="p-3 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id}
              className={`border-b ${index % 2 === 0 ? "bg-gray-100" : "bg-gray-50"}`}
            >
              <td className="p-3">{index + 1}</td>
              <td className="p-3">{item.nama}</td>
              <td className="p-3">{item.judulKegiatan}</td>
              <td className="p-3">{item.tanggal}</td>
              <td className="p-3 text-center">
                <button className="px-4 py-1 bg-[#3A7D44] text-white rounded-md hover:bg-[#2e6a39]">
                  Manage
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer pagination */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <span>1–{data.length} dari {data.length}</span>

        <div className="flex items-center gap-2">
          <button className="px-2 py-1 border rounded-md">&lt;</button>
          <button className="px-2 py-1 border rounded-md">1</button>
          <button className="px-2 py-1 border rounded-md">&gt;</button>
        </div>
      </div>
    </div>
  );
};
