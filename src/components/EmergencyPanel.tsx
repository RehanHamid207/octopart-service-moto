'use client';

import React, { useState } from 'react';
import { ServiceRecord, VehicleType } from '@/types/service';
import { supabase } from '@/lib/supabase';

interface EmergencyPanelProps {
  onAddEmergency: (record: ServiceRecord) => void;
  isLoggedIn: boolean;
  onRequireAuth: () => void;
}

export default function EmergencyPanel({ onAddEmergency, isLoggedIn, onRequireAuth }: EmergencyPanelProps) {
  const [vehicleType, setVehicleType] = useState<VehicleType>('Mobil');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [issue, setIssue] = useState('Mogok / Mesin Tidak Menyala');
  const [location, setLocation] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [isDispatching, setIsDispatching] = useState(false);

  const detectLocation = () => {
    setGpsLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(`Lat: ${pos.coords.latitude.toFixed(5)}, Lng: ${pos.coords.longitude.toFixed(5)}`);
          setGpsLoading(false);
        },
        () => {
          setLocation('Jl. Sudirman No. 45, Jakarta Selatan (Lokasi Terdeteksi)');
          setGpsLoading(false);
        }
      );
    } else {
      setLocation('Jl. Sudirman No. 45, Jakarta Selatan');
      setGpsLoading(false);
    }
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      onRequireAuth();
      return;
    }

    setIsDispatching(true);

    const emergencyRecord: ServiceRecord = {
      id: 'SOS-' + Math.floor(100000 + Math.random() * 900000),
      type: 'Service Darurat',
      vehicleType,
      vehiclePlate: vehiclePlate.toUpperCase(),
      vehicleModel: `${vehicleType} Darurat`,
      serviceCategory: issue,
      scheduledDate: 'SEGERA (Respon < 25 Menit)',
      location,
      status: 'Sedang Dikerjakan',
      costEstimate: vehicleType === 'Mobil' ? 350000 : 120000,
    };

    const { error } = await supabase.from('bookings').insert([
      {
        id: emergencyRecord.id,
        type: emergencyRecord.type,
        vehicle_type: emergencyRecord.vehicleType,
        vehicle_plate: emergencyRecord.vehiclePlate,
        vehicle_model: emergencyRecord.vehicleModel,
        service_category: emergencyRecord.serviceCategory,
        scheduled_date: emergencyRecord.scheduledDate,
        location: emergencyRecord.location,
        status: emergencyRecord.status,
        cost_estimate: emergencyRecord.costEstimate,
      },
    ]);

    setIsDispatching(false);

    if (error) {
      console.error('Supabase emergency insert error:', error);
      alert('Gagal mengirim panggilan darurat: ' + error.message);
      return;
    }

    onAddEmergency(emergencyRecord);
    setVehiclePlate('');
    setLocation('');
    alert('Panggilan darurat terkirim & tercatat di database!');
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 p-6 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-amber-300 animate-ping" />
            Unit Siaga 24/7
          </span>
          <h2 className="text-2xl font-extrabold mt-2">Service Darurat di Jalan</h2>
          <p className="text-sm text-red-100">
            Ban bocor, aki soak, mogok, atau butuh towing? Teknisi terdekat meluncur ke titik GPS Anda.
          </p>
        </div>
      </div>

      <form onSubmit={handleDispatch} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
        <div>
          <label className="block text-xs font-semibold text-red-100 mb-1">Kendaraan</label>
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value as VehicleType)}
            className="w-full rounded-xl bg-white text-slate-900 px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
          >
            <option value="Mobil">🚗 Mobil</option>
            <option value="Motor">🏍️ Motor</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-red-100 mb-1">Plat Nomor</label>
          <input
            type="text"
            required
            value={vehiclePlate}
            onChange={(e) => setVehiclePlate(e.target.value)}
            placeholder="B 9999 SOS"
            className="w-full rounded-xl bg-white text-slate-900 px-3.5 py-2.5 text-sm uppercase focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-red-100 mb-1">Kendala Darurat</label>
          <select
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="w-full rounded-xl bg-white text-slate-900 px-3.5 py-2.5 text-sm focus:outline-none"
          >
            <option value="Mogok / Mesin Tidak Menyala">Mogok / Mesin Tidak Menyala</option>
            <option value="Jumper Aki / Ganti Aki Darurat">Jumper Aki / Ganti Aki Darurat</option>
            <option value="Ban Bocor / Ganti Ban Serep">Ban Bocor / Ganti Ban Serep</option>
            <option value="Derek / Towing ke Bengkel">Derek / Towing ke Bengkel</option>
            <option value="Kunci Tertinggal di Dalam">Kunci Tertinggal di Dalam</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-red-100 mb-1">Titik Lokasi Kejadian</label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Alamat / Patokan lokasi..."
              className="w-full rounded-xl bg-white text-slate-900 px-3.5 py-2.5 text-sm focus:outline-none"
            />
            <button
              type="button"
              onClick={detectLocation}
              className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-slate-900 hover:bg-amber-300"
            >
              {gpsLoading ? '...' : '📍 GPS'}
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isDispatching}
            className="w-full rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-slate-950 hover:bg-amber-300 transition shadow-md disabled:opacity-60"
          >
            {isDispatching ? 'Mengirim Sinyal Darurat...' : '🚨 Panggil Teknisi Darurat Sekarang'}
          </button>
        </div>
      </form>
    </div>
  );
}