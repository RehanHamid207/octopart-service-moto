'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';

export interface CartItem {
  id: string;
  productName: string;
  category: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onChangeItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onChangeItems,
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const totalHarga = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = async (id: string, delta: number) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;

    const nextQty = target.quantity + delta;
    if (nextQty <= 0) {
      await removeItem(id);
      return;
    }

    onChangeItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: nextQty } : i))
    );

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: nextQty })
      .eq('id', id);

    if (error) {
      console.error('Gagal update qty keranjang:', error.message);
    }
  };

  const removeItem = async (id: string) => {
    onChangeItems((prev) => prev.filter((i) => i.id !== id));

    const { error } = await supabase.from('cart_items').delete().eq('id', id);
    if (error) {
      console.error('Gagal hapus item keranjang:', error.message);
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    const idsToDelete = items.map((item) => item.id);

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .in('id', idsToDelete);

    setIsCheckingOut(false);

    if (error) {
      alert('Gagal memproses pesanan: ' + error.message);
      return;
    }

    onChangeItems([]);
    alert('Pesanan sparepart/oli berhasil diproses & tercatat!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Keranjang Belanja</h2>
            <p className="text-xs text-slate-500">Tersinkronisasi dengan Supabase</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2.5 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              Keranjang masih kosong. Tambahkan oli, sparepart, atau alat self-service dari katalog.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.productName}</p>
                  <p className="text-xs text-slate-500">{item.category}</p>
                  <p className="mt-1 text-xs font-semibold text-blue-600">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    className="h-7 w-7 rounded-lg border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="w-5 text-center text-xs font-bold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    className="h-7 w-7 rounded-lg border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="ml-1 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-600">Total Estimasi</span>
            <span className="text-base font-extrabold text-slate-900">
              Rp {totalHarga.toLocaleString('id-ID')}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0 || isCheckingOut}
            onClick={handleCheckout}
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isCheckingOut ? 'Memproses...' : 'Checkout Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
}