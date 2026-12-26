/**
 * Japanese texts. DRAFT: not reviewed by a native speaker, so `ja` is listed in
 * `hiddenLocales` (config/site.ts) and stays out of the sitemap, hreflang and
 * language menu, with `noindex`. Review checklist: docs/LOCALES.md.
 */
import { siteConfig } from '@/config/site';
import type { FreeStrings } from '@/lib/screens/i18n';
import type { PdfStrings } from './pdf';
import type { UiStrings } from './ui';
import type { LegalPage, LegalSlug } from './legal';

export const uiJa: UiStrings = {
  langName: '日本語',
  meta: {
    title: 'LINE・WhatsAppのトーク履歴をPDFに変換 | ConversaPDF',
    description:
      'LINEやWhatsAppのトーク履歴を、日付と時刻つきの読みやすいPDFに変換します。弁護士への提出、証拠、思い出の保存に。すべてブラウザ内で処理され、アップロードは不要です。',
  },
  nav: { how: '使い方', pricing: '料金', faq: 'よくある質問', convert: 'PDFに変換', convertShort: '変換', toPdf: 'トーク履歴のPDFをお探しですか？' },
  hero: {
    also: ['', '、', 'にも対応しています。'],
    kicker: 'LINE・WhatsAppのトーク → PDF',
    title: 'LINEやWhatsAppのトーク履歴を、見やすいPDFに',
    subtitle: '名前・日付・時刻・写真を元の順序のまま。何もアップロードしません。弁護士への相談、裁判、賃貸のトラブル、思い出の保存に。',
    privacy: 'トークの内容は端末の外に出ません。すべてブラウザ内で処理されます。',
  },
  tool: {
    drop: 'トーク履歴のファイルをここにドロップ',
    dropMobile: 'トーク履歴のファイルを選択',
    dropHint: 'LINEの.txt、WhatsAppの.zip、InstagramまたはMessengerのエクスポート（JSON）',
    choose: 'ファイルを選択',
    noExport: 'ファイルがまだない場合は、エクスポートの方法を見る',
    loading: 'トークを読み込み中…',
    errors: {
      'no-chat-file': 'zipファイルの中にトークが見つかりませんでした。もう一度トークをエクスポートしてください。',
      'bad-zip': 'このzipファイルは開けません。もう一度トークをエクスポートしてみてください。',
      empty: 'ファイルが空です。',
      'not-whatsapp': 'このファイルはトーク履歴として読み取れませんでした。LINEの場合は、トークを開いて「≡」→「その他」→「トーク履歴を送信」→「テキストで送信」を選び、保存した.txtファイルをそのまま選んでください（iPhoneは「“ファイル”に保存」、AndroidはGoogleドライブなどに保存）。WhatsApp、Instagram、Messengerのエクスポートにも対応しています。',
      'not-text': 'これは画像やPDFなどで、トーク履歴のファイルではありません。スクリーンショットではなく、LINEのトークで「≡」→「その他」→「トーク履歴を送信」→「テキストで送信」で保存した.txtファイルを選んでください（WhatsAppは「チャットをエクスポート」の.zipまたは.txt）。',
      generic: '問題が発生しました。もう一度お試しください。',
      payment: 'お支払いがまだ確認できていません。1分ほど待ってから、もう一度ボタンを押してください。二重に請求されることはありません。解決しない場合はご連絡ください。',
      'too-big': 'ファイルがこのブラウザには大きすぎます。パソコンでお試しいただくか、メディアなしでエクスポートしてください。',
    },
    summary: 'トークの準備ができました',
    participants: '参加者',
    messages: 'メッセージ',
    photos: '写真',
    period: '期間',
    me: 'あなたはどなたですか？（あなたのメッセージは右側に表示されます）',
    meNone: '指定しない',
    from: '開始',
    to: '終了',
    preview: '無料プレビューを見る',
    previewing: 'プレビューを準備中…',
    choosePlan: 'PDFを選ぶ',
    buy: 'ダウンロード',
    generating: 'PDFを作成中…',
    preparingPhotos: (d, t) => `写真を準備中（${d}/${t}）…`,
    downloaded: 'PDFができました。ダウンロードを開始しました。',
    downloadAgain: 'もう一度ダウンロード',
    another: '別のトークを変換',
    paidReload: 'お支払いを確認しました。もう一度トークを選択すると、PDFをダウンロードできます。',
    threadsTitle: 'どのトークを変換しますか？',
    threadsHint: (n) => `このエクスポートには${n}件のトークが含まれています。1つ選んでください。`,
    threadsSearch: '名前で検索',
    threadsCount: (n) => `${n.toLocaleString('ja')}件のメッセージ`,
    threadsCancel: 'キャンセル',
  },
  plans: {
    text: { name: 'テキスト', desc: 'トーク全体を時系列に、ページ番号つきで。', features: ['名前・日付・時刻', 'ページ番号', '添付ファイルはファイル名で表示'] },
    photos: { name: '写真つき', desc: '写真がトークの中の元の位置に表示されます。', features: ['「テキスト」のすべて', 'トークの中に写真を表示', '思い出の保存に最適', '100件までのトークなら無料'] },
    proof: { name: '証拠用', desc: '弁護士への提出、裁判、請求のために。', features: ['「テキスト」のすべて', '参加者と期間を記した表紙', '元ファイルのSHA-256ハッシュ値', '秒まで含む時刻（元データにある場合）', '引用しやすいメッセージ番号つき'] },
  },
  oneTime: '1つのトークにつき1回払い',
  howTitle: 'LINEのトーク履歴をエクスポートする方法',
  howIntro: 'LINEでは、トークルームごとに履歴をテキストファイルとして書き出せます。写真や動画は含まれません。',
  iphone: {
    title: 'iPhoneの場合',
    steps: ['LINEで、保存したいトークルームを開きます。', '右上の「≡」（メニュー）をタップします。', '「その他」→「トーク履歴を送信」をタップします。', '「テキストで送信」を選びます。', '「“ファイル”に保存」を選んで、.txtファイルを保存します。'],
  },
  android: {
    title: 'Androidの場合',
    steps: ['LINEで、保存したいトークルームを開きます。', '右上の「≡」（メニュー）をタップします。', '「その他」→「トーク履歴を送信」をタップします。', '「テキストで送信」を選びます。', 'Googleドライブやメールなどを選んで、.txtファイルを保存します。'],
  },
  howTip: 'そのあと、保存した.txtファイルをスマートフォンまたはパソコンからConversaPDFにドロップしてください。WhatsAppの場合は、トークの名前をタップして「トークをエクスポート」から.zipを書き出せます。',
  usesTitle: '主な用途',
  uses: [
    { title: '裁判・弁護士への相談', text: '元ファイルのハッシュ値つきの、ページ番号の入った整ったPDFに。スクリーンショットの山よりずっと分かりやすくなります。' },
    { title: '賃貸・保険・トラブル', text: '大家さんや会社、保険会社との取り決めを、日付と時刻つきで示せます。' },
    { title: '思い出の保存', text: '大切な人とのトークを、読み返したり印刷したりできる形で残せます。' },
  ],
  pricingTitle: 'シンプルな料金',
  pricingIntro: `テキストPDFは、トークの長さに関係なく無料です。1回のお支払いで写真つきと「証拠用」版も利用できます。サブスクリプションもアカウントも不要です。`,
  privacySection: {
    title: 'プライバシーとセキュリティ',
    points: [
      { title: '端末の中で処理', text: 'ファイルの読み込みもPDFの作成もブラウザ内で行います。トークの内容が当社のサーバーに送られることはありません。' },
      { title: 'アカウント不要、保存なし', text: '会員登録は不要です。メッセージも写真も一切保管しません。タブを閉じれば何も残りません。' },
      { title: '安全な決済', text: 'お支払いは正規販売代理店のPolarが処理します。カード情報が当社に伝わることはありません。' },
    ],
  },
  faqTitle: 'よくある質問',
  faqs: [
    { q: '無料で使えますか？', a: `はい。テキストPDFはメッセージ数の制限なし、アカウントなしで無料です。写真つきPDFと「証拠用」版は、両方あわせて¥800（1回払い）です。100件までのトークなら写真つきも無料です。` },
    { q: 'LINEのトーク履歴にも対応していますか？', a: 'はい。LINEの「トーク履歴を送信」で保存した.txtファイルをドロップするだけです。日付・時刻・送信者を読み取って、PDFにします。' },
    { q: 'WhatsAppやInstagramにも対応していますか？', a: 'はい。WhatsAppの.zipまたは.txt、InstagramやMessengerのJSONエクスポートに対応しています。エクスポート方法はガイドで説明しています。' },
    { q: 'トークがサーバーにアップロードされますか？', a: 'いいえ。ファイルの読み込みもPDFの作成も、ブラウザの中だけで行います。トークも写真も、端末の外には出ません。' },
    { q: '写真もPDFに入りますか？', a: 'WhatsAppでメディアつきでエクスポートした場合は、「写真つき」と「証拠用」で、写真が元の位置に入ります。LINEのトーク履歴は仕様上テキストのみのため、写真は「[写真]」のように表示されます。' },
    { q: '相手に通知されますか？', a: 'いいえ。トーク履歴を書き出しても、ほかの参加者には通知されません。' },
    { q: '裁判の証拠として使えますか？', a: 'スクリーンショットよりも、整理された完全なPDFのほうがずっと役に立ちます。「証拠用」には元ファイルのSHA-256ハッシュ値が付くため、改変されていないことを示せます。ただし、証拠として採用されるかどうかは裁判所が判断しますので、必ず弁護士にご相談ください。' },
    { q: 'グループトークでも使えますか？', a: 'はい。参加者ごとに名前と色が分かれて表示されます。' },
    { q: 'スタンプやボイスメッセージはどうなりますか？', a: 'PDFでは再生できないため、元の位置に「ファイルはエクスポートに含まれていません」などの表示で残ります。' },
    { q: 'スマートフォンでも使えますか？', a: 'はい、iPhoneでもAndroidでも使えます。写真の多い長いトークは、パソコンのほうが速く処理できます。' },
    { q: 'ファイルが認識されない場合は？', a: 'LINEの「トーク履歴を送信」やWhatsAppの「トークをエクスポート」で書き出したファイルを、変更せずにそのままドロップしてください。それでも解決しない場合はご連絡ください。' },
    { q: '返金はできますか？', a: `はい。14日以内であれば、理由を問わず返金いたします。ご連絡ください。` },
  ],
  footer: {
    legal: '運営者情報',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    refund: '返金ポリシー',
    notAffiliated: 'ConversaPDFは、LINE、WhatsApp、Instagram、Messenger、Metaとは提携していません。各名称は、それぞれの権利者の商標です。',
    twemoji: '絵文字：Twemoji（CC-BY 4.0）',
    languages: '言語',
  },
};

