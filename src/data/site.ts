export const WHATSAPP_NUMBER = '6285777203153'

export const WHATSAPP_MESSAGE =
  'Halo Cepotech, saya ingin konsultasi website untuk usaha saya.'

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export function packageWhatsappUrl(packageName: string) {
  const message = `Halo Cepotech, saya mau tanya tentang ${packageName} untuk usaha saya.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const navItems = [
  { href: '#kenapa', label: 'Kenapa Cepotech' },
  { href: '#paket', label: 'Paket' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#alur', label: 'Alur kerja' },
] as const

export const hero = {
  kicker: 'Studio website UMKM & jasa lokal',
  headline: 'Website untuk usaha kamu, tayang dalam 7 sampai 14 hari.',
  subheadline:
    'Cepotech membuat landing page, katalog, dan sistem booking untuk UMKM dan jasa lokal. Harga paket tertulis sejak awal, dan kamu bisa melihat preview sebelum pelunasan.',
  primaryCta: 'Konsultasi via WhatsApp',
  secondaryCta: 'Lihat karya yang sudah tayang',
} as const

export const reasons = [
  {
    title: 'Cepat tayang.',
    body: 'Landing page selesai dalam 5 sampai 7 hari, website dengan katalog atau booking dalam 10 sampai 14 hari.',
  },
  {
    title: 'Harga jelas.',
    body: 'Tiga paket dengan kisaran harga tertulis, tanpa biaya yang muncul belakangan.',
  },
  {
    title: 'Langsung dengan yang mengerjakan.',
    body: 'Kamu bicara dengan founder, dari brief sampai serah terima.',
  },
] as const

export const packages = [
  {
    name: 'Paket 1 — Landing page siap jualan',
    price: 'Rp 1,5 jt – Rp 2,5 jt',
    timeline: '5–7 hari',
    detail:
      '1 halaman, tombol WhatsApp, SEO dasar, dibantu domain dan deploy.',
    featured: false,
  },
  {
    name: 'Paket 2 — Website bisnis + katalog atau booking',
    price: 'Rp 3,5 jt – Rp 6 jt',
    timeline: '10–14 hari',
    detail:
      'Beberapa halaman, katalog atau jadwal booking, admin sederhana, notifikasi WhatsApp.',
    featured: true,
  },
  {
    name: 'Paket 3 — Sistem custom (mini POS, ERP, payment gateway)',
    price: 'Mulai Rp 8 jt – Rp 18 jt+',
    timeline: '3–5 minggu',
    detail:
      'Modul dari starter kit Cepotech, database, peran pengguna, pembayaran online.',
    featured: false,
  },
] as const

export const maintenance = {
  name: 'Tambahan — Rawat & update bulanan',
  price: 'Rp 250 rb – Rp 500 rb / bulan',
  detail: 'Hosting, backup, update konten ringan, pemantauan.',
} as const

export type PortfolioItem = {
  name: string
  summary: string
  href: string
  image?: string
  imageAlt?: string
  previewLabel: string
}

export const portfolio: PortfolioItem[] = [
  {
    name: 'Kembang Seladang',
    summary: 'Toko bunga online dengan katalog dan order lewat WhatsApp',
    href: 'https://kembangseladang.com',
    image: '/kembangseladang-preview.webp',
    imageAlt: 'Tampilan toko online Kembang Seladang',
    previewLabel: 'kembangseladang.com',
  },
  {
    name: 'Admin Kembang Seladang',
    summary: 'ERP dan kasir untuk operasional toko bunga',
    href: 'https://admin.kembangseladang.com/',
    image: '/adminkembangseladang-preview.webp',
    imageAlt: 'Dasbor admin Kembang Seladang',
    previewLabel: 'admin.kembangseladang.com',
  },
  {
    name: 'IAA Garage',
    summary: 'Booking online cuci mobil dan detailing',
    href: 'https://iagarage.id',
    image: '/iagarage-preview.webp',
    imageAlt: 'Halaman booking IAA Garage',
    previewLabel: 'iagarage.id',
  },
  {
    name: 'ANTYO Focus',
    summary: 'Aplikasi Android untuk fokus dan Pomodoro',
    href: 'https://play.google.com/store/apps/details?id=com.antyo.focus',
    image: '/focusapp-preview.webp',
    imageAlt: 'Halaman Google Play ANTYO Focus',
    previewLabel: 'Google Play',
  },
  {
    name: 'Elinboend Bridal',
    summary: 'Etalase bridal dan halaman adminnya',
    href: 'https://elinboendbridal.vercel.app',
    previewLabel: 'elinboendbridal.vercel.app',
  },
  {
    name: 'Clean Area',
    summary: 'Website jasa cuci, reparasi, dan custom sepatu',
    href: 'https://cleanarea.vercel.app',
    previewLabel: 'cleanarea.vercel.app',
  },
  {
    name: 'Tangsel Book Party',
    summary: 'Website komunitas',
    href: 'https://tangselbookparty.vercel.app',
    previewLabel: 'tangselbookparty.vercel.app',
  },
  {
    name: 'Petrolab ERP',
    summary: 'Prototipe sistem ERP',
    href: 'https://petrolab-erp-three.vercel.app',
    previewLabel: 'petrolab-erp-three.vercel.app',
  },
]

export const steps = [
  {
    title: 'Brief & scope tertulis 1 halaman',
    body: 'Kita sepakati kebutuhan, halaman, dan paket secara tertulis sebelum mulai.',
  },
  {
    title: 'DP 50%',
    body: 'Pengerjaan dimulai setelah uang muka 50% diterima.',
  },
  {
    title: 'Preview hari ke-3 sampai ke-7 + maks 2 revisi kecil',
    body: 'Kamu melihat preview lebih dulu, lalu paling banyak dua revisi kecil.',
  },
  {
    title: 'Pelunasan 50%, pasang domain, dan serah terima',
    body: 'Setelah pelunasan, domain dipasang dan website diserahterimakan.',
  },
] as const

export const closing = {
  body: 'Punya usaha dan butuh website? Ceritakan usahamu lewat WhatsApp, kami balas dengan saran paket yang cocok.',
  cta: 'Konsultasi via WhatsApp',
} as const
