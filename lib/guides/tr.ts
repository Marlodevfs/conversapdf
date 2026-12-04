import type { Guide, GuideChrome } from './types';

/** Turkish guides. DRAFT: not reviewed by a native speaker (see hiddenLocales in config/site.ts). */
export const chromeTr: GuideChrome = {
  guidesTitle: 'Rehberler',
  guidesIntro: 'WhatsApp sohbetlerinizi dışa aktarmak, yazdırmak ve saklamak için adım adım yardım.',
  related: 'Diğer rehberler',
  toolTitle: 'Sohbetinizi şimdi dönüştürün',
  breadcrumbHome: 'Ana sayfa',
};

export const guidesTr: Guide[] = [
  {
    key: 'android',
    slug: 'whatsapp-sohbeti-pdf-aktar',
    label: 'WhatsApp sohbetini PDF’e aktarma',
    metaTitle: 'WhatsApp Sohbetini PDF’e Aktarma (Android ve iPhone) | ConversaPDF',
    metaDescription: 'Telefonunuzdan bir WhatsApp sohbetini dışa aktarın ve isimler, tarihler, saatler ve fotoğraflarla düzenli bir PDF’e dönüştürün. Adım adım, hiçbir şey kurmadan.',
    h1: 'WhatsApp sohbeti PDF’e nasıl aktarılır',
    intro:
      'WhatsApp’ta “PDF olarak kaydet” düğmesi yoktur, ama telefonunuz her sohbeti dosya olarak dışa aktarabilir. ConversaPDF bu dosyayı saniyeler içinde düzenli bir PDF’e çevirir; doğrudan tarayıcınızda ve sohbetiniz cihazınızdan çıkmadan.',
    sections: [
      {
        h: 'Android’den dışa aktarma',
        steps: [
          'WhatsApp’ı açın ve saklamak istediğiniz sohbete girin.',
          'Sağ üstteki üç noktaya ⋮ dokunun.',
          '“Daha fazla”ya, ardından “Sohbeti dışa aktar”a dokunun.',
          '“Medyayı dahil et” (fotoğraflar PDF’te olsun) veya “Medyasız” (yalnızca metin, daha hızlı) seçin.',
          'Dosyayı kaydedin veya kendinize e-postayla gönderin.',
        ],
      },
      {
        h: 'iPhone’dan dışa aktarma',
        steps: [
          'WhatsApp’ı açın ve sohbete girin.',
          'Üstteki kişi veya grup adına dokunun.',
          'Aşağı kaydırıp “Sohbeti Dışa Aktar”a dokunun.',
          '“Medya Ekle” veya “Medyasız”ı seçin.',
          'Dosyayı Dosyalar’a kaydedin.',
        ],
      },
      {
        h: 'Dosyayı PDF’e çevirme',
        steps: [
          'Tarayıcıda conversapdf.com adresini açın.',
          '“Dosya seç”e dokunun ve kaydettiğiniz dosyayı seçin.',
          'Mesajlarınız sağda görünsün diye kim olduğunuzu seçin; yalnızca bir bölüm gerekiyorsa tarihleri ayarlayın.',
          'Ücretsiz önizlemeyi kontrol edin, ardından PDF’in tamamını indirin.',
        ],
      },
      {
        h: 'İpuçları',
        bullets: [
          'Dosyanın adını değiştirmeyin ve düzenlemeyin: “Delil” sürümü orijinal dosyanın parmak izini kaydeder.',
          'Çok uzun sohbetlerde WhatsApp yalnızca en son mesajları dışa aktarabilir.',
          'Türkçe telefonlardaki tarih biçimi (örneğin 12.03.2024 09:15) tanınır.',
        ],
      },
    ],
    faqs: [
      { q: '“Sohbeti dışa aktar” nerede?', a: 'iPhone’da: üstteki ada dokunduktan sonra sohbet bilgisi ekranında. Android’de: ⋮ menüsü, ardından “Daha fazla”.' },
      { q: 'Uygulama kurmam gerekiyor mu?', a: 'Hayır. WhatsApp ve bir tarayıcı yeterli. ConversaPDF tarayıcıda çalışır ve sohbetinizi hiçbir sunucuya yüklemez.' },
      { q: 'Karşı tarafa bildirim gider mi?', a: 'Hayır. Sohbeti dışa aktarmak diğer katılımcılara bildirim göndermez.' },
    ],
  },
];
