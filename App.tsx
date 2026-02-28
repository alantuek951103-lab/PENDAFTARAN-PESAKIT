
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Triage from './pages/Triage';
import DoctorConsultation from './pages/DoctorConsultation';
import RetenReport from './pages/RetenReport';
import AuditLog from './pages/AuditLog';
import AccessControl from './pages/AccessControl';
import { User } from './types';

const App: React.FC = () => {
  const [currentUser] = useState<User>({
    id: '1',
    name: 'Dr. Sarah Ahmad',
    role: 'SUPERADMIN',
    designation: 'Pegawai Perubatan UD52',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqw-YaHLWZxYkO20jO7z0l4I0hzWqcVj4slt8wt4HgSIJXhgOFIveHhQ51ZP7_qnhj_9Ww5Dt2A3mElv_kuMpsjsZPeBOxwjF6ICXwMVINcPwpYfwiNSHeUIQUcBkdBv4MbvjQPa1hscYoW64UgFU6DiyLyAJ130JJxOHlVguihx6GsmuECEIegITGHBg6JqDQuJWqKslCTGVXex-JmesSy084jgF97mD8FHDsXxTS_gddKZHAf_act1a_DVy9E_CJPjO0PHeHa5A'
  });

  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Sidebar user={currentUser} />
        <div className="flex-1 flex flex-col min-w-0 bg-[#f6f7f8]">
          <Header user={currentUser} />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
            <div className="max-w-[1400px] mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/registration" element={<Registration />} />
                <Route path="/triage" element={<Triage />} />
                <Route path="/doctor" element={<DoctorConsultation />} />
                <Route path="/reports" element={<RetenReport />} />
                <Route path="/audit" element={<AuditLog />} />
                <Route path="/settings" element={<AccessControl />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
            <footer className="mt-12 py-8 border-t border-slate-200 text-center text-slate-400 text-xs">
              © 2024 KLINIK KESIHATAN BANDAR TUN RAZAK. Hak Cipta Terpelihara.
            </footer>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
