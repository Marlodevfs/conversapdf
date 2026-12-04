import type { Guide, GuideChrome } from './types';

/** Indonesian guides. DRAFT: not reviewed by a native speaker (see hiddenLocales in config/site.ts). */
export const chromeId: GuideChrome = {
  guidesTitle: 'Panduan',
  guidesIntro: 'Bantuan langkah demi langkah untuk mengekspor, mencetak, dan menyimpan chat WhatsApp Anda.',
  related: 'Panduan lainnya',
  toolTitle: 'Ubah chat Anda sekarang',
  breadcrumbHome: 'Beranda',
};

export const guidesId: Guide[] = [
  {
    key: 'android',
    slug: 'ekspor-chat-whatsapp-ke-pdf',
    label: 'Ekspor chat WhatsApp ke PDF',
    metaTitle: 'Ekspor Chat WhatsApp ke PDF (Android dan iPhone) | ConversaPDF',
    metaDescription: 'Ekspor chat WhatsApp dari ponsel Anda dan ubah menjadi PDF yang rapi dengan nama, tanggal, jam, dan foto. Langkah demi langkah, tanpa instal apa pun.',
    h1: 'Cara mengekspor chat WhatsApp ke PDF',
    intro:
      'WhatsApp tidak punya tombol “Simpan sebagai PDF”, tetapi ponsel Anda bisa mengekspor chat apa pun sebagai file. ConversaPDF mengubah file itu menjadi PDF yang rapi dalam hitungan detik, langsung di browser dan tanpa chat Anda keluar dari perangkat.',
    sections: [
      {
        h: 'Ekspor dari Android',
        steps: [
          'Buka WhatsApp dan masuk ke chat yang ingin Anda simpan.',
          'Ketuk tiga titik ⋮ di kanan atas.',
          'Ketuk “Lainnya”, lalu “Ekspor chat”.',
          'Pilih “Sertakan media” (agar foto ada di PDF) atau “Tanpa media” (hanya teks, lebih cepat).',
          'Simpan file atau kirim ke email Anda.',
        ],
      },
      {
        h: 'Ekspor dari iPhone',
        steps: [
          'Buka WhatsApp dan masuk ke chat.',
          'Ketuk nama kontak atau grup di bagian atas.',
          'Gulir ke bawah dan ketuk “Ekspor Chat”.',
          'Pilih “Lampirkan Media” atau “Tanpa Media”.',
          'Simpan file ke Berkas.',
        ],
      },
      {
        h: 'Ubah file menjadi PDF',
        steps: [
          'Buka conversapdf.com di browser.',
          'Ketuk “Pilih file” dan pilih file yang Anda simpan.',
          'Pilih siapa Anda agar pesan Anda tampil di kanan, dan atur tanggal jika Anda hanya butuh sebagian.',
          'Periksa pratinjau gratis, lalu unduh PDF lengkap.',
        ],
      },
      {
        h: 'Tips',
        bullets: [
          'Jangan ubah nama atau isi file: edisi “Bukti” mencatat sidik jari file asli.',
          'Untuk chat yang sangat panjang, WhatsApp mungkin hanya mengekspor pesan terbaru.',
          'Format tanggal Android Indonesia (misalnya 12/03/24 09.15) dikenali.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana “Ekspor chat”?', a: 'Di iPhone: di layar info chat setelah mengetuk nama di bagian atas. Di Android: menu ⋮ lalu “Lainnya”.' },
      { q: 'Apakah saya perlu menginstal aplikasi?', a: 'Tidak. WhatsApp dan browser sudah cukup. ConversaPDF berjalan di browser dan tidak pernah mengunggah chat Anda ke server.' },
      { q: 'Apakah lawan bicara diberi tahu?', a: 'Tidak. Mengekspor chat tidak mengirim pemberitahuan ke peserta lain.' },
    ],
  },
];
