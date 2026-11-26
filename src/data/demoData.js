// Seluruh identitas dan kegiatan di file ini adalah data fiktif untuk demo.
const names = [
  "Aditya Pratama", "Nadia Putri", "Bima Saputra", "Salsabila Rahma",
  "Raka Wijaya", "Dinda Maharani", "Fajar Ramadhan", "Aulia Safitri",
  "Rizky Firmansyah", "Citra Lestari", "Dimas Setiawan", "Intan Permata",
];

export const demoMasterPoints = [
  ["ORG-01", "Organisasi", "Ketua BEM", 20],
  ["ORG-02", "Organisasi", "Pengurus Himpunan", 15],
  ["ORG-03", "Organisasi", "Anggota UKM", 10],
  ["SEM-01", "Seminar", "Peserta", 5],
  ["PRS-01", "Prestasi", "Juara 1 Nasional", 30],
  ["PRS-02", "Prestasi", "Juara 2 Provinsi", 20],
  ["PAN-01", "Kepanitiaan", "Ketua Panitia", 15],
  ["PAN-02", "Kepanitiaan", "Anggota Panitia", 10],
  ["SOS-01", "Pengabdian Masyarakat", "Relawan", 5],
  ["LAT-01", "Pelatihan", "Peserta", 10],
  ["PRS-03", "Prestasi", "Juara 1 Provinsi", 25],
  ["PRS-04", "Prestasi", "Juara 1 Internasional", 40],
].map(([kode_keg, jenis_kegiatan, posisi, bobot_poin], index) => ({
  id_poin: index + 1, kode_keg, jenis_kegiatan, posisi, bobot_poin,
}));

const students = names.map((nama_mhs, index) => {
  const angkatan = String(2023 + Math.floor(index / 3));
  return {
    id_mhs: index + 1,
    nim: `${angkatan}10${String(index + 1).padStart(3, "0")}`,
    nama_mhs,
    angkatan,
    prodi: index % 2 === 0 ? "S1 Teknik Informatika" : "S1 Sistem Informasi",
    id_jur: index % 2 === 0 ? "TI" : "SI",
    target_poin: 50,
    tempat_lahir: "Banyuwangi",
    tgl_lahir: `${Number(angkatan) - 18}-05-15`,
    alamat: `Jl. Kampus Demo No. ${index + 1}, Banyuwangi (alamat fiktif)`,
    email: index === 0 ? "demo@gmail.com" : `mahasiswa${index + 1}@example.com`,
    tlp_saya: `08000000${String(index + 1).padStart(4, "0")}`,
    tlp_rumah: "080000000000",
    jenis_kelamin: index % 2 === 0 ? "L" : "P",
    pekerjaan: "Mahasiswa",
    asal_sekolah: "SMA Contoh Banyuwangi",
    thn_lulus: angkatan,
    foto: null,
  };
});

const activityNames = [
  "Kepengurusan BEM Periode 2026", "Himpunan Mahasiswa Informatika",
  "UKM Teknologi dan Robotika", "Seminar Nasional Teknologi Digital",
  "Lomba Inovasi Aplikasi Nasional", "Kompetisi Desain UI Provinsi",
  "Panitia Pekan Kreativitas Mahasiswa", "Panitia Pengenalan Kampus",
  "Relawan Literasi Digital Desa", "Pelatihan Pengembangan Web",
  "Lomba Pemrograman Provinsi", "International Student Innovation Challenge",
];

const claimSeeds = [
  [1, 1, "Disetujui"], [1, 5, "Disetujui"], [1, 4, "Diajukan"],
  [1, 10, "Revisi"], [1, 8, "Ditolak"], [1, 9, "Diajukan ulang"],
  [2, 2, "Disetujui"], [2, 4, "Disetujui"], [2, 10, "Diajukan"],
  [3, 3, "Disetujui"], [3, 6, "Disetujui"], [3, 7, "Diajukan"],
  [4, 12, "Disetujui"], [4, 1, "Disetujui"], [4, 9, "Diajukan"],
  [5, 9, "Disetujui"], [5, 10, "Revisi"], [6, 11, "Disetujui"],
  [6, 8, "Diajukan ulang"], [7, 4, "Disetujui"], [7, 3, "Diajukan"],
  [8, 7, "Disetujui"], [8, 5, "Ditolak"], [9, 10, "Disetujui"],
  [9, 2, "Diajukan"], [10, 8, "Disetujui"], [10, 4, "Revisi"],
  [11, 9, "Diajukan"], [12, 4, "Diajukan"], [12, 10, "Diajukan ulang"],
];

const claims = claimSeeds.map(([mahasiswa_id, masterpoin_id, status], index) => ({
  id: index + 1,
  id_klaim: index + 1,
  mahasiswa_id,
  masterpoin_id,
  rincian_acara: activityNames[masterpoin_id - 1],
  tanggal_pengajuan: `2026-11-${String((index % 20) + 2).padStart(2, "0")}`,
  tanggal_pelaksanaan: `2026-10-${String((index % 20) + 1).padStart(2, "0")}`,
  periode_pengajuan: "2026",
  tingkat: masterpoin_id === 12 ? "Internasional" : masterpoin_id === 5 ? "Nasional" : "Kampus",
  tempat: "Aula Kampus Demo Banyuwangi",
  mentor: "Dosen Pembimbing Demo",
  narasumber: "Pemateri Demo",
  poin: demoMasterPoints[masterpoin_id - 1].bobot_poin,
  status,
  catatan: status === "Revisi"
    ? "Lengkapi sertifikat dan tanggal pelaksanaan kegiatan."
    : status === "Ditolak"
      ? "Kegiatan sudah pernah diajukan pada periode yang sama."
      : "",
  bukti_file_id: null,
}));

export const demoStudents = students.map((student) => ({
  ...student,
  total_poin: claims
    .filter((claim) => claim.mahasiswa_id === student.id_mhs && claim.status === "Disetujui")
    .reduce((total, claim) => total + claim.poin, 0),
}));

export const demoStudent = demoStudents[0];

export const demoClaims = claims.map((claim) => ({
  ...claim,
  mahasiswa: demoStudents.find((student) => student.id_mhs === claim.mahasiswa_id),
  masterPoin: demoMasterPoints.find((point) => point.id_poin === claim.masterpoin_id),
}));

export function getDemoActivities(studentId) {
  const data = demoClaims
    .filter((claim) => String(claim.mahasiswa_id) === String(studentId) && claim.status === "Disetujui")
    .map((claim) => ({
      id: claim.id,
      rincianAcara: claim.rincian_acara,
      namaKegiatan: claim.masterPoin.jenis_kegiatan,
      tanggal: claim.tanggal_pelaksanaan,
      poin: claim.poin,
      posisi: claim.masterPoin.posisi,
      jenis: claim.masterPoin.jenis_kegiatan,
      tingkat: claim.tingkat,
    }));

  return {
    data,
    organisasi: data.filter((item) => item.jenis !== "Prestasi"),
    prestasi: data.filter((item) => item.jenis === "Prestasi"),
  };
}