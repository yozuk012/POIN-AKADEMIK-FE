"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearDemoSession, getDemoDashboard, setDemoRole } from "@/app/demoAuth";

export default function Navbar({ toggleSidebar, role = "default" }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const router = useRouter();
  const otherRole = role === "admin" ? "mahasiswa" : "admin";

  const handleLogout = () => {
    clearDemoSession();
    router.replace("/auth");
  };

  const getTitle = () => {
    if (role === "admin") return "Dashboard Admin";
    if (role === "mahasiswa" || role === "user") return "Dashboard Mahasiswa";
    return "Dashboard";
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-2 bg-white border-b px-3 py-2 shadow-sm sticky top-0 z-20">
      <div className="flex items-center space-x-2">
        <button type="button" aria-label="Buka menu navigasi" className="md:hidden text-blue-700" onClick={toggleSidebar}>
          <i className="fas fa-bars text-xl"></i>
        </button>

        <h1 className="text-base font-semibold text-blue-800 flex items-center">
          <i className="fas fa-cog mr-1.5 text-blue-600 text-sm"></i>
          <span>{getTitle()}</span>
        </h1>
      </div>

      {/* Logout */}
      <div className="relative flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800">
          Demo publik
        </span>
        <Link
          href={getDemoDashboard(otherRole)}
          onClick={() => setDemoRole(otherRole)}
          className="rounded-md border border-blue-200 px-2.5 py-2 text-xs font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          {otherRole === "admin" ? "Ke Panel Admin" : "Ke Panel Mahasiswa"}
        </Link>
        <button
          type="button"
          aria-label="Keluar Demo"
          onClick={handleLogout}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-md border border-red-100 hover:border-red-200 disabled:opacity-50"
        >
          <i className="fas fa-sign-out-alt text-xs"></i>
          <span className="hidden sm:inline">
            Keluar Demo
          </span>
        </button>

        {showTooltip && (
          <div className="absolute right-0 top-full mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded shadow sm:hidden">
            Keluar Demo
          </div>
        )}
      </div>
    </header>
  );
}
