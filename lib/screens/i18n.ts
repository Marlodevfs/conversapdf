import { freeJa } from '@/lib/i18n/ja';
import { freeKo } from '@/lib/i18n/ko';
import { freeTh } from '@/lib/i18n/th';
import { freeZhTw } from '@/lib/i18n/zhtw';
import { freeAr } from '@/lib/i18n/ar';
import { freeId } from '@/lib/i18n/id';
import { freeTr } from '@/lib/i18n/tr';
import type { Locale } from '@/config/site';
import { screensJa } from '@/lib/tools/ja';
import { screensKo } from '@/lib/tools/ko';
import { screensTh } from '@/lib/tools/th';
import { screensZhTw } from '@/lib/tools/zhtw';
import { screensAr } from '@/lib/tools/ar';
import { screensId } from '@/lib/tools/id';
import { screensTr } from '@/lib/tools/tr';
import type { Faq } from '@/lib/i18n/ui';
import type { GuideSection } from '@/lib/guides/types';

/** Free downloads: short chats and a handful of screenshots need no payment. */
export interface FreeStrings {
  /** Price label instead of the amount. */
  free: string;
  /** Shown above the plans when the chat is short enough. */
  freeNote: (max: number) => string;
  /** Hero badge on the home page. */
  badge: (max: number) => string;
  /** Button on free plans. */
  download: string;
}

export interface ScreenStrings {
  slug: string;
  /** Short label used in link lists and the hero chip. */
  label: string;
  chip: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];

  // Tool
  drop: string;
  dropMobile: string;
  dropHint: string;
  choose: string;
  add: string;
  loading: string;
  ready: (n: number) => string;
  orderHint: string;
  title: string;
  titlePlaceholder: string;
  up: string;
  down: string;
  remove: string;
  sortDate: string;
  sortName: string;
  preview: string;
  plans: Record<'text' | 'proof', { name: string; desc: string }>;
  freeNote: (max: number) => string;
  tooMany: (max: number) => string;
  notImages: string;
  another: string;
  /** In the chat converter, when only images were dropped. */
  switched: string;

  // PDF
  pdfTitle: string;
  capture: (n: number, total: number) => string;
  fileDate: string;
  captures: string;
  fingerprint: string;
  setFingerprint: string;
  proofNote: string;
  annex: string;
  fileName: string;
}

const free: Record<Locale, FreeStrings> = {
  ja: freeJa,
  ko: freeKo,
  th: freeTh,
  'zh-tw': freeZhTw,
  ar: freeAr,
  id: freeId,
  tr: freeTr,
  es: {
    free: 'Gratis',
    freeNote: (n) => `Este chat tiene ${n} mensajes o menos: el PDF de texto y el PDF con fotos son gratis.`,
    badge: (n) => `Gratis hasta ${n} mensajes`,
    download: 'Descargar gratis',
  },
  pt: {
    free: 'Grátis',
    freeNote: (n) => `Esta conversa tem ${n} mensagens ou menos: o PDF de texto e o PDF com fotos são grátis.`,
    badge: (n) => `Grátis até ${n} mensagens`,
    download: 'Baixar grátis',
  },
  it: {
    free: 'Gratis',
    freeNote: (n) => `Questa chat ha al massimo ${n} messaggi: il PDF di testo e quello con foto sono gratis.`,
    badge: (n) => `Gratis fino a ${n} messaggi`,
    download: 'Scarica gratis',
  },
  fr: {
    free: 'Gratuit',
    freeNote: (n) => `Cette conversation fait ${n} messages ou moins : le PDF texte et le PDF avec photos sont gratuits.`,
    badge: (n) => `Gratuit jusqu’à ${n} messages`,
    download: 'Télécharger gratuitement',
  },
  de: {
    free: 'Kostenlos',
    freeNote: (n) => `Dieser Chat hat höchstens ${n} Nachrichten: Text-PDF und PDF mit Fotos sind kostenlos.`,
    badge: (n) => `Kostenlos bis ${n} Nachrichten`,
    download: 'Kostenlos herunterladen',
  },
  en: {
    free: 'Free',
    freeNote: (n) => `This chat has ${n} messages or fewer: the text PDF and the PDF with photos are free.`,
    badge: (n) => `Free up to ${n} messages`,
    download: 'Download for free',
  },
};

