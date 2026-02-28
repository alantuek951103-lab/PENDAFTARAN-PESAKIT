
import React from 'react';

export const CLINIC_NAME = "KLINIK KESIHATAN BANDAR TUN RAZAK";

export const ROLES_DISPLAY: Record<string, string> = {
  SUPERADMIN: "Superadmin",
  MO: "Pegawai Perubatan",
  PPP: "Penolong Pegawai Perubatan",
  NURSE: "Jururawat",
  PPK: "Pembantu Perawatan Kesihatan",
  ADMIN: "Pentadbir"
};

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Papan Utama', icon: 'dashboard' },
  { id: 'registration', label: 'Pendaftaran Pesakit', icon: 'person_add' },
  { id: 'triage', label: 'Saringan & Vital Sign', icon: 'stethoscope' },
  { id: 'doctor', label: 'Bilik Rawatan Doktor', icon: 'clinical_notes' },
  { id: 'attendance', label: 'Senarai Kedatangan', icon: 'list_alt' },
  { id: 'reports', label: 'Laporan Reten', icon: 'pie_chart' },
  { id: 'stickers', label: 'Cetak Semula Pelekat', icon: 'print' },
  { id: 'audit', label: 'Log Audit Sistem', icon: 'shield_person', adminOnly: true },
  { id: 'settings', label: 'Tetapan', icon: 'settings' }
];
