
import React from 'react';

const Triage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="lg:col-span-8 space-y-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">monitor_heart</span>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Saringan & Tanda Vital</h2>
              <p className="text-sm text-slate-500">Masukkan maklumat klinikal awal pesakit.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Tekanan Darah (Sys/Dia)', unit: 'mmHg', placeholder: '120/80' },
              { label: 'Kadar Nadi', unit: 'bpm', placeholder: '80' },
              { label: 'Suhu Badan', unit: '°C', placeholder: '36.5' },
              { label: 'Tinggi', unit: 'cm', placeholder: '170' },
              { label: 'Berat Badan', unit: 'kg', placeholder: '70' },
              { label: 'SpO2', unit: '%', placeholder: '98' },
            ].map((v, i) => (
              <div key={i} className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{v.label}</label>
                <div className="relative">
                  <input className="w-full rounded-xl border-slate-200 focus:ring-primary pr-12 h-12" placeholder={v.placeholder} />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 uppercase">{v.unit}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">Tahap Kesakitan (Pain Score)</label>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(score => (
                <button 
                  key={score}
                  className={`flex-1 h-12 rounded-lg flex items-center justify-center font-bold text-sm transition-all hover:scale-105 ${
                    score === 0 ? 'bg-green-500 text-white' : 
                    score < 4 ? 'bg-yellow-400 text-white' : 
                    score < 7 ? 'bg-orange-500 text-white' : 'bg-red-600 text-white'
                  } ${score === 5 ? 'ring-4 ring-offset-2 ring-orange-500/30' : 'opacity-60'}`}
                >
                  {score}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase">
              <span>Tiada Sakit</span>
              <span>Sakit Sederhana</span>
              <span>Ekstrem</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
          <h3 className="font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">directions_run</span>
            Penetapan Hala Tuju
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Pilih Bilik Rawatan</label>
              <select className="w-full rounded-xl border-slate-200 h-12">
                <option>Bilik 1 - Dr. Siti</option>
                <option>Bilik 2 - Dr. Ahmad</option>
                <option>Bilik 3 - MA Rosli</option>
                <option>Bilik Prosedur</option>
              </select>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl space-y-2">
              <p className="text-xs font-bold text-slate-500 uppercase">Beban Kerja Semasa</p>
              <div className="flex justify-between text-xs">
                <span>Bilik 1</span>
                <span className="font-bold text-emerald-600">2 Menunggu</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Bilik 2</span>
                <span className="font-bold text-orange-600">5 Menunggu</span>
              </div>
            </div>
          </div>
          <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all uppercase tracking-widest mt-4">
            Selesaikan Saringan & Hantar
          </button>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Sedang Disaring</p>
          <div className="flex items-center gap-4 mb-6">
            <div className="size-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center font-black text-xl">1024</div>
            <div>
              <h4 className="font-bold text-lg leading-tight uppercase">Ahmad Bin Mustafa</h4>
              <p className="text-xs text-slate-400 mt-1">850101-14-5543</p>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-emerald-400 uppercase">Status: Zon Hijau</span>
            <span className="text-xs text-slate-500">Tiba: 10:45 AM</span>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 p-6 rounded-2xl space-y-4 animate-pulse">
          <div className="flex items-center gap-3 text-red-600">
            <span className="material-symbols-outlined font-black">emergency</span>
            <h4 className="font-black text-sm uppercase">Kecemasan (ETD)</h4>
          </div>
          <p className="text-xs text-red-800 leading-relaxed font-medium">
            Pesakit No. 1025 baru didaftarkan dengan aduan sesak nafas. Berikan keutamaan segera jika perlu.
          </p>
          <button className="w-full py-2 bg-red-600 text-white text-xs font-black rounded-lg uppercase">Lihat Butiran</button>
        </div>
      </div>
    </div>
  );
};

export default Triage;
