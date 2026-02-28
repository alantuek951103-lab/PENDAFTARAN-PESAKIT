
export type Role = 'SUPERADMIN' | 'MO' | 'PPP' | 'NURSE' | 'PPK' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  role: Role;
  designation: string;
  avatar: string;
}

export interface Patient {
  id: string;
  name: string;
  ic: string;
  age: number;
  gender: 'Lelaki' | 'Perempuan';
  ethnicity: string;
  category: string;
  status: 'Menunggu' | 'Dalam Rawatan' | 'Selesai' | 'Batal';
  queueNumber: string;
  serviceType: string;
  registrationTime: string;
}

export interface VitalSigns {
  bp_sys: number;
  bp_dia: number;
  pulse: number;
  temp: number;
  spo2: number;
  bmi: number;
  painScore: number;
}
