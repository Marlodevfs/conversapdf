/**
 * Korean texts. DRAFT: not reviewed by a native speaker, so `ko` is listed in
 * `hiddenLocales` (config/site.ts): out of the sitemap, hreflang and language
 * menu, with `noindex`. Review checklist: docs/LOCALES.md.
 */
import { siteConfig } from '@/config/site';
import type { FreeStrings } from '@/lib/screens/i18n';
import type { PdfStrings } from './pdf';
import type { UiStrings } from './ui';
import type { LegalPage, LegalSlug } from './legal';

export const uiKo: UiStrings = {
  langName: '한국어',
  meta: {
    title: '카카오톡·WhatsApp 대화를 PDF로 변환 | ConversaPDF',
    description:
      '카카오톡과 WhatsApp 대화 내용을 날짜와 시간이 있는 깔끔한 PDF로 변환하세요. 변호사 제출, 증거 자료, 추억 보관에 좋습니다. 모든 처리는 브라우저에서 이루어지며 업로드가 필요 없습니다.',
  },
  nav: { how: '사용 방법', pricing: '요금', faq: '자주 묻는 질문', convert: 'PDF로 변환', convertShort: '변환', toPdf: '대화 내용을 PDF로 만들고 싶으신가요?' },
  hero: {
    also: ['', ', ', '도 지원합니다.'],
    kicker: '카카오톡·WhatsApp 대화 → PDF',
    title: '카카오톡과 WhatsApp 대화를 바로 보여줄 수 있는 PDF로',
    subtitle: '이름, 날짜, 시간, 사진이 원래 순서 그대로. 아무것도 업로드하지 않습니다. 변호사 상담, 소송, 임대 분쟁, 추억 보관에 사용하세요.',
    privacy: '대화 내용은 기기 밖으로 나가지 않습니다. 모든 처리는 브라우저 안에서 이루어집니다.',
  },
  tool: {
    drop: '대화 내보내기 파일을 여기에 놓으세요',
    dropMobile: '대화 내보내기 파일을 선택하세요',
    dropHint: '카카오톡 .txt 또는 .csv, LINE .txt, WhatsApp .zip, Instagram·Messenger 내보내기(JSON)',
    choose: '파일 선택',
    noExport: '아직 파일이 없나요? 내보내는 방법 보기',
    loading: '대화를 읽는 중…',
    errors: {
      'no-chat-file': 'zip 파일에서 대화를 찾지 못했습니다. 대화를 다시 내보내 주세요.',
      'bad-zip': '이 zip 파일을 열 수 없습니다. 대화를 다시 내보내 보세요.',
      'snap-no-json': '이 Snapchat 내보내기에는 JSON 형식의 대화가 없습니다. 설정 › 내 데이터에서 채팅 기록과 JSON 파일을 켜고 다시 요청해 주세요.',
      'snap-empty': '이 Snapchat 내보내기에는 저장된 메시지가 없습니다. Snapchat은 채팅에 저장된 메시지만 내보냅니다.',
      empty: '파일이 비어 있습니다.',
      'not-whatsapp': '이 파일은 카카오톡, LINE, WhatsApp, Instagram, Messenger의 대화 내보내기 파일로 인식되지 않습니다. 내보내는 방법은 가이드를 참고하세요.',
      'not-text': '사진, PDF 같은 문서이며 대화 내보내기 파일이 아닙니다. 앱에서 대화를 텍스트로 내보낸 뒤(카카오톡: 채팅방 설정 → 대화 내용 내보내기, LINE: 대화 내용 보내기 → 텍스트로 보내기) 그 .txt 또는 .zip 파일을 선택하세요.',
      generic: '문제가 발생했습니다. 다시 시도해 주세요.',
      payment: '결제가 아직 확인되지 않았습니다. 1분 정도 기다린 후 버튼을 다시 눌러 주세요. 이중으로 청구되지 않습니다. 계속 실패하면 문의해 주세요.',
      'too-big': '이 브라우저에서 처리하기에는 파일이 너무 큽니다. 컴퓨터에서 시도하거나 미디어 없이 대화를 내보내 보세요.',
    },
    summary: '대화가 준비되었습니다',
    participants: '참여자',
    messages: '메시지',
    photos: '사진',
    period: '기간',
    me: '본인은 누구인가요? (본인의 메시지는 오른쪽에 표시됩니다)',
    meNone: '선택하지 않음',
    from: '시작',
    to: '종료',
    preview: '무료 미리보기',
    previewing: '미리보기를 준비하는 중…',
    choosePlan: 'PDF 선택',
    buy: '다운로드',
    generating: 'PDF를 만드는 중…',
    preparingPhotos: (d, t) => `사진을 준비하는 중 (${d}/${t})…`,
    downloaded: 'PDF가 준비되었습니다. 다운로드가 시작되었습니다.',
    downloadAgain: '다시 다운로드',
    another: '다른 대화 변환',
    paidReload: '결제가 확인되었습니다. 대화를 다시 선택하면 PDF를 다운로드할 수 있습니다.',
    threadsTitle: '어떤 대화를 변환할까요?',
    threadsHint: (n) => `이 내보내기 파일에는 ${n}개의 대화가 들어 있습니다. 하나를 선택하세요.`,
    threadsSearch: '이름 검색',
    threadsCount: (n) => `메시지 ${n.toLocaleString('ko')}개`,
    threadsCancel: '취소',
  },
  plans: {
    text: { name: '텍스트', desc: '전체 대화를 순서대로, 페이지 번호와 함께.', features: ['이름, 날짜, 시간', '페이지 번호', '첨부 파일은 파일 이름으로 표시'] },
    photos: { name: '사진 포함', desc: '사진이 대화 속 원래 위치에 표시됩니다.', features: ['‘텍스트’의 모든 기능', '대화 속에 사진 표시', '추억 보관에 최적', '메시지 100개까지 무료'] },
    proof: { name: '증거용', desc: '변호사나 소송을 위해: 표지, 메시지 번호, 파일이 수정되지 않았음을 보여 주는 해시값.', features: ['‘텍스트’의 모든 기능', '참여자와 기간이 적힌 표지', '원본 파일의 SHA-256 해시값', '초 단위 시간 (원본에 있는 경우)', '인용하기 쉬운 메시지 번호'] },
  },
  oneTime: '대화 1건당 1회 결제',
  howTitle: '카카오톡 대화를 내보내는 방법',
  howIntro: '카카오톡에서는 채팅방별로 대화 내용을 텍스트 파일로 내보낼 수 있습니다.',
  iphone: {
    title: 'iPhone에서',
    steps: ['카카오톡에서 내보낼 채팅방을 엽니다.', '오른쪽 위의 메뉴(≡)를 누릅니다.', '설정(⚙)을 누른 뒤 ‘대화 내용 내보내기’를 선택합니다.', '‘텍스트 메시지만 보내기’를 선택합니다.', '‘파일에 저장’을 선택해 .txt 파일을 저장합니다.'],
  },
  android: {
    title: 'Android에서',
    steps: ['카카오톡에서 내보낼 채팅방을 엽니다.', '오른쪽 위의 메뉴(≡)를 누릅니다.', '설정(⚙)을 누른 뒤 ‘대화 내용 내보내기’를 선택합니다.', '‘텍스트 메시지만 보내기’를 선택합니다.', '구글 드라이브나 이메일 등을 선택해 .txt 파일을 저장합니다.'],
  },
  howTip: '그다음 저장한 .txt 파일을 스마트폰이나 컴퓨터에서 ConversaPDF에 놓으세요. WhatsApp은 대화 이름을 눌러 ‘채팅 내보내기’로 .zip 파일을 만들 수 있습니다.',
  usesTitle: '이런 때 사용하세요',
  uses: [
    { title: '소송과 변호사 상담', text: '원본 파일의 해시값이 포함된, 페이지 번호가 있는 깔끔한 PDF. 캡처 화면 더미보다 훨씬 보기 좋습니다.' },
    { title: '임대, 보험, 분쟁', text: '집주인, 회사, 보험사와 합의한 내용을 날짜와 시간과 함께 보여 줄 수 있습니다.' },
    { title: '추억 보관', text: '소중한 사람과의 대화를 다시 읽거나 인쇄할 수 있는 형태로 간직하세요.' },
  ],
  pricingTitle: '간단한 요금',
  pricingIntro: `텍스트 PDF는 대화 길이와 관계없이 무료입니다. 한 번 결제하면 사진 포함 버전과 ‘증거용’ 버전도 받을 수 있습니다. 구독도 계정도 필요 없습니다.`,
  privacySection: {
    title: '개인정보 보호와 보안',
    points: [
      { title: '기기 안에서 처리', text: '파일을 읽고 PDF를 만드는 모든 과정이 브라우저에서 이루어집니다. 대화 내용은 저희 서버로 전송되지 않습니다.' },
      { title: '계정 없음, 저장 없음', text: "회원가입이 필요 없습니다. 메시지와 사진을 전혀 보관하지 않습니다." },
      { title: '안전한 결제', text: '결제는 공식 판매 대행사인 Polar가 처리합니다. 저희는 카드 정보를 볼 수 없습니다.' },
    ],
  },
  faqTitle: '자주 묻는 질문',
  faqs: [
    { q: '무료인가요?', a: `네. 텍스트 PDF는 메시지 수 제한과 계정 없이 무료입니다. 사진 포함 PDF와 ‘증거용’ 버전은 둘을 합쳐 ₩7,000입니다(1회 결제). 메시지 100개까지는 사진 포함 PDF도 무료입니다.` },
    { q: '카카오톡 대화도 지원하나요?', a: '네. 카카오톡의 ‘대화 내용 내보내기’로 저장한 .txt 또는 .csv 파일을 놓으면 됩니다. 날짜, 시간, 보낸 사람을 읽어 PDF로 만듭니다.' },
    { q: 'LINE, WhatsApp, Instagram도 지원하나요?', a: '네. LINE의 .txt, WhatsApp의 .zip 또는 .txt, Instagram과 Messenger의 JSON 내보내기를 지원합니다. 내보내는 방법은 가이드에서 설명합니다.' },
    { q: '대화가 서버에 업로드되나요?', a: '아니요. 파일을 읽고 PDF를 만드는 과정이 모두 브라우저 안에서 이루어집니다. 대화와 사진은 기기 밖으로 나가지 않습니다.' },
    { q: '사진도 PDF에 들어가나요?', a: 'WhatsApp에서 미디어를 포함해 내보낸 경우, ‘사진 포함’과 ‘증거용’에서 사진이 원래 위치에 들어갑니다. 카카오톡과 LINE의 텍스트 내보내기에는 사진이 없으므로 ‘사진’ 등으로 표시됩니다.' },
    { q: '상대방에게 알림이 가나요?', a: '아니요. 대화를 내보내도 다른 참여자에게는 알림이 가지 않습니다.' },
    { q: '재판에서 증거로 쓸 수 있나요?', a: '캡처 화면보다 정리된 완전한 PDF가 훨씬 유용합니다. ‘증거용’에는 원본 파일의 SHA-256 해시값이 포함되어 PDF를 만들 때 사용한 파일과 같은 파일인지 확인할 수 있습니다. 다만 증거로 채택될지는 법원이 판단하므로 반드시 변호사와 상담하세요.' },
    { q: '단체 채팅방도 되나요?', a: '네. 참여자마다 이름과 색이 구분되어 표시됩니다.' },
    { q: '이모티콘이나 음성 메시지는 어떻게 되나요?', a: 'PDF에서는 재생할 수 없으므로 원래 위치에 ‘내보내기에 포함되지 않은 파일’ 등으로 표시됩니다.' },
    { q: '스마트폰에서도 되나요?', a: '네, iPhone과 Android 모두 가능합니다. 사진이 많은 긴 대화는 컴퓨터가 더 빠릅니다.' },
    { q: '파일이 인식되지 않으면 어떻게 하나요?', a: '카카오톡의 ‘대화 내용 내보내기’나 WhatsApp의 ‘채팅 내보내기’로 만든 파일을 수정하지 않고 그대로 놓아 주세요. 계속 안 되면 문의해 주세요.' },
    { q: "구매 후 PDF를 다시 만들 수 있나요?", a: "구매 내역은 이 브라우저에, 바로 이 파일에 대해서만 저장됩니다. 날짜나 옵션을 바꿔 PDF를 몇 번이든 다시 만들 수 있습니다. 다른 기기나 브라우저로는 이어지지 않으며, 브라우저 데이터를 지우거나 대화를 다시 내보내면 사용할 수 없습니다. PDF와 원본 파일을 보관해 주세요. 문제가 있으면 문의해 주세요." },
    { q: '환불이 가능한가요?', a: `네. 14일 이내라면 이유를 불문하고 환불해 드립니다. 저희에게 문의해 주세요.` },
  ],
  footer: {
    legal: '운영자 정보',
    privacy: '개인정보 처리방침',
    terms: '이용약관',
    refund: '환불 정책',
    notAffiliated: 'ConversaPDF는 카카오톡, LINE, WhatsApp, Snapchat, Instagram, Messenger, Meta와 제휴 관계가 아닙니다. 각 명칭은 해당 권리자의 상표입니다.',
    twemoji: '이모지: Twemoji (CC-BY 4.0)',
    languages: '언어',
  },
};

