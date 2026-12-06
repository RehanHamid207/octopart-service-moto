'use client';

import React, { useState } from 'react';
import { ServiceRecord } from '@/types/service';

interface ServiceHistoryLogProps {
  records: ServiceRecord[];
  onCompleteService: (id: string, mechanicNote: string) => void;
}

export default function ServiceHistoryLog({ records, onCompleteService }: ServiceHistoryLogProps) {
  const [noteInput, setNoteInput] = useState<{ [key: string]: string }>({});

  const activeServices = records.filter((r) => r.status !== 'Selesai');
  const completedLogs = records.filter((r) => r.status === 'Selesai');

  return (
    <div className="space-y-8">
      {/* Antrean & Proses Service Aktif */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Booking & Layanan Berjalan ({activeServices.length})</h2>
            <p className="text-xs text-slate-500">
              Klik &quot;Selesaikan Service&quot; setelah pengerjaan selesai untuk mencatat ke Log Terakhir Service.
            </p>
          </div>
        </div>

        {activeServices.length === 0 ? (
          <p className="text-sm text-slate-400 py-4 text-center border border-dashed border-slate-200 rounded-xl">
            Tidak ada antrean service yang sedang berjalan.
          </p>
        ) : (
          <div className="space-y-4">
            {activeServices.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-600">{item.id}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.type === 'Service Darurat'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.vehicleModel} • <span className="text-blue-700">{item.vehiclePlate}</span>
                  </h3>
                  <p className="text-sm text-slate-700">Layanan: {item.serviceCategory}</p>
                  <p className="text-xs text-slate-500">
                    Jadwal: {item.scheduledDate} {item.location ? `• Lokasi: ${item.location}` : ''}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    placeholder="Catatan mekanik (opsional)..."
                    value={noteInput[item.id] || ''}
                    onChange={(e) => setNoteInput({ ...noteInput, [item.id]: e.target.value })}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    onClick={() =>
                      onCompleteService(
                        item.id,
                        noteInput[item.id] || 'Service selesai dilakukan dengan baik & lulus uji jalan.'
                      )
                    }
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition whitespace-nowrap"
                  >
                    ✓ Tandai Service Selesai
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Log Terakhir Service (Selesai) */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 mb-1">
              Rekam Jejak Perawatan
            </span>
            <h2 className="text-xl font-bold text-slate-900">Log Terakhir Service ({completedLogs.length})</h2>
            <p className="text-xs text-slate-500">
              Riwayat resmi setiap kendaraan yang telah selesai menjalani booking atau service darurat.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {completedLogs.map((log, index) => (
            <div
              key={log.id}
              className={`rounded-xl border p-4 transition ${
                index === 0
                  ? 'border-emerald-300 bg-emerald-50/40'
                  : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {index === 0 && (
                    <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                      TERBARU
                    </span>
                  )}
                  <span className="font-mono text-xs font-bold text-slate-500">{log.id}</span>
                  <span className="text-xs font-semibold text-slate-700">
                    • {log.vehicleType} ({log.vehiclePlate})
                  </span>
                </div>
                <span className="text-xs font-semibold text-emerald-700">
                  Selesai: {log.completedAt}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900">
                {log.vehicleModel} — {log.serviceCategory}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                <span className="font-semibold">Laporan Mekanik:</span> {log.mechanicNote}
              </p>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                <span>Jenis: {log.type}</span>
                <span className="font-bold text-slate-800">
                  Total Biaya: Rp{log.costEstimate.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}