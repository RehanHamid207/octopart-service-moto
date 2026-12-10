'use client';

import React, { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  id: string;
  sender: 'cs' | 'user';
  text: string;
  time: string;
}

export default function CustomerServiceChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'cs',
      text: 'Halo! Saya Muhammad Raihan Hamid dari Customer Service Octopart Services 🐙🔧. Ada kendala pada kendaraan atau butuh bantuan booking service?',
      time: 'Online',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  };

  const generateAutoReply = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();
    if (lower.includes('darurat') || lower.includes('mogok') || lower.includes('sos')) {
      return 'Untuk kondisi darurat di jalan, silakan langsung isi panel merah "Service Darurat di Jalan" agar teknisi siaga 24/7 kami meluncur ke titik GPS Anda!';
    }
    if (lower.includes('oli') || lower.includes('sparepart') || lower.includes('harga')) {
      return 'Anda bisa mengecek katalog oli & sparepart lengkap di bagian Katalog Produk di halaman ini. Mau saya bantu cekkan stok untuk motor atau mobil?';
    }
    if (lower.includes('booking') || lower.includes('jadwal') || lower.includes('service')) {
      return 'Silakan pilih jenis kendaraan dan jadwal kunjungan di form Booking Service agar tidak perlu antre di bengkel.';
    }
    return 'Terima kasih pesannya! Tim kami sudah mencatat pertanyaan Anda. Jika butuh respon instan via WhatsApp, klik tombol "Lanjut ke WhatsApp" di bawah ya.';
  };

  const handleSendMessage = (textToSend?: string) => {
    const content = (textToSend ?? inputText).trim();
    if (!content) return;

    const userMessage: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: content,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');

    setTimeout(() => {
      const csReply: ChatMessage = {
        id: 'cs-' + (Date.now() + 1),
        sender: 'cs',
        text: generateAutoReply(content),
        time: getCurrentTime(),
      };
      setMessages((prev) => [...prev, csReply]);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  const quickQuestions = [
    'Cara booking service?',
    'Kendaraan mogok darurat',
    'Cek harga oli & part',
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Jendela Pop-Up Chat */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all">
          {/* Header CS */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-700 to-indigo-800 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white ring-2 ring-white/40">
                MR
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-indigo-800" />
              </div>
              <div>
              <h3 className="text-sm font-bold leading-tight">Muhammad Raihan Hamid</h3>
              <h3 className="text-sm font-bold leading-tight">241011700012</h3>
                <p className="text-[11px] text-blue-100">Customer Service • Octopart Services</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white transition"
            >
              ✕
            </button>
          </div>

          {/* Area Pesan */}
          <div className="h-72 overflow-y-auto bg-slate-50 p-3.5 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'rounded-br-none bg-blue-600 text-white'
                      : 'rounded-bl-none bg-white text-slate-800 border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 px-1 text-[10px] text-slate-400">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Pertanyaan Cepat */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSendMessage(q)}
                className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:bg-blue-100 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Chat */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Tulis pesan ke CS..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 transition"
            >
              Kirim
            </button>
          </form>
        </div>
      )}

      {/* Tombol Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-full bg-blue-600 px-4 py-3 text-white shadow-lg hover:bg-blue-700 transition active:scale-95"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="text-xs font-bold">
          {isOpen ? 'Tutup Chat' : '241011700012 • M. Raihan Hamid'}
        </span>
      </button>
    </div>
  );
}