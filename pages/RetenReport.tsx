
import React from 'react';

const RetenReport: React.FC = () => {
  const dataRows = [
    { eth: 'Melayu', m09: 145, f09: 132, m10: 210, f10: 198, m20: 450, f20: 512, m60: 120, f60: 145, total: 1912 },
    { eth: 'Cina', m09: 45, f09: 38, m10: 65, f10: 72, m20: 180, f20: 195, m60: 98, f60: 110, total: 803 },
    { eth: 'India', m09: 32, f09: 28, m10: 45, f10: 50, m20: 120, f20: 135, m60: 56, f60: 62, total: 528 },
    { eth: 'Lain-lain', m09: 5, f09: 4, m10: 8, f10: 6, m20: 25, f20: 30, m60: 5, f60: 8, total: 91 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-wrap justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Laporan Reten Bulanan</h1>
          <p className="text-slate-500 mt-1">Laporan kedatangan pesakit luar mengikut format KKM (PER-PL 201).</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2.5 bg-primary text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">print</span> Cetak Reten
          </button>
          <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">download</span> Excel
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1 space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Bulan</label>
            <select className="w-full rounded-xl border-slate-200 h-12">
              <option>Januari</option><option>Februari</option><option>Mac</option>
              <option selected>Oktober</option>
            </select>
          </div>
          <div className="md:col-span-1 space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Tahun</label>
            <select className="w-full rounded-xl border-slate-200 h-12">
              <option selected>2023</option><option>2024</option>
            </select>
          </div>
          <div className="md:col-span-1">
            <button className="w-full h-12 bg-slate-900 text-white font-bold rounded-xl hover:opacity-90">Kemaskini</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 text-center bg-slate-50/50 border-b border-slate-100">
          <h2 className="text-xl font-black uppercase tracking-tight">Laporan Kedatangan Pesakit Luar Mengikut Umur & Ethnik</h2>
          <p className="text-slate-500 mt-2 font-medium">Klinik Kesihatan Bandar Tun Razak • Oktober 2023</p>
        </div>
        <div className="overflow-x-auto p-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 text-[10px] font-black uppercase tracking-wider text-slate-600">
                <th rowSpan={2} className="p-4 text-left border border-slate-200 min-w-[200px]">Ethnik</th>
                <th colSpan={2} className="p-2 border border-slate-200">0 - 9 Tahun</th>
                <th colSpan={2} className="p-2 border border-slate-200">10 - 19 Tahun</th>
                <th colSpan={2} className="p-2 border border-slate-200">20 - 59 Tahun</th>
                <th colSpan={2} className="p-2 border border-slate-200">60+ Tahun</th>
                <th rowSpan={2} className="p-2 border border-slate-200">Jumlah</th>
              </tr>
              <tr className="bg-slate-50 text-[9px] font-black uppercase text-slate-400">
                <th className="p-2 border border-slate-200">L</th><th className="p-2 border border-slate-200">P</th>
                <th className="p-2 border border-slate-200">L</th><th className="p-2 border border-slate-200">P</th>
                <th className="p-2 border border-slate-200">L</th><th className="p-2 border border-slate-200">P</th>
                <th className="p-2 border border-slate-200">L</th><th className="p-2 border border-slate-200">P</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-slate-700">
              {dataRows.map((row, i) => (
                <tr key={i} className="hover:bg-blue-50 transition-colors">
                  <td className="p-3 border border-slate-200 font-bold">{row.eth}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.m09}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.f09}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.m10}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.f10}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.m20}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.f20}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.m60}</td>
                  <td className="p-3 border border-slate-200 text-center">{row.f60}</td>
                  <td className="p-3 border border-slate-200 text-center font-black text-primary">{row.total}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-primary/5 font-black text-primary uppercase">
                <td className="p-4 border border-slate-200">Jumlah Keseluruhan</td>
                <td colSpan={8} className="p-4 border border-slate-200"></td>
                <td className="p-4 border border-slate-200 text-center text-lg">2,836</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RetenReport;
