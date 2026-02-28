
import React from 'react';

const DoctorConsultation: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-primary p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="bg-white/20 p-4 rounded-2xl border border-white/30 text-center min-w-[80px]">
              <p className="text-[10px] font-black uppercase tracking-tighter">Giliran</p>
              <p className="text-2xl font-black">A101</p>
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight leading-none uppercase">Zulkifli Bin Hamzah</h2>
              <p className="text-sm opacity-80 mt-2 font-medium">850212-14-5543 • 39 Tahun (Lelaki) • Darah O+</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-right">
              <p className="text-[10px] uppercase font-bold opacity-70">Tekanan Darah</p>
              <p className="text-lg font-black">145/95 <span className="text-xs font-normal">mmHg</span></p>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-right">
              <p className="text-[10px] uppercase font-bold opacity-70">Gula (FBS)</p>
              <p className="text-lg font-black">7.2 <span className="text-xs font-normal">mmol/L</span></p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-slate-200">
          <div className="p-8 border-r border-slate-200 space-y-6 h-[600px] overflow-y-auto scrollbar-hide">
             <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary">edit_note</span>
                <h3 className="font-bold text-slate-800">Konsultasi Semasa (SOAP)</h3>
             </div>
             <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Subjektif (S)</label>
                  <textarea className="w-full rounded-xl border-slate-200 focus:ring-primary min-h-[120px] text-sm" placeholder="Aduan pesakit..." />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Objektif (O)</label>
                  <textarea className="w-full rounded-xl border-slate-200 focus:ring-primary min-h-[120px] text-sm" placeholder="Pemeriksaan fizikal..." />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Rancangan (P)</label>
                  <textarea className="w-full rounded-xl border-slate-200 focus:ring-primary min-h-[120px] text-sm" placeholder="Rawatan dan susulan..." />
                </div>
             </div>
          </div>

          <div className="p-8 bg-slate-50/50 space-y-8 h-[600px] overflow-y-auto scrollbar-hide">
            <div className="space-y-6">
               <div className="p-6 bg-orange-50 border-2 border-orange-300 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5"><span className="material-symbols-outlined text-6xl">emergency</span></div>
                  <h4 className="text-sm font-black text-orange-800 uppercase mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">bolt</span> Rawatan Segera (STAT)
                  </h4>
                  <div className="space-y-4 relative z-10">
                    <input className="w-full rounded-xl border-orange-200 h-10 text-sm" placeholder="cth: Tab. Aspirin 300mg STAT" />
                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex items-center gap-2 p-3 bg-white rounded-xl border border-orange-100 cursor-pointer">
                        <input type="checkbox" className="rounded text-orange-600 focus:ring-orange-400" />
                        <span className="text-[11px] font-bold">ECG 12-Lead</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-white rounded-xl border border-orange-100 cursor-pointer">
                        <input type="checkbox" className="rounded text-orange-600 focus:ring-orange-400" />
                        <span className="text-[11px] font-bold">O2 Mask</span>
                      </label>
                    </div>
                  </div>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h4 className="text-xs font-black text-slate-500 uppercase mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">medical_information</span> Diagnosis (ICD-10)
                  </h4>
                  <div className="relative">
                    <input className="w-full rounded-xl border-slate-200 pl-10 h-10 text-sm" placeholder="Cari kod ICD-10..." />
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-lg">search</span>
                  </div>
               </div>

               <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-2xl">
                  <h4 className="text-sm font-black text-blue-800 uppercase mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">assignment_turned_in</span> Pengurusan Sijil Sakit (MC)
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-blue-700 uppercase">Jumlah Hari</label>
                      <input type="number" className="w-full rounded-lg border-blue-200 h-10 text-sm" placeholder="0" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-blue-700 uppercase">Mula</label>
                      <input type="date" className="w-full rounded-lg border-blue-200 h-10 text-sm" />
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white flex justify-between items-center shadow-2xl">
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-red-50 text-red-700 rounded-xl text-xs font-black uppercase hover:bg-red-100 transition-colors">Rujuk Hospital</button>
            <button className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl text-xs font-black uppercase hover:bg-slate-200 transition-colors">Makmal</button>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-xl text-sm font-black uppercase hover:bg-primary/5">Simpan Draf</button>
            <button className="px-12 py-3 bg-primary text-white rounded-xl text-sm font-black shadow-xl shadow-primary/30 hover:bg-blue-600 uppercase tracking-widest">Selesai Konsultasi</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorConsultation;
