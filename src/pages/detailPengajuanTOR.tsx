interface DetailPengajuanTorProps {
  id: string;
  onBack: () => void;
}

export const DetailPengajuanTor: React.FC<DetailPengajuanTorProps> = ({
  id,
  onBack,
}) => {
  return (
    <div className="flex-1 bg-white p-8">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-200 rounded"
      >
        Kembali
      </button>

      <h1 className="text-3xl font-bold mb-6">
        Detail Pengajuan TOR — ID {id}
      </h1>

      {/* Konten lainnya */}
    </div>
  );
};
