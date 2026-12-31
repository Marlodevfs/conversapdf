/**
 * Traditional Chinese (Taiwan) texts. DRAFT: not reviewed by a native speaker,
 * so `zh-tw` is listed in `hiddenLocales` (config/site.ts): out of the sitemap,
 * hreflang and language menu, with `noindex`. Review checklist: docs/LOCALES.md.
 */
import { siteConfig } from '@/config/site';
import type { FreeStrings } from '@/lib/screens/i18n';
import type { PdfStrings } from './pdf';
import type { UiStrings } from './ui';
import type { LegalPage, LegalSlug } from './legal';

export const uiZhTw: UiStrings = {
  langName: '繁體中文',
  meta: {
    title: 'LINE、WhatsApp 聊天記錄轉 PDF | ConversaPDF',
    description:
      '將 LINE 或 WhatsApp 的聊天記錄轉成清楚易讀、附日期與時間的 PDF。適合提供給律師、作為證據或留作紀念。所有處理都在瀏覽器內完成，不需上傳。',
  },
  nav: { how: '使用方式', pricing: '價格', faq: '常見問題', convert: '轉成 PDF', convertShort: '轉換', toPdf: '想要聊天記錄的 PDF 嗎？' },
  hero: {
    also: ['也支援 ', '、', '。'],
    kicker: 'LINE・WhatsApp 聊天記錄 → PDF',
    title: '把 LINE、WhatsApp 聊天記錄轉成可直接出示的 PDF',
    subtitle: '姓名、日期、時間和照片都在原本的位置，完全不必上傳。適合律師諮詢、訴訟、租屋糾紛，或單純留作紀念。',
    privacy: '您的聊天內容不會離開您的裝置：一切都在瀏覽器中處理。',
  },
  tool: {
    drop: '將聊天記錄匯出檔拖放到這裡',
    dropMobile: '選擇聊天記錄匯出檔',
    dropHint: 'LINE 的 .txt、WhatsApp 的 .zip、Instagram 或 Messenger 的匯出檔（JSON）',
    choose: '選擇檔案',
    noExport: '還沒有匯出檔？查看匯出方法',
    loading: '正在讀取聊天記錄…',
    errors: {
      'no-chat-file': '在 .zip 中找不到聊天記錄。請重新匯出聊天記錄。',
      'bad-zip': '無法開啟這個 .zip 檔。請試著重新匯出聊天記錄。',
      'snap-no-json': '這個 Snapchat 匯出檔不含 JSON 格式的聊天記錄。請到「設定」›「我的資料」重新申請，並開啟聊天記錄和 JSON 檔案。',
      'snap-empty': '這個 Snapchat 匯出檔沒有任何已儲存的訊息。Snapchat 只會匯出儲存在聊天中的訊息。',
      empty: '檔案是空的。',
      'not-whatsapp': '這個檔案看起來不是 LINE、WhatsApp、Instagram 或 Messenger 的匯出檔。請參考我們的教學匯出聊天記錄。',
      'not-text': '這是圖片、PDF 或其他文件，不是聊天記錄的匯出檔。請不要用截圖，改用 LINE 聊天室的「≡」→「其他設定」→「傳送聊天記錄」→「以文字檔傳送」儲存 .txt 檔後再選擇（WhatsApp 請用「匯出對話」的 .zip 或 .txt）。',
      generic: '發生錯誤，請再試一次。',
      payment: '尚未確認您的付款。請等一分鐘後再按一次按鈕，不會重複扣款。若仍然失敗，請與我們聯絡。',
      'too-big': '檔案對這個瀏覽器來說太大。請改用電腦，或匯出不含媒體的聊天記錄。',
    },
    summary: '聊天記錄已就緒',
    participants: '參與者',
    messages: '訊息',
    photos: '照片',
    period: '期間',
    me: '您是哪一位？（您的訊息會顯示在右側）',
    meNone: '不指定',
    from: '從',
    to: '到',
    preview: '查看免費預覽',
    previewing: '正在準備預覽…',
    choosePlan: '選擇您的 PDF',
    buy: '下載',
    generating: '正在建立 PDF…',
    preparingPhotos: (d, t) => `正在準備照片（${d}/${t}）…`,
    downloaded: 'PDF 已完成！已開始下載。',
    downloadAgain: '再次下載',
    another: '轉換其他聊天記錄',
    paidReload: '已收到付款。請重新選擇聊天記錄以下載 PDF。',
    threadsTitle: '要轉換哪一段對話？',
    threadsHint: (n) => `您的匯出檔包含 ${n} 段對話，請選擇一段。`,
    threadsSearch: '搜尋名稱',
    threadsCount: (n) => `${n.toLocaleString('zh-TW')} 則訊息`,
    threadsCancel: '取消',
  },
  plans: {
    text: { name: '文字版', desc: '完整聊天記錄，依序排列並附頁碼。', features: ['姓名、日期與時間', '頁碼', '附件以檔名標示'] },
    photos: { name: '含照片', desc: '照片顯示在聊天記錄中的原位。', features: ['包含「文字版」的一切', '照片直接顯示在聊天中', '最適合保存回憶', '100 則訊息以內免費'] },
    proof: { name: '證據版', desc: '適用於律師或訴訟：封面、訊息編號，以及證明檔案未經修改的雜湊值。', features: ['包含「文字版」的一切', '列出參與者與期間的封面', '原始檔案的 SHA-256 雜湊值', '精確到秒的時間（原始檔有提供時）', '訊息編號，方便引用'] },
  },
  oneTime: '每段聊天記錄一次付費',
  howTitle: '如何匯出 LINE 聊天記錄',
  howIntro: 'LINE 可以將每個聊天室的記錄匯出成文字檔，不包含照片和影片。',
  iphone: {
    title: '在 iPhone 上',
    steps: ['在 LINE 中開啟要保存的聊天室。', '點選右上角的「≡」選單。', '點選「其他設定」，再選擇「傳送聊天記錄」。', '選擇「以文字檔傳送」。', '選擇「儲存到「檔案」」，儲存 .txt 檔。'],
  },
  android: {
    title: '在 Android 上',
    steps: ['在 LINE 中開啟要保存的聊天室。', '點選右上角的「≡」選單。', '點選「其他設定」，再選擇「傳送聊天記錄」。', '選擇「以文字檔傳送」。', '選擇 Google 雲端硬碟或電子郵件，儲存 .txt 檔。'],
  },
  howTip: '接著用手機或電腦把儲存的 .txt 檔拖放到 ConversaPDF。WhatsApp 則可點選聊天名稱，選擇「匯出聊天記錄」取得 .zip 檔。',
  usesTitle: '用途',
  uses: [
    { title: '訴訟與律師諮詢', text: '附有原始檔案雜湊值、編有頁碼的整齊 PDF，比一堆螢幕截圖清楚得多。' },
    { title: '租屋、保險與求償', text: '以日期和時間呈現與房東、公司或保險公司達成的約定。' },
    { title: '紀念', text: '把與重要的人的聊天記錄連同照片保存下來，方便重讀或列印。' },
  ],
  pricingTitle: '簡單明瞭的價格',
  pricingIntro: `無論聊天記錄多長，文字版 PDF 都免費。一次付費即可加上照片與「證據版」，不需訂閱，也不需帳號。`,
  privacySection: {
    title: '隱私與安全',
    points: [
      { title: '在您的裝置上處理', text: '讀取檔案和建立 PDF 都在您的瀏覽器中進行，您的聊天記錄不會傳送到我們的伺服器。' },
      { title: '無需帳號，不留存資料', text: "不必註冊。我們不保存您的任何訊息或照片。" },
      { title: '安全付款', text: '付款由我們的授權經銷商 Polar 處理，我們不會看到您的信用卡資料。' },
    ],
  },
  faqTitle: '常見問題',
  faqs: [
    { q: '免費嗎？', a: `是的：文字版 PDF 免費，不限訊息數量，也不需帳號。含照片的 PDF 與「證據版」合計 NT$160（一次付費）。100 則訊息以內，含照片的 PDF 也免費。` },
    { q: '支援 LINE 嗎？', a: '支援。只要拖放用 LINE「傳送聊天記錄」儲存的 .txt 檔，系統就會讀取日期、時間與傳送者並轉成 PDF。' },
    { q: '也支援 WhatsApp 和 Instagram 嗎？', a: '支援。可使用 WhatsApp 的 .zip 或 .txt，以及 Instagram、Messenger 的 JSON 匯出檔。教學中說明了匯出方式。' },
    { q: '我的聊天記錄會上傳到伺服器嗎？', a: '不會。讀取檔案和建立 PDF 都直接在您的瀏覽器中完成，聊天記錄和照片不會離開您的裝置。' },
    { q: '照片會放進 PDF 嗎？', a: '若以含媒體的方式匯出 WhatsApp 聊天記錄，「含照片」與「證據版」會把照片放在原位。LINE 的匯出檔只有文字，因此照片會顯示為「[照片]」之類的標示。' },
    { q: '對方會知道我匯出了聊天記錄嗎？', a: '不會。匯出聊天記錄不會通知其他參與者。' },
    { q: '可以在法庭上當作證據嗎？', a: '清楚完整的 PDF 比螢幕截圖有用得多，「證據版」附有原始檔案的 SHA-256 雜湊值，可用來確認某個檔案就是製作 PDF 時所用的檔案。不過證據是否被採納由法院決定：請務必諮詢您的律師。' },
    { q: '群組聊天也可以嗎？', a: '可以。每位參與者會以不同顏色顯示姓名。' },
    { q: '貼圖和語音訊息會怎麼處理？', a: 'PDF 無法播放聲音或影片，因此會在原位標示為「檔案未包含在匯出中」等文字。' },
    { q: '可以在手機上使用嗎？', a: '可以，iPhone 和 Android 都行。照片很多的超長聊天記錄用電腦會更快。' },
    { q: '我的檔案無法辨識，怎麼辦？', a: '請確認使用的是 LINE 的「傳送聊天記錄」或 WhatsApp 的「匯出聊天記錄」，並且不要修改檔案直接拖放。若仍無法辨識，請與我們聯絡。' },
    { q: "購買後可以再次製作 PDF 嗎？", a: "您的購買記錄會存在這個瀏覽器中，且僅適用於這個檔案。您可以更改日期或選項，不限次數重新製作 PDF。購買記錄不會轉移到其他裝置或瀏覽器；若清除瀏覽器資料或重新匯出聊天記錄，也會失效。請保留您的 PDF 與原始檔案。有問題嗎？請來信。" },
    { q: '可以退款嗎？', a: `可以：14 天內不問原因，來信告訴我們即可退款。` },
  ],
  footer: {
    legal: '營運者資訊',
    privacy: '隱私權政策',
    terms: '使用條款',
    refund: '退款政策',
    notAffiliated: 'ConversaPDF 與 LINE、KakaoTalk、WhatsApp、Snapchat、Instagram、Messenger 或 Meta 無關聯。上述名稱皆為各權利人的商標。',
    twemoji: '表情符號：Twemoji（CC-BY 4.0）。',
    languages: '語言',
  },
};