export const pdfKo: PdfStrings = {
  page: (n, t) => `${n} / ${t} 페이지`,
  conversation: (a) => `${a} 대화`,
  participants: '참여자',
  period: '기간',
  messages: '메시지 수',
  sourceFile: '원본 파일',
  fileFingerprint: '내보낸 파일의 SHA-256 해시값',
  generatedOn: '문서 생성일',
  proofTitle: '대화 기록',
  proofNote: (a) =>
    `이 문서는 ${a}에서 내보낸 파일의 내용을 그대로 옮긴 것입니다. SHA-256 해시값으로 이 문서를 만든 뒤 원본 파일이 변경되지 않았음을 확인할 수 있습니다. 같은 파일에서 다시 계산하면 동일한 값이 나옵니다. 이 문서는 인증서나 법률 자문이 아니며, 증거로서의 가치는 법원이 판단합니다.`,
  attachment: '첨부 파일',
  photoMissing: '내보내기에 사진이 포함되지 않았습니다',
  mediaOmitted: '내보내기에 파일이 포함되지 않았습니다',
  deleted: '삭제된 메시지',
  previewWatermark: '미리보기',
  previewEnd: '미리보기가 끝났습니다. 전체 PDF는 conversapdf.com에서 다운로드하세요.',
  phonesHidden: '문서를 생성한 사람의 요청에 따라 전화번호 일부를 가렸습니다. 원본 파일은 변경되지 않았습니다.',
  notAffiliated: 'ConversaPDF는 카카오톡, LINE, WhatsApp, Snapchat, Instagram, Messenger, Meta와 제휴 관계가 아닙니다.',
};

