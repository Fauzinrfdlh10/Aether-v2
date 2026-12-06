/**
 * Semua teks dan data website berasal dari file ini.
 * Isi asli: Mochammad Fauzi Nur Fadilah (Uzeyy), mahasiswa,
 * Full Stack Developer & Web Designer, Indonesia, 2+ tahun pengalaman.
 *
 * Proyek, pengalaman kerja, organisasi, sertifikat, penghargaan, dan galeri
 * sengaja dikosongkan karena datanya belum ada. Jangan mengarang data:
 * isi array di bawah, dan section + menu navbar akan muncul otomatis.
 * Kontak berisi data asli pemilik website; link luar dibuka di tab baru.
 */

export interface NavItem {
  label: string
  id: string
}

export interface Stat {
  value: string
  label: string
}

export interface Service {
  icon: string
  title: string
  description: string
}

export interface PhilosophyItem {
  title: string
  description: string
}

export interface Project {
  title: string
  tech: string[]
  /** Kosongkan jika belum ada link. Komponen merender versi non-link. */
  link: string
  /** Nama file di public/images/projects. Kosongkan untuk placeholder. */
  image: string
}

export interface LeadershipItem {
  icon: string
  title: string
  organizer: string
  description: string
}

export interface Award {
  title: string
  giver: string
  description: string
}

export interface Skill {
  name: string
}

export interface TimelineItem {
  title: string
  place: string
  period: string
  description: string
}

export interface CommunityItem {
  icon: string
  title: string
  period: string
  description: string
}

export interface GalleryItem {
  /** Nama file di public/images/gallery. Kosongkan untuk placeholder. */
  image: string
  title: string
  subtitle: string
}

export interface ContactLink {
  icon: string
  label: string
  value: string
  /** Kosongkan jika belum ada. Komponen merender versi non-link. */
  href: string
}

// navItems dibentuk di akhir file agar section kosong ikut tersaring.

export const profile = {
  fullName: 'Mochammad Fauzi Nur Fadilah',
  /** Navbar kiri: "Fauzi · Mahasiswa" */
  shortName: 'Fauzi',
  /** Kartu ID */
  nickname: 'Uzeyy',
  profession: 'Mahasiswa',
  /** Kata pertama nama, tampil kecil di atas nama besar */
  heroFirstName: 'Mochammad',
  /** Nama besar dua baris di hero */
  heroNameLines: ['Fauzi', 'Nur Fadilah'],
  roles: ['Full Stack Developer', 'Web Designer'],
  about:
    'Saya mahasiswa yang juga bekerja sebagai Full Stack Developer dan Web Designer dengan pengalaman lebih dari dua tahun. Saya membangun website dan aplikasi web dari rancangan antarmuka hingga basis data, dengan fokus pada tampilan yang rapi, performa yang ringan, dan kode yang mudah dirawat. Saya menikmati pekerjaan yang menggabungkan sisi visual dan teknis, serta terbiasa menyelesaikan proyek secara mandiri maupun dalam tim.',
  /** Versi pendek paragraf "tentang saya" untuk HP: utuh, tidak dipotong. */
  aboutShort:
    'Mahasiswa D4 Informatika sekaligus Full Stack Developer dan Web Designer yang membangun website rapi dan ringan.',
  shortQuote: 'Desain yang baik dan kode yang rapi harus berjalan bersama.',
  location: 'Indonesia',
  stats: [
    { value: '2+', label: 'Tahun pengalaman' },
  ] satisfies Stat[],
  /** Taruh cv.pdf di folder public, lalu isi '/cv.pdf'. Kosong = tombol nonaktif. */
  cvUrl: '',
}

export const services: Service[] = [
  {
    icon: '🌐',
    title: 'Pengembangan Web',
    description:
      'Website dan aplikasi web responsif dari antarmuka hingga API, dibangun dengan React, TypeScript, dan Node.js.',
  },
  {
    icon: '🎨',
    title: 'Desain Antarmuka',
    description:
      'Perancangan tampilan dan pengalaman pengguna yang bersih, mudah dipahami, dan konsisten antar perangkat.',
  },
  {
    icon: '🧩',
    title: 'Front-End Development',
    description:
      'Implementasi desain menjadi komponen yang dapat dipakai ulang, cepat, dan ramah aksesibilitas.',
  },
  {
    icon: '🗄️',
    title: 'Back-End & Basis Data',
    description:
      'Pembuatan API, autentikasi, dan perancangan basis data relasional yang aman serta mudah dikembangkan.',
  },
  {
    icon: '⚙️',
    title: 'Perbaikan & Optimasi',
    description:
      'Audit performa, perbaikan bug, dan pembersihan kode agar website lebih cepat dan stabil.',
  },
]

export const philosophy: PhilosophyItem[] = [
  {
    title: 'Sederhana Lebih Baik',
    description:
      'Solusi paling sederhana yang menyelesaikan masalah dengan benar saya pilih daripada solusi rumit yang sulit dirawat.',
  },
  {
    title: 'Detail Menentukan',
    description:
      'Jarak, warna, dan kecepatan animasi yang tepat membuat website terasa nyaman, bukan sekadar terlihat bagus.',
  },
  {
    title: 'Belajar Terus',
    description:
      'Teknologi bergerak cepat. Saya membiasakan diri mempelajari alat dan pola baru lewat proyek nyata.',
  },
  {
    title: 'Berguna bagi Pengguna',
    description:
      'Tujuan akhir setiap pekerjaan adalah website yang membantu orang menyelesaikan sesuatu dengan mudah.',
  },
]

