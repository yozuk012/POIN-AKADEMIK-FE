import React from "react";

export default function TabsBukti() {
  return (
    <div className="p-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h4 className="font-semibold text-gray-800 mb-4 flex items-center text-sm">
          <i className="fas fa-file-upload mr-2 text-blue-600"></i>
          Bukti Kegiatan
        </h4>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <i className="fas fa-file-exclamation text-gray-300 text-3xl mb-3"></i>
          <p className="text-sm text-gray-500 font-medium">
            Bukti tidak tersedia dalam mode tampilan.
          </p>
        </div>
      </div>
    </div>
  );
}