const es: ScreenStrings = {
  slug: 'capturas-de-pantalla-a-pdf',
  label: 'Capturas de pantalla de una conversación a PDF',
  chip: 'Capturas de pantalla',
  metaTitle: 'Capturas de pantalla de chat a PDF, gratis | ConversaPDF',
  metaDescription:
    'Junta tus capturas de SMS, iMessage, Telegram o cualquier chat en un PDF ordenado y paginado. Gratis hasta 5 capturas, sin cuenta, todo en tu navegador.',
  h1: 'Convierte capturas de pantalla de una conversación en PDF',
  intro:
    'Elige tus capturas de pantalla de SMS, iMessage, Telegram, Signal o cualquier otra app, ordénalas y descarga un PDF limpio y paginado. Gratis hasta 5 capturas. Las imágenes no salen de tu dispositivo.',
  sections: [
    {
      h: 'Cómo pasar capturas de pantalla a PDF',
      steps: [
        'Haz capturas de pantalla de la conversación, de arriba abajo, sin saltarte mensajes.',
        'Pulsa «Elegir capturas» y selecciona todas las imágenes a la vez desde tu galería o tu ordenador.',
        'Comprueba el orden: se ordenan por fecha automáticamente y puedes moverlas con las flechas.',
        'Añade un título si quieres (por ejemplo, «Mensajes con el casero») y descarga el PDF.',
      ],
    },
    {
      h: '¿Con qué apps funciona?',
      p: ['Con cualquiera, porque trabaja con imágenes: si puedes hacer una captura, puedes ponerla en el PDF.'],
      bullets: ['SMS y mensajes de Android', 'iMessage en iPhone', 'Telegram, Signal y Snapchat', 'Tinder, Vinted, Leboncoin, Wallapop y otras apps con chat', 'WhatsApp, Instagram o Messenger cuando no puedes exportar el chat'],
    },
    {
      h: '¿Captura o exportación?',
      p: [
        'Si el chat es de WhatsApp, Instagram o Messenger, la exportación es mejor: el PDF recupera cada mensaje con su fecha y hora exactas. Las capturas son la solución para todo lo demás, o cuando solo necesitas mostrar un fragmento.',
      ],
    },
    {
      h: 'La versión Prueba',
      p: [
        'Añade una portada con el número de capturas y un anexo con el nombre, la fecha y la huella SHA-256 de cada imagen original. Así cualquiera puede comprobar más tarde que las capturas no han cambiado.',
      ],
    },
  ],
  faqs: [
    { q: '¿Es gratis?', a: 'Sí, hasta 5 capturas. Para más, el PDF cuesta 4,99 € (pago único), y 14,99 € la versión Prueba con huellas SHA-256.' },
    { q: '¿Se suben mis capturas a un servidor?', a: 'No. El PDF se crea en tu navegador: tus imágenes no salen de tu dispositivo.' },
    { q: '¿Funciona con SMS e iMessage?', a: 'Sí. Haz capturas de la conversación en tu teléfono y elígelas aquí, desde el mismo teléfono o desde un ordenador.' },
    { q: '¿En qué orden aparecen las capturas?', a: 'Por fecha de la captura, de la más antigua a la más reciente. Puedes cambiar el orden con las flechas antes de descargar.' },
    { q: '¿Cuántas capturas puedo añadir?', a: 'Hasta 200 por PDF. En un teléfono, para muchas capturas, un ordenador irá más rápido.' },
    { q: '¿Vale como prueba ante un juez?', a: 'Un PDF ordenado es más claro que imágenes sueltas, y la versión Prueba guarda la huella de cada captura original. Pero es el tribunal quien decide el valor de una prueba: consulta siempre a tu abogado.' },
  ],
  drop: 'Suelta aquí tus capturas de pantalla',
  dropMobile: 'Elige tus capturas de pantalla',
  dropHint: 'PNG o JPG, de cualquier app: SMS, iMessage, Telegram…',
  choose: 'Elegir capturas',
  add: 'Añadir capturas',
  loading: 'Leyendo las imágenes…',
  ready: (n) => (n === 1 ? '1 captura lista' : `${n} capturas listas`),
  orderHint: 'Ordenadas por fecha. Usa las flechas para cambiar el orden.',
  title: 'Título del PDF (opcional)',
  titlePlaceholder: 'Ej.: Mensajes con el casero',
  up: 'Subir',
  down: 'Bajar',
  remove: 'Quitar',
  sortDate: 'Ordenar por fecha',
  sortName: 'Ordenar por nombre',
  preview: 'Ver la vista previa gratis',
  plans: {
    text: { name: 'PDF de capturas', desc: 'Todas tus capturas en orden, paginadas, con título.' },
    proof: { name: 'Prueba', desc: 'Más portada y huella SHA-256 de cada captura original.' },
  },
  freeNote: (n) => `Hasta ${n} capturas, el PDF es gratis.`,
  tooMany: (n) => `Máximo ${n} capturas por PDF.`,
  notImages: 'Elige imágenes (PNG o JPG).',
  another: 'Empezar de nuevo',
  switched: 'Solo has elegido imágenes: las ponemos en un PDF de capturas de pantalla.',
  pdfTitle: 'Capturas de pantalla de conversación',
  capture: (n, t) => `Captura ${n} de ${t}`,
  fileDate: 'Fecha del archivo',
  captures: 'Capturas',
  fingerprint: 'Huella SHA-256',
  setFingerprint: 'Huella SHA-256 del conjunto',
  proofNote:
    'Este documento reúne las capturas de pantalla tal y como se eligieron, sin retoques. La huella SHA-256 de cada imagen original permite comprobar más tarde que no ha sido modificada. La fecha indicada es la del archivo, que suele ser la de la captura. Este documento no es una certificación ni un asesoramiento jurídico; su valor como prueba lo decide el tribunal.',
  annex: 'Lista de capturas',
  fileName: 'Archivo',
};

