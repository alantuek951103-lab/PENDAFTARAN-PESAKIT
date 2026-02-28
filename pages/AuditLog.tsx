
import React from 'react';

const AuditLog: React.FC = () => {
  const activities = [
    { time: '24/05/2024 14:30', staff: 'Dr. Ahmad Faiz', role: 'MO', module: 'Bilik Doktor', action: 'Cetak MC', detail: 'MC ID: 88021', status: 'BERJAYA', ip: '192.168.1.105' },
    { time: '24/05/2024 14:15', staff: 'Siti Aminah', role: 'PPK', module: 'Pendaftaran', action: 'Pendaftaran Baru', detail: 'Patient ID: 102452', status: 'BERJAYA', ip: '192.168.1.22' },
    { time: '24/05/2024 13:58', staff: 'Unknown', role: 'UNAUTHORIZED', module: 'Sistem', action: 'Log Masuk', detail: 'Gagal: Kata laluan salah', status: 'GAGAL', ip: '10.22.45.189', critical: true },
    { time: '24/05/2024 13:45', staff: 'Lee Wei Kiat', role: 'PF', module: 'Farmasi', action: 'Dispensi Ubat', detail: 'Pesakit ID: 90211', status: 'BERJAYA', ip: '192.168.1.66' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-wrap justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Log Audit Sistem</h1>
          <p className="text-slate-500 mt-1">Pantau aktiviti kakitangan klinik secara masa nyata.</p>
        </div>
        <button className="px-4 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">download</span> Eksport CSV
        </button>
      </div>

      <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
            <span className="material-symbols-outlined">warning</span>
          </div>
          <div className="flex flex-col">
            <h4 className="text-sm font-black text-rose-900">Amaran Keselamatan Kritikal</h4>
            <p className="text-xs text-rose-700">Cubaan log masuk gagal berulang dari IP 10.22.45.189 dikesan.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-lg uppercase">Lihat Perincian</button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
                <th className="px-6 py-4">Cap Waktu</th>
                <th className="px-6 py-4">Kakitangan</th>
                <th className="px-6 py-4">Modul / Aktiviti</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activities.map((act, i) => (
                <tr key={i} className={`hover:bg-slate-50 transition-colors ${act.critical ? 'bg-rose-50/30' : ''}`}>
                  <td className="px-6 py-4 text-xs font-medium text-slate-500">{act.time}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold">{act.staff}</p>
                    <p className="text-[10px] text-primary font-bold">{act.role}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-slate-700">{act.module}</p>
                    <p className="text-[11px] text-slate-500 italic">{act.detail}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full ${act.status === 'BERJAYA' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {act.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[11px] font-mono text-slate-400">{act.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLog;
