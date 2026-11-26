const previewStudent = {
  id_mhs: "preview",
  nim: "",
  nama_mhs: "Mahasiswa Pratinjau",
  angkatan: "",
  total_poin: 0,
};

const response = (data) => Promise.resolve({ data, status: 200, headers: {} });
const unavailable = () =>
  Promise.reject(new Error("Aksi tidak tersedia dalam mode tampilan."));

const previewClient = {
  get(path) {
    if (path === "/mahasiswa") return response([]);
    if (path === "/klaim") return response({ data: [] });
    if (path === "/masterpoin") return response([]);
    if (path === "/mahasiswa/me" || path === "/auth/profile") {
      return response({ data: previewStudent });
    }
    if (path.startsWith("/mahasiswa/kegiatan/")) {
      return response({ data: [] });
    }
    return unavailable();
  },
  post: unavailable,
  put: unavailable,
  patch: unavailable,
  delete: unavailable,
};

export default previewClient;