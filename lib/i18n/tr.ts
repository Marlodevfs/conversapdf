/**
 * Turkish texts. DRAFT: not reviewed by a native speaker, so `tr` is listed in
 * `hiddenLocales` (config/site.ts): out of the sitemap, hreflang and language
 * menu, with `noindex`. Review checklist: docs/LOCALES.md.
 */
import { siteConfig } from '@/config/site';
import type { FreeStrings } from '@/lib/screens/i18n';
import type { PdfStrings } from './pdf';
import type { UiStrings } from './ui';
import type { LegalPage, LegalSlug } from './legal';

export const uiTr: UiStrings = {
  langName: 'Türkçe',
  meta: {
    title: 'WhatsApp Sohbetini PDF’e Dönüştür | ConversaPDF',
    description:
      'Dışa aktardığınız WhatsApp sohbetini fotoğraf, tarih ve saatlerle düzenli bir PDF’e dönüştürün. Avukat, delil ya da anı için. Her şey tarayıcınızda çalışır.',
  },
  nav: { how: 'Nasıl çalışır', pricing: 'Fiyatlar', faq: 'Sık sorulanlar', convert: 'PDF’e dönüştür', convertShort: 'Dönüştür', toPdf: 'Sohbetin PDF’ini mi istiyorsunuz?' },
  hero: {
    also: ['Şunlarla da çalışır: ', ' ve ', '.'],
    kicker: 'WhatsApp sohbeti → PDF',
    title: 'WhatsApp sohbetiniz, göstermeye hazır bir PDF’te',
    subtitle: 'İsimler, tarihler, saatler ve fotoğraflar yerinde, hiçbir şey yüklemeden. Avukat, dava, ev sahibi için ya da sadece saklamak için.',
    privacy: 'Sohbetiniz cihazınızdan asla çıkmaz: her şey tarayıcınızda işlenir.',
  },
  tool: {
    drop: 'Sohbet dışa aktarım dosyanızı buraya bırakın',
    dropMobile: 'Sohbet dışa aktarım dosyanızı seçin',
    dropHint: 'WhatsApp .zip dosyası, Instagram veya Messenger dışa aktarımı (JSON) ya da ekran görüntüleri',
    choose: 'Dosya seç',
    noExport: 'Henüz dışa aktarım yok mu? Nasıl yapılacağını görün',
    loading: 'Sohbet okunuyor…',
    errors: {
      'no-chat-file': '.zip içinde sohbet bulunamadı. Sohbeti WhatsApp’tan yeniden dışa aktarın.',
      'bad-zip': 'Bu .zip dosyası açılamıyor. Sohbeti yeniden dışa aktarmayı deneyin.',
      'snap-no-json': 'Bu Snapchat dışa aktarımında sohbet JSON olarak yok. Ayarlar › Verilerim bölümünden, sohbet geçmişi ve JSON dosyaları açık şekilde verilerinizi yeniden isteyin.',
      'snap-empty': 'Bu Snapchat dışa aktarımında kayıtlı mesaj yok. Snapchat yalnızca sohbette kaydedilen mesajları dışa aktarır.',
      empty: 'Dosya boş.',
      'not-whatsapp': 'Bu dosya bir WhatsApp, LINE, Instagram veya Messenger dışa aktarımına benzemiyor. Sohbeti metin dosyası (.txt veya .zip) olarak dışa aktarmak için rehberlerimize bakın.',
      'not-text': 'Bu bir fotoğraf, PDF veya başka bir belge; sohbet dışa aktarımı değil. Sohbeti uygulamadan metin olarak dışa aktarın (WhatsApp: "Sohbeti dışa aktar"; LINE: "Sohbet geçmişini gönder" → "Metin olarak gönder") ve o .txt veya .zip dosyasını seçin.',
      generic: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
      payment: 'Ödemeniz henüz onaylanmadı. Bir dakika bekleyip düğmeye tekrar basın: iki kez ücretlendirilmezsiniz. Yine olmazsa bize yazın.',
      'too-big': 'Dosya bu tarayıcı için çok büyük. Bir bilgisayarda deneyin ya da sohbeti medyasız dışa aktarın.',
    },
    summary: 'Sohbet hazır',
    participants: 'Katılımcılar',
    messages: 'Mesajlar',
    photos: 'Fotoğraflar',
    period: 'Dönem',
    me: 'Siz kimsiniz? (mesajlarınız sağda görünür)',
    meNone: 'Hiç kimse / belirtmek istemiyorum',
    from: 'Başlangıç',
    to: 'Bitiş',
    preview: 'Ücretsiz önizlemeyi gör',
    previewing: 'Önizleme hazırlanıyor…',
    choosePlan: 'PDF’inizi seçin',
    buy: 'İndir',
    generating: 'PDF’iniz oluşturuluyor…',
    preparingPhotos: (d, t) => `Fotoğraflar hazırlanıyor (${d}/${t})…`,
    downloaded: 'PDF’iniz hazır! İndirme başladı.',
    downloadAgain: 'Tekrar indir',
    another: 'Başka bir sohbeti dönüştür',
    paidReload: 'Ödeme alındı. PDF’inizi indirmek için sohbetinizi yeniden seçin.',
    threadsTitle: 'Hangi konuşmayı dönüştürmek istiyorsunuz?',
    threadsHint: (n) => `Dışa aktarımınızda ${n} konuşma var. Birini seçin.`,
    threadsSearch: 'İsim ara',
    threadsCount: (n) => `${n.toLocaleString('tr')} mesaj`,
    threadsCancel: 'İptal',
  },
  plans: {
    text: { name: 'Metin', desc: 'Tüm sohbet, sıralı ve sayfalı.', features: ['İsimler, tarihler ve saatler', 'Sayfa numaraları', 'Ekler dosya adıyla belirtilir'] },
    photos: { name: 'Fotoğraflı', desc: 'Fotoğraflar sohbetin içinde yerinde görünür.', features: ['“Metin”deki her şey', 'Sohbetin içinde fotoğraflar', 'Anıları saklamak için ideal', '100 mesaja kadar ücretsiz'] },
    proof: { name: 'Delil', desc: 'Avukat veya dava için: kapak sayfası, numaralı mesajlar ve dosyanın değiştirilmediğini gösteren bir parmak izi.', features: ['“Fotoğraflı”daki her şey', 'Katılımcıları ve dönemi gösteren kapak', 'Orijinal dosyanın SHA-256 parmak izi', 'Saniyeli saatler (orijinal dosyada varsa)', 'Numaralı mesajlar, atıf yapması kolay'] },
  },
  oneTime: 'sohbet başına tek seferlik ödeme',
  howTitle: 'WhatsApp sohbetinizi nasıl dışa aktarırsınız',
  howIntro: 'WhatsApp her sohbeti dışa aktarmanıza izin verir. PDF’te fotoğraf istiyorsanız “Medya Ekle”yi seçin.',
  iphone: {
    title: 'iPhone’da',
    steps: ['WhatsApp’ta sohbeti açın.', 'Üstteki kişi veya grup adına dokunun.', 'Aşağı kaydırıp “Sohbeti Dışa Aktar”a dokunun.', '“Medya Ekle” veya “Medyasız”ı seçin.', 'Dosyayı Dosyalar’a kaydedin veya kendinize e-postayla gönderin.'],
  },
  android: {
    title: 'Android’de',
    steps: ['WhatsApp’ta sohbeti açın.', 'Sağ üstteki üç noktaya ⋮ dokunun.', '“Daha fazla”ya, ardından “Sohbeti dışa aktar”a dokunun.', '“Medyayı dahil et” veya “Medyasız”ı seçin.', 'Dosyayı kaydedin veya kendinize e-postayla gönderin.'],
  },
  howTip: 'Sonra .zip veya .txt dosyasını telefonunuzdan ya da bilgisayarınızdan ConversaPDF’e bırakın.',
  usesTitle: 'Ne işe yarar',
  uses: [
    { title: 'Davalar ve avukatlar', text: 'Orijinal dosyanın parmak iziyle birlikte düzenli, sayfalı bir PDF; bir yığın ekran görüntüsünden çok daha net.' },
    { title: 'Kira, sigorta ve talepler', text: 'Ev sahibi, bir şirket veya sigortacıyla neyin kararlaştırıldığını tarih ve saatlerle gösterin.' },
    { title: 'Anılar', text: 'Önemli biriyle yaptığınız sohbetleri fotoğraflarıyla birlikte yeniden okumak veya yazdırmak için saklayın.' },
  ],
  pricingTitle: 'Basit fiyatlandırma',
  pricingIntro: `Sohbet ne kadar uzun olursa olsun metin PDF’i ücretsizdir. Tek bir ödeme fotoğrafları ve “Delil” sürümünü ekler; abonelik ve hesap yok.`,
  privacySection: {
    title: 'Gizlilik ve güvenlik',
    points: [
      { title: 'Cihazınızda işlenir', text: 'Dosya okunur ve PDF tarayıcınızda oluşturulur. Sohbetiniz sunucularımıza asla gönderilmez.' },
      { title: 'Hesap yok, saklama yok', text: "Kayıt yok. Mesajlarınızı veya fotoğraflarınızı saklamayız." },
      { title: 'Güvenli ödeme', text: 'Ödemeyi yetkili satıcımız Polar yönetir. Kart bilgilerinizi hiçbir zaman görmeyiz.' },
    ],
  },
  faqTitle: 'Sık sorulan sorular',
  faqs: [
    { q: 'Ücretsiz mi?', a: `Evet: metin PDF’i ücretsizdir; mesaj sınırı ve hesap yoktur. Fotoğraflı PDF ve “Delil” sürümü birlikte 4,99 € (tek seferlik ödeme). 100 mesaja kadar fotoğraflı PDF de ücretsizdir.` },
    { q: 'Instagram veya Messenger ile çalışır mı?', a: 'Evet. Instagram veya Facebook mesajlarınızı JSON biçiminde indirip dosyayı bırakın: konuşmayı seçersiniz ve aynı PDF’i alırsınız. Rehberlerimiz nasıl dışa aktaracağınızı anlatır.' },
    { q: 'Sohbetim bir sunucuya yükleniyor mu?', a: 'Hayır. Dosya okunur ve PDF doğrudan tarayıcınızda oluşturulur. Sohbetiniz ve fotoğraflarınız cihazınızdan hiç çıkmaz.' },
    { q: 'iPhone veya Android’de WhatsApp sohbeti nasıl dışa aktarılır?', a: 'iPhone’da: sohbeti açın, kişi adına dokunun, ardından “Sohbeti Dışa Aktar”. Android’de: ⋮ > Daha fazla > “Sohbeti dışa aktar”. Fotoğrafları korumak için medyayı dahil edin, sonra dosyayı buraya bırakın.' },
    { q: 'Fotoğraflar PDF’e dahil mi?', a: 'Evet, sohbeti medyayla dışa aktardıysanız “Fotoğraflı” ve “Delil” sürümlerinde. Her fotoğraf konuşmada yerinde görünür.' },
    { q: 'Karşı taraf sohbeti dışa aktardığımı öğrenir mi?', a: 'Hayır. WhatsApp’ta sohbeti dışa aktarmak diğer katılımcılara bildirim göndermez.' },
    { q: 'Mahkemede delil olarak kullanabilir miyim?', a: 'Net ve eksiksiz bir PDF, ekran görüntülerinden çok daha faydalıdır; “Delil” sürümü bir dosyanın PDF’in oluşturulduğu dosya olduğunu kontrol etmek için orijinal dosyanın SHA-256 parmak izini içerir. Ancak bir delilin kabul edilip edilmeyeceğine mahkeme karar verir: her zaman avukatınıza danışın.' },
    { q: 'Grup sohbetleriyle çalışır mı?', a: 'Evet. Her katılımcı farklı bir renkte kendi adıyla görünür.' },
    { q: 'Ses kayıtları ve videolar ne olur?', a: 'PDF ses veya video oynatamaz: bunlar dosya adıyla yerlerinde listelenir.' },
    { q: 'Telefonda çalışır mı?', a: 'Evet, iPhone ve Android’de. Çok fotoğraflı çok uzun sohbetlerde bilgisayar daha hızlı olur.' },
    { q: 'Dosyam tanınmıyor, ne yapmalıyım?', a: 'WhatsApp’ın “Sohbeti dışa aktar” seçeneğini kullandığınızdan emin olun ve .zip veya .txt dosyasını değiştirmeden bırakın. Yine olmazsa bize yazın.' },
    { q: "Satın aldıktan sonra PDF’i yeniden oluşturabilir miyim?", a: "Satın alımınız bu tarayıcıda, yalnızca bu dosya için kaydedilir. PDF’i başka tarih veya seçeneklerle istediğiniz kadar yeniden oluşturabilirsiniz. Satın alım başka bir cihaza veya tarayıcıya geçmez; tarayıcı verilerini siler veya sohbeti yeniden dışa aktarırsanız kaybolur. PDF’inizi ve orijinal dosyayı saklayın. Bir sorun mu var? Bize yazın." },
    { q: 'İade alabilir miyim?', a: `Evet, 14 gün içinde ve nedeni ne olursa olsun: bize yazın, ücretinizi iade edelim.` },
  ],
  footer: {
    legal: 'Yayıncı bilgileri',
    privacy: 'Gizlilik',
    terms: 'Koşullar',
    refund: 'İadeler',
    notAffiliated: 'ConversaPDF; WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE veya KakaoTalk ile bağlantılı değildir. Bunlar Meta Platforms, Inc.’in ticari markalarıdır.',
    twemoji: 'Emoji: Twemoji (CC-BY 4.0).',
    languages: 'Diller',
  },
};

