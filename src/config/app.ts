export const APP_URL = '#';

export const NAV_LINKS = [
  { label: 'Masalah', href: '#masalah' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Tim', href: '#tim' },
] as const;

export const PROBLEMS = [
  'Jadwal unggah tidak teratur dan berisiko terlewat.',
  'Ide, caption, dan konsep konten tersebar di Excel, grup WhatsApp, dan catatan pribadi.',
  'Sulit memantau status konten dari rencana sampai terbit.',
  'Data views, likes, komentar, dan share tidak terdokumentasi dengan baik.',
] as const;

export const AUDIENCE_ROLES = [
  'Social Media Officer',
  'Content Creator',
  'Admin Media Sosial',
  'Tim Humas dan Komunikasi Digital',
  'Tim Media Sosial Organisasi atau UMKM',
] as const;

export const CORE_FEATURES = [
  {
    id: 'calendar',
    title: 'Content Calendar',
    description: 'Susun jadwal unggah berdasarkan tanggal, waktu, dan platform.',
  },
  {
    id: 'management',
    title: 'Content Management',
    description: 'Simpan ide dan caption, lalu atur status To Do, In Progress, dan Published.',
  },
  {
    id: 'report',
    title: 'Performance Report',
    description: 'Catat views, likes, komentar, dan share, lalu lihat perkembangannya dalam grafik.',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Rencanakan',
    description: 'Tulis ide konten dan tentukan jadwal unggahnya.',
    accent: 'sage' as const,
  },
  {
    step: '02',
    title: 'Publikasikan',
    description: 'Ikuti jadwal dan ubah status konten sampai Published.',
    accent: 'yellow' as const,
  },
  {
    step: '03',
    title: 'Evaluasi',
    description: 'Input data performa dan lihat laporannya.',
    accent: 'white' as const,
  },
] as const;