export const pdfZhTw: PdfStrings = {
  page: (n, t) => `第 ${n} 頁，共 ${t} 頁`,
  conversation: (a) => `${a} 聊天記錄`,
  participants: '參與者',
  period: '期間',
  messages: '訊息數',
  sourceFile: '來源檔案',
  fileFingerprint: '匯出檔案的 SHA-256 雜湊值',
  generatedOn: '文件產生日期',
  proofTitle: '對話紀錄',
  proofNote: (a) =>
    `本文件忠實呈現從 ${a} 匯出的檔案內容。SHA-256 雜湊值可用來確認來源檔案自本文件建立後未被更動：對同一個檔案重新計算，會得到相同的結果。本文件並非認證，亦非法律意見；其作為證據的效力由法院判斷。`,
  attachment: '附件',
  photoMissing: '匯出中未包含此照片',
  mediaOmitted: '匯出中未包含此檔案',
  deleted: '已刪除的訊息',
  previewWatermark: '預覽',
  previewEnd: '預覽結束。請至 conversapdf.com 下載完整 PDF。',
  phonesHidden: '應文件產生者的要求，電話號碼已部分隱藏。原始檔案並未變更。',
  notAffiliated: 'ConversaPDF 與 LINE、KakaoTalk、WhatsApp、Snapchat、Instagram、Messenger 或 Meta 無關聯。',
};