const pt: ScreenStrings = {
  slug: 'prints-de-conversa-em-pdf',
  label: 'Prints de conversa em PDF',
  chip: 'Prints de tela',
  metaTitle: 'Prints de conversa em PDF, grátis | ConversaPDF',
  metaDescription:
    'Junte seus prints de SMS, iMessage, Telegram ou qualquer chat num PDF organizado e paginado. Grátis até 5 prints, sem conta, tudo no seu navegador.',
  h1: 'Transforme prints de uma conversa em PDF',
  intro:
    'Escolha seus prints de SMS, iMessage, Telegram, Signal ou qualquer outro app, organize e baixe um PDF limpo e paginado. Grátis até 5 prints. As imagens não saem do seu dispositivo.',
  sections: [
    {
      h: 'Como passar prints para PDF',
      steps: [
        'Tire prints da conversa, de cima para baixo, sem pular mensagens.',
        'Toque em «Escolher prints» e selecione todas as imagens de uma vez na galeria ou no computador.',
        'Confira a ordem: os prints são ordenados por data automaticamente e você pode movê-los com as setas.',
        'Adicione um título se quiser (por exemplo, «Mensagens com o proprietário») e baixe o PDF.',
      ],
    },
    {
      h: 'Funciona com quais apps?',
      p: ['Com qualquer um, porque trabalha com imagens: se você consegue tirar um print, pode colocá-lo no PDF.'],
      bullets: ['SMS e mensagens do Android', 'iMessage no iPhone', 'Telegram, Signal e Snapchat', 'Tinder, OLX, Mercado Livre e outros apps com chat', 'WhatsApp, Instagram ou Messenger quando não dá para exportar a conversa'],
    },
    {
      h: 'Print ou exportação?',
      p: [
        'Se a conversa é do WhatsApp, Instagram ou Messenger, a exportação é melhor: o PDF recupera cada mensagem com data e hora exatas. Os prints são a solução para todo o resto, ou quando você só precisa mostrar um trecho.',
      ],
    },
    {
      h: 'A versão Prova',
      p: [
        'Acrescenta uma capa com o número de prints e um anexo com o nome, a data e a impressão digital SHA-256 de cada imagem original. Assim qualquer pessoa pode verificar depois que os prints não mudaram.',
      ],
    },
  ],
  faqs: [
    { q: 'É grátis?', a: 'Sim, até 5 prints. Acima disso, o PDF custa 4,99 € (pagamento único), e 14,99 € a versão Prova com impressões digitais SHA-256.' },
    { q: 'Meus prints são enviados para um servidor?', a: 'Não. O PDF é criado no seu navegador: suas imagens não saem do seu dispositivo.' },
    { q: 'Funciona com SMS e iMessage?', a: 'Sim. Tire prints da conversa no celular e escolha-os aqui, no próprio celular ou num computador.' },
    { q: 'Em que ordem os prints aparecem?', a: 'Pela data do print, do mais antigo ao mais recente. Você pode mudar a ordem com as setas antes de baixar.' },
    { q: 'Quantos prints posso adicionar?', a: 'Até 200 por PDF. No celular, para muitos prints, um computador será mais rápido.' },
    { q: 'Vale como prova na Justiça?', a: 'Um PDF organizado é mais claro do que imagens soltas, e a versão Prova guarda a impressão digital de cada print original. Mas quem decide o valor de uma prova é o juiz: consulte sempre seu advogado.' },
  ],
  drop: 'Solte aqui seus prints',
  dropMobile: 'Escolha seus prints',
  dropHint: 'PNG ou JPG, de qualquer app: SMS, iMessage, Telegram…',
  choose: 'Escolher prints',
  add: 'Adicionar prints',
  loading: 'Lendo as imagens…',
  ready: (n) => (n === 1 ? '1 print pronto' : `${n} prints prontos`),
  orderHint: 'Ordenados por data. Use as setas para mudar a ordem.',
  title: 'Título do PDF (opcional)',
  titlePlaceholder: 'Ex.: Mensagens com o proprietário',
  up: 'Subir',
  down: 'Descer',
  remove: 'Remover',
  sortDate: 'Ordenar por data',
  sortName: 'Ordenar por nome',
  preview: 'Ver a prévia grátis',
  plans: {
    text: { name: 'PDF de prints', desc: 'Todos os seus prints em ordem, paginados, com título.' },
    proof: { name: 'Prova', desc: 'Mais capa e impressão digital SHA-256 de cada print original.' },
  },
  freeNote: (n) => `Até ${n} prints, o PDF é grátis.`,
  tooMany: (n) => `No máximo ${n} prints por PDF.`,
  notImages: 'Escolha imagens (PNG ou JPG).',
  another: 'Recomeçar',
  switched: 'Você escolheu só imagens: vamos colocá-las num PDF de prints.',
  pdfTitle: 'Prints de conversa',
  capture: (n, t) => `Print ${n} de ${t}`,
  fileDate: 'Data do arquivo',
  captures: 'Prints',
  fingerprint: 'Impressão digital SHA-256',
  setFingerprint: 'Impressão digital SHA-256 do conjunto',
  proofNote:
    'Este documento reúne os prints exatamente como foram escolhidos, sem retoques. A impressão digital SHA-256 de cada imagem original permite verificar depois que ela não foi alterada. A data indicada é a do arquivo, que costuma ser a do print. Este documento não é uma certificação nem aconselhamento jurídico; o seu valor como prova é decidido pelo tribunal.',
  annex: 'Lista de prints',
  fileName: 'Arquivo',
};