export const projects: Project[] = []

/** Link "Explore all projects" — kosongkan jika belum ada. */
export const projectsArchiveUrl = ''

export const leadership: LeadershipItem[] = []

export const awards: Award[] = []

export const skills: Skill[] = [
  { name: 'HTML' },
  { name: 'CSS' },
  { name: 'JavaScript' },
  { name: 'TypeScript' },
  { name: 'React' },
  { name: 'Next.js' },
  { name: 'Tailwind CSS' },
  { name: 'Node.js' },
  { name: 'MySQL' },
  { name: 'Git' },
  { name: 'Figma' },
  { name: 'REST API' },
]

export const ambitionQuote =
  'Saya ingin membangun produk digital yang bermanfaat, cepat, dan mudah digunakan siapa saja.'

export const education: TimelineItem[] = [
  {
    title: 'D4 Informatika',
    place: 'Universitas Logistik dan Bisnis Internasional (ULBI)',
    period: '2024 — Sekarang',
    description:
      'Mahasiswa aktif D4 Informatika dengan minat pada pengembangan web, full stack development, dan desain web.',
  },
]

export const workExperience: TimelineItem[] = []

export const community: CommunityItem[] = []

export const gallery: GalleryItem[] = []

export const contact = {
  heading: 'LET’S BUILD TOGETHER',
  invite:
    'Punya ide website, aplikasi, atau ingin bekerja sama? Saya terbuka untuk proyek lepas maupun kolaborasi. Silakan hubungi saya melalui kanal yang tersedia.',
  links: [
    {
      icon: 'email',
      label: 'Email',
      value: 'nurfadilahmfauzi@gmail.com',
      href: 'mailto:nurfadilahmfauzi@gmail.com',
    },
    {
      icon: 'instagram',
      label: 'Instagram',
      value: '@fauzinrfdlh10',
      href: 'https://www.instagram.com/fauzinrfdlh10/',
    },
    {
      icon: 'github',
      label: 'GitHub',
      value: 'Fauzinrfdlh10',
      href: 'https://github.com/Fauzinrfdlh10',
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'Fauzi Nurfadilah',
      href: 'https://www.linkedin.com/in/fauzi-nurfadilah-2057982a5/',
    },
    {
      icon: 'whatsapp',
      label: 'WhatsApp',
      value: '088239249711',
      href: 'https://wa.me/6288239249711',
    },
    { icon: 'location', label: 'Lokasi', value: 'Indonesia', href: '' },
  ] satisfies ContactLink[],
}

/** Profil di panel Experience (Connect & Profiles). */
export const connectProfiles: ContactLink[] = [
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'Fauzi Nurfadilah',
    href: 'https://www.linkedin.com/in/fauzi-nurfadilah-2057982a5/',
  },
  {
    icon: 'github',
    label: 'GitHub',
    value: 'Fauzinrfdlh10',
    href: 'https://github.com/Fauzinrfdlh10',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    value: '@fauzinrfdlh10',
    href: 'https://www.instagram.com/fauzinrfdlh10/',
  },
]

/** Ikon dock bawah: email, Instagram, GitHub, LinkedIn, CV. */
export const dockLinks = {
  email: 'mailto:nurfadilahmfauzi@gmail.com',
  instagram: 'https://www.instagram.com/fauzinrfdlh10/',
  github: 'https://github.com/Fauzinrfdlh10',
  linkedin: 'https://www.linkedin.com/in/fauzi-nurfadilah-2057982a5/',
  cv: '',
}

export const footerNote = 'Dibangun dengan React, TypeScript, dan GSAP'

/** Section penutup sebelum batas akhir halaman. */
export const closing = {
  thanks: 'Terima kasih,',
  /** Dua baris judul besar; tanda ✦ ditambahkan di komponen. */
  titleLines: ['SAMPAI', 'JUMPA'],
  invite: 'Mari wujudkan ide Anda menjadi website yang rapi, cepat, dan nyaman dipakai.',
  primaryCta: 'Hubungi saya',
  secondaryCta: 'Kembali ke atas',
  marquee: 'FULL STACK DEVELOPER ✦ WEB DESIGNER ✦ D4 INFORMATIKA ✦ ULBI ✦',
}

/**
 * Menu navbar otomatis: section yang datanya kosong tidak ditampilkan,
 * baik section maupun item menunya. Isi datanya, menu muncul kembali.
 */
export const navItems: NavItem[] = [
  ...(services.length > 0 ? [{ label: 'Services', id: 'services' }] : []),
  ...(projects.length > 0 ? [{ label: 'Projects', id: 'projects' }] : []),
  ...(awards.length > 0 ? [{ label: 'Awards', id: 'awards' }] : []),
  ...(skills.length > 0 ? [{ label: 'Skills', id: 'skills' }] : []),
  ...(education.length + workExperience.length > 0
    ? [{ label: 'Education', id: 'experience' }]
    : []),
  ...(gallery.length > 0 ? [{ label: 'Gallery', id: 'gallery' }] : []),
  ...(contact.links.some((link) => link.href.length > 0)
    ? [{ label: 'Contact', id: 'contact' }]
    : []),
]
