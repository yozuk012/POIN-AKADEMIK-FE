"use client";

import { useEffect, useState, useCallback } from "react";
import api from "@/app/api/axios";
import { useToast } from "@/components/Toats";
import usePaginationFilter from "@/app/hooks/usePaginationFilter";

// Helper untuk normalisasi data jadi uppercase + aman dari null/undefined
function toUpperObj(obj) {
  return {
    ...obj,
    kode: String(obj.kode ?? "").toUpperCase(),
    jenis: String(obj.jenis ?? "").toUpperCase(),
    peran: String(obj.peran ?? "").toUpperCase(),
  };
}

// Helper untuk pesan error yang lebih konsisten (axios-friendly)
function getErrorMessage(err, fallback = "Terjadi kesalahan.") {
  const status = err?.response?.status;
  const serverMsg =
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    err?.response?.data?.msg;

  if (serverMsg) return serverMsg;

  // Network / CORS / server down biasanya tidak punya response
  if (!err?.response) return "Gagal terhubung ke server. Cek koneksi internet.";

  if (status === 401) return "Sesi login habis. Silakan login ulang.";
  if (status === 403) return "Anda tidak memiliki akses untuk aksi ini.";
  if (status === 404) return "Data/endpoint tidak ditemukan.";
  if (status >= 500) return "Server sedang bermasalah. Coba lagi nanti.";

  return err?.message || fallback;
}

