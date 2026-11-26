// Pilihan panel demo publik, bukan autentikasi untuk data produksi.
export const demoAccounts = [
  { email: "admin@gmail.com", password: "demo123", role: "admin" },
  { email: "demo@gmail.com", password: "demo123", role: "mahasiswa" },
];

export function authenticateDemo(identifier, password) {
  return demoAccounts.find(
    (account) => account.email === identifier.trim().toLowerCase() && account.password === password,
  )?.role || null;
}

export function getDemoDashboard(role) {
  if (role === "admin") return "/admin/dashboard";
  if (role === "mahasiswa") return "/mahasiswa/dashboard";
  return "/auth";
}

export function setDemoRole(role) {
  if (role !== "admin" && role !== "mahasiswa") return;
  // Navigasi demo tetap tersedia ketika penyimpanan browser diblokir.
  try {
    window.localStorage.setItem("user_role", role);
  } catch {
    // Pilihan panel tidak memerlukan sesi tersimpan.
  }
}

export function clearDemoSession() {
  try {
    window.localStorage.removeItem("user_role");
    window.localStorage.removeItem("user");
  } catch {
    // Keluar dari panel tetap tersedia tanpa penyimpanan browser.
  }
}