export const pdfTr: PdfStrings = {
  page: (n, t) => `Sayfa ${n} / ${t}`,
  conversation: (a) => `${a} sohbeti`,
  participants: 'Katılımcılar',
  period: 'Dönem',
  messages: 'Mesajlar',
  sourceFile: 'Kaynak dosya',
  fileFingerprint: 'Dışa aktarılan dosyanın SHA-256 parmak izi',
  generatedOn: 'Belgenin oluşturulma tarihi',
  proofTitle: 'Sohbet kaydı',
  proofNote: (a) =>
    `Bu belge, ${a} uygulamasından dışa aktarılan dosyayı aslına uygun biçimde yeniden üretir. SHA-256 parmak izi, kaynak dosyanın bu belge oluşturulduktan sonra değiştirilmediğini kontrol etmeyi sağlar: aynı dosya üzerinde yeniden hesaplandığında aynı sonucu verir. Bu belge ne bir tasdik ne de hukuki danışmanlıktır; delil olarak değerine mahkeme karar verir.`,
  attachment: 'Ek',
  photoMissing: 'Fotoğraf dışa aktarıma dahil edilmemiş',
  mediaOmitted: 'Dosya dışa aktarıma dahil edilmemiş',
  deleted: 'Silinen mesaj',
  previewWatermark: 'ÖNİZLEME',
  previewEnd: 'Önizleme sonu. PDF’in tamamını conversapdf.com adresinden indirin',
  phonesHidden: 'Telefon numaraları, bu belgeyi oluşturan kişinin isteğiyle kısmen gizlendi. Orijinal dosya değiştirilmedi.',
  notAffiliated: 'ConversaPDF; WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE veya KakaoTalk ile bağlantılı değildir.',
};

