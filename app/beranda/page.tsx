'use client';

import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Calendar,
  Repeat,
  Search,
  Menu,
  X,
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('beli'); 
  

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [returnDate, setReturnDate] = useState('');


  const popularRoutes = [
    "Malang - Jakarta",
    "Malang - Denpasar",
    "Malang - Bogor",
    "Malang - Bandung",
    "Malang - Yogyakarta",
    "Surabaya - Jakarta",
    "Surabaya - Denpasar",
    "Yogyakarta - Jakarta",
    "Yogyakarta - Bogor"
  ];

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Mencari tiket dari ${origin || 'Kota Asal'} ke ${destination || 'Kota Tujuan'} untuk tanggal ${departureDate || 'hari ini'}`);
  };

  return (
    <div className="min-h-screen bg-neutral-900 font-sans selection:bg-red-600 selection:text-white flex flex-col">

      <div className="bg-white text-[11px] text-slate-700 py-1 border-b border-slate-200 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center space-x-6">
          <div className="flex items-center space-x-1">
            <span>Email Adress:</span>
            <strong className="text-slate-900 font-bold">admin@juragan99trans.com</strong>
          </div>
          <div className="flex items-center space-x-1">
            <span>Customer Service:</span>
            <strong className="text-slate-900 font-bold">0811-3335-7799</strong>
          </div>
        </div>
      </div>


      <header className="sticky top-0 z-50 bg-linear-to-r from-neutral-950 via-neutral-900 to-red-700 shadow-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
     
            <div className="flex items-center space-x-2 cursor-pointer">
              <div className="flex items-center">
                <div className="font-black text-red-600 italic text-3xl leading-none tracking-tighter mr-1 transform -skew-x-12 select-none">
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


            <nav className="hidden lg:flex items-center space-x-5 text-sm font-semibold text-white">
              <a href="/beranda" className="hover:text-amber-300 transition-colors py-1">Beranda</a>
              <a href="#" className="hover:text-amber-300 transition-colors py-1">Fasilitas</a>
              <a href="#" className="hover:text-amber-300 transition-colors py-1">Armada</a>
              <a href="#" className="hover:text-amber-300 transition-colors py-1">Agen</a>
              <a href="#" className="hover:text-amber-300 transition-colors py-1">Promosi</a>
              <a href="/" className="hover:text-amber-300 transition-colors py-1">Tentang Kami</a>
              <a href="#" className="hover:text-amber-300 transition-colors py-1">Member</a>
              <a href="/login" className="hover:text-amber-300 transition-colors py-1">Login</a>
            </nav>

 
            <div className="lg:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white p-2 rounded-lg hover:bg-white/10 transition"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

   
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-neutral-950 text-white px-4 pt-3 pb-5 space-y-2 text-sm border-t border-neutral-800">
            <a href="/beranda" className="block py-2 border-b border-neutral-800 font-medium">Beranda</a>
            <a href="#" className="block py-2 border-b border-neutral-800 font-medium">Fasilitas</a>
            <a href="#" className="block py-2 border-b border-neutral-800 font-medium">Armada</a>
            <a href="#" className="block py-2 border-b border-neutral-800 font-medium">Agen</a>
            <a href="#" className="block py-2 border-b border-neutral-800 font-medium">Promosi</a>
            <a href="/" className="block py-2 border-b border-neutral-800 font-medium">Tentang Kami</a>
            <a href="#" className="block py-2 border-b border-neutral-800 font-medium">Member</a>
            <a href="/login" className="block py-2 font-bold text-red-500">Login</a>
          </div>
        )}
      </header>

    
      <section className="relative flex-1 min-h-[calc(100vh-100px)] flex items-center justify-center py-10 px-4 overflow-hidden bg-black">
        
 
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 transform scale-105"
          style={{
            backgroundImage: `url('/beranda j99.jpeg')`,
            filter: 'brightness(0.65) contrast(1.15)'
          }}
        ></div>

        <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-neutral-950/80"></div>
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-black/80"></div>

        <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
          
          <div className="lg:col-span-7 text-white space-y-4 px-2 sm:px-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mb-4">
              Rute Populer
            </h2>

            <div className="space-y-2 text-slate-100 font-bold text-base sm:text-lg md:text-xl drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">
              {popularRoutes.map((route, idx) => (
                <div key={idx} className="hover:text-red-400 transition-colors cursor-pointer flex items-center">
                  <span>{route}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-100">
              
              <div className="bg-neutral-900 text-white py-3 text-center">
                <h3 className="text-sm sm:text-base font-bold tracking-wide">
                  TIKET BUS
                </h3>
              </div>

              <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-100 text-[11px] sm:text-xs font-semibold">
                <button 
                  onClick={() => setActiveTab('beli')}
                  className={`py-3 text-center transition ${
                    activeTab === 'beli' 
                      ? 'bg-white text-slate-900 font-bold border-b-2 border-red-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Tiket
                </button>
                <button 
                  onClick={() => setActiveTab('cek')}
                  className={`py-3 text-center transition ${
                    activeTab === 'cek' 
                      ? 'bg-white text-slate-900 font-bold border-b-2 border-red-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Status
                </button>
                <button 
                  onClick={() => setActiveTab('pariwisata')}
                  className={`py-3 text-center transition ${
                    activeTab === 'pariwisata' 
                      ? 'bg-white text-slate-900 font-bold border-b-2 border-red-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Wisata
                </button>
                <button 
                  onClick={() => setActiveTab('paket')}
                  className={`py-3 text-center transition ${
                    activeTab === 'paket' 
                      ? 'bg-white text-slate-900 font-bold border-b-2 border-red-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Paket
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-white space-y-4 text-xs sm:text-sm">
                
                {activeTab === 'beli' && (
                  <form onSubmit={handleSearch} className="space-y-4">
                    
                    <div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-1">
                        <div className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                        <label className="font-semibold text-slate-700 text-xs">Dari</label>
                      </div>
                      <select 
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        className="w-full bg-white border-b-2 border-slate-300 py-1.5 px-1 text-slate-700 font-medium focus:outline-none focus:border-red-600 transition"
                      >
                        <option value="">Pilih kota asal</option>
                        <option value="Malang">Malang</option>
                        <option value="Surabaya">Surabaya</option>
                        <option value="Yogyakarta">Yogyakarta</option>
                        <option value="Bandung">Bandung</option>
                        <option value="Jakarta">Jakarta</option>
                        <option value="Denpasar">Denpasar</option>
                        <option value="Bogor">Bogor</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-1">
                        <div className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                        <label className="font-semibold text-slate-700 text-xs">Ke</label>
                      </div>
                      <select 
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full bg-white border-b-2 border-slate-300 py-1.5 px-1 text-slate-700 font-medium focus:outline-none focus:border-red-600 transition"
                      >
                        <option value="">Pilih kota tujuan</option>
                        <option value="Jakarta">Jakarta</option>
                        <option value="Denpasar">Denpasar</option>
                        <option value="Bogor">Bogor</option>
                        <option value="Bandung">Bandung</option>
                        <option value="Yogyakarta">Yogyakarta</option>
                        <option value="Malang">Malang</option>
                        <option value="Surabaya">Surabaya</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 text-slate-600 mb-1">
                        <div className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
                          <Calendar className="w-3.5 h-3.5" />
                        </div>
                        <label className="font-semibold text-slate-700 text-xs">Tanggal Pergi</label>
                      </div>
                      <input 
                        type="date" 
                        value={departureDate}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        placeholder="yyyy-mm-dd"
                        className="w-full bg-white border-b-2 border-slate-300 py-1.5 px-1 text-slate-700 font-medium focus:outline-none focus:border-red-600 transition"
                      />
                    </div>

  
                    <div className="pt-2 flex items-center justify-between border-b border-slate-200 pb-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
                          <Repeat className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-xs">Pulang-Pergi</p>
                        </div>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => setIsRoundTrip(!isRoundTrip)}
                        className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                          isRoundTrip ? 'bg-red-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                            isRoundTrip ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        ></div>
                      </button>
                    </div>

                    {isRoundTrip && (
                      <div className="animate-in fade-in duration-200">
                        <div className="flex items-center space-x-2 text-slate-600 mb-1">
                          <div className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
                            <Calendar className="w-3.5 h-3.5" />
                          </div>
                          <label className="font-semibold text-slate-700 text-xs">Tanggal Pulang</label>
                        </div>
                        <input 
                          type="date" 
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full bg-white border-b-2 border-slate-300 py-1.5 px-1 text-slate-700 font-medium focus:outline-none focus:border-red-600 transition"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg text-sm tracking-wide transition duration-150 shadow-md hover:shadow-lg mt-2 flex items-center justify-center space-x-2"
                    >
                      <Search className="w-4 h-4" />
                      <span>Cari Tiket</span>
                    </button>

                  </form>
                )}

                {activeTab === 'cek' && (
                  <div className="space-y-4 py-4 text-center text-slate-600">
                    <p className="text-xs">Masukkan Kode Booking / Nomor Tiket Anda:</p>
                    <input 
                      type="text" 
                      placeholder="Contoh: J99-2026-8899"
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs text-center uppercase font-mono font-bold"
                    />
                    <button className="w-full bg-red-600 text-white font-bold py-2.5 rounded-lg text-xs">
                      Cek Status Tiket
                    </button>
                  </div>
                )}

                {activeTab === 'pariwisata' && (
                  <div className="space-y-3 py-2 text-slate-600 text-center">
                    <p className="text-xs font-medium">Sewa Bus Pariwisata Premium & Luxury Juragan 99 Trans</p>
                    <button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-2.5 rounded-lg text-xs">
                      Hubungi Tim Pariwisata
                    </button>
                  </div>
                )}

                {activeTab === 'paket' && (
                  <div className="space-y-3 py-2 text-slate-600 text-center">
                    <p className="text-xs font-medium">Lacak Resi Pengiriman Paket Kargo & Dokumen Express</p>
                    <input 
                      type="text" 
                      placeholder="Masukkan Nomor Resi / AWB"
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs text-center font-mono"
                    />
                    <button className="w-full bg-red-600 text-white font-bold py-2.5 rounded-lg text-xs">
                      Lacak Paket
                    </button>
                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

        <div className="relative z-10 text-center mt-6 opacity-90 hover:opacity-100 transition-opacity">
          <div className="inline-flex items-center space-x-2 bg-black/60 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
            <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center font-black text-white text-xs shadow-inner">
              99
            </div>
            <span className="text-white font-black tracking-widest text-sm">
              JURAGAN <span className="text-red-500">99</span> TRANS
            </span>
          </div>
        </div>

      </section>

      <footer className="bg-neutral-950 text-neutral-500 py-4 text-center text-xs border-t border-neutral-900">
        <p>© 2026 PT Gilang Sembilan Sembilan. All rights reserved.</p>
      </footer>

    </div>
  );
}