const it: ScreenStrings = {
  slug: 'screenshot-chat-in-pdf',
  label: 'Screenshot di una chat in PDF',
  chip: 'Screenshot',
  metaTitle: 'Screenshot di chat in PDF, gratis | ConversaPDF',
  metaDescription:
    'Raccogli gli screenshot di SMS, iMessage, Telegram o qualsiasi chat in un PDF ordinato e impaginato. Gratis fino a 5 screenshot, senza account, nel browser.',
  h1: 'Trasforma gli screenshot di una chat in PDF',
  intro:
    'Scegli gli screenshot di SMS, iMessage, Telegram, Signal o qualsiasi altra app, mettili in ordine e scarica un PDF pulito e impaginato. Gratis fino a 5 screenshot. Le immagini non lasciano il tuo dispositivo.',
  sections: [
    {
      h: 'Come mettere gli screenshot in un PDF',
      steps: [
        'Fai gli screenshot della chat, dall’alto in basso, senza saltare messaggi.',
        'Tocca «Scegli gli screenshot» e seleziona tutte le immagini insieme dalla galleria o dal computer.',
        'Controlla l’ordine: sono ordinati per data in automatico e puoi spostarli con le frecce.',
        'Aggiungi un titolo se vuoi (ad esempio «Messaggi con il proprietario») e scarica il PDF.',
      ],
    },
    {
      h: 'Con quali app funziona?',
      p: ['Con tutte, perché lavora sulle immagini: se puoi fare uno screenshot, puoi metterlo nel PDF.'],
      bullets: ['SMS e messaggi di Android', 'iMessage su iPhone', 'Telegram, Signal e Snapchat', 'Tinder, Vinted, Subito e altre app con chat', 'WhatsApp, Instagram o Messenger quando non puoi esportare la chat'],
    },
    {
      h: 'Screenshot o esportazione?',
      p: [
        'Se la chat è di WhatsApp, Instagram o Messenger, l’esportazione è migliore: il PDF recupera ogni messaggio con data e ora esatte. Gli screenshot sono la soluzione per tutto il resto, o quando devi mostrare solo una parte.',
      ],
    },
    {
      h: 'La versione Prova',
      p: [
        'Aggiunge una copertina con il numero di screenshot e un allegato con nome, data e impronta SHA-256 di ogni immagine originale. Così chiunque può verificare in seguito che gli screenshot non sono cambiati.',
      ],
    },
  ],
  faqs: [
    { q: 'È gratis?', a: 'Sì, fino a 5 screenshot. Oltre, il PDF costa 4,99 € (pagamento unico), e 14,99 € la versione Prova con impronte SHA-256.' },
    { q: 'I miei screenshot vengono caricati su un server?', a: 'No. Il PDF viene creato nel tuo browser: le tue immagini non lasciano il dispositivo.' },
    { q: 'Funziona con SMS e iMessage?', a: 'Sì. Fai gli screenshot della chat sul telefono e sceglili qui, dallo stesso telefono o da un computer.' },
    { q: 'In che ordine appaiono gli screenshot?', a: 'Per data dello screenshot, dal più vecchio al più recente. Puoi cambiare l’ordine con le frecce prima di scaricare.' },
    { q: 'Quanti screenshot posso aggiungere?', a: 'Fino a 200 per PDF. Sul telefono, con molti screenshot, un computer sarà più veloce.' },
    { q: 'Vale come prova in tribunale?', a: 'Un PDF ordinato è più chiaro di immagini sparse, e la versione Prova conserva l’impronta di ogni screenshot originale. Ma è il giudice a valutare una prova: chiedi sempre al tuo avvocato.' },
  ],
  drop: 'Trascina qui i tuoi screenshot',
  dropMobile: 'Scegli i tuoi screenshot',
  dropHint: 'PNG o JPG, da qualsiasi app: SMS, iMessage, Telegram…',
  choose: 'Scegli gli screenshot',
  add: 'Aggiungi screenshot',
  loading: 'Lettura delle immagini…',
  ready: (n) => (n === 1 ? '1 screenshot pronto' : `${n} screenshot pronti`),
  orderHint: 'Ordinati per data. Usa le frecce per cambiare l’ordine.',
  title: 'Titolo del PDF (facoltativo)',
  titlePlaceholder: 'Es.: Messaggi con il proprietario',
  up: 'Su',
  down: 'Giù',
  remove: 'Rimuovi',
  sortDate: 'Ordina per data',
  sortName: 'Ordina per nome',
  preview: 'Vedi l’anteprima gratis',
  plans: {
    text: { name: 'PDF di screenshot', desc: 'Tutti i tuoi screenshot in ordine, impaginati, con titolo.' },
    proof: { name: 'Prova', desc: 'In più copertina e impronta SHA-256 di ogni screenshot originale.' },
  },
  freeNote: (n) => `Fino a ${n} screenshot, il PDF è gratis.`,
  tooMany: (n) => `Massimo ${n} screenshot per PDF.`,
  notImages: 'Scegli delle immagini (PNG o JPG).',
  another: 'Ricomincia',
  switched: 'Hai scelto solo immagini: le mettiamo in un PDF di screenshot.',
  pdfTitle: 'Screenshot di una chat',
  capture: (n, t) => `Screenshot ${n} di ${t}`,
  fileDate: 'Data del file',
  captures: 'Screenshot',
  fingerprint: 'Impronta SHA-256',
  setFingerprint: 'Impronta SHA-256 dell’insieme',
  proofNote:
    'Questo documento raccoglie gli screenshot così come sono stati scelti, senza ritocchi. L’impronta SHA-256 di ogni immagine originale permette di verificare in seguito che non è stata modificata. La data indicata è quella del file, di solito quella dello screenshot. Questo documento non è una certificazione né una consulenza legale; il suo valore come prova è deciso dal tribunale.',
  annex: 'Elenco degli screenshot',
  fileName: 'File',
};