export const freeZhTw: FreeStrings = {
  free: '免費',
  freeNote: (n) => `這段聊天記錄在 ${n} 則訊息以內：文字版 PDF 與含照片 PDF 皆免費。`,
  badge: `文字版 PDF 免費，不限訊息數量`,
  download: '免費下載',
};

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

export const legalZhTw: Record<LegalSlug, LegalPage> = {
  privacy: {
    title: '隱私權政策',
    sections: [
      { h: '您的聊天記錄不會離開裝置', p: ["您選擇的檔案會在瀏覽器中讀取，PDF 也在瀏覽器中建立。我們不會上傳、保存或查看您的聊天記錄或照片。"] },
      { h: "留在您裝置上的資料", p: ["瀏覽器會以檔案計算出的代碼記住您已付款的檔案，不會記錄內容。付款期間，聊天記錄也會暫存在您的裝置上，以防頁面重新載入。付款結束後即刪除；若您在此之前關閉頁面，則會在下次造訪時刪除。您可以在瀏覽器中刪除本網站的資料，將其全部清除。"] },
      { h: '付款', p: ["付款由我們的銷售代理商（Merchant of Record）Polar（polar.sh）依其自身的隱私權政策處理。我們看不到您的信用卡資料。在 Polar 中，我們可以看到您的訂單與電子郵件地址。"] },
      { h: '技術資料', p: ["我們的主機供應商（Cloudflare）為了網站運作與安全，會記錄 IP 位址等技術資料。點擊付款時，開啟付款視窗的程式會從 jsDelivr 載入，因此 jsDelivr 也會收到您的 IP 位址。GoatCounter 會統計造訪次數與部分操作（加入檔案、建立 PDF、點擊購買），不使用 Cookie，也不保存 IP 位址。您的聊天內容絕不會被傳送。"], links: true },
      { h: '您的權利', p: [`您可寫信至 ${mail} 行使查詢、更正與刪除的權利。`, "您也可以聯絡所在國家的資料保護主管機關。"] },
    ],
  },
  terms: {
    title: '使用條款',
    sections: [
      { h: '服務內容', p: ["ConversaPDF 可將從 LINE、WhatsApp、Instagram、Messenger 與 KakaoTalk 匯出的聊天記錄，以及任何通訊軟體的截圖轉成 PDF。文字版 PDF 免費。含照片的 PDF 在 100 則訊息以內免費，超過則需付費。「證據版」需付費。截圖的一般 PDF 在 2 張以內免費。一次購買適用於一段聊天記錄。"] },
      { h: '您的責任', p: ['請只轉換您本身參與或有權使用的聊天記錄，並尊重其他參與者的隱私。'] },
      { h: '作為證據使用', p: ['ConversaPDF 並非認證服務，也不是律師事務所。文件作為證據的效力由法院判斷。'] },
      { h: '購買', p: ['購買透過我們的銷售代理商 Polar（polar.sh）進行，Polar 的銷售條款同樣適用。', "價格會在購買前顯示，且已含稅：即為您實際支付的金額。"] },
      { h: "您的購買", p: ["您的購買記錄會存在這個瀏覽器中，且僅適用於這個檔案。您可以更改日期或選項，不限次數重新製作 PDF。購買記錄不會轉移到其他裝置或瀏覽器；若清除瀏覽器資料或重新匯出聊天記錄，也會失效。請保留您的 PDF 與原始檔案。有問題嗎？請來信。"] },
    ],
  },
  refund: {
    title: '退款政策',
    sections: [
      { h: '退款', p: [`無論任何原因，若您不滿意，請於付款後 14 天內來信 ${mail}，我們將為您退款。`] },
      { h: '數位內容', p: ['PDF 是立即交付的數位內容。開始下載即表示您同意服務開始履行，這將終止撤回權；但我們仍適用上述退款保證。'] },
    ],
  },
  legal: {
    title: '營運者資訊',
    sections: [
      { h: '營運者', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: '聯絡方式', p: [mail] },
      { h: '主機服務', p: [`${l.host.name}, ${l.host.address}`] },
      { h: '商標', p: ["WhatsApp、Instagram、Messenger、Meta、LINE 與 KakaoTalk 為各權利人的商標。ConversaPDF 與這些公司無關聯。"] },
    ],
  },
};
