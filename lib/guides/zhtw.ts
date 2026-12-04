import type { Guide, GuideChrome } from './types';

/** Traditional Chinese guides. DRAFT: not reviewed by a native speaker (see hiddenLocales in config/site.ts). */
export const chromeZhTw: GuideChrome = {
  guidesTitle: '教學',
  guidesIntro: '逐步說明如何匯出、列印與保存聊天記錄。',
  related: '更多教學',
  toolTitle: '立即轉換您的聊天記錄',
  breadcrumbHome: '首頁',
};

export const guidesZhTw: Guide[] = [
  {
    key: 'line',
    slug: 'line-chat-history-pdf',
    label: '如何將 LINE 聊天記錄存成 PDF',
    metaTitle: '如何將 LINE 聊天記錄存成 PDF（iPhone、Android） | ConversaPDF',
    metaDescription: '匯出 LINE 聊天記錄，轉成附日期與時間、清楚易讀的 PDF。免安裝，聊天內容不會離開您的瀏覽器。',
    h1: '如何將 LINE 聊天記錄存成 PDF',
    intro:
      'LINE 沒有「儲存成 PDF」的按鈕，但可以把聊天記錄匯出成文字檔（.txt）。將該檔案拖放到 ConversaPDF，幾秒鐘就能得到有姓名、日期和時間的整齊 PDF。所有處理都在瀏覽器內完成。',
    sections: [
      {
        h: '從 LINE 匯出聊天記錄',
        steps: [
          '開啟 LINE，進入要保存的聊天室。',
          '點選右上角的「≡」選單。',
          '點選「其他設定」，再選擇「傳送聊天記錄」。',
          '選擇「以文字檔傳送」。',
          '在分享選單中，iPhone 選擇「儲存到「檔案」」，Android 選擇 Google 雲端硬碟或電子郵件，儲存 .txt 檔。',
        ],
      },
      {
        h: '把檔案轉成 PDF',
        steps: [
          '在瀏覽器中開啟 conversapdf.com。',
          '點選「選擇檔案」，選取儲存的 .txt 檔。',
          '選擇您是哪一位，您的訊息就會顯示在右側；若只需要一部分，也可以設定日期範圍。',
          '確認免費預覽後，下載完整的 PDF。',
        ],
      },
      {
        h: '小提醒',
        bullets: [
          '檔名類似「[LINE] 與○○的聊天記錄.txt」。',
          'LINE 只會匯出文字：照片、影片和貼圖會顯示為「[照片]」「[貼圖]」等，圖片本身不會放進 PDF。',
          '請勿更改檔名或內容：「證據版」會記錄原始檔案的雜湊值。',
          '檔案中的日期格式會依 LINE 的顯示語言而不同。ConversaPDF 支援常見格式；若無法辨識，請與我們聯絡。',
        ],
      },
    ],
    faqs: [
      { q: '「傳送聊天記錄」在哪裡？', a: '在聊天室右上角的「≡」→「其他設定」。依 LINE 版本不同，名稱可能略有差異。' },
      { q: '需要安裝 App 嗎？', a: '不需要。只要 LINE 和瀏覽器即可。ConversaPDF 在瀏覽器中運作，不會把您的聊天記錄上傳到伺服器。' },
      { q: '對方會收到通知嗎？', a: '不會。匯出聊天記錄不會通知其他參與者。' },
    ],
  },
];
