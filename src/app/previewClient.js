import { demoClaims, demoMasterPoints, demoStudent, demoStudents, getDemoActivities } from "../data/demoData.js";

const response = (data) => Promise.resolve({ data: structuredClone(data), status: 200, headers: {} });
const unavailable = () =>
  Promise.reject(new Error("Aksi tidak tersedia dalam mode tampilan."));

const previewClient = {
  get(path, config = {}) {
    if (path === "/mahasiswa") return response(demoStudents);
    if (path === "/klaim") {
      const studentId = config.params?.mahasiswa_id;
      const claims = studentId == null
        ? demoClaims
        : demoClaims.filter((claim) => String(claim.mahasiswa_id) === String(studentId));
      return response({ data: claims });
    }
    if (path === "/masterpoin") return response(demoMasterPoints);
    if (path === "/mahasiswa/me" || path === "/auth/profile") {
      return response({ data: demoStudent });
    }
    if (path.startsWith("/mahasiswa/kegiatan/")) {
      return response(getDemoActivities(path.split("/").pop()));
    }
    return unavailable();
  },
  post: unavailable,
  put: unavailable,
  patch: unavailable,
  delete: unavailable,
};

export default previewClient;