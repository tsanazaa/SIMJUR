export interface TorDetail {
  id: number;
  nama: string;
  judulKegiatan: string;
  tanggal: string;
  approval: {
    kajur: string;
    sekjur: string;
    admin: string;
  };
  catatan: string[];
  files: string[];
}

export const torData: TorDetail[] = [
  {
    id: 1,
    nama: "Budi",
    judulKegiatan: "Seminar AI",
    tanggal: "2025-11-10",
    approval: {
      kajur: "Disetujui",
      sekjur: "Menunggu",
      admin: "Belum"
    },
    catatan: ["Perbaiki RAB", "Lampirkan undangan"],
    files: ["Pengajuan Acara Seminar AI.pdf"]
  },
  {
    id: 2,
    nama: "Tasya",
    judulKegiatan: "Workshop UI/UX",
    tanggal: "2025-11-12",
    approval: {
      kajur: "Menunggu",
      sekjur: "Menunggu",
      admin: "Menunggu"
    },
    catatan: [],
    files: []
  }
];
