
import React from 'react';

const AccessControl: React.FC = () => {
  const modules = [
    { name: 'Bilik Rawatan', desc: 'Akses kepada rekod pesakit & konsultasi' },
    { name: 'Saringan (Triage)', desc: 'Pemeriksaan tanda vital & klasifikasi kes' },
    { name: 'Pendaftaran', desc: 'Daftar pesakit baharu & sedia ada' },
    { name: 'Cetak Semula Pelekat', desc: 'Keizinan mencetak label ubat & pesakit' },
  ];

  const roles = ['SUPERADMIN', 'MO', 'PPP', 'NURSE', 'PPK', 'ADMIN'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-black tracking-tight">Tetapan Kawalan Akses</h1>
          <p className="text-slate-500 mt-1">Konfigurasi keizinan modul mengikut peranan pengguna bagi sistem pengurusan klinik.</p>
        </div>
        <button className="px-4 py-2.5 bg-primary/10 text-primary text-sm font-bold rounded-xl flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">history</span> Log Audit
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-primary/5 border-b border-slate-100">
                <th className="px-6 py-5 text-sm font-black w-[280px]">Modul / Jabatan</th>
                {roles.map(role => (
                  <th key={role} className="px-4 py-5 text-center text-[10px] font-black uppercase tracking-widest text-slate-500">{role}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {modules.map((mod, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold">{mod.name}</p>
                    <p className="text-xs text-slate-400 mt-1">{mod.desc}</p>
                  </td>
                  {roles.map(role => (
                    <td key={`${i}-${role}`} className="px-4 py-5 text-center">
                      <input 
                        type="checkbox" 
                        className="size-5 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                        defaultChecked={role === 'SUPERADMIN' || (mod.name.includes('Pendaftaran') && role === 'PPK')}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button className="px-8 py-3 font-bold text-slate-600 rounded-xl hover:bg-slate-100 transition-all">Batal</button>
        <button className="px-8 py-3 bg-primary text-white font-black rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all uppercase tracking-widest">Simpan Perubahan</button>
      </div>

      <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">Singkatan Peranan:</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-[10px] font-medium text-slate-500">
          <div><span className="font-black text-slate-800">MO:</span> Pegawai Perubatan</div>
          <div><span className="font-black text-slate-800">PPP:</span> Penolong Pegawai Perubatan</div>
          <div><span className="font-black text-slate-800">NURSE:</span> Jururawat</div>
          <div><span className="font-black text-slate-800">PPK:</span> Pembantu Perawatan Kesihatan</div>
          <div><span className="font-black text-slate-800">ADMIN:</span> Pentadbir Sistem</div>
          <div><span className="font-black text-slate-800">SA:</span> Superadmin Utama</div>
        </div>
      </div>
    </div>
  );
};

export default AccessControl;