const fr: ScreenStrings = {
  slug: 'captures-ecran-conversation-pdf',
  label: 'Captures d’écran d’une conversation en PDF',
  chip: 'Captures d’écran',
  metaTitle: 'Captures d’écran de conversation en PDF, gratuit | ConversaPDF',
  metaDescription:
    'Rassemblez vos captures de SMS, iMessage, Telegram ou de tout autre chat dans un PDF ordonné et paginé. Gratuit jusqu’à 5 captures, sans compte.',
  h1: 'Transformez des captures d’écran de conversation en PDF',
  intro:
    'Choisissez vos captures d’écran de SMS, iMessage, Telegram, Signal ou de n’importe quelle autre appli, mettez-les dans l’ordre et téléchargez un PDF propre et paginé. Gratuit jusqu’à 5 captures. Les images ne quittent pas votre appareil.',
  sections: [
    {
      h: 'Comment mettre des captures d’écran en PDF',
      steps: [
        'Faites des captures d’écran de la conversation, de haut en bas, sans sauter de messages.',
        'Touchez « Choisir des captures » et sélectionnez toutes les images d’un coup dans votre galerie ou sur votre ordinateur.',
        'Vérifiez l’ordre : les captures sont triées par date automatiquement et vous pouvez les déplacer avec les flèches.',
        'Ajoutez un titre si vous voulez (par exemple « Messages avec le propriétaire ») et téléchargez le PDF.',
      ],
    },
    {
      h: 'Avec quelles applis ça marche ?',
      p: ['Avec toutes, puisque l’outil travaille sur des images : si vous pouvez faire une capture, vous pouvez la mettre dans le PDF.'],
      bullets: ['SMS et messages Android', 'iMessage sur iPhone', 'Telegram, Signal et Snapchat', 'Tinder, Vinted, Leboncoin et les autres applis avec messagerie', 'WhatsApp, Instagram ou Messenger quand vous ne pouvez pas exporter la conversation'],
    },
    {
      h: 'Capture ou export ?',
      p: [
        'Si la conversation vient de WhatsApp, Instagram ou Messenger, l’export est meilleur : le PDF reprend chaque message avec sa date et son heure exactes. Les captures sont la solution pour tout le reste, ou quand vous voulez montrer seulement un passage.',
      ],
    },
    {
      h: 'La version Preuve',
      p: [
        'Elle ajoute une page de garde avec le nombre de captures et une annexe avec le nom, la date et l’empreinte SHA-256 de chaque image originale. N’importe qui peut ainsi vérifier plus tard que les captures n’ont pas changé.',
      ],
    },
  ],
  faqs: [
    { q: 'C’est gratuit ?', a: 'Oui, jusqu’à 5 captures. Au-delà, le PDF coûte 4,99 € (paiement unique), et 14,99 € la version Preuve avec les empreintes SHA-256.' },
    { q: 'Mes captures sont-elles envoyées sur un serveur ?', a: 'Non. Le PDF est créé dans votre navigateur : vos images ne quittent jamais votre appareil.' },
    { q: 'Ça marche avec les SMS et iMessage ?', a: 'Oui. Faites des captures de la conversation sur votre téléphone et choisissez-les ici, depuis le même téléphone ou depuis un ordinateur.' },
    { q: 'Dans quel ordre apparaissent les captures ?', a: 'Par date de capture, de la plus ancienne à la plus récente. Vous pouvez changer l’ordre avec les flèches avant de télécharger.' },
    { q: 'Combien de captures puis-je ajouter ?', a: 'Jusqu’à 200 par PDF. Sur téléphone, avec beaucoup de captures, un ordinateur ira plus vite.' },
    { q: 'Est-ce valable comme preuve devant un juge ?', a: 'Un PDF ordonné est plus clair que des images en vrac, et la version Preuve garde l’empreinte de chaque capture originale. Mais c’est le juge qui apprécie la valeur d’une preuve : demandez toujours conseil à votre avocat.' },
  ],
  drop: 'Déposez ici vos captures d’écran',
  dropMobile: 'Choisissez vos captures d’écran',
  dropHint: 'PNG ou JPG, de n’importe quelle appli : SMS, iMessage, Telegram…',
  choose: 'Choisir des captures',
  add: 'Ajouter des captures',
  loading: 'Lecture des images…',
  ready: (n) => (n === 1 ? '1 capture prête' : `${n} captures prêtes`),
  orderHint: 'Triées par date. Utilisez les flèches pour changer l’ordre.',
  title: 'Titre du PDF (facultatif)',
  titlePlaceholder: 'Ex. : Messages avec le propriétaire',
  up: 'Monter',
  down: 'Descendre',
  remove: 'Retirer',
  sortDate: 'Trier par date',
  sortName: 'Trier par nom',
  preview: 'Voir l’aperçu gratuit',
  plans: {
    text: { name: 'PDF des captures', desc: 'Toutes vos captures dans l’ordre, paginées, avec un titre.' },
    proof: { name: 'Preuve', desc: 'En plus : page de garde et empreinte SHA-256 de chaque capture originale.' },
  },
  freeNote: (n) => `Jusqu’à ${n} captures, le PDF est gratuit.`,
  tooMany: (n) => `${n} captures maximum par PDF.`,
  notImages: 'Choisissez des images (PNG ou JPG).',
  another: 'Recommencer',
  switched: 'Vous avez choisi uniquement des images : on les met dans un PDF de captures d’écran.',
  pdfTitle: 'Captures d’écran de conversation',
  capture: (n, t) => `Capture ${n} sur ${t}`,
  fileDate: 'Date du fichier',
  captures: 'Captures',
  fingerprint: 'Empreinte SHA-256',
  setFingerprint: 'Empreinte SHA-256 de l’ensemble',
  proofNote:
    'Ce document rassemble les captures d’écran telles qu’elles ont été choisies, sans retouche. L’empreinte SHA-256 de chaque image originale permet de vérifier plus tard qu’elle n’a pas été modifiée. La date indiquée est celle du fichier, qui est en général celle de la capture. Ce document n’est ni une certification ni un conseil juridique ; sa valeur de preuve est appréciée par le juge.',
  annex: 'Liste des captures',
  fileName: 'Fichier',
};

