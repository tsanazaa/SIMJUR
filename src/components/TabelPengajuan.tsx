interface TablePengajuanProps {
  data: { id: string; nama: string; judulKegiatan: string; tanggal: string }[];
  onRowClick: (id: string) => void;
}

export const TablePengajuan: React.FC<TablePengajuanProps> = ({
  data,
  onRowClick,
}) => {
  return (
    <table className="w-full border">
      <tbody>
        {data.map((row) => (
          <tr
            key={row.id}
            className="cursor-pointer hover:bg-gray-100"
            onClick={() => onRowClick(row.id)}
          >
            <td className="p-3 border">{row.nama}</td>
            <td className="p-3 border">{row.judulKegiatan}</td>
            <td className="p-3 border">{row.tanggal}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