export const pdfJa: PdfStrings = {
  page: (n, t) => `${n} / ${t} ページ`,
  conversation: (a) => `${a}のトーク`,
  participants: '参加者',
  period: '期間',
  messages: 'メッセージ数',
  sourceFile: '元ファイル',
  fileFingerprint: 'エクスポートファイルのSHA-256ハッシュ値',
  generatedOn: '作成日',
  proofTitle: 'トーク記録',
  proofNote: (a) =>
    `本書は、${a}からエクスポートされたファイルの内容をそのまま再現したものです。SHA-256ハッシュ値により、元のファイルが改変されていないことを確認できます。同じファイルから再計算すれば、同一の値になります。本書は認証でも法的助言でもなく、証拠としての価値は裁判所が判断します。`,
  attachment: '添付ファイル',
  photoMissing: '写真はエクスポートに含まれていません',
  mediaOmitted: 'ファイルはエクスポートに含まれていません',
  deleted: '削除されたメッセージ',
  previewWatermark: 'プレビュー',
  previewEnd: 'プレビューはここまでです。完全なPDFは conversapdf.com でダウンロードできます。',
  phonesHidden: 'この文書の作成者の希望により、電話番号の一部を伏せています。元のファイルは変更されていません。',
  notAffiliated: 'ConversaPDFは、LINE、WhatsApp、Instagram、Messenger、Metaとは提携していません。',
};