export const freeTr: FreeStrings = {
  free: 'Ücretsiz',
  freeNote: (n) => `Bu sohbet ${n} mesaj veya daha az: metin PDF’i ve fotoğraflı PDF ücretsizdir.`,
  badge: `Metin PDF’i ücretsiz, mesaj sınırı yok`,
  download: 'Ücretsiz indir',
};

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

export const legalTr: Record<LegalSlug, LegalPage> = {
  privacy: {
    title: 'Gizlilik politikası',
    sections: [
      { h: 'Sohbetiniz cihazınızdan çıkmaz', p: ["Seçtiğiniz dosya tarayıcınızda okunur ve PDF tarayıcınızda oluşturulur. Sohbetlerinizi veya fotoğraflarınızı yüklemeyiz, saklamayız ve görmeyiz."] },
      { h: "Cihazınızda kalanlar", p: ["Tarayıcınız, ödemesini yaptığınız dosyaları içeriğiyle değil, dosyadan hesaplanan bir kodla hatırlar. Ödeme sırasında sayfanın yeniden yüklenmesi ihtimaline karşı sohbet de cihazınızda tutulur. Ödeme bitince, sayfayı daha önce kapatırsanız bir sonraki ziyaretinizde silinir. Tarayıcınızda bu sitenin verilerini silerek her şeyi temizleyebilirsiniz."] },
      { h: 'Ödemeler', p: ["Ödemeleri satıcı kuruluşumuz (Merchant of Record) olan Polar (polar.sh) kendi gizlilik politikasına göre yönetir. Kartınızı hiçbir zaman görmeyiz. Polar’da siparişinizi ve e-posta adresinizi görürüz."] },
      { h: 'Teknik veriler', p: ["Barındırma sağlayıcımız (Cloudflare), siteyi çalıştırmak ve güvenliğini sağlamak için IP adresi gibi teknik verileri kaydeder. Ödemeye tıkladığınızda, ödeme penceresini açan program jsDelivr’den yüklenir; bu nedenle jsDelivr de IP adresinizi alır. GoatCounter ziyaretleri ve bazı işlemleri (dosya eklendi, PDF oluşturuldu, satın almaya tıklandı) çerezsiz ve IP adresini saklamadan sayar. Sohbetlerinizin içeriği asla gönderilmez."], links: true },
      { h: 'Haklarınız', p: [`Erişim, düzeltme ve silme haklarınızı ${mail} adresine yazarak kullanabilirsiniz.`, "Ülkenizdeki veri koruma kurumuna da başvurabilirsiniz."] },
    ],
  },
  terms: {
    title: 'Kullanım koşulları',
    sections: [
      { h: 'Hizmet', p: ["ConversaPDF; WhatsApp, Instagram, Messenger, LINE ve KakaoTalk’tan dışa aktarılan sohbetleri ve herhangi bir mesajlaşma uygulamasının ekran görüntülerini PDF’e dönüştürür. Metin PDF’i ücretsizdir. Fotoğraflı PDF 100 mesaja kadar ücretsiz, üzeri ücretlidir. “Delil” sürümü ücretlidir. Ekran görüntülerinde sade PDF 2 görsele kadar ücretsizdir. Bir satın alma bir sohbet için geçerlidir."] },
      { h: 'Sorumluluğunuz', p: ['Yalnızca katılımcısı olduğunuz veya kullanma hakkınız bulunan sohbetleri dönüştürün ve diğer katılımcıların gizliliğine saygı gösterin.'] },
      { h: 'Delil olarak kullanım', p: ['ConversaPDF ne bir tasdik hizmeti ne de bir hukuk bürosudur. Bir belgenin delil olarak değerine mahkeme karar verir.'] },
      { h: 'Satın alma', p: ['Satın almalar, satıcı kuruluşumuz Polar (polar.sh) üzerinden yapılır ve Polar’ın satış koşulları da geçerlidir.', "Fiyat satın almadan önce vergiler dahil gösterilir: ödeyeceğiniz tutar budur."] },
      { h: "Satın alımınız", p: ["Satın alımınız bu tarayıcıda, yalnızca bu dosya için kaydedilir. PDF’i başka tarih veya seçeneklerle istediğiniz kadar yeniden oluşturabilirsiniz. Satın alım başka bir cihaza veya tarayıcıya geçmez; tarayıcı verilerini siler veya sohbeti yeniden dışa aktarırsanız kaybolur. PDF’inizi ve orijinal dosyayı saklayın. Bir sorun mu var? Bize yazın."] },
    ],
  },
  refund: {
    title: 'İade politikası',
    sections: [
      { h: 'İadeler', p: [`Nedeni ne olursa olsun memnun kalmadınız mı? Ödemeden sonraki 14 gün içinde ${mail} adresine yazın, ücretinizi iade edelim.`] },
      { h: 'Dijital içerik', p: ['PDF, anında teslim edilen dijital içeriktir. İndirmeyi başlatarak hizmetin ifasına başlanmasını kabul etmiş olursunuz; bu da cayma hakkını sona erdirir. Yine de yukarıdaki garantiyi uygularız.'] },
    ],
  },
  legal: {
    title: 'Yayıncı bilgileri',
    sections: [
      { h: 'Yayıncı', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'İletişim', p: [mail] },
      { h: 'Barındırma', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Ticari markalar', p: ["ConversaPDF; WhatsApp, Instagram, Messenger, Meta, LINE veya KakaoTalk ile bağlantılı değildir. Bunlar ilgili sahiplerinin ticari markalarıdır."] },
    ],
  },
};
