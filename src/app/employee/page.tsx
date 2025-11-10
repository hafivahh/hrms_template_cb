"use client"; // wajib untuk membuat komponen ini Client Component

import React from "react";

const karyawanData = [
  {
    nama: "Hafivah Tahta Rasyida",
    badge: "HTR001",
    departemen: "IT",
    email: "hafivah@example.com",
  },
  {
    nama: "Budi Santoso",
    badge: "BS002",
    departemen: "HR",
    email: "budi@example.com",
  },
  {
    nama: "Siti Aminah",
    badge: "SA003",
    departemen: "Finance",
    email: "siti@example.com",
  },
];

export default function employee() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Manage Data Employee</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-6 text-left font-medium text-gray-700">Nama</th>
              <th className="py-3 px-6 text-left font-medium text-gray-700">Badge</th>
              <th className="py-3 px-6 text-left font-medium text-gray-700">Departemen</th>
              <th className="py-3 px-6 text-left font-medium text-gray-700">Email</th>
              <th className="py-3 px-6 text-left font-medium text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {karyawanData.map((karyawan, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50 hover:bg-gray-100"}
              >
                <td className="py-3 px-6">{karyawan.nama}</td>
                <td className="py-3 px-6">{karyawan.badge}</td>
                <td className="py-3 px-6">{karyawan.departemen}</td>
                <td className="py-3 px-6">{karyawan.email}</td>
                <td className="py-3 px-6">
                  <button
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    onClick={() => alert(`Detail: ${karyawan.nama}`)}
                  >
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
