'use client';

import { useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  Menu,
  X,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(true); // Open by default for showcase
  const [authTab, setAuthTab] = useState('login'); // 'login' or 'register'
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Front-end handler
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans selection:bg-red-600 selection:text-white relative">
      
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
            
            {/* Logo Juragan 99 Trans */}
            <a href="/beranda" className="flex items-center space-x-2 cursor-pointer">
              <div className="flex items-center">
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
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-white">
              <a href="/beranda" className="hover:text-amber-300 transition">Beranda</a>
              <a href="#" className="hover:text-amber-300 transition">Fasilitas</a>
              <a href="#" className="hover:text-amber-300 transition">Armada</a>
              <a href="#" className="hover:text-amber-300 transition">Agen</a>
              <a href="#" className="hover:text-amber-300 transition">Promosi</a>
              <a href="/" className="hover:text-amber-300 transition">Tentang Kami</a>
              <a href="#" className="hover:text-amber-300 transition">Member</a>
              <a
                href="/login"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full font-bold text-xs tracking-wider transition shadow-lg shadow-red-900/30 inline-block"
              >
                LOGIN / DAFTAR
              </a>
            </nav>

            {/* Mobile Menu Button */}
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
            <a href="/" className="block py-1.5">Tentang Kami</a>
            <a href="#" className="block py-1.5">Member</a>
            <a
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-red-600 text-white py-2 rounded-lg font-bold text-xs mt-2"
            >
              LOGIN / DAFTAR
            </a>
          </div>
        )}
      </header>

      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-red-950 via-slate-950 to-black relative overflow-hidden">
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none"></div>

        {isLoginModalOpen && (
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100/20 relative z-10 animate-in fade-in zoom-in duration-200">
            
            <div className="bg-neutral-900 px-6 py-4 flex items-center justify-between border-b border-neutral-800">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-600"></div>
                <span className="text-white font-extrabold text-sm tracking-wide">
                  {authTab === 'login' ? 'LOGIN MEMBER' : 'DAFTAR AKUN BARU'}
                </span>
              </div>
              <button 
                onClick={() => setIsLoginModalOpen(false)}
                className="text-neutral-400 hover:text-white p-1 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-linear-to-r from-red-700 to-red-900 px-6 py-5 text-white text-center">
              <div className="flex justify-center items-center space-x-1 font-black text-2xl tracking-wider mb-1">
                <span>JURAGAN</span>
                <span className="text-amber-400">99</span>
                <span className="text-xs font-bold tracking-[0.2em] ml-1 opacity-90">TRANS</span>
              </div>
              <p className="text-xs text-red-100 font-light">
                {authTab === 'login' 
                  ? 'Nikmati kemudahan pesan tiket bus premium & dapatkan poin reward!' 
                  : 'Bergabunglah bersama ribuan penumpang setia Juragan 99'}
              </p>
            </div>

            <div className="flex border-b border-slate-100 bg-slate-50">
              <button
                onClick={() => setAuthTab('login')}
                className={`flex-1 py-3 text-xs font-bold transition border-b-2 ${
                  authTab === 'login'
                    ? 'border-red-600 text-red-600 bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Masuk (Login)
              </button>
              <button
                onClick={() => setAuthTab('register')}
                className={`flex-1 py-3 text-xs font-bold transition border-b-2 ${
                  authTab === 'register'
                    ? 'border-red-600 text-red-600 bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Daftar Akun
              </button>
            </div>

            <div className="p-6 sm:p-8">
              
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {authTab === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {authTab === 'login' ? 'Email / Phone Number' : 'Alamat Email'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input 
                      type={authTab === 'login' ? 'text' : 'email'} 
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={authTab === 'login' ? 'admin@juragan99trans.com atau 0811...' : 'nama@email.com'}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                      required
                    />
                  </div>
                </div>

                {authTab === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      No. WhatsApp / Telepon
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="081234567890"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Password
                    </label>
                    {authTab === 'login' && (
                      <a href="#" className="text-[11px] font-semibold text-red-600 hover:underline">
                        Lupa Password?
                      </a>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl text-xs tracking-wider transition duration-150 shadow-lg shadow-red-600/30 flex items-center justify-center space-x-2 mt-2"
                >
                  <span>{authTab === 'login' ? 'LOGIN' : 'DAFTAR SEKARANG'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </form>

              <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-500">
                  {authTab === 'login' ? (
                    <>
                      Belum punya akun?{' '}
                      <button 
                        onClick={() => setAuthTab('register')}
                        className="font-bold text-red-600 hover:underline"
                      >
                        Daftar
                      </button>
                    </>
                  ) : (
                    <>
                      Sudah punya akun?{' '}
                      <button 
                        onClick={() => setAuthTab('login')}
                        className="font-bold text-red-600 hover:underline"
                      >
                        Login
                      </button>
                    </>
                  )}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-center space-x-1.5 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Data transaksi Anda terenkripsi aman 256-bit</span>
              </div>

            </div>

          </div>
        )}

      </div>

      <footer className="bg-neutral-950 text-neutral-500 py-6 text-center text-xs border-t border-neutral-900">
        <p>© 2026 PT Gilang Sembilan Sembilan. All rights reserved.</p>
      </footer>

    </div>
  );
}