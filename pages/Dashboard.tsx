
import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Papan Utama</h1>
        <p className="text-slate-500 mt-1">Ringkasan statistik harian Klinik Kesihatan Bandar Tun Razak.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Jumlah Kehadiran', value: '142', trend: '+5%', color: 'primary', icon: 'groups' },
          { label: 'Pendaftaran Baru', value: '24', trend: '+2%', color: 'blue', icon: 'person_add' },
          { label: 'Menunggu Rawatan', value: '38', trend: 'Tinggi', color: 'orange', icon: 'hourglass_empty' },
          { label: 'Purata Masa Saringan', value: '12m', trend: 'Normal', color: 'emerald', icon: 'speed' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 bg-primary/10 rounded-xl text-primary`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stat.trend.includes('+') ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">Pecahan Bangsa</h3>
            <button className="text-primary text-sm font-bold hover:underline">Lihat Lanjut</button>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative size-48 rounded-full flex items-center justify-center bg-slate-50" style={{ background: 'conic-gradient(#137fec 0% 65%, #10b981 65% 85%, #f59e0b 85% 95%, #64748b 95% 100%)' }}>
              <div className="size-32 rounded-full bg-white flex flex-col items-center justify-center">
                <span className="text-3xl font-black">142</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jumlah</span>
              </div>
            </div>
            <div className="flex-1 space-y-4 w-full">
              {[
                { name: 'Melayu', pct: 65, color: 'bg-primary' },
                { name: 'Cina', pct: 20, color: 'bg-emerald-500' },
                { name: 'India', pct: 10, color: 'bg-orange-500' },
                { name: 'Lain-lain', pct: 5, color: 'bg-slate-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`size-3 rounded-full ${item.color}`} />
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold mb-8">Taburan Kategori Umur</h3>
          <div className="flex-1 space-y-6">
            {[
              { label: 'Kanak-kanak (0-12)', val: 24, max: 142, color: 'bg-indigo-400' },
              { label: 'Remaja (13-19)', val: 18, max: 142, color: 'bg-blue-400' },
              { label: 'Dewasa (20-59)', val: 68, max: 142, color: 'bg-primary' },
              { label: 'Warga Emas (60+)', val: 32, max: 142, color: 'bg-orange-400' },
            ].map((bar, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                  <span>{bar.label}</span>
                  <span>{bar.val} Pesakit</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${bar.color} rounded-full transition-all duration-1000`} 
                    style={{ width: `${(bar.val / bar.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
