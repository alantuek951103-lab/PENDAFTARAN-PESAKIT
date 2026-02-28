
import React, { useState } from 'react';

const Registration: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Pendaftaran Pesakit</h1>
          <p className="text-slate-500 mt-1">Langkah {step}: {step === 1 ? 'Maklumat Peribadi' : step === 2 ? 'Kategori Perkhidmatan' : 'Pembayaran & Cetakan'}</p>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map(s => (
            <div 
              key={s} 
              className={`h-2 w-12 rounded-full transition-all duration-300 ${s <= step ? 'bg-primary' : 'bg-slate-200'}`}
            />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {step === 1 && (
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700">Nama Penuh (seperti dalam MyKad)</label>
                <input className="w-full rounded-xl border-slate-200 focus:ring-primary focus:border-primary px-4 py-3" placeholder="Masukkan nama penuh" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">No. MyKad / Passport</label>
                <input className="w-full rounded-xl border-slate-200 focus:ring-primary focus:border-primary px-4 py-3" placeholder="850101-14-XXXX" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Warganegara</label>
                <select className="w-full rounded-xl border-slate-200 focus:ring-primary focus:border-primary px-4 py-3">
                  <option>Warganegara</option>
                  <option>Bukan Warganegara</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Bangsa</label>
                <select className="w-full rounded-xl border-slate-200 focus:ring-primary focus:border-primary px-4 py-3">
                  <option>Melayu</option>
                  <option>Cina</option>
                  <option>India</option>
                  <option>Lain-lain</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Status Perkahwinan</label>
                <select className="w-full rounded-xl border-slate-200 focus:ring-primary focus:border-primary px-4 py-3">
                  <option>Bujang</option>
                  <option>Berkahwin</option>
                  <option>Duda / Janda</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700">Pilih Perkhidmatan Utama</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Klinik Am', 'Ibu & Anak', 'Klinik Pergigian', 'Farmasi', 'Prosedur', 'Kecemasan'].map((service, i) => (
                  <button 
                    key={i}
                    className={`p-4 border-2 rounded-2xl text-left transition-all ${i === 0 ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 hover:border-slate-200'}`}
                  >
                    <p className="font-bold text-sm">{service}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="p-8 space-y-8">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4">
              <span className="material-symbols-outlined text-primary mt-0.5">info</span>
              <div>
                <p className="text-sm font-bold text-blue-900">Kadar Bayaran Standard: RM 1.00</p>
                <p className="text-xs text-blue-700 mt-1">Caj pendaftaran pesakit luar dikenakan secara automatik bagi kategori dewasa warganegara.</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Nombor Resit (Manual/Sistem)</label>
              <input className="w-full rounded-xl border-slate-200 px-4 py-3 font-mono" placeholder="cth: R12345678" />
            </div>
          </div>
        )}

        <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            className={`px-6 py-2.5 font-bold rounded-xl transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-600 hover:bg-slate-200'}`}
          >
            Sebelumnya
          </button>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 font-bold text-red-600 hover:bg-red-50 rounded-xl">Batal</button>
            <button 
              onClick={() => step < 3 ? setStep(s => s + 1) : alert('Pendaftaran Berjaya! Menjana Sticker...')}
              className="px-8 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center gap-2"
            >
              {step === 3 ? 'Selesaikan Pendaftaran' : 'Seterusnya'}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
