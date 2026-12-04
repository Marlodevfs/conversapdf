import type { Guide, GuideChrome } from './types';

/** Korean guides. DRAFT: not reviewed by a native speaker (see hiddenLocales in config/site.ts). */
export const chromeKo: GuideChrome = {
  guidesTitle: '가이드',
  guidesIntro: '대화 내용을 내보내고, 인쇄하고, 보관하는 방법을 단계별로 안내합니다.',
  related: '다른 가이드',
  toolTitle: '지금 대화 변환하기',
  breadcrumbHome: '홈',
};

export const guidesKo: Guide[] = [
  {
    key: 'kakao',
    slug: 'kakaotalk-chat-pdf',
    label: '카카오톡 대화를 PDF로 저장하는 방법',
    metaTitle: '카카오톡 대화를 PDF로 저장하는 방법 (iPhone·Android) | ConversaPDF',
    metaDescription: '카카오톡 대화 내용을 내보내 날짜와 시간이 있는 깔끔한 PDF로 변환하는 방법. 설치가 필요 없고 대화는 브라우저 밖으로 나가지 않습니다.',
    h1: '카카오톡 대화를 PDF로 저장하는 방법',
    intro:
      '카카오톡에는 ‘PDF로 저장’ 버튼이 없지만, 대화 내용을 텍스트 파일(.txt)로 내보낼 수 있습니다. 그 파일을 ConversaPDF에 놓으면 이름, 날짜, 시간이 있는 깔끔한 PDF가 몇 초 만에 만들어집니다. 모든 처리는 브라우저 안에서 이루어집니다.',
    sections: [
      {
        h: '카카오톡에서 대화 내보내기',
        steps: [
          '카카오톡을 열고 저장할 채팅방을 엽니다.',
          '오른쪽 위의 메뉴(≡)를 누릅니다.',
          '설정(⚙)을 누른 뒤 ‘대화 내용 내보내기’를 선택합니다.',
          '‘텍스트 메시지만 보내기’를 선택합니다.',
          '공유 메뉴에서 iPhone은 ‘파일에 저장’, Android는 구글 드라이브나 이메일 등을 선택해 .txt 파일을 저장합니다.',
        ],
      },
      {
        h: '파일을 PDF로 만들기',
        steps: [
          '브라우저에서 conversapdf.com을 엽니다.',
          '‘파일 선택’을 누르고 저장한 .txt 파일을 선택합니다.',
          '본인을 선택하면 본인의 메시지가 오른쪽에 표시됩니다. 필요한 기간만 선택할 수도 있습니다.',
          '무료 미리보기를 확인한 뒤 PDF를 다운로드합니다.',
        ],
      },
      {
        h: '참고',
        bullets: [
          '파일 이름은 ‘KakaoTalk_Chat_○○○.txt’ 또는 ‘Talk_날짜.txt’ 같은 형태입니다.',
          '텍스트로 내보내면 사진, 동영상, 이모티콘은 ‘사진’, ‘이모티콘’ 등으로 표시되며 이미지 자체는 PDF에 들어가지 않습니다.',
          '파일 이름이나 내용을 수정하지 마세요. ‘증거용’은 원본 파일의 해시값을 기록합니다.',
          'PC 버전이나 .csv로 저장한 파일도 읽을 수 있습니다. 인식되지 않으면 문의해 주세요.',
        ],
      },
    ],
    faqs: [
      { q: '‘대화 내용 내보내기’는 어디에 있나요?', a: '채팅방 오른쪽 위의 메뉴(≡)에서 설정(⚙)을 누르면 있습니다. 카카오톡 버전에 따라 표시가 다를 수 있습니다.' },
      { q: '앱을 설치해야 하나요?', a: '아니요. 카카오톡과 브라우저만 있으면 됩니다. ConversaPDF는 브라우저 안에서 동작하며 대화를 서버로 보내지 않습니다.' },
      { q: '상대방에게 알림이 가나요?', a: '아니요. 대화를 내보내도 다른 참여자에게는 알림이 가지 않습니다.' },
    ],
  },
];
