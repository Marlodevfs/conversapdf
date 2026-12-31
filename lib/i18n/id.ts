/**
 * Indonesian texts. DRAFT: not reviewed by a native speaker, so `id` is listed in
 * `hiddenLocales` (config/site.ts): out of the sitemap, hreflang and language
 * menu, with `noindex`. Review checklist: docs/LOCALES.md.
 */
import { siteConfig } from '@/config/site';
import type { FreeStrings } from '@/lib/screens/i18n';
import type { PdfStrings } from './pdf';
import type { UiStrings } from './ui';
import type { LegalPage, LegalSlug } from './legal';

export const uiId: UiStrings = {
  langName: 'Bahasa Indonesia',
  meta: {
    title: 'Ubah Chat WhatsApp ke PDF | ConversaPDF',
    description:
      'Ubah chat WhatsApp yang diekspor menjadi PDF rapi dengan foto, tanggal, dan jam. Untuk pengacara, bukti, atau kenangan. Semua berjalan di browser Anda.',
  },
  nav: { how: 'Cara kerja', pricing: 'Harga', faq: 'Tanya jawab', convert: 'Ubah ke PDF', convertShort: 'Ubah', toPdf: 'Ingin PDF dari chat Anda?' },
  hero: {
    also: ['Juga bisa untuk ', ' dan ', '.'],
    kicker: 'Chat WhatsApp → PDF',
    title: 'Chat WhatsApp Anda dalam PDF, siap ditunjukkan',
    subtitle: 'Nama, tanggal, jam, dan foto tetap di tempatnya, tanpa mengunggah apa pun. Untuk pengacara, perkara hukum, pemilik kos, atau sekadar disimpan.',
    privacy: 'Chat Anda tidak pernah keluar dari perangkat: semuanya diproses di browser.',
  },
  tool: {
    drop: 'Letakkan file ekspor chat Anda di sini',
    dropMobile: 'Pilih file ekspor chat Anda',
    dropHint: '.zip WhatsApp, ekspor Instagram atau Messenger (JSON), atau tangkapan layar',
    choose: 'Pilih file',
    noExport: 'Belum punya file ekspornya? Lihat caranya',
    loading: 'Membaca chat…',
    errors: {
      'no-chat-file': 'Kami tidak menemukan chat di dalam file .zip. Ekspor ulang chat dari WhatsApp.',
      'bad-zip': 'File .zip ini tidak bisa dibuka. Coba ekspor ulang chat.',
      'snap-no-json': 'Ekspor Snapchat ini tidak berisi chat dalam format JSON. Minta data Anda lagi di Pengaturan › Data Saya, dengan riwayat chat dan file JSON diaktifkan.',
      'snap-empty': 'Ekspor Snapchat ini tidak berisi pesan tersimpan. Snapchat hanya mengekspor pesan yang disimpan di chat.',
      empty: 'File kosong.',
      'not-whatsapp': 'File ini tidak tampak seperti ekspor WhatsApp, LINE, Instagram, atau Messenger. Lihat panduan kami untuk mengekspor chat sebagai file teks (.txt atau .zip).',
      'not-text': 'Ini foto, PDF, atau dokumen lain, bukan ekspor chat. Ekspor chat sebagai teks dari aplikasinya (WhatsApp: "Ekspor chat"; LINE: "Kirim riwayat obrolan" → "Kirim sebagai teks") lalu pilih file .txt atau .zip tersebut.',
      generic: 'Terjadi kesalahan. Silakan coba lagi.',
      payment: 'Pembayaran Anda belum terkonfirmasi. Tunggu semenit lalu tekan tombolnya lagi: Anda tidak akan ditagih dua kali. Jika masih gagal, hubungi kami.',
      'too-big': 'File terlalu besar untuk browser ini. Coba di komputer, atau ekspor chat tanpa media.',
    },
    summary: 'Chat siap',
    participants: 'Peserta',
    messages: 'Pesan',
    photos: 'Foto',
    period: 'Periode',
    me: 'Siapa Anda? (pesan Anda akan tampil di kanan)',
    meNone: 'Tidak ada / lebih baik tidak menyebutkan',
    from: 'Dari',
    to: 'Sampai',
    preview: 'Lihat pratinjau gratis',
    previewing: 'Menyiapkan pratinjau…',
    choosePlan: 'Pilih PDF Anda',
    buy: 'Unduh',
    generating: 'Membuat PDF Anda…',
    preparingPhotos: (d, t) => `Menyiapkan foto (${d}/${t})…`,
    downloaded: 'PDF Anda sudah siap! Pengunduhan telah dimulai.',
    downloadAgain: 'Unduh lagi',
    another: 'Ubah chat lain',
    paidReload: 'Pembayaran diterima. Pilih lagi chat Anda untuk mengunduh PDF.',
    threadsTitle: 'Percakapan mana yang ingin diubah?',
    threadsHint: (n) => `Ekspor Anda berisi ${n} percakapan. Pilih satu.`,
    threadsSearch: 'Cari nama',
    threadsCount: (n) => `${n.toLocaleString('id')} pesan`,
    threadsCancel: 'Batal',
  },
  plans: {
    text: { name: 'Teks', desc: 'Seluruh chat, berurutan dan berhalaman.', features: ['Nama, tanggal, dan jam', 'Nomor halaman', 'Lampiran dicantumkan dengan namanya'] },
    photos: { name: 'Dengan foto', desc: 'Foto muncul di tempatnya di dalam chat.', features: ['Semua yang ada di “Teks”', 'Foto di dalam chat', 'Cocok untuk menyimpan kenangan', 'Gratis hingga 100 pesan'] },
    proof: { name: 'Bukti', desc: 'Untuk pengacara atau perkara hukum: sampul, pesan bernomor, dan sidik jari yang membuktikan file tidak diubah.', features: ['Semua yang ada di “Dengan foto”', 'Sampul berisi peserta dan periode', 'Sidik jari SHA-256 dari file asli', 'Jam sampai detik (jika ada di file asli)', 'Pesan bernomor, mudah dikutip'] },
  },
  oneTime: 'sekali bayar per chat',
  howTitle: 'Cara mengekspor chat WhatsApp Anda',
  howIntro: 'WhatsApp memungkinkan Anda mengekspor chat apa pun. Pilih “Lampirkan Media” jika Anda ingin foto ada di PDF.',
  iphone: {
    title: 'Di iPhone',
    steps: ['Buka chat di WhatsApp.', 'Ketuk nama kontak atau grup di bagian atas.', 'Gulir ke bawah dan ketuk “Ekspor Chat”.', 'Pilih “Lampirkan Media” atau “Tanpa Media”.', 'Simpan file ke Berkas atau kirim ke email Anda.'],
  },
  android: {
    title: 'Di Android',
    steps: ['Buka chat di WhatsApp.', 'Ketuk tiga titik ⋮ di kanan atas.', 'Ketuk “Lainnya”, lalu “Ekspor chat”.', 'Pilih “Sertakan media” atau “Tanpa media”.', 'Simpan file atau kirim ke email Anda.'],
  },
  howTip: 'Lalu letakkan file .zip atau .txt itu di ConversaPDF, dari ponsel atau komputer.',
  usesTitle: 'Untuk apa',
  uses: [
    { title: 'Perkara hukum dan pengacara', text: 'PDF yang rapi dan berhalaman dengan sidik jari file asli, jauh lebih jelas daripada tumpukan tangkapan layar.' },
    { title: 'Sewa, asuransi, dan klaim', text: 'Tunjukkan kesepakatan dengan pemilik, perusahaan, atau perusahaan asuransi, lengkap dengan tanggal dan jam.' },
    { title: 'Kenangan', text: 'Simpan chat dengan orang yang berarti, termasuk fotonya, untuk dibaca lagi atau dicetak.' },
  ],
  pricingTitle: 'Harga sederhana',
  pricingIntro: `PDF teks gratis, berapa pun panjang chatnya. Sekali bayar menambahkan foto dan edisi “Bukti”, tanpa langganan dan tanpa akun.`,
  privacySection: {
    title: 'Privasi dan keamanan',
    points: [
      { title: 'Diproses di perangkat Anda', text: 'File dibaca dan PDF dibuat di browser Anda. Chat Anda tidak pernah dikirim ke server kami.' },
      { title: 'Tanpa akun, tanpa penyimpanan', text: "Tanpa pendaftaran. Kami tidak menyimpan pesan atau foto Anda." },
      { title: 'Pembayaran aman', text: 'Pembayaran ditangani oleh Polar, reseller resmi kami. Kami tidak pernah melihat data kartu Anda.' },
    ],
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    { q: 'Apakah gratis?', a: `Ya: PDF teks gratis, tanpa batas pesan dan tanpa akun. PDF dengan foto dan edisi “Bukti” seharga Rp 80.000 (sekali bayar untuk keduanya). Untuk chat hingga 100 pesan, PDF dengan foto juga gratis.` },
    { q: 'Apakah bisa untuk Instagram atau Messenger?', a: 'Bisa. Unduh pesan Instagram atau Facebook Anda dalam format JSON lalu letakkan filenya: Anda memilih percakapan dan mendapat PDF yang sama. Panduan kami menjelaskan cara mengekspornya.' },
    { q: 'Apakah chat saya diunggah ke server?', a: 'Tidak. File dibaca dan PDF dibuat langsung di browser Anda. Chat dan foto tidak pernah meninggalkan perangkat Anda.' },
    { q: 'Bagaimana mengekspor chat WhatsApp di iPhone atau Android?', a: 'Di iPhone: buka chat, ketuk nama kontak, lalu “Ekspor Chat”. Di Android: ⋮ > Lainnya > “Ekspor chat”. Pilih sertakan media untuk menyimpan foto, lalu letakkan file di sini.' },
    { q: 'Apakah foto ikut masuk ke PDF?', a: 'Ya, pada edisi “Dengan foto” dan “Bukti”, selama Anda mengekspor chat dengan media. Setiap foto muncul di tempatnya di dalam percakapan.' },
    { q: 'Apakah lawan bicara tahu saya mengekspor chat?', a: 'Tidak. Mengekspor chat dari WhatsApp tidak mengirim pemberitahuan ke peserta lain.' },
    { q: 'Bisakah dipakai sebagai bukti di pengadilan?', a: 'PDF yang jelas dan lengkap jauh lebih berguna daripada tangkapan layar, dan edisi “Bukti” menyertakan sidik jari SHA-256 dari file asli untuk memeriksa bahwa sebuah file adalah file yang dipakai membuat PDF. Namun diterima atau tidaknya sebuah bukti adalah keputusan pengadilan: selalu konsultasikan dengan pengacara Anda.' },
    { q: 'Apakah bisa untuk chat grup?', a: 'Bisa. Setiap peserta tampil dengan namanya dalam warna yang berbeda.' },
    { q: 'Bagaimana dengan pesan suara dan video?', a: 'PDF tidak bisa memutar suara atau video: keduanya dicantumkan di tempatnya dengan nama file.' },
    { q: 'Apakah bisa di ponsel?', a: 'Bisa, di iPhone dan Android. Untuk chat yang sangat panjang dengan banyak foto, komputer akan lebih cepat.' },
    { q: 'File saya tidak dikenali, apa yang harus dilakukan?', a: 'Pastikan Anda memakai opsi “Ekspor chat” WhatsApp dan letakkan file .zip atau .txt tanpa diubah. Jika masih gagal, hubungi kami.' },
    { q: "Bisakah saya membuat PDF lagi setelah membeli?", a: "Pembelian Anda disimpan di browser ini, khusus untuk file ini. Anda bisa membuat ulang PDF sebanyak yang Anda mau, dengan tanggal atau opsi lain. Pembelian tidak ikut ke perangkat atau browser lain, dan hilang jika Anda menghapus data browser atau mengekspor ulang chat. Simpan PDF dan file aslinya. Ada masalah? Hubungi kami." },
    { q: 'Bisakah saya meminta pengembalian dana?', a: `Bisa, dalam 14 hari dan apa pun alasannya: tulis kepada kami dan kami kembalikan dana Anda.` },
  ],
  footer: {
    legal: 'Informasi penerbit',
    privacy: 'Privasi',
    terms: 'Ketentuan',
    refund: 'Pengembalian dana',
    notAffiliated: 'ConversaPDF tidak berafiliasi dengan WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE, atau KakaoTalk. Semuanya adalah merek dagang Meta Platforms, Inc.',
    twemoji: 'Emoji: Twemoji (CC-BY 4.0).',
    languages: 'Bahasa',
  },
};

