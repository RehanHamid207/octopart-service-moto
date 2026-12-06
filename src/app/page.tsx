'use client';

import React, { useEffect, useState } from 'react';
import AuthModal from '@/components/AuthModal';
import BookingForm from '@/components/BookingForm';
import EmergencyPanel from '@/components/EmergencyPanel';
import PartsCatalog from '@/components/PartsCatalog';
import ServiceHistoryLog from '@/components/ServiceHistoryLog';
import { INITIAL_SERVICE_LOGS } from '@/data/mockData';
import { ServiceRecord, SparepartItem, User } from '@/types/service';

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'booking' | 'emergency' | 'parts' | 'logs'>('booking');
  const [serviceRecords, setServiceRecords] = useState<ServiceRecord[]>(INITIAL_SERVICE_LOGS);
  const [cart, setCart] = useState<SparepartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('autocare_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedLogs = localStorage.getItem('autocare_logs');
    if (savedLogs) setServiceRecords(JSON.parse(savedLogs));
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = () => {
    localStorage.removeItem('autocare_user');
    setUser(null);
    showToast('Anda telah keluar dari akun.');
  };

  const handleAddService = (newRecord: ServiceRecord) => {
    const updated = [newRecord, ...serviceRecords];
    setServiceRecords(updated);
    localStorage.setItem('autocare_logs', JSON.stringify(updated));
    setActiveTab('logs');
    showToast(`${newRecord.type} (${newRecord.id}) berhasil dibuat!`);
  };

  const handleCompleteService = (id: string, mechanicNote: string) => {
    const now = new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const updated = serviceRecords.map((item) =>
      item.id === id
        ? {
            ...item,
            status: 'Selesai' as const,
            completedAt: `${now} WIB`,
            mechanicNote,
          }
        : item
    );

    setServiceRecords(updated);
    localStorage.setItem('autocare_logs', JSON.stringify(updated));
    showToast('Service selesai! Tercatat di Log Terakhir Service.');
  };

  const handleAddToCart = (item: SparepartItem) => {
    setCart((prev) => [...prev, item]);
    showToast(`"${item.name}" ditambahkan ke keranjang.`);
  };

  const latestCompleted = serviceRecords.find((r) => r.status === 'Selesai');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
  <img
    src="/logo.jfif"
    alt="Logo Octopart Services"
    className="h-11 w-11 rounded-full object-cover border border-slate-200 shadow-sm"
  />
  <div>
    
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">Octopart Services</h1>
              <p className="text-[11px] text-slate-500">Booking • Darurat 24 Jam • Sparepart & Self-Service</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
              🛒 Keranjang: <span className="text-blue-600 font-bold">{cart.length} item</span>
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                  Halo, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition"
              >
                Masuk / Daftar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Banner Log Terakhir Service (Highlight Ringkas di Atas) */}
      {latestCompleted && (
        <div className="bg-emerald-900 text-white">
          <div className="mx-auto max-w-6xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="rounded bg-emerald-500 px-2 py-0.5 font-bold text-slate-950">
                LOG TERAKHIR SERVICE
              </span>
              <span>
                <strong>{latestCompleted.vehicleModel} ({latestCompleted.vehiclePlate})</strong> —{' '}
                {latestCompleted.serviceCategory} ({latestCompleted.completedAt})
              </span>
            </div>
            <button
              onClick={() => setActiveTab('logs')}
              className="underline font-semibold text-emerald-200 hover:text-white"
            >
              Lihat Semua Riwayat →
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        {/* Menu Navigasi Fitur */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => setActiveTab('booking')}
            className={`rounded-2xl p-4 text-left border transition ${
              activeTab === 'booking'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-xl mb-1">📅</div>
            <div className="text-sm font-bold">Booking Service</div>
            <div className={`text-xs ${activeTab === 'booking' ? 'text-blue-100' : 'text-slate-400'}`}>
              Reservasi bengkel terjadwal
            </div>
          </button>

          <button
            onClick={() => setActiveTab('emergency')}
            className={`rounded-2xl p-4 text-left border transition ${
              activeTab === 'emergency'
                ? 'bg-red-600 text-white border-red-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-xl mb-1">🚨</div>
            <div className="text-sm font-bold">Service Darurat</div>
            <div className={`text-xs ${activeTab === 'emergency' ? 'text-red-100' : 'text-slate-400'}`}>
              Panggilan teknisi GPS 24/7
            </div>
          </button>

          <button
            onClick={() => setActiveTab('parts')}
            className={`rounded-2xl p-4 text-left border transition ${
              activeTab === 'parts'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-xl mb-1">🛢️</div>
            <div className="text-sm font-bold">Oli & Sparepart</div>
            <div className={`text-xs ${activeTab === 'parts' ? 'text-slate-300' : 'text-slate-400'}`}>
              Mobil, motor & alat self-service
            </div>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`rounded-2xl p-4 text-left border transition ${
              activeTab === 'logs'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-xl mb-1">📋</div>
            <div className="text-sm font-bold">Log Terakhir Service</div>
            <div className={`text-xs ${activeTab === 'logs' ? 'text-emerald-100' : 'text-slate-400'}`}>
              Status & riwayat selesai
            </div>
          </button>
        </div>

        {/* Konten Dinamis Berdasarkan Tab */}
        {activeTab === 'booking' && (
          <BookingForm
            onAddBooking={handleAddService}
            isLoggedIn={!!user}
            onRequireAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeTab === 'emergency' && (
          <EmergencyPanel
            onAddEmergency={handleAddService}
            isLoggedIn={!!user}
            onRequireAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeTab === 'parts' && <PartsCatalog onAddToCart={handleAddToCart} />}

        {activeTab === 'logs' && (
          <ServiceHistoryLog
            records={serviceRecords}
            onCompleteService={handleCompleteService}
          />
        )}
      </main>

      {/* Modal Login & Register */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          showToast(`Selamat datang, ${loggedInUser.name}!`);
        }}
      />
    </div>
  );
}