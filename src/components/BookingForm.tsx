'use client';

import React, { useState } from 'react';
import { ServiceRecord, VehicleType } from '@/types/service';
import { supabase } from '@/lib/supabase';

interface BookingFormProps {
  onAddBooking: (record: ServiceRecord) => void;
  isLoggedIn: boolean;
  onRequireAuth: () => void;
}

export default function BookingForm({ onAddBooking, isLoggedIn, onRequireAuth }: BookingFormProps) {
  const [vehicleType, setVehicleType] = useState<VehicleType>('Mobil');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [serviceCategory, setServiceCategory] = useState('Ganti Oli & Tune Up');
  const [scheduledDate, setScheduledDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      onRequireAuth();
      return;
    }

    setIsSubmitting(true);

    const newBooking: ServiceRecord = {
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      type: 'Booking Service',
      vehicleType,
      vehiclePlate: vehiclePlate.toUpperCase(),
      vehicleModel,
      serviceCategory,
      scheduledDate: scheduledDate.replace('T', ' '),
      notes,
      status: 'Menunggu',
      costEstimate: vehicleType === 'Mobil' ? 450000 : 150000,
    };

    const { error } = await supabase.from('bookings').insert([
      {
        id: newBooking.id,
        type: newBooking.type,
        vehicle_type: newBooking.vehicleType,
        vehicle_plate: newBooking.vehiclePlate,
        vehicle_model: newBooking.vehicleModel,
        service_category: newBooking.serviceCategory,
        scheduled_date: newBooking.scheduledDate,
        notes: newBooking.notes,
        status: newBooking.status,
        cost_estimate: newBooking.costEstimate,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error('Supabase insert error:', error);
      alert('Gagal menyimpan ke database: ' + error.message);
      return;
    }

    onAddBooking(newBooking);
    setVehiclePlate('');
    setVehicleModel('');
    setNotes('');
    alert('Booking berhasil disimpan ke Supabase!');
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
      <div className="mb-5">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-2">
          Jadwal Bengkel Terencana
        </span>
        <h2 className="text-xl font-bold text-slate-900">Booking Service Kendaraan</h2>
        <p className="text-sm text-slate-500">
          Pilih jadwal kunjungan bengkel tanpa antre. Setelah selesai dikerjakan, data otomatis masuk ke Log Terakhir Service.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Kendaraan</label>
          <div className="grid grid-cols-2 gap-2">
            {(['Mobil', 'Motor'] as VehicleType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setVehicleType(type)}
                className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                  vehicleType === type
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {type === 'Mobil' ? '🚗 Mobil' : '🏍️ Motor'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Polisi (Plat)</label>
          <input
            type="text"
            required
            value={vehiclePlate}
            onChange={(e) => setVehiclePlate(e.target.value)}
            placeholder="Contoh: B 1234 ABC"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tipe / Merk Kendaraan</label>
          <input
            type="text"
            required
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder={vehicleType === 'Mobil' ? 'Contoh: Honda HR-V / Avanza' : 'Contoh: Yamaha NMAX / Vario 160'}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Paket Layanan</label>
          <select
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-blue-500 focus:outline-none"
          >
            <option value="Ganti Oli & Tune Up">Ganti Oli & Tune Up</option>
            <option value="Service Rem & Kaki-Kaki">Service Rem & Kaki-Kaki</option>
            <option value="Service Besar / Overhaul">Service Besar / Overhaul</option>
            <option value="Ganti Aki & Kelistrikan">Ganti Aki & Kelistrikan</option>
            <option value="Cek AC & Radiator">Cek AC & Radiator</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal & Jam Booking</label>
          <input
            type="datetime-local"
            required
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Keluhan / Catatan Tambahan</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Bunyi decit saat mengerem"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="md:col-span-2 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 transition shadow disabled:opacity-60"
          >
            {isSubmitting ? 'Menyimpan...' : 'Konfirmasi Booking Service'}
          </button>
        </div>
      </form>
    </div>
  );
}