export const pdfId: PdfStrings = {
  page: (n, t) => `Halaman ${n} dari ${t}`,
  conversation: (a) => `Percakapan ${a}`,
  participants: 'Peserta',
  period: 'Periode',
  messages: 'Pesan',
  sourceFile: 'File sumber',
  fileFingerprint: 'Sidik jari SHA-256 dari file yang diekspor',
  generatedOn: 'Dokumen dibuat pada',
  proofTitle: 'Catatan percakapan',
  proofNote: (a) =>
    `Dokumen ini mereproduksi dengan setia file yang diekspor dari ${a}. Sidik jari SHA-256 memungkinkan pemeriksaan bahwa file sumber tidak diubah sejak dokumen ini dibuat: jika dihitung ulang pada file yang sama, hasilnya identik. Dokumen ini bukan sertifikasi maupun nasihat hukum; bobotnya sebagai bukti ditentukan oleh pengadilan.`,
  attachment: 'Lampiran',
  photoMissing: 'Foto tidak disertakan dalam ekspor',
  mediaOmitted: 'File tidak disertakan dalam ekspor',
  deleted: 'Pesan dihapus',
  previewWatermark: 'PRATINJAU',
  previewEnd: 'Akhir pratinjau. Unduh PDF lengkap di conversapdf.com',
  phonesHidden: 'Nomor telepon disembunyikan sebagian atas permintaan pembuat dokumen ini. File asli tidak diubah.',
  notAffiliated: 'ConversaPDF tidak berafiliasi dengan WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE, atau KakaoTalk.',
};