export const freeKo: FreeStrings = {
  free: '무료',
  freeNote: (n) => `이 대화는 메시지가 ${n}개 이하이므로 텍스트 PDF와 사진 포함 PDF가 무료입니다.`,
  badge: `텍스트 PDF 무료, 메시지 수 제한 없음`,
  download: '무료로 다운로드',
};

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

export const legalKo: Record<LegalSlug, LegalPage> = {
  privacy: {
    title: '개인정보 처리방침',
    sections: [
      { h: '대화는 기기 밖으로 나가지 않습니다', p: ["선택한 파일을 읽고 PDF를 만드는 과정은 브라우저에서 이루어집니다. 저희는 고객님의 대화나 사진을 업로드, 저장, 열람하지 않습니다."] },
      { h: "기기에 남는 정보", p: ["결제한 파일은 파일에서 계산한 코드로 브라우저에 기록되며, 내용은 기록되지 않습니다. 결제 중에는 페이지가 새로고침될 경우에 대비해 대화도 기기에 임시로 저장됩니다. 결제가 끝나면 삭제되고, 그 전에 페이지를 닫으면 다음 방문 때 삭제됩니다. 브라우저에서 이 사이트의 데이터를 삭제하면 모두 지울 수 있습니다."] },
      { h: '결제', p: ["결제는 공식 판매 대행사(Merchant of Record)인 Polar(polar.sh)가 자체 개인정보 처리방침에 따라 처리합니다. 저희는 카드 정보를 볼 수 없습니다. Polar에서 주문 내역과 이메일 주소는 볼 수 있습니다."] },
      { h: '기술 데이터', p: ["호스팅 업체(Cloudflare)는 사이트 운영과 보안을 위해 IP 주소 등 기술 데이터를 기록합니다. 결제 버튼을 누르면 결제 창을 여는 프로그램은 jsDelivr에서 불러오므로 jsDelivr에도 IP 주소가 전달됩니다. GoatCounter는 방문 수와 일부 동작(파일 추가, PDF 생성, 구매 클릭)을 쿠키 없이, IP 주소를 저장하지 않고 집계합니다. 대화 내용은 절대 전송되지 않습니다."], links: true },
      { h: '고객님의 권리', p: [`열람, 정정, 삭제 요청은 ${mail}(으)로 보내 주세요.`, "거주 국가의 개인정보 보호 기관에 문의하실 수도 있습니다."] },
    ],
  },
  terms: {
    title: '이용약관',
    sections: [
      { h: '서비스', p: ["ConversaPDF는 카카오톡, LINE, WhatsApp, Instagram, Messenger에서 내보낸 대화와 모든 메신저의 스크린샷을 PDF로 변환합니다. 텍스트 PDF는 무료입니다. 사진 포함 PDF는 메시지 100개까지 무료이며 그 이상은 유료입니다. ‘증거용’ 버전은 유료입니다. 스크린샷의 일반 PDF는 2장까지 무료입니다. 1회 구매는 대화 1건에 적용됩니다."] },
      { h: '이용자의 책임', p: ['본인이 참여했거나 사용할 권리가 있는 대화만 변환해야 하며, 다른 참여자의 사생활을 존중해야 합니다.'] },
      { h: '증거로서의 사용', p: ['ConversaPDF는 인증 서비스도 법률사무소도 아닙니다. 문서의 증거 가치는 법원이 판단합니다.'] },
      { h: '구매', p: ['구매는 공식 판매 대행사인 Polar(polar.sh)를 통해 이루어지며, Polar의 판매 약관도 함께 적용됩니다.', "가격은 구매 전에 세금을 포함하여 표시됩니다. 표시된 금액이 결제 금액입니다."] },
      { h: "구매 내역", p: ["구매 내역은 이 브라우저에, 바로 이 파일에 대해서만 저장됩니다. 날짜나 옵션을 바꿔 PDF를 몇 번이든 다시 만들 수 있습니다. 다른 기기나 브라우저로는 이어지지 않으며, 브라우저 데이터를 지우거나 대화를 다시 내보내면 사용할 수 없습니다. PDF와 원본 파일을 보관해 주세요. 문제가 있으면 문의해 주세요."] },
    ],
  },
  refund: {
    title: '환불 정책',
    sections: [
      { h: '환불', p: [`이유를 불문하고 만족하지 못하셨다면 결제 후 14일 이내에 ${mail}(으)로 문의해 주세요. 결제 금액을 환불해 드립니다.`] },
      { h: '디지털 콘텐츠', p: ['PDF는 즉시 제공되는 디지털 콘텐츠입니다. 다운로드를 시작하면 서비스 제공이 시작되는 것에 동의한 것으로 보며, 청약철회권이 소멸합니다. 다만 위의 환불 보장은 계속 적용됩니다.'] },
    ],
  },
  legal: {
    title: '운영자 정보',
    sections: [
      { h: '운영자', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: '문의', p: [mail] },
      { h: '호스팅', p: [`${l.host.name}, ${l.host.address}`] },
      { h: '상표', p: ['카카오톡, LINE, WhatsApp, Instagram, Messenger, Meta, KakaoTalk은 각 권리자의 상표입니다. ConversaPDF는 이들 회사와 제휴 관계가 아닙니다.'] },
    ],
  },
};