const de: ScreenStrings = {
  slug: 'screenshots-in-pdf',
  label: 'Chat-Screenshots in PDF umwandeln',
  chip: 'Screenshots',
  metaTitle: 'Chat-Screenshots in PDF umwandeln, kostenlos | ConversaPDF',
  metaDescription:
    'Füge Screenshots von SMS, iMessage, Telegram oder jedem Chat zu einem geordneten PDF mit Seitenzahlen zusammen. Kostenlos bis 5 Screenshots, ohne Konto, im Browser.',
  h1: 'Chat-Screenshots in ein PDF umwandeln',
  intro:
    'Wähle deine Screenshots von SMS, iMessage, Telegram, Signal oder jeder anderen App, bring sie in die richtige Reihenfolge und lade ein sauberes PDF mit Seitenzahlen herunter. Kostenlos bis 5 Screenshots. Die Bilder verlassen dein Gerät nicht.',
  sections: [
    {
      h: 'So werden Screenshots zum PDF',
      steps: [
        'Mach Screenshots vom Chat, von oben nach unten, ohne Nachrichten auszulassen.',
        'Tippe auf „Screenshots wählen“ und markiere alle Bilder auf einmal in der Galerie oder am Computer.',
        'Prüfe die Reihenfolge: Die Screenshots werden automatisch nach Datum sortiert und lassen sich mit den Pfeilen verschieben.',
        'Gib bei Bedarf einen Titel ein (zum Beispiel „Nachrichten mit dem Vermieter“) und lade das PDF herunter.',
      ],
    },
    {
      h: 'Mit welchen Apps funktioniert das?',
      p: ['Mit allen, denn das Tool arbeitet mit Bildern: Was du als Screenshot festhalten kannst, kommt ins PDF.'],
      bullets: ['SMS und Android-Nachrichten', 'iMessage auf dem iPhone', 'Telegram, Signal und Snapchat', 'Tinder, Kleinanzeigen, Vinted und andere Apps mit Chat', 'WhatsApp, Instagram oder Messenger, wenn sich der Chat nicht exportieren lässt'],
    },
    {
      h: 'Screenshot oder Export?',
      p: [
        'Bei WhatsApp, Instagram oder Messenger ist der Export besser: Das PDF übernimmt jede Nachricht mit genauem Datum und genauer Uhrzeit. Screenshots sind die Lösung für alles andere oder wenn du nur einen Ausschnitt zeigen willst.',
      ],
    },
    {
      h: 'Die Beweis-Version',
      p: [
        'Sie ergänzt ein Deckblatt mit der Anzahl der Screenshots und einen Anhang mit Name, Datum und SHA-256-Fingerabdruck jedes Originalbilds. So lässt sich später prüfen, dass die Screenshots nicht verändert wurden.',
      ],
    },
  ],
  faqs: [
    { q: 'Ist das kostenlos?', a: 'Ja, bis 5 Screenshots. Darüber kostet das PDF 4,99 € (Einmalzahlung), die Beweis-Version mit SHA-256-Fingerabdrücken 14,99 €.' },
    { q: 'Werden meine Screenshots auf einen Server hochgeladen?', a: 'Nein. Das PDF entsteht in deinem Browser: Deine Bilder verlassen dein Gerät nicht.' },
    { q: 'Funktioniert das mit SMS und iMessage?', a: 'Ja. Mach Screenshots vom Chat auf deinem Handy und wähle sie hier aus, auf demselben Handy oder am Computer.' },
    { q: 'In welcher Reihenfolge erscheinen die Screenshots?', a: 'Nach Aufnahmedatum, vom ältesten zum neuesten. Vor dem Download kannst du die Reihenfolge mit den Pfeilen ändern.' },
    { q: 'Wie viele Screenshots kann ich hinzufügen?', a: 'Bis zu 200 pro PDF. Bei sehr vielen Screenshots ist ein Computer schneller als ein Handy.' },
    { q: 'Taugt das als Beweis vor Gericht?', a: 'Ein geordnetes PDF ist klarer als lose Bilder, und die Beweis-Version hält den Fingerabdruck jedes Original-Screenshots fest. Über den Beweiswert entscheidet aber das Gericht: Frag immer deinen Anwalt.' },
  ],
  drop: 'Screenshots hier ablegen',
  dropMobile: 'Screenshots wählen',
  dropHint: 'PNG oder JPG, aus jeder App: SMS, iMessage, Telegram…',
  choose: 'Screenshots wählen',
  add: 'Screenshots hinzufügen',
  loading: 'Bilder werden gelesen…',
  ready: (n) => (n === 1 ? '1 Screenshot bereit' : `${n} Screenshots bereit`),
  orderHint: 'Nach Datum sortiert. Mit den Pfeilen änderst du die Reihenfolge.',
  title: 'Titel des PDFs (optional)',
  titlePlaceholder: 'z. B. Nachrichten mit dem Vermieter',
  up: 'Nach oben',
  down: 'Nach unten',
  remove: 'Entfernen',
  sortDate: 'Nach Datum sortieren',
  sortName: 'Nach Name sortieren',
  preview: 'Kostenlose Vorschau ansehen',
  plans: {
    text: { name: 'Screenshot-PDF', desc: 'Alle Screenshots in Reihenfolge, mit Seitenzahlen und Titel.' },
    proof: { name: 'Beweis', desc: 'Dazu Deckblatt und SHA-256-Fingerabdruck jedes Original-Screenshots.' },
  },
  freeNote: (n) => `Bis ${n} Screenshots ist das PDF kostenlos.`,
  tooMany: (n) => `Höchstens ${n} Screenshots pro PDF.`,
  notImages: 'Wähle Bilder aus (PNG oder JPG).',
  another: 'Neu beginnen',
  switched: 'Du hast nur Bilder gewählt: Wir machen daraus ein Screenshot-PDF.',
  pdfTitle: 'Chat-Screenshots',
  capture: (n, t) => `Screenshot ${n} von ${t}`,
  fileDate: 'Dateidatum',
  captures: 'Screenshots',
  fingerprint: 'SHA-256-Fingerabdruck',
  setFingerprint: 'SHA-256-Fingerabdruck der Sammlung',
  proofNote:
    'Dieses Dokument enthält die Screenshots so, wie sie ausgewählt wurden, ohne Bearbeitung. Mit dem SHA-256-Fingerabdruck jedes Originalbilds lässt sich später prüfen, dass es nicht verändert wurde. Das angegebene Datum ist das der Datei, in der Regel das der Aufnahme. Dieses Dokument ist weder eine Beglaubigung noch eine Rechtsberatung; über seinen Beweiswert entscheidet das Gericht.',
  annex: 'Liste der Screenshots',
  fileName: 'Datei',
};

