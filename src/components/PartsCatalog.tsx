'use client';

import React, { useState } from 'react';
import { SPARE_PARTS } from '@/data/mockData';
import { SparepartItem } from '@/types/service';

interface PartsCatalogProps {
  onAddToCart: (item: SparepartItem) => void;
}

export default function PartsCatalog({ onAddToCart }: PartsCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [search, setSearch] = useState('');

  const categories = [
    'Semua',
    'Oli & Cairan',
    'Sparepart Mobil',
    'Sparepart Motor',
    'Peralatan Self-Service',
  ];

  const filteredParts = SPARE_PARTS.filter((item) => {
    const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Toko Oli, Sparepart & Peralatan Self-Service
          </h2>
          <p className="text-sm text-slate-500">
            Belanja oli mesin, suku cadang mobil/motor original, serta toolkit perawatan mandiri.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari oli, kampas rem, kunci pas..."
          className="w-full md:w-72 rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Produk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredParts.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl bg-white p-5 border border-slate-200 shadow-sm hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                  {item.category}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {item.vehicleType}
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-400 uppercase">{item.brand}</p>
              <h3 className="text-base font-bold text-slate-900 mt-0.5 line-clamp-2">{item.name}</h3>
              <p className="text-xs text-slate-500 mt-2 line-clamp-2">{item.description}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Stok: {item.stock}</p>
                <p className="text-base font-extrabold text-slate-900">
                  Rp{item.price.toLocaleString('id-ID')}
                </p>
              </div>
              <button
                onClick={() => onAddToCart(item)}
                className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 transition"
              >
                + Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}