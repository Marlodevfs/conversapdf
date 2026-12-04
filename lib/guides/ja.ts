import type { Guide, GuideChrome } from './types';

/** Japanese guides. DRAFT: not reviewed by a native speaker (see hiddenLocales in config/site.ts). */
export const chromeJa: GuideChrome = {
  guidesTitle: 'ガイド',
  guidesIntro: 'トーク履歴の書き出し、印刷、保存のための手順ガイドです。',
  related: 'ほかのガイド',
  toolTitle: '今すぐトークを変換',
  breadcrumbHome: 'ホーム',
};

export const guidesJa: Guide[] = [
  {
    key: 'line',
    slug: 'line-talk-history-pdf',
    label: 'LINEのトーク履歴をPDFにする方法',
    metaTitle: 'LINEのトーク履歴をPDFで保存する方法（iPhone・Android） | ConversaPDF',
    metaDescription: 'LINEのトーク履歴を書き出して、日付と時刻つきの読みやすいPDFに変換する手順。インストール不要で、トークはブラウザの外に出ません。',
    h1: 'LINEのトーク履歴をPDFで保存する方法',
    intro:
      'LINEには「PDFで保存」というボタンはありませんが、トーク履歴をテキストファイル（.txt）として書き出せます。そのファイルをConversaPDFにドロップすれば、名前・日付・時刻つきの整ったPDFが数秒でできます。処理はすべてブラウザの中で行われます。',
    sections: [
      {
        h: 'LINEからトーク履歴を書き出す',
        steps: [
          'LINEを開き、保存したいトークルームを開きます。',
          '右上の「≡」（メニュー）をタップします。',
          '「その他」をタップし、「トーク履歴を送信」を選びます。',
          '「テキストで送信」を選びます。',
          '共有メニューで、iPhoneなら「“ファイル”に保存」、AndroidならGoogleドライブやメールなどを選び、.txtファイルを保存します。',
        ],
      },
      {
        h: 'ファイルをPDFにする',
        steps: [
          'ブラウザでconversapdf.comを開きます。',
          '「ファイルを選択」をタップし、保存した.txtファイルを選びます。',
          'あなたの名前を選ぶと、あなたのメッセージが右側に表示されます。必要な期間だけに絞ることもできます。',
          '無料プレビューを確認してから、PDFをダウンロードします。',
        ],
      },
      {
        h: 'ポイント',
        bullets: [
          'ファイル名は「[LINE] ○○とのトーク履歴.txt」のようになります。',
          'LINEの書き出しはテキストのみです。写真・動画・スタンプは「[写真]」「[スタンプ]」のように表示され、画像そのものはPDFに入りません。',
          'ファイルの名前や中身は変更しないでください。「証拠用」は元ファイルのハッシュ値を記録します。',
          'LINEの表示言語によって、ファイル内の日付の書式が変わります。ConversaPDFは主な書式に対応していますが、認識されない場合はご連絡ください。',
        ],
      },
    ],
    faqs: [
      { q: '「トーク履歴を送信」はどこにありますか？', a: 'トークルームの右上にある「≡」→「その他」→「トーク履歴を送信」です。LINEのバージョンによって、表示が異なる場合があります。' },
      { q: 'アプリのインストールは必要ですか？', a: 'いいえ。LINEとブラウザだけで使えます。ConversaPDFはブラウザの中で動作し、トークをサーバーに送信しません。' },
      { q: '相手に通知されますか？', a: 'いいえ。トーク履歴を書き出しても、ほかの参加者には通知されません。' },
    ],
  },
];
