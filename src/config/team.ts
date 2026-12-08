export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  description: string;
}

export interface ContactLink {
  id: 'email' | 'instagram' | 'github';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'pricilla',
    initials: 'PA',
    name: 'Pricilla Andita Nesya',
    role: 'Project Manager',
    description: 'Mengatur jadwal kerja dan memastikan semua fitur selesai tepat waktu.',
  },
  {
    id: 'sahla',
    initials: 'SA',
    name: 'Sahla Aulia',
    role: 'UI/UX Designer',
    description: 'Merancang alur aplikasi dan tampilan layar.',
  },
  {
    id: 'raisa',
    initials: 'RF',
    name: 'Raisa Fahira',
    role: 'Front-end Developer',
    description: 'Membangun halaman dan komponen antarmuka.',
  },
  {
    id: 'gadis',
    initials: 'GD',
    name: 'Gadis Dwin Islami',
    role: 'Front-end Developer',
    description: 'Mengembangkan fitur kalender, konten, dan grafik laporan.',
  },
  {
    id: 'aisya',
    initials: 'AA',
    name: 'Aisya Aulia Hermawan',
    role: 'Content Writer',
    description: 'Menyusun teks landing page, caption contoh, dan panduan penggunaan.',
  },
  {
    id: 'moza',
    initials: 'MQ',
    name: 'Moza Qorisu',
    role: 'QA & Documentation',
    description: 'Menguji aplikasi dan menyusun dokumentasi proyek.',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'kontenly.team@gmail.com',
    href: 'mailto:kontenly.team@gmail.com',
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@kontenly.app',
    href: 'https://instagram.com/kontenly.app',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'https://github.com/kontenly-team/kontenly',
    href: 'https://github.com/kontenly-team/kontenly',
    external: true,
  },
];