const en: ScreenStrings = {
  slug: 'screenshots-to-pdf',
  label: 'Chat screenshots to PDF',
  chip: 'Screenshots',
  metaTitle: 'Chat Screenshots to PDF, Free | ConversaPDF',
  metaDescription:
    'Combine screenshots of texts, iMessage, Telegram or any chat into one clean, numbered PDF. Free up to 5 screenshots, no account, all in your browser.',
  h1: 'Turn chat screenshots into a PDF',
  intro:
    'Pick your screenshots of text messages, iMessage, Telegram, Signal or any other app, put them in order and download a clean, numbered PDF. Free up to 5 screenshots. Your images never leave your device.',
  sections: [
    {
      h: 'How to turn screenshots into a PDF',
      steps: [
        'Take screenshots of the conversation from top to bottom, without skipping messages.',
        'Tap “Choose screenshots” and select all the images at once from your gallery or computer.',
        'Check the order: screenshots are sorted by date automatically and you can move them with the arrows.',
        'Add a title if you like (for example “Messages with the landlord”) and download the PDF.',
      ],
    },
    {
      h: 'Which apps does it work with?',
      p: ['All of them, because it works with images: if you can take a screenshot, you can put it in the PDF.'],
      bullets: ['SMS and Android text messages', 'iMessage on iPhone', 'Telegram, Signal and Snapchat', 'Tinder, Facebook Marketplace, eBay and other apps with chat', 'WhatsApp, Instagram or Messenger when you can’t export the chat'],
    },
    {
      h: 'Screenshot or export?',
      p: [
        'For WhatsApp, Instagram or Messenger, an export is better: the PDF rebuilds every message with its exact date and time. Screenshots are the answer for everything else, or when you only need to show part of a conversation.',
      ],
    },
    {
      h: 'The Evidence edition',
      p: [
        'It adds a cover page with the number of screenshots and an annex with the name, date and SHA-256 fingerprint of each original image, so anyone can check later that the screenshots haven’t changed.',
      ],
    },
  ],
  faqs: [
    { q: 'Is it free?', a: 'Yes, up to 5 screenshots. Beyond that, the PDF costs €4.99 (one-time payment), or €14.99 for the Evidence edition with SHA-256 fingerprints.' },
    { q: 'Are my screenshots uploaded to a server?', a: 'No. The PDF is built in your browser: your images never leave your device.' },
    { q: 'Does it work with text messages and iMessage?', a: 'Yes. Take screenshots of the conversation on your phone and choose them here, on the same phone or on a computer.' },
    { q: 'In what order do the screenshots appear?', a: 'By the date they were taken, oldest first. You can change the order with the arrows before downloading.' },
    { q: 'How many screenshots can I add?', a: 'Up to 200 per PDF. For a lot of screenshots, a computer will be faster than a phone.' },
    { q: 'Is it valid as evidence in court?', a: 'An ordered PDF is clearer than loose images, and the Evidence edition keeps the fingerprint of each original screenshot. But the court decides what evidence is worth: always ask your lawyer.' },
  ],
  drop: 'Drop your screenshots here',
  dropMobile: 'Choose your screenshots',
  dropHint: 'PNG or JPG, from any app: texts, iMessage, Telegram…',
  choose: 'Choose screenshots',
  add: 'Add screenshots',
  loading: 'Reading the images…',
  ready: (n) => (n === 1 ? '1 screenshot ready' : `${n} screenshots ready`),
  orderHint: 'Sorted by date. Use the arrows to change the order.',
  title: 'PDF title (optional)',
  titlePlaceholder: 'E.g. Messages with the landlord',
  up: 'Move up',
  down: 'Move down',
  remove: 'Remove',
  sortDate: 'Sort by date',
  sortName: 'Sort by name',
  preview: 'See the free preview',
  plans: {
    text: { name: 'Screenshot PDF', desc: 'All your screenshots in order, numbered, with a title.' },
    proof: { name: 'Evidence', desc: 'Plus a cover page and the SHA-256 fingerprint of each original screenshot.' },
  },
  freeNote: (n) => `Up to ${n} screenshots, the PDF is free.`,
  tooMany: (n) => `${n} screenshots at most per PDF.`,
  notImages: 'Please choose images (PNG or JPG).',
  another: 'Start over',
  switched: 'You only chose images: we’ll put them in a screenshot PDF.',
  pdfTitle: 'Chat screenshots',
  capture: (n, t) => `Screenshot ${n} of ${t}`,
  fileDate: 'File date',
  captures: 'Screenshots',
  fingerprint: 'SHA-256 fingerprint',
  setFingerprint: 'SHA-256 fingerprint of the set',
  proofNote:
    'This document contains the screenshots exactly as they were chosen, unedited. The SHA-256 fingerprint of each original image makes it possible to check later that it hasn’t been altered. The date shown is the file’s date, usually when the screenshot was taken. This document is not a certification or legal advice; its value as evidence is for the court to decide.',
  annex: 'List of screenshots',
  fileName: 'File',
};

const screens: Partial<Record<Locale, ScreenStrings>> = {
  es, pt, it, fr, de, en,
  ja: screensJa, ko: screensKo, th: screensTh, 'zh-tw': screensZhTw, ar: screensAr, id: screensId, tr: screensTr,
};

/** Only call for a language that has the screenshots tool (see hasFeature). */
export const screenStrings = (locale: Locale): ScreenStrings => {
  const s = screens[locale];
  if (!s) throw new Error(`No screenshots tool in "${locale}"`);
  return s;
};
export const freeStrings = (locale: Locale) => free[locale];