export const freeId: FreeStrings = {
  free: 'Gratis',
  freeNote: (n) => `Chat ini berisi ${n} pesan atau kurang: PDF teks dan PDF dengan foto gratis.`,
  badge: `PDF teks gratis, tanpa batas pesan`,
  download: 'Unduh gratis',
};

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

export const legalId: Record<LegalSlug, LegalPage> = {
  privacy: {
    title: 'Kebijakan privasi',
    sections: [
      { h: 'Chat Anda tidak pernah keluar dari perangkat', p: ["File yang Anda pilih dibaca dan PDF dibuat di browser Anda. Kami tidak mengunggah, menyimpan, atau melihat chat maupun foto Anda."] },
      { h: "Yang tersimpan di perangkat Anda", p: ["Browser Anda mengingat file yang sudah dibayar sebagai kode yang dihitung dari file, bukan isinya. Selama pembayaran, chat juga disimpan di perangkat Anda untuk berjaga-jaga jika halaman dimuat ulang. Chat dihapus saat pembayaran selesai atau, jika Anda menutup halaman sebelumnya, pada kunjungan berikutnya. Anda bisa menghapus semuanya dengan menghapus data situs ini di browser."] },
      { h: 'Pembayaran', p: ["Pembayaran ditangani oleh Polar (polar.sh), Merchant of Record kami, sesuai kebijakan privasinya sendiri. Kami tidak pernah melihat kartu Anda. Di Polar, kami dapat melihat pesanan dan alamat email Anda."] },
      { h: 'Data teknis', p: ["Penyedia hosting kami (Cloudflare) mencatat data teknis seperti alamat IP untuk menjalankan dan mengamankan situs. Saat Anda menekan bayar, program yang membuka jendela pembayaran dimuat dari jsDelivr, yang karena itu juga menerima alamat IP Anda. GoatCounter menghitung kunjungan dan beberapa tindakan (file ditambahkan, PDF dibuat, klik beli), tanpa cookie dan tanpa menyimpan alamat IP. Isi chat Anda tidak pernah dikirim."], links: true },
      { h: 'Hak Anda', p: [`Anda dapat menggunakan hak akses, koreksi, dan penghapusan dengan menulis ke ${mail}.`, "Anda juga dapat menghubungi otoritas perlindungan data di negara Anda."] },
    ],
  },
  terms: {
    title: 'Ketentuan penggunaan',
    sections: [
      { h: 'Layanan', p: ["ConversaPDF mengubah chat yang diekspor dari WhatsApp, Instagram, Messenger, LINE, dan KakaoTalk menjadi PDF, begitu juga screenshot dari aplikasi pesan apa pun. PDF teks gratis. PDF dengan foto gratis hingga 100 pesan, lalu berbayar. Edisi “Bukti” berbayar. Untuk screenshot, PDF biasa gratis hingga 2 gambar. Satu pembelian berlaku untuk satu chat."] },
      { h: 'Tanggung jawab Anda', p: ['Ubah hanya chat yang Anda ikuti atau yang berhak Anda gunakan, dan hormati privasi peserta lain.'] },
      { h: 'Penggunaan sebagai bukti', p: ['ConversaPDF bukan layanan sertifikasi maupun kantor hukum. Bobot dokumen sebagai bukti ditentukan oleh pengadilan.'] },
      { h: 'Pembelian', p: ['Pembelian dilakukan melalui Polar (polar.sh), Merchant of Record kami, dan ketentuan penjualannya juga berlaku.', "Harga ditampilkan sebelum Anda membeli dan sudah termasuk pajak: itulah jumlah yang Anda bayar."] },
      { h: "Pembelian Anda", p: ["Pembelian Anda disimpan di browser ini, khusus untuk file ini. Anda bisa membuat ulang PDF sebanyak yang Anda mau, dengan tanggal atau opsi lain. Pembelian tidak ikut ke perangkat atau browser lain, dan hilang jika Anda menghapus data browser atau mengekspor ulang chat. Simpan PDF dan file aslinya. Ada masalah? Hubungi kami."] },
    ],
  },
  refund: {
    title: 'Kebijakan pengembalian dana',
    sections: [
      { h: 'Pengembalian dana', p: [`Tidak puas, apa pun alasannya? Tulis ke ${mail} dalam 14 hari setelah pembayaran dan kami akan mengembalikan dana Anda.`] },
      { h: 'Konten digital', p: ['PDF adalah konten digital yang dikirim seketika. Dengan memulai pengunduhan, Anda menyetujui bahwa layanan mulai dijalankan, yang mengakhiri hak penarikan; kami tetap menerapkan jaminan di atas.'] },
    ],
  },
  legal: {
    title: 'Informasi penerbit',
    sections: [
      { h: 'Penerbit', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Kontak', p: [mail] },
      { h: 'Hosting', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Merek dagang', p: ["ConversaPDF tidak berafiliasi dengan WhatsApp, Instagram, Messenger, Meta, LINE, atau KakaoTalk. Semuanya adalah merek dagang pemiliknya masing-masing."] },
    ],
  },
};
