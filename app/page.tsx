'use client';

import { useState } from 'react';
import {
  Menu,
  X,
  Target,
  Award,
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-red-600 selection:text-white">
      
      <div className="bg-white text-[11px] text-slate-600 py-1 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center space-x-6">
          <div className="flex items-center space-x-1">
            <span>Email Adress:</span>
            <strong className="text-slate-800 font-semibold">admin@juragan99trans.com</strong>
          </div>
          <div className="flex items-center space-x-1">
            <span>Customer Service:</span>
            <strong className="text-slate-800 font-semibold">0811-3335-7799</strong>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-linear-to-r from-neutral-900 via-neutral-900 to-red-700 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center space-x-2 cursor-pointer">
              <div className="flex items-center">
                {/* Visual Stylized J Logo */}
                <div className="relative font-black text-red-600 italic text-3xl leading-none tracking-tighter mr-1 transform -skew-x-12">
                  J
                </div>
                <div>
                  <div className="text-xl font-black text-white tracking-wider leading-none flex items-baseline">
                    JURAGAN <span className="text-red-500 ml-1">99</span>
                  </div>
                  <span className="text-[8px] tracking-[0.3em] font-bold text-slate-300 uppercase block text-center">
                    TRANS
                  </span>
                </div>
              </div>
            </div>

            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-white">
              <a href="/beranda" className="hover:text-amber-300 transition">Beranda</a>
              <a href="#" className="hover:text-amber-300 transition">Fasilitas</a>
              <a href="#" className="hover:text-amber-300 transition">Armada</a>
              <a href="#" className="hover:text-amber-300 transition">Agen</a>
              <a href="#" className="hover:text-amber-300 transition">Promosi</a>
              <a href="/" className="font-bold border-b-2 border-white pb-0.5">Tentang Kami</a>
              <a href="#" className="hover:text-amber-300 transition">Member</a>
              <a href="/login" className="hover:text-amber-300 transition">Login</a>
            </nav>

            <div className="lg:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white p-2 rounded-lg"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-neutral-900 text-white px-4 pt-3 pb-5 space-y-2 text-sm border-t border-neutral-800">
            <a href="/beranda" className="block py-1.5">Beranda</a>
            <a href="#" className="block py-1.5">Fasilitas</a>
            <a href="#" className="block py-1.5">Armada</a>
            <a href="#" className="block py-1.5">Agen</a>
            <a href="#" className="block py-1.5">Promosi</a>
            <a href="/" className="block py-1.5 text-red-500 font-bold">Tentang Kami</a>
            <a href="#" className="block py-1.5">Member</a>
            <a href="/login" className="block py-1.5">Login</a>
          </div>
        )}
      </header>

      <section className="bg-linear-to-b from-[#1a0304] via-[#280507] to-[#120203] text-white py-16 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Tentang Kami
          </h1>
          <p className="text-neutral-400 text-sm font-light">
            Mengenal lebih dekat Juragan 99 Trans
          </p>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
                <img
                  src="/j99.jpeg"
                  alt="Armada Bus Juragan 99 Trans di Jalan Tol"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              
              <div className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                JURAGAN 99 TRANS
              </div>

              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Tentang Juragan 99
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                <strong className="text-slate-900">Juragan99 Trans</strong> adalah perusahaan jasa yang bergerak dibidang transportasi darat yang dinaungi oleh <strong className="text-slate-900">PT Gilang Sembilan Sembilan</strong>, dengan memiliki 14 armada bus pariwisata yang terbagi menjadi 1 armada Luxury, 2 armada Premium, dan 11 armada Executive.
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                Juragan99 Trans berani memberikan anda jaminan kepuasan pelayanan yang menyeluruh dari mulai tingkat kenyamanan armada yang digunakan hingga pelayanan terbaik dari kru Juragan99Trans.
              </p>

              <div className="pt-2 grid grid-cols-3 gap-4 border-t border-slate-100">
                <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="block text-xl font-black text-red-600">1</span>
                  <span className="text-[11px] font-semibold text-slate-500">Armada Luxury</span>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="block text-xl font-black text-red-600">2</span>
                  <span className="text-[11px] font-semibold text-slate-500">Armada Premium</span>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="block text-xl font-black text-red-600">11</span>
                  <span className="text-[11px] font-semibold text-slate-500">Armada Executive</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      <section className="py-16 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Komitmen Kami</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Visi & Misi Juragan 99 Trans</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Visi Kami</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Visi Juragan 99 adalah menjadi partner terbaik, terpercaya, dan profesional, serta mengutamakan keselamatan dan kenyamanan pengguna jasa.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Misi Kami</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Misi Kami adalah memberikan Layanan Prima dengan mengutamakan Kenyamanan dan Keamanan terhadap pengguna jasa transportasi Juragan 99 sehingga terwujud Kepuasan Pelanggan.
              </p>
            </div>

          </div>

        </div>
      </section>

      <footer className="bg-neutral-900 text-neutral-400 py-12 text-xs border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-1 text-white font-black text-lg">
              <span>JURAGAN 99</span>
              <span className="text-red-500">TRANS</span>
            </div>
            <p className="text-neutral-400 leading-relaxed text-[11px]">
              Layanan transportasi bus premium yang menghubungkan kota-kota besar di Indonesia dengan nyaman dan terpercaya.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Customer Service</h4>
            <ul className="space-y-2 text-[11px]">
              <li>WhatsApp: 0811-3335-7799</li>
              <li>Email: admin@juragan99trans.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Jelajahi</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li><a href="#" className="hover:text-white">Fasilitas</a></li>
              <li><a href="#" className="hover:text-white">Kelas Armada</a></li>
              <li><a href="#" className="hover:text-white">Agen Resmi</a></li>
              <li><a href="#" className="hover:text-white">Promosi Tiket</a></li>
              <li><a href="#" className="hover:text-white">Tentang Kami</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3">Legal & Privasi</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li><a href="#" className="hover:text-white">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-white">Kebijakan Refund</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px]">
          <p>© 2026 PT Gilang Sembilan Sembilan. All rights reserved.</p>
          <div className="mt-2 sm:mt-0 flex items-center space-x-2">
            <span>Kami Menerima:</span>
            <span className="bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-mono">Virtual Accounts</span>
            <span className="bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-mono">E-Wallets</span>
          </div>
        </div>
      </footer>

    </div>
  );
}