export const freeJa: FreeStrings = {
  free: '無料',
  freeNote: (n) => `このトークは${n}件以下のため、テキストPDFと写真つきPDFは無料です。`,
  badge: `テキストPDFは無料・件数制限なし`,
  download: '無料でダウンロード',
};

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

export const legalJa: Record<LegalSlug, LegalPage> = {
  privacy: {
    title: 'プライバシーポリシー',
    sections: [
      { h: 'トークは端末の外に出ません', p: ['エクスポートしたファイルの読み込みも、PDFの作成も、お使いのブラウザの中で直接行われます。当社は、お客様のトークや写真をアップロード、保管、閲覧することはありません。'] },
      { h: 'お支払い', p: ['お支払いは、正規販売代理店（Merchant of Record）であるPolar（polar.sh）が処理します。Polarは、お支払い情報とメールアドレスを、Polar自身のプライバシーポリシーに従って取り扱います。当社が受け取るのは、お支払いの確認のみです。'] },
      { h: '技術的なデータ', p: ['当社のホスティング事業者（Cloudflare）は、サイトの運営と安全確保のために、IPアドレスなどの技術的なデータを記録します。訪問数は、GoatCounterにより、Cookieを使わず匿名で計測しています。'] },
      { h: 'お客様の権利', p: [`開示、訂正、削除などのご請求は、${mail} までご連絡ください。`] },
    ],
  },
  terms: {
    title: '利用規約',
    sections: [
      { h: 'サービスについて', p: ['ConversaPDFは、LINEやWhatsAppなどからエクスポートしたトーク履歴をPDFに変換するサービスです。テキストPDFは無料で、写真つきPDFと「証拠用」版は1つのトークにつき1回のお支払いでご利用いただけます。'] },
      { h: 'お客様の責任', p: ['ご自身が参加している、または利用する権利のあるトークのみを変換してください。ほかの参加者のプライバシーを尊重してください。'] },
      { h: '証拠としての利用', p: ['ConversaPDFは、認証サービスでも法律事務所でもありません。書類の証拠としての価値は、裁判所が判断します。'] },
      { h: 'ご購入', p: ['ご購入は、正規販売代理店であるPolar（polar.sh）を通じて行われ、Polarの販売条件も適用されます。'] },
    ],
  },
  refund: {
    title: '返金ポリシー',
    sections: [
      { h: '返金', p: [`理由を問わず、ご満足いただけない場合は、お支払いから14日以内に ${mail} までご連絡ください。代金を返金いたします。`] },
      { h: 'デジタルコンテンツ', p: ['PDFは、すぐに提供されるデジタルコンテンツです。ダウンロードを開始した時点で、サービスの提供が始まることに同意したものとみなされ、撤回の権利は失われます。ただし、上記の返金保証は引き続き適用されます。'] },
    ],
  },
  legal: {
    title: '運営者情報',
    sections: [
      { h: '運営者', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'お問い合わせ', p: [mail] },
      { h: 'ホスティング', p: [`${l.host.name}、${l.host.address}`] },
      { h: '商標について', p: ['LINE、WhatsApp、Instagram、Messenger、Metaは、それぞれの権利者の商標です。ConversaPDFは、これらの企業とは提携していません。'] },
    ],
  },
};
