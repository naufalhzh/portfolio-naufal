export interface Experience {
  company: string
  position: string
  location: string
  startDate: string
  endDate: string | null
  isCurrent: boolean
  description: string
}

export interface Project {
  name: string
  role: string
  url: string
  startDate: string
  endDate: string
  description: string
  tags: string[]
}

export interface Education {
  institution: string
  degree: string
  field: string
  gpa: string
  startYear: number
  endYear: number
  description: string
}

export interface Certification {
  name: string
  institution: string
  url: string
}

export interface Skill {
  name: string
  level: 'EXPERT' | 'ADVANCED' | 'INTERMEDIATE'
}

export interface SocialLink {
  label: string
  url: string
  type: 'linkedin' | 'instagram' | 'email'
}

export interface Portfolio {
  name: string
  title: string
  photoUrl: string
  location: string
  about: string
  noticePeriod: string
  isWillingRelocate: boolean
  experience: Experience[]
  projects: Project[]
  skills: Skill[]
  education: Education[]
  certifications: Certification[]
  organization: {
    name: string
    role: string
    year: string
    description: string
  }
  socials: SocialLink[]
}

export const portfolio: Portfolio = {
  name: 'Muhammad Naufal Hafizh',
  title: 'Mobile Application Developer',
  photoUrl: '/photo.png', // simpan foto asli kamu di public/photo.png
  location: 'Bekasi, Jawa Barat, Indonesia',
  noticePeriod: 'Segera',
  isWillingRelocate: true,
  about:
    'Mobile Application Developer berpengalaman yang berspesialisasi dalam pengembangan aplikasi mobile menggunakan Flutter, dengan keahlian tambahan di pengembangan web. Saat ini berkarier di TransTRACK, membangun aplikasi yang andal, efisien, dan ramah pengguna dengan manajemen state BLoC serta prinsip Clean Architecture.\n\nSaya telah memimpin berbagai inisiatif proyek, mementori intern, serta merilis sistem krusial seperti Order Planning, RegisT Technician, dan Web RegisT yang berdampak langsung pada efisiensi operasional perusahaan. Memegang gelar A.Md. Rekayasa Perangkat Lunak (Cumlaude, IPK 3.55) dari Universitas Telkom dan S.Kom. Sistem Informasi (IPK 3.62) dari BINUS University Online Learning.',
  experience: [
    {
      company: 'PT. Indo Trans Teknologi (TransTRACK.ID)',
      position: 'Mobile Application Developer (Full Time - Staff)',
      location: 'Kota Bandung',
      startDate: 'Agu 2023',
      endDate: null,
      isCurrent: true,
      description:
        'Mengembangkan dan memelihara aplikasi mobile dengan Flutter menggunakan BLoC dan Clean Architecture. Merilis aplikasi penting seperti Order Planning dan RegisT Technician. Membangun Aplikasi RegisT Web untuk optimalisasi internal yang menghubungkan seluruh divisi dengan data real-time. Memimpin inisiatif proyek dan mentoring intern.',
    },
    {
      company: 'PT. Indo Trans Teknologi (TransTRACK.ID)',
      position: 'Mobile Application Developer (Internship)',
      location: 'Kota Bandung',
      startDate: 'Jul 2022',
      endDate: 'Jul 2023',
      isCurrent: false,
      description:
        'Membantu pengembangan aplikasi mobile, menerapkan desain UI, mengatasi masalah frontend, dan membangun komponen aplikasi.',
    },
    {
      company: 'Telkom Digital Amoeba',
      position: 'UX Researcher (Internship)',
      location: 'Online',
      startDate: 'Jun 2022',
      endDate: 'Jul 2022',
      isCurrent: false,
      description:
        'Fokus pada riset pengguna (UX research), termasuk user interviews, usability testing, dan memberikan rekomendasi untuk peningkatan produk.',
    },
  ],
  projects: [
    {
      name: 'RegisT Technician Mobile Application',
      role: 'Mobile Application Developer',
      url: 'https://play.google.com/store/apps/details?id=id.transtrack.regist.android&hl=id',
      startDate: 'Jun 2024',
      endDate: 'Sekarang',
      description:
        'Aplikasi mobile RegisT Teknisi berbasis Flutter dengan Clean Architecture dan BLoC. Dirancang untuk tim lapangan dalam manajemen pemasangan perangkat dan pemeliharaan rutin — dari penjadwalan hingga pelaporan.',
      tags: ['Flutter', 'BLoC', 'Clean Architecture', 'Android'],
    },
    {
      name: 'Order Planning Mobile Application',
      role: 'Mobile Application Developer',
      url: 'https://play.google.com/store/apps/details?id=id.transtrack.orplan.android&hl=id',
      startDate: 'Des 2023',
      endDate: 'Sekarang',
      description:
        'Solusi lengkap untuk manajemen jadwal, routing, dan monitoring perjalanan proses pengiriman pesanan dalam satu dashboard yang mudah digunakan.',
      tags: ['Flutter', 'Mobile', 'Logistics'],
    },
    {
      name: 'Aplikasi Berbasis Web RegisT',
      role: 'Mobile Application Developer',
      url: 'https://regist.transtrack.id/',
      startDate: 'Agu 2023',
      endDate: 'Sekarang',
      description:
        'Proyek optimalisasi internal berskala besar yang menghubungkan seluruh divisi perusahaan. Menyajikan data akurat secara real-time untuk efisiensi kerja dan pengambilan keputusan strategis.',
      tags: ['Flutter', 'Web', 'Real-time', 'Internal Tools'],
    },
  ],
  skills: [
    { name: 'Flutter', level: 'EXPERT' },
    { name: 'Dart', level: 'EXPERT' },
    { name: 'Clean Architecture', level: 'EXPERT' },
    { name: 'Mobile Development', level: 'EXPERT' },
    { name: 'BLoC State Management', level: 'EXPERT' },
    { name: 'Project Management', level: 'EXPERT' },
    { name: 'Stakeholder Communication', level: 'EXPERT' },
    { name: 'Agile Methodologies', level: 'ADVANCED' },
    { name: 'Project Planning', level: 'ADVANCED' },
    { name: 'UX Research', level: 'INTERMEDIATE' },
  ],
  education: [
    {
      institution: 'Binus Online Learning',
      degree: 'S1',
      field: 'Sistem Informasi',
      gpa: '3.62',
      startYear: 2023,
      endYear: 2026,
      description:
        'Fokus pada proses bisnis, manajemen proyek, dan optimalisasi sistem TI. Memperoleh keterampilan kepemimpinan tim, perencanaan proyek, dan pengambilan keputusan strategis.',
    },
    {
      institution: 'Universitas Telkom',
      degree: 'D3',
      field: 'Rekayasa Perangkat Lunak Aplikasi',
      gpa: '3.55',
      startYear: 2020,
      endYear: 2023,
      description:
        'Lulus Cumlaude dengan IPK 3.55. Gelar Ahli Madya di bidang Rekayasa Perangkat Lunak dari Universitas Telkom, Bandung.',
    },
  ],
  certifications: [
    {
      name: 'Belajar Membuat Aplikasi Flutter untuk Pemula',
      institution: 'Dicoding Indonesia',
      url: 'https://www.dicoding.com/certificates/81P2312Y8XOY',
    },
    {
      name: 'Memulai Pemrograman dengan Dart',
      institution: 'Dicoding Indonesia',
      url: 'https://www.dicoding.com/certificates/81P2G0K0JPOY',
    },
  ],
  organization: {
    name: 'Stay for Changes (SFC) x Rumah Singgah Al Fatih',
    role: 'Member',
    year: '2025',
    description:
      'Berpartisipasi dalam proyek sosial di Rumah Singgah Al Fatih, Bandung — berkolaborasi menyusun dan mengeksekusi inisiatif kepedulian sesama serta program pendampingan komunitas.',
  },
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/naufalhzh/',
      type: 'linkedin',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/naufalhzh/',
      type: 'instagram',
    },
    {
      label: 'Email',
      url: 'mailto:naufalhzh@gmail.com',
      type: 'email',
    },
  ],
}
