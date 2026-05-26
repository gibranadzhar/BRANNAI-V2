"use client";

import React, { useState } from 'react';

export default function BrannAI() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo! Saya BRANNAI. Ada yang bisa saya bantu hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // 1. Tampilkan pesan yang diketik user ke layar chat
    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    
    const currentInput = input; // Amankan isi input sebelum di-clear
    setInput('');
    setIsLoading(true);

    try {
      // 2. Kirim data ke API Backend (Langkah 2)
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: currentInput }),
      });
      
      const data = await response.json();

      // 3. Tampilkan jawaban dari API ke layar chat
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev, 
        { role: 'assistant', content: 'Maaf, sepertinya ada gangguan koneksi ke server BRANNAI.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-900">
      
      {/* NAVBAR */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            BRANN<span className="text-white">AI</span>
          </span>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-cyan-400 transition">Fitur</a>
          <a href="#chat" className="hover:text-cyan-400 transition">Coba Sekarang</a>
          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold px-4 py-2 rounded-lg hover:opacity-90 transition shadow-lg shadow-cyan-500/20">
            Sign In
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-5xl mx-auto pt-20 pb-16 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Masa Depan AI di Tangan <br />
          <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
            Kreativitas Tanpa Batas
          </span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          BRANNAI adalah asisten cerdas yang dirancang untuk membantu coding, menulis konten, hingga menganalisis data dengan kecepatan kilat.
        </p>
        <a 
          href="#chat" 
          className="inline-block bg-slate-900 border border-slate-800 hover:border-cyan-500/50 px-8 py-4 rounded-xl text-lg font-semibold transition shadow-2xl transition-all duration-300"
        >
          Mulai Chat Gratis →
        </a>
      </header>

      {/* AI CHAT INTERFACE SECTION */}
      <section id="chat" className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
          {/* Chat Header */}
          <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
            <p className="text-sm font-semibold tracking-wide text-slate-300">BRANNAI WORKSPACE v1.0</p>
          </div>

          {/* Chat Box */}
          <div className="h-[400px] overflow-y-auto p-6 space-y-4 flex flex-col">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] p-4 rounded-xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-cyan-600 text-slate-950 font-medium self-end rounded-br-none'
                    : 'bg-slate-800 text-slate-200 self-start rounded-bl-none border border-slate-700/50'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="bg-slate-800 text-slate-400 text-sm p-4 rounded-xl self-start rounded-bl-none border border-slate-700/50 animate-pulse">
                BRANNAI sedang berpikir...
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanyakan apa saja ke BRANNAI..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 text-slate-200 transition"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition transition-all duration-200"
            >
              Kirim
            </button>
          </form>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-900">
        <h2 className="text-3xl font-bold text-center mb-12">Fitur Unggulan BRANNAI</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition">
            <div className="text-cyan-400 text-2xl mb-4">💻</div>
            <h3 className="text-lg font-bold mb-2">Smart Coding</h3>
            <p className="text-slate-400 text-sm">Bantu generate, debug, dan optimasi kode JavaScript, Python, hingga HTML/CSS dalam hitungan detik.</p>
          </div>
          <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition">
            <div className="text-teal-400 text-2xl mb-4">✍️</div>
            <h3 className="text-lg font-bold mb-2">Content Creation</h3>
            <p className="text-slate-400 text-sm">Buat copy untuk media sosial, artikel SEO, hingga bio profesional dengan gaya bahasa yang bisa diatur.</p>
          </div>
          <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition">
            <div className="text-blue-400 text-2xl mb-4">⚡</div>
            <h3 className="text-lg font-bold mb-2">Instant Response</h3>
            <p className="text-slate-400 text-sm">Didukung oleh model bahasa besar yang memberikan jawaban akurat tanpa membuatmu menunggu lama.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 py-8 text-center text-sm text-slate-600">
        <p>© 2026 BRANNAI. All rights reserved. Powered by Next.js.</p>
      </footer>

    </div>
  );
}