export default function UseMasterPoint({ role = "mahasiswa" } = {}) {
  const { addToast } = useToast();
  const isAdmin = role === "admin";

  // ==========================
  // STATE DATA
  // ==========================
  const [kegiatan, setKegiatan] = useState([]);

  // ==========================
  // STATE UI
  // ==========================
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isImportOpen, setIsImportOpen] = useState(false);
  const [loadingExport, setLoadingExport] = useState(false);

  const [importConfig, setImportConfig] = useState({
    title: "",
    importUrl: "",
    exportUrl: "",
  });

  // ==========================
  // FETCH DATA
  // ==========================
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/masterpoin");

      // Aman kalau backend kadang balikin { data: [...] }
      const serverData = Array.isArray(res.data)
        ? res.data
        : res.data?.data || [];

      const mapped = serverData.map((item) =>
        toUpperObj({
          id: item.id_poin,
          kode: item.kode_keg,
          jenis: item.jenis_kegiatan,
          peran: item.posisi,
          poin: item.bobot_poin,
        }),
      );

      setKegiatan(mapped);
      return mapped;
    } catch (error) {
      console.error("ERROR FETCH MASTERPOIN:", error);
      addToast({
        message: getErrorMessage(error, "Gagal memuat data master poin"),
        type: "danger",
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ==========================
  // FILTER + PAGINATION
  // ==========================
  const pagination = usePaginationFilter(
    kegiatan,
    searchTerm,
    (item) => {
      const s = (searchTerm || "").toLowerCase();
      return (
        (item.jenis || "").toLowerCase().includes(s) ||
        (item.peran || "").toLowerCase().includes(s) ||
        (item.kode || "").toLowerCase().includes(s)
      );
    },
    7,
  );

  // ==========================
  // BADGE CLASS
  // ==========================
  const getBadgeClass = (poin) => {
    const p = Number(poin) || 0;
    if (p >= 30) return "bg-blue-600 text-white";
    if (p >= 15) return "bg-green-500 text-white";
    if (p >= 5) return "bg-yellow-400 text-gray-900";
    return "bg-gray-300 text-gray-900";
  };

  // ==========================
  // EXPORT EXCEL
  // ==========================
  const handleExportExcel = useCallback(async () => {
    try {
      setLoadingExport(true);

      const response = await api.get("/masterpoin/export-excel", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      let filename = "master-poin.xlsx";
      const contentDisposition =
        response.headers?.["content-disposition"] ||
        response.headers?.["Content-Disposition"];
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?(.+?)"?($|;)/i);
        if (match?.[1]) filename = match[1];
      }

      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      addToast({
        message: "File Excel berhasil diexport",
        type: "success",
      });
    } catch (error) {
      console.error("ERROR EXPORT MASTERPOIN:", error);
      addToast({
        message: getErrorMessage(error, "Gagal mengexport data"),
        type: "danger",
      });
    } finally {
      setLoadingExport(false);
    }
  }, [addToast]);

  // ==========================
  // TAMBAH DATA
  // ==========================
  const handleSave = useCallback(
    async (newData) => {
      if (!isAdmin) return;

      try {
        const payload = {
          kode_keg: newData.kode_keg,
          jenis_kegiatan: newData.jenis_kegiatan,
          posisi: newData.posisi,
          bobot_poin: parseInt(newData.bobot_poin, 10),
        };

        const res = await api.post("/masterpoin", payload);

        const created = res.data?.data || res.data;

        setKegiatan((prev) => [
          ...prev,
          toUpperObj({
            id: created.id_poin,
            kode: created.kode_keg,
            jenis: created.jenis_kegiatan,
            peran: created.posisi,
            poin: created.bobot_poin,
          }),
        ]);

        addToast({
          message: res.data?.message || "Data berhasil ditambahkan",
          type: "success",
        });
        setIsModalOpen(false);
      } catch (error) {
        console.error("ERROR CREATE MASTERPOIN:", error);
        addToast({
          message: getErrorMessage(error, "Gagal menambahkan data"),
          type: "danger",
        });
      }
    },
    [isAdmin, addToast],
  );

  // ==========================
  // EDIT DATA
  // ==========================
  const handleEditSave = useCallback(
    async (updatedData) => {
      if (!isAdmin) return;

      try {
        const payload = {
          kode_keg: updatedData.kode_keg,
          jenis_kegiatan: updatedData.jenis_kegiatan,
          posisi: updatedData.posisi,
          bobot_poin: parseInt(updatedData.bobot_poin, 10),
        };

        const res = await api.put(`/masterpoin/${updatedData.id}`, payload);

        const updated = res.data?.data || res.data;

        setKegiatan((prev) =>
          prev.map((item) =>
            item.id === updatedData.id
              ? toUpperObj({
                  id: updated.id_poin,
                  kode: updated.kode_keg,
                  jenis: updated.jenis_kegiatan,
                  peran: updated.posisi,
                  poin: updated.bobot_poin,
                })
              : item,
          ),
        );

        addToast({
          message: res.data?.message || "Data berhasil diperbarui",
          type: "success",
        });
        setIsEditOpen(false);
      } catch (error) {
        console.error("ERROR UPDATE MASTERPOIN:", error);
        addToast({
          message: getErrorMessage(error, "Gagal memperbarui data"),
          type: "danger",
        });
      }
    },
    [isAdmin, addToast],
  );

  // ==========================
  // EDIT TRIGGER
  // ==========================
  const handleEditTrigger = useCallback(
    (item) => {
      if (!isAdmin) return;

      setEditData({
        id: item.id,
        kode_keg: item.kode,
        jenis_kegiatan: item.jenis,
        posisi: item.peran,
        bobot_poin: item.poin,
      });

      setIsEditOpen(true);
    },
    [isAdmin],
  );

  // ==========================
  // DELETE
  // ==========================
  const handleDelete = useCallback(
    (item) => {
      if (!isAdmin) return;

      addToast({
        message: `Hapus kegiatan ${item.jenis} - ${item.peran}?`,
        type: "danger",
        onConfirm: async () => {
          try {
            await api.delete(`/masterpoin/${item.id}`);
            setKegiatan((prev) => prev.filter((i) => i.id !== item.id));
            addToast({
              message: "Data berhasil dihapus",
              type: "success",
            });
          } catch (error) {
            console.error("ERROR DELETE MASTERPOIN:", error);
            addToast({
              message: getErrorMessage(error, "Gagal menghapus data"),
              type: "danger",
            });
          }
        },
      });
    },
    [isAdmin, addToast],
  );

  // ==========================
  // RETURN API
  // ==========================
  return {
    // role
    isAdmin,

    // data
    kegiatan,
    loading,

    // search
    searchTerm,
    setSearchTerm,

    // pagination
    pagination,

    // ui state
    isModalOpen,
    setIsModalOpen,
    isEditOpen,
    setIsEditOpen,
    isImportOpen,
    setIsImportOpen,
    editData,
    setEditData,
    importConfig,
    setImportConfig,
    loadingExport,

    // actions
    getBadgeClass,
    handleExportExcel,
    handleSave,
    handleEditSave,
    handleEditTrigger,
    handleDelete,
    fetchData,
  };
}
