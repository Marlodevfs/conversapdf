import type { Locale } from '@/config/site';
import type { Guide } from './types';

/**
 * Guides for conversations that cannot be exported as a file (SMS, iMessage,
 * Telegram on a phone…) or for situations people search for (harassment,
 * disputes). They lead to the screenshot tool.
 */
const fr: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'sms-en-pdf',
    label: 'Mettre ses SMS en PDF',
    metaTitle: 'SMS en PDF : sauvegarder une conversation SMS',
    metaDescription: 'Comment mettre une conversation SMS en PDF sur Android ou iPhone : captures d’écran, ordre, date. Gratuit jusqu’à 2 captures, sans appli ni compte.',
    h1: 'Comment mettre une conversation SMS en PDF',
    intro: 'Ni Android ni l’iPhone ne savent exporter une conversation SMS. La méthode la plus simple : faire des captures d’écran puis les rassembler dans un PDF ordonné et paginé. Ça prend deux minutes.',
    sections: [
      {
        h: 'La méthode en 4 étapes',
        steps: [
          'Ouvrez la conversation et remontez jusqu’au premier message utile.',
          'Faites une capture d’écran, faites défiler d’un écran, recommencez jusqu’au dernier message.',
          'Sur ConversaPDF, choisissez toutes les captures d’un coup : elles sont triées par date.',
          'Ajoutez un titre (« SMS avec M. Dupont ») et téléchargez le PDF.',
        ],
      },
      {
        h: 'Astuces pour des captures propres',
        bullets: [
          'Gardez un peu de chevauchement entre deux captures pour ne perdre aucun message.',
          'Touchez un message pour afficher son heure exacte avant la capture si besoin.',
          'Ne recadrez pas et ne retouchez pas les images : elles restent plus crédibles telles quelles.',
        ],
      },
      { h: 'Et pour une preuve ?', p: ['La version Preuve ajoute une page de garde et l’empreinte SHA-256 de chaque capture originale, pour vérifier plus tard qu’elles n’ont pas été modifiées depuis la création du PDF. Gardez aussi les SMS sur votre téléphone.'] },
    ],
    faqs: [
      { q: 'Peut-on exporter les SMS sans captures ?', a: 'Pas directement depuis le téléphone. Des applis de sauvegarde existent sur Android, mais elles produisent des fichiers techniques peu lisibles. Les captures restent la méthode la plus simple et la plus parlante.' },
      { q: 'C’est gratuit ?', a: 'Oui jusqu’à 2 captures. Au-delà, 4,99 € en paiement unique, version Preuve comprise.' },
      { q: 'Mes SMS sont-ils envoyés quelque part ?', a: 'Non, le PDF est créé dans votre navigateur. Vos captures ne quittent pas votre appareil.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-en-pdf',
    label: 'Exporter une conversation iMessage en PDF',
    metaTitle: 'Exporter une conversation iMessage en PDF (iPhone et Mac)',
    metaDescription: 'Mettre une conversation iMessage en PDF depuis l’iPhone ou le Mac : la méthode par captures et l’astuce Mac. Gratuit jusqu’à 2 captures.',
    h1: 'Exporter une conversation iMessage en PDF',
    intro: 'Apple ne propose pas de bouton « exporter » dans Messages. Sur iPhone, on passe par des captures d’écran ; sur Mac, on peut aussi imprimer la conversation en PDF.',
    sections: [
      {
        h: 'Depuis l’iPhone',
        steps: [
          'Ouvrez la conversation dans Messages et remontez au début de la partie utile.',
          'Capture : bouton latéral + volume haut. Faites défiler et recommencez jusqu’à la fin.',
          'Sur ConversaPDF, choisissez les captures depuis Photos : elles sont mises dans l’ordre.',
          'Téléchargez le PDF, il est enregistré dans Fichiers.',
        ],
      },
      { h: 'Depuis un Mac', p: ['Si vos messages sont synchronisés avec iCloud, ouvrez Messages sur le Mac, sélectionnez la conversation, puis Fichier > Imprimer > PDF. Pratique pour un long fil, mais seule la partie chargée à l’écran est imprimée : faites défiler vers le haut avant.'] },
      { h: 'Pour un dossier', p: ['La version Preuve ajoute une page de garde et l’empreinte SHA-256 de chaque capture, utile pour un avocat ou une réclamation.'] },
    ],
    faqs: [
      { q: 'L’autre personne est-elle prévenue des captures ?', a: 'Non. Les captures d’écran dans Messages ne déclenchent aucune notification.' },
      { q: 'Les photos envoyées dans la conversation apparaissent ?', a: 'Oui, tout ce qui est visible sur vos captures se retrouve dans le PDF.' },
      { q: 'C’est gratuit ?', a: 'Oui jusqu’à 2 captures, puis 4,99 € en paiement unique.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'conversation-telegram-pdf',
    label: 'Conversation Telegram en PDF',
    metaTitle: 'Conversation Telegram en PDF : méthode simple',
    metaDescription: 'Mettre une conversation Telegram en PDF depuis votre téléphone, sans installer Telegram Desktop. Captures triées, PDF paginé, gratuit jusqu’à 2 captures.',
    h1: 'Mettre une conversation Telegram en PDF',
    intro: 'L’export officiel de Telegram n’existe que dans Telegram Desktop et donne des fichiers HTML ou JSON. Depuis un téléphone, le plus rapide est de transformer des captures d’écran en PDF.',
    sections: [
      {
        h: 'Depuis votre téléphone',
        steps: [
          'Ouvrez la discussion Telegram et remontez au premier message utile.',
          'Faites des captures en descendant écran par écran.',
          'Choisissez-les sur ConversaPDF, vérifiez l’ordre et ajoutez un titre.',
          'Téléchargez le PDF.',
        ],
      },
      { h: 'Et Telegram Desktop ?', p: ['Sur ordinateur, les trois points > Exporter l’historique crée une archive complète. C’est utile pour tout sauvegarder, mais le résultat est une page web, pas un document à envoyer. Pour montrer un échange précis, les captures en PDF sont plus claires.'] },
      { h: 'Messages éphémères', p: ['Les messages des discussions secrètes ou à suppression automatique peuvent disparaître : faites les captures tout de suite.'] },
    ],
    faqs: [
      { q: 'Telegram prévient-il des captures ?', a: 'Dans une discussion normale, non. Dans une discussion secrète, Telegram peut signaler une capture à l’autre personne.' },
      { q: 'C’est gratuit ?', a: 'Oui jusqu’à 2 captures, puis 4,99 € en paiement unique.' },
      { q: 'Ça marche avec Signal ou Snapchat ?', a: 'Oui, la méthode par captures marche avec n’importe quelle messagerie.' },
    ],
  },
  {
    key: 'snapchat',
    slug: 'conversation-snapchat-pdf',
    label: 'Conversation Snapchat en PDF',
    metaTitle: 'Conversation Snapchat en PDF : exporter ses chats',
    metaDescription: 'Mettez une conversation Snapchat en PDF avec les noms, dates et heures, depuis l’export officiel « Mes données ». PDF texte gratuit, rien n’est envoyé en ligne.',
    h1: 'Mettre une conversation Snapchat en PDF',
    intro: 'Snapchat permet de télécharger vos messages enregistrés, mais dans un fichier JSON illisible. Déposez ce fichier ici, choisissez la conversation et téléchargez un PDF clair.',
    sections: [
      {
        h: 'Demander vos données à Snapchat',
        steps: [
          'Ouvrez votre profil Snapchat, puis Réglages > Mes données, ou connectez-vous sur accounts.snapchat.com.',
          'Activez l’export des fichiers JSON : sans lui, ConversaPDF ne peut pas lire la conversation.',
          'Cochez l’historique des chats, et les médias des chats si vous voulez les photos.',
          'Laissez les Souvenirs (Memories) décochés : ils ne servent pas ici et rendent le fichier énorme.',
          'Choisissez la période, confirmez votre adresse e-mail et envoyez la demande.',
          'Quand Snapchat vous prévient, téléchargez le ou les fichiers mydata.zip.',
        ],
      },
      {
        h: 'Créer le PDF',
        steps: [
          'Déposez le fichier .zip sur ConversaPDF, sans le décompresser. S’il y en a plusieurs, sélectionnez-les tous ensemble.',
          'Choisissez la conversation dans la liste.',
          'Vérifiez la période, puis téléchargez le PDF.',
        ],
      },
      {
        h: 'Ce que l’export contient, et ce qu’il ne contient pas',
        p: [
          'Snapchat n’exporte que les messages enregistrés dans le chat. Les messages éphémères déjà effacés n’y sont pas, et aucun outil ne peut les faire revenir.',
          'Si une photo ou un vocal ne figure pas dans l’export, le PDF indique qu’un fichier manque à cet endroit. Le nom d’utilisateur reste affiché à côté du nom de chaque personne, car un nom d’affichage peut changer.',
        ],
      },
      {
        h: 'Il manque des messages ?',
        p: [
          'Enregistrez dans le chat les messages importants avant de demander vos données. Pour des messages qui vont disparaître, faites des captures d’écran : ConversaPDF les met aussi en PDF, mais Snapchat prévient l’autre personne.',
        ],
      },
    ],
    faqs: [
      { q: 'C’est gratuit ?', a: 'Le PDF texte est gratuit, quelle que soit la longueur, et le PDF avec photos aussi jusqu’à 100 messages. Au-delà, ou pour la version Preuve, c’est 4,99 € en paiement unique, par conversation.' },
      { q: 'Mes messages sont-ils envoyés sur un serveur ?', a: 'Non. Le fichier est lu dans votre navigateur et ne quitte pas votre appareil.' },
      { q: 'Mon fichier est trop gros, que faire ?', a: 'Refaites la demande sans les Souvenirs, ou sur une période plus courte. Un ordinateur accepte aussi des fichiers plus lourds qu’un téléphone.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'preuve-harcelement-messages',
    label: 'Garder une preuve de messages de harcèlement',
    metaTitle: 'Harcèlement par messages : comment garder une preuve',
    metaDescription: 'Messages insultants ou menaçants ? Comment les conserver proprement (captures, dates, PDF) pour une plainte ou un avocat. Gratuit jusqu’à 2 captures.',
    h1: 'Harcèlement par messages : comment garder une preuve',
    intro: 'Si vous recevez des messages insultants, menaçants ou répétés, le plus important est de les conserver avant qu’ils ne disparaissent. Voici comment les garder de façon claire et datée. Si vous êtes en danger, contactez d’abord la police.',
    sections: [
      {
        h: 'Les bons réflexes',
        bullets: [
          'Ne supprimez rien, même si c’est pénible à garder : bloquez plutôt l’expéditeur après avoir tout sauvegardé.',
          'Capturez chaque message avec le nom ou le numéro de l’expéditeur et la date visibles.',
          'Pour WhatsApp, Instagram ou Messenger, exportez la conversation : le PDF garde chaque date et heure exactes.',
          'Notez à part les dates des faits qui ne sont pas écrits (appels, rencontres).',
        ],
      },
      {
        h: 'Rassembler les messages dans un PDF',
        steps: [
          'Choisissez vos captures sur ConversaPDF : elles sont triées par date.',
          'Prenez la version Preuve : page de garde et empreinte SHA-256 de chaque capture originale.',
          'Gardez les captures originales et le téléphone : ils peuvent être demandés.',
        ],
      },
      { h: 'À qui le donner', p: ['Le PDF facilite le dépôt de plainte et le travail d’un avocat ou d’une association d’aide aux victimes. Ce document ne remplace pas leurs conseils : c’est eux, puis le juge, qui apprécient les preuves.'] },
    ],
    faqs: [
      { q: 'Une capture d’écran est-elle une preuve valable ?', a: 'Elle peut être prise en compte, mais sa valeur est appréciée au cas par cas. Des captures nombreuses, datées et cohérentes, avec les originaux conservés, sont plus solides. Demandez conseil à un avocat ou aux enquêteurs.' },
      { q: 'L’auteur saura-t-il que je fais des captures ?', a: 'Non, sur WhatsApp, Instagram, Messenger et les SMS, aucune notification n’est envoyée.' },
      { q: 'Mes captures restent-elles privées ?', a: 'Oui. Le PDF est créé dans votre navigateur, rien n’est envoyé sur nos serveurs.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'litige-vente-particuliers-preuve-conversation',
    label: 'Litige Vinted, Leboncoin : prouver la conversation',
    metaTitle: 'Litige Vinted ou Leboncoin : prouver la conversation',
    metaDescription: 'Arnaque ou litige entre particuliers ? Mettez la conversation avec le vendeur ou l’acheteur en PDF clair et daté pour la plateforme, la banque ou une plainte.',
    h1: 'Litige entre particuliers : prouver ce qui a été dit',
    intro: 'Colis jamais reçu, objet différent de l’annonce, paiement hors plateforme… Dans un litige, la conversation avec l’autre personne est souvent votre meilleur argument. Mettez-la en PDF pour l’envoyer proprement.',
    sections: [
      {
        h: 'Préparer le dossier',
        steps: [
          'Faites des captures de toute la conversation dans l’appli (Vinted, Leboncoin, Facebook Marketplace…), annonce comprise.',
          'Ajoutez les captures du paiement et du suivi de colis.',
          'Choisissez le tout sur ConversaPDF, vérifiez l’ordre et donnez un titre clair.',
          'Joignez le PDF à votre réclamation, à votre banque ou à votre plainte.',
        ],
      },
      { h: 'Si la discussion a continué sur WhatsApp', p: ['Exportez la conversation WhatsApp et convertissez-la sur la page d’accueil : chaque message garde sa date et son heure exactes.'] },
      { h: 'Agir vite', p: ['Une annonce ou un compte peut être supprimé à tout moment. Faites les captures dès le début du problème.'] },
    ],
    faqs: [
      { q: 'La plateforme accepte-t-elle un PDF ?', a: 'La plupart des services clients acceptent des pièces jointes en PDF ou en images. Un seul PDF ordonné est plus simple à lire qu’une dizaine d’images.' },
      { q: 'C’est gratuit ?', a: 'Oui jusqu’à 2 captures, puis 4,99 € en paiement unique, version Preuve comprise.' },
      { q: 'Faut-il porter plainte ?', a: 'En cas d’escroquerie, oui, et le PDF aide à exposer les faits. Pour un simple désaccord, la médiation de la plateforme suffit souvent.' },
    ],
  },
];

const en: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'text-messages-to-pdf',
    label: 'Save text messages as PDF',
    metaTitle: 'Text Messages to PDF: Save an SMS Conversation',
    metaDescription: 'How to save an SMS conversation as a PDF on Android or iPhone: screenshots, order, dates. Free up to 2 screenshots, no app, no account.',
    h1: 'How to save a text message conversation as a PDF',
    intro: 'Neither Android nor iPhone can export an SMS thread. The simplest way: take screenshots, then combine them into one ordered, numbered PDF. It takes two minutes.',
    sections: [
      {
        h: 'The 4-step method',
        steps: [
          'Open the conversation and scroll up to the first message you need.',
          'Take a screenshot, scroll down one screen, repeat until the last message.',
          'On ConversaPDF, pick all the screenshots at once: they are sorted by date.',
          'Add a title (“Texts with John”) and download the PDF.',
        ],
      },
      {
        h: 'Tips for clean screenshots',
        bullets: [
          'Keep a little overlap between screenshots so no message is lost.',
          'Tap a message to show its exact time before capturing if needed.',
          'Don’t crop or edit the images: they stay more credible as they are.',
        ],
      },
      { h: 'Need it as evidence?', p: ['The Evidence edition adds a cover page and the SHA-256 fingerprint of each original screenshot, so anyone can check later that they haven’t been altered since the PDF was made. Keep the texts on your phone too.'] },
    ],
    faqs: [
      { q: 'Can I export texts without screenshots?', a: 'Not directly from the phone. Backup apps exist on Android, but they produce technical files that are hard to read. Screenshots remain the simplest, clearest method.' },
      { q: 'Is it free?', a: 'Yes, up to 2 screenshots. Beyond that, €4.99 one-time, Evidence edition included.' },
      { q: 'Are my messages uploaded?', a: 'No, the PDF is built in your browser. Your screenshots never leave your device.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-to-pdf',
    label: 'Export an iMessage conversation to PDF',
    metaTitle: 'Export an iMessage Conversation to PDF (iPhone & Mac)',
    metaDescription: 'Save an iMessage conversation as a PDF from iPhone or Mac: the screenshot method and the Mac trick. Free up to 2 screenshots.',
    h1: 'Export an iMessage conversation to PDF',
    intro: 'Apple has no “export” button in Messages. On iPhone you use screenshots; on a Mac you can also print the conversation to PDF.',
    sections: [
      {
        h: 'On iPhone',
        steps: [
          'Open the conversation in Messages and scroll up to the start of the part you need.',
          'Screenshot: side button + volume up. Scroll and repeat until the end.',
          'On ConversaPDF, pick the screenshots from Photos: they are put in order.',
          'Download the PDF; it is saved to Files.',
        ],
      },
      { h: 'On a Mac', p: ['If your messages sync with iCloud, open Messages on the Mac, select the conversation, then File > Print > Save as PDF. Handy for a long thread, but only what is loaded on screen is printed: scroll up first.'] },
      { h: 'For a case file', p: ['The Evidence edition adds a cover page and the SHA-256 fingerprint of each screenshot, useful for a lawyer or a claim.'] },
    ],
    faqs: [
      { q: 'Is the other person notified of screenshots?', a: 'No. Screenshots in Messages send no notification.' },
      { q: 'Do photos sent in the chat show up?', a: 'Yes, everything visible on your screenshots ends up in the PDF.' },
      { q: 'Is it free?', a: 'Yes, up to 2 screenshots, then €4.99 one-time.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'telegram-chat-to-pdf',
    label: 'Telegram chat to PDF',
    metaTitle: 'Telegram Chat to PDF: The Simple Way',
    metaDescription: 'Save a Telegram conversation as a PDF from your phone, without Telegram Desktop. Sorted screenshots, numbered PDF, free up to 2 screenshots.',
    h1: 'Save a Telegram chat as a PDF',
    intro: 'Telegram’s official export only exists in Telegram Desktop and gives HTML or JSON files. From a phone, the fastest way is to turn screenshots into a PDF.',
    sections: [
      {
        h: 'From your phone',
        steps: [
          'Open the Telegram chat and scroll up to the first message you need.',
          'Take screenshots as you scroll down, one screen at a time.',
          'Pick them on ConversaPDF, check the order and add a title.',
          'Download the PDF.',
        ],
      },
      { h: 'What about Telegram Desktop?', p: ['On a computer, the three dots > Export chat history creates a full archive. Good for backing everything up, but the result is a web page, not a document to send. To show a specific exchange, screenshots in a PDF are clearer.'] },
      { h: 'Disappearing messages', p: ['Messages in secret chats or with auto-delete can vanish: take the screenshots right away.'] },
    ],
    faqs: [
      { q: 'Does Telegram notify screenshots?', a: 'In a normal chat, no. In a secret chat, Telegram may tell the other person about a screenshot.' },
      { q: 'Is it free?', a: 'Yes, up to 2 screenshots, then €4.99 one-time.' },
      { q: 'Does it work with Signal or Snapchat?', a: 'Yes, the screenshot method works with any messaging app.' },
    ],
  },
  {
    key: 'snapchat',
    slug: 'snapchat-chat-to-pdf',
    label: 'Snapchat chat to PDF',
    metaTitle: 'Snapchat Chat to PDF: Export Your Saved Chats',
    metaDescription: 'Turn a Snapchat conversation into a PDF with names, dates and times, from the official My Data export. Free text PDF, and nothing is uploaded.',
    h1: 'Save a Snapchat chat as a PDF',
    intro: 'Snapchat lets you download your saved messages, but as a JSON file nobody can read. Drop that file here, pick the conversation and download a clean PDF.',
    sections: [
      {
        h: 'Ask Snapchat for your data',
        steps: [
          'Open your Snapchat profile, then Settings > My Data, or sign in at accounts.snapchat.com.',
          'Turn on the JSON files export: without it, ConversaPDF cannot read the chat.',
          'Tick chat history, and chat media if you want the photos.',
          'Leave Memories unticked: they are not needed here and make the file huge.',
          'Choose the dates, confirm your email address and submit the request.',
          'When Snapchat tells you it is ready, download the mydata.zip file or files.',
        ],
      },
      {
        h: 'Make the PDF',
        steps: [
          'Drop the .zip on ConversaPDF without unzipping it. If there are several, select them all together.',
          'Pick the conversation in the list.',
          'Check the dates, then download the PDF.',
        ],
      },
      {
        h: 'What the export has, and what it does not',
        p: [
          'Snapchat only exports messages that were saved in the chat. Disappearing messages that are already gone are not in it, and no tool can bring them back.',
          'If a photo or voice note is not in the export, the PDF says a file is missing at that point. The username stays next to each person’s name, because a display name can change.',
        ],
      },
      {
        h: 'Some messages are missing?',
        p: [
          'Save the important messages in the chat before you request your data. For messages about to disappear, take screenshots: ConversaPDF turns those into a PDF too, but Snapchat tells the other person.',
        ],
      },
    ],
    faqs: [
      { q: 'Is it free?', a: 'The text PDF is free at any length, and so is the PDF with photos up to 100 messages. Beyond that, or for the Evidence edition, it is €4.99 one-time, per conversation.' },
      { q: 'Are my messages uploaded?', a: 'No. The file is read in your browser and does not leave your device.' },
      { q: 'My file is too big. What can I do?', a: 'Request it again without Memories, or for a shorter period. A computer also accepts larger files than a phone.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'harassment-messages-evidence',
    label: 'Keep evidence of harassing messages',
    metaTitle: 'Harassing Messages: How to Keep Evidence',
    metaDescription: 'Getting abusive or threatening messages? How to keep them properly (screenshots, dates, PDF) for the police or a lawyer. Free up to 2 screenshots.',
    h1: 'Harassing messages: how to keep evidence',
    intro: 'If you receive abusive, threatening or repeated messages, the most important thing is to keep them before they disappear. Here is how to keep them clear and dated. If you are in danger, contact the police first.',
    sections: [
      {
        h: 'The right reflexes',
        bullets: [
          'Don’t delete anything, even if it’s hard to keep: block the sender after saving everything.',
          'Capture each message with the sender’s name or number and the date visible.',
          'For WhatsApp, Instagram or Messenger, export the chat: the PDF keeps every exact date and time.',
          'Write down separately the dates of things that aren’t in writing (calls, encounters).',
        ],
      },
      {
        h: 'Put the messages in one PDF',
        steps: [
          'Pick your screenshots on ConversaPDF: they are sorted by date.',
          'Choose the Evidence edition: cover page and SHA-256 fingerprint of each original screenshot.',
          'Keep the original screenshots and the phone: they may be requested.',
        ],
      },
      { h: 'Who to give it to', p: ['The PDF makes it easier to report to the police and helps a lawyer or a victim support organisation. It doesn’t replace their advice: they, and then the court, assess the evidence.'] },
    ],
    faqs: [
      { q: 'Is a screenshot valid evidence?', a: 'It can be taken into account, but its weight is judged case by case. Many dated, consistent screenshots, with the originals kept, are stronger. Ask a lawyer or the investigators.' },
      { q: 'Will the sender know I took screenshots?', a: 'No, WhatsApp, Instagram, Messenger and SMS send no notification.' },
      { q: 'Do my screenshots stay private?', a: 'Yes. The PDF is built in your browser; nothing is sent to our servers.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'marketplace-dispute-chat-evidence',
    label: 'Marketplace dispute: prove the conversation',
    metaTitle: 'Marketplace Dispute: Prove What a Seller Said',
    metaDescription: 'Scam or dispute on Facebook Marketplace, eBay or Vinted? Turn the chat with the seller or buyer into a clear, dated PDF for the platform, your bank or the police.',
    h1: 'Marketplace dispute: prove what was said',
    intro: 'Parcel never arrived, item not as described, payment outside the platform… In a dispute, your conversation with the other person is often your best argument. Put it in a PDF to send it cleanly.',
    sections: [
      {
        h: 'Prepare your file',
        steps: [
          'Screenshot the whole conversation in the app (Marketplace, eBay, Vinted…), including the listing.',
          'Add screenshots of the payment and the parcel tracking.',
          'Pick everything on ConversaPDF, check the order and give it a clear title.',
          'Attach the PDF to your claim, your bank dispute or your police report.',
        ],
      },
      { h: 'If the chat moved to WhatsApp', p: ['Export the WhatsApp chat and convert it on the home page: every message keeps its exact date and time.'] },
      { h: 'Act fast', p: ['A listing or an account can be deleted at any time. Take the screenshots as soon as the problem starts.'] },
    ],
    faqs: [
      { q: 'Will the platform accept a PDF?', a: 'Most customer services accept PDF or image attachments. One ordered PDF is easier to read than ten loose images.' },
      { q: 'Is it free?', a: 'Yes, up to 2 screenshots, then €4.99 one-time, Evidence edition included.' },
      { q: 'Should I report it to the police?', a: 'For a scam, yes, and the PDF helps lay out the facts. For a simple disagreement, the platform’s resolution process is often enough.' },
    ],
  },
];

const es: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'sms-a-pdf',
    label: 'Pasar los SMS a PDF',
    metaTitle: 'SMS a PDF: guardar una conversación de SMS',
    metaDescription: 'Cómo pasar una conversación de SMS a PDF en Android o iPhone: capturas, orden y fechas. Gratis hasta 2 capturas, sin app ni cuenta.',
    h1: 'Cómo pasar una conversación de SMS a PDF',
    intro: 'Ni Android ni el iPhone saben exportar una conversación de SMS. Lo más sencillo: hacer capturas de pantalla y juntarlas en un PDF ordenado y paginado. Son dos minutos.',
    sections: [
      {
        h: 'El método en 4 pasos',
        steps: [
          'Abre la conversación y sube hasta el primer mensaje útil.',
          'Haz una captura, baja una pantalla y repite hasta el último mensaje.',
          'En ConversaPDF, elige todas las capturas a la vez: se ordenan por fecha.',
          'Añade un título («SMS con el casero») y descarga el PDF.',
        ],
      },
      {
        h: 'Trucos para unas capturas limpias',
        bullets: [
          'Deja un poco de solapamiento entre capturas para no perder ningún mensaje.',
          'Toca un mensaje para ver su hora exacta antes de capturar si hace falta.',
          'No recortes ni retoques las imágenes: así son más creíbles.',
        ],
      },
      { h: '¿Y como prueba?', p: ['La versión Prueba añade una portada y la huella SHA-256 de cada captura original, para comprobar después que no se han modificado desde que se creó el PDF. Conserva también los SMS en tu teléfono.'] },
    ],
    faqs: [
      { q: '¿Se pueden exportar los SMS sin capturas?', a: 'No directamente desde el teléfono. Hay apps de copia de seguridad en Android, pero generan archivos técnicos poco legibles. Las capturas siguen siendo lo más sencillo y claro.' },
      { q: '¿Es gratis?', a: 'Sí, hasta 2 capturas. Después, 4,99 € en pago único, versión Prueba incluida.' },
      { q: '¿Se suben mis mensajes?', a: 'No, el PDF se crea en tu navegador. Tus capturas no salen de tu dispositivo.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-a-pdf',
    label: 'Exportar una conversación de iMessage a PDF',
    metaTitle: 'Exportar una conversación de iMessage a PDF (iPhone y Mac)',
    metaDescription: 'Guardar una conversación de iMessage en PDF desde el iPhone o el Mac: el método de capturas y el truco del Mac. Gratis hasta 2 capturas.',
    h1: 'Exportar una conversación de iMessage a PDF',
    intro: 'Apple no tiene un botón «exportar» en Mensajes. En el iPhone se hace con capturas; en el Mac también puedes imprimir la conversación en PDF.',
    sections: [
      {
        h: 'Desde el iPhone',
        steps: [
          'Abre la conversación en Mensajes y sube hasta el inicio de la parte útil.',
          'Captura: botón lateral + subir volumen. Baja y repite hasta el final.',
          'En ConversaPDF, elige las capturas desde Fotos: se ponen en orden.',
          'Descarga el PDF; se guarda en Archivos.',
        ],
      },
      { h: 'Desde un Mac', p: ['Si tus mensajes se sincronizan con iCloud, abre Mensajes en el Mac, selecciona la conversación y luego Archivo > Imprimir > PDF. Útil para hilos largos, pero solo se imprime lo cargado en pantalla: sube antes.'] },
      { h: 'Para un expediente', p: ['La versión Prueba añade una portada y la huella SHA-256 de cada captura, útil para un abogado o una reclamación.'] },
    ],
    faqs: [
      { q: '¿Se avisa a la otra persona de las capturas?', a: 'No. Las capturas en Mensajes no envían ninguna notificación.' },
      { q: '¿Salen las fotos enviadas en el chat?', a: 'Sí, todo lo que se ve en tus capturas aparece en el PDF.' },
      { q: '¿Es gratis?', a: 'Sí, hasta 2 capturas; después, 4,99 € en pago único.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'chat-telegram-a-pdf',
    label: 'Chat de Telegram a PDF',
    metaTitle: 'Chat de Telegram a PDF: el método sencillo',
    metaDescription: 'Guarda una conversación de Telegram en PDF desde el móvil, sin Telegram Desktop. Capturas ordenadas, PDF paginado, gratis hasta 2 capturas.',
    h1: 'Guardar un chat de Telegram en PDF',
    intro: 'La exportación oficial de Telegram solo existe en Telegram Desktop y da archivos HTML o JSON. Desde el móvil, lo más rápido es convertir capturas de pantalla en un PDF.',
    sections: [
      {
        h: 'Desde el móvil',
        steps: [
          'Abre el chat de Telegram y sube al primer mensaje útil.',
          'Haz capturas mientras bajas, pantalla a pantalla.',
          'Elígelas en ConversaPDF, revisa el orden y añade un título.',
          'Descarga el PDF.',
        ],
      },
      { h: '¿Y Telegram Desktop?', p: ['En el ordenador, los tres puntos > Exportar historial crea un archivo completo. Sirve para guardarlo todo, pero el resultado es una página web, no un documento para enviar. Para mostrar un intercambio concreto, las capturas en PDF son más claras.'] },
      { h: 'Mensajes temporales', p: ['Los mensajes de chats secretos o con autoeliminación pueden desaparecer: haz las capturas enseguida.'] },
    ],
    faqs: [
      { q: '¿Telegram avisa de las capturas?', a: 'En un chat normal, no. En un chat secreto, Telegram puede avisar a la otra persona.' },
      { q: '¿Es gratis?', a: 'Sí, hasta 2 capturas; después, 4,99 € en pago único.' },
      { q: '¿Funciona con Signal o Snapchat?', a: 'Sí, el método de capturas funciona con cualquier app de mensajería.' },
    ],
  },
  {
    key: 'snapchat',
    slug: 'conversacion-snapchat-pdf',
    label: 'Conversación de Snapchat en PDF',
    metaTitle: 'Conversación de Snapchat en PDF: exporta tus chats',
    metaDescription: 'Convierte una conversación de Snapchat en PDF con nombres, fechas y horas, desde la exportación oficial «Mis datos». PDF de texto gratis y sin subir nada.',
    h1: 'Pasar una conversación de Snapchat a PDF',
    intro: 'Snapchat te deja descargar tus mensajes guardados, pero en un archivo JSON imposible de leer. Suelta ese archivo aquí, elige la conversación y descarga un PDF claro.',
    sections: [
      {
        h: 'Pide tus datos a Snapchat',
        steps: [
          'Abre tu perfil de Snapchat y ve a Ajustes > Mis datos, o inicia sesión en accounts.snapchat.com.',
          'Activa la exportación de archivos JSON: sin ella, ConversaPDF no puede leer el chat.',
          'Marca el historial de chats, y los archivos multimedia de los chats si quieres las fotos.',
          'Deja sin marcar los Recuerdos (Memories): aquí no hacen falta y hacen que el archivo sea enorme.',
          'Elige las fechas, confirma tu correo y envía la solicitud.',
          'Cuando Snapchat te avise, descarga el archivo o los archivos mydata.zip.',
        ],
      },
      {
        h: 'Crea el PDF',
        steps: [
          'Suelta el .zip en ConversaPDF sin descomprimirlo. Si hay varios, selecciónalos todos a la vez.',
          'Elige la conversación en la lista.',
          'Revisa las fechas y descarga el PDF.',
        ],
      },
      {
        h: 'Qué incluye la exportación y qué no',
        p: [
          'Snapchat solo exporta los mensajes guardados en el chat. Los mensajes efímeros que ya se borraron no están, y ninguna herramienta puede recuperarlos.',
          'Si una foto o un audio no está en la exportación, el PDF indica que falta un archivo en ese punto. El nombre de usuario aparece junto al nombre de cada persona, porque el nombre visible puede cambiar.',
        ],
      },
      {
        h: '¿Faltan mensajes?',
        p: [
          'Guarda en el chat los mensajes importantes antes de pedir tus datos. Si van a desaparecer, haz capturas: ConversaPDF también las pasa a PDF, pero Snapchat avisa a la otra persona.',
        ],
      },
    ],
    faqs: [
      { q: '¿Es gratis?', a: 'El PDF de texto es gratis, sea cual sea la longitud, y el PDF con fotos también hasta 100 mensajes. A partir de ahí, o para la versión Prueba, son 4,99 € en un pago único por conversación.' },
      { q: '¿Se suben mis mensajes a un servidor?', a: 'No. El archivo se lee en tu navegador y no sale de tu dispositivo.' },
      { q: 'Mi archivo es demasiado grande, ¿qué hago?', a: 'Pídelo de nuevo sin los Recuerdos o con un periodo más corto. Un ordenador también acepta archivos más grandes que un teléfono.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'pruebas-acoso-mensajes',
    label: 'Guardar pruebas de mensajes de acoso',
    metaTitle: 'Acoso por mensajes: cómo guardar pruebas',
    metaDescription: '¿Recibes mensajes insultantes o amenazantes? Cómo conservarlos bien (capturas, fechas, PDF) para una denuncia o un abogado. Gratis hasta 2 capturas.',
    h1: 'Acoso por mensajes: cómo guardar pruebas',
    intro: 'Si recibes mensajes insultantes, amenazantes o repetidos, lo más importante es conservarlos antes de que desaparezcan. Así puedes guardarlos de forma clara y con fecha. Si estás en peligro, llama primero a la policía.',
    sections: [
      {
        h: 'Los buenos reflejos',
        bullets: [
          'No borres nada, aunque cueste: bloquea al remitente después de guardarlo todo.',
          'Captura cada mensaje con el nombre o número del remitente y la fecha visibles.',
          'En WhatsApp, Instagram o Messenger, exporta el chat: el PDF conserva cada fecha y hora exactas.',
          'Anota aparte las fechas de lo que no está por escrito (llamadas, encuentros).',
        ],
      },
      {
        h: 'Juntar los mensajes en un PDF',
        steps: [
          'Elige tus capturas en ConversaPDF: se ordenan por fecha.',
          'Escoge la versión Prueba: portada y huella SHA-256 de cada captura original.',
          'Conserva las capturas originales y el teléfono: pueden pedírtelos.',
        ],
      },
      { h: 'A quién dárselo', p: ['El PDF facilita la denuncia y el trabajo de un abogado o de una asociación de ayuda a víctimas. No sustituye su consejo: son ellos, y luego el juez, quienes valoran las pruebas.'] },
    ],
    faqs: [
      { q: '¿Una captura es una prueba válida?', a: 'Puede tenerse en cuenta, pero su valor se decide caso por caso. Muchas capturas fechadas y coherentes, con los originales conservados, son más sólidas. Consulta a un abogado o a los investigadores.' },
      { q: '¿Sabrá el autor que hago capturas?', a: 'No, WhatsApp, Instagram, Messenger y los SMS no envían ninguna notificación.' },
      { q: '¿Mis capturas son privadas?', a: 'Sí. El PDF se crea en tu navegador; no se envía nada a nuestros servidores.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'disputa-compraventa-pruebas-conversacion',
    label: 'Disputa en Wallapop o Vinted: probar la conversación',
    metaTitle: 'Disputa en Wallapop o Vinted: probar la conversación',
    metaDescription: '¿Estafa o disputa entre particulares? Pasa la conversación con el vendedor o comprador a un PDF claro y fechado para la plataforma, el banco o una denuncia.',
    h1: 'Disputa entre particulares: demostrar lo que se dijo',
    intro: 'Paquete que no llega, artículo distinto del anuncio, pago fuera de la plataforma… En una disputa, la conversación con la otra persona suele ser tu mejor argumento. Pásala a PDF para enviarla bien.',
    sections: [
      {
        h: 'Preparar el expediente',
        steps: [
          'Haz capturas de toda la conversación en la app (Wallapop, Vinted, Milanuncios…), anuncio incluido.',
          'Añade capturas del pago y del seguimiento del paquete.',
          'Elige todo en ConversaPDF, revisa el orden y pon un título claro.',
          'Adjunta el PDF a tu reclamación, a tu banco o a tu denuncia.',
        ],
      },
      { h: 'Si la charla siguió por WhatsApp', p: ['Exporta el chat de WhatsApp y conviértelo en la página de inicio: cada mensaje conserva su fecha y hora exactas.'] },
      { h: 'Actúa rápido', p: ['Un anuncio o una cuenta pueden borrarse en cualquier momento. Haz las capturas en cuanto empiece el problema.'] },
    ],
    faqs: [
      { q: '¿La plataforma acepta un PDF?', a: 'La mayoría de los servicios de atención aceptan adjuntos en PDF o imagen. Un PDF ordenado se lee mejor que diez imágenes sueltas.' },
      { q: '¿Es gratis?', a: 'Sí, hasta 2 capturas; después, 4,99 € en pago único, versión Prueba incluida.' },
      { q: '¿Hay que denunciar?', a: 'Si es una estafa, sí, y el PDF ayuda a exponer los hechos. Para un simple desacuerdo, la mediación de la plataforma suele bastar.' },
    ],
  },
];

const pt: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'sms-em-pdf',
    label: 'Salvar SMS em PDF',
    metaTitle: 'SMS em PDF: salvar uma conversa',
    metaDescription: 'Como salvar uma conversa de SMS em PDF no Android ou iPhone: prints, ordem e datas. Grátis até 2 prints, sem app e sem conta.',
    h1: 'Como salvar uma conversa de SMS em PDF',
    intro: 'Nem o Android nem o iPhone exportam uma conversa de SMS. O jeito mais simples: tirar prints e juntar tudo num PDF organizado e paginado. Leva dois minutos.',
    sections: [
      {
        h: 'O método em 4 passos',
        steps: [
          'Abra a conversa e suba até a primeira mensagem importante.',
          'Tire um print, desça uma tela e repita até a última mensagem.',
          'No ConversaPDF, escolha todos os prints de uma vez: eles são ordenados por data.',
          'Adicione um título («SMS com o proprietário») e baixe o PDF.',
        ],
      },
      {
        h: 'Dicas para prints limpos',
        bullets: [
          'Deixe um pouco de sobreposição entre os prints para não perder mensagens.',
          'Toque numa mensagem para ver o horário exato antes do print, se precisar.',
          'Não corte nem edite as imagens: assim elas são mais confiáveis.',
        ],
      },
      { h: 'E como prova?', p: ['A versão Prova acrescenta uma capa e a impressão digital SHA-256 de cada print original, para verificar depois que não foram alterados desde a criação do PDF. Guarde também os SMS no celular.'] },
    ],
    faqs: [
      { q: 'Dá para exportar SMS sem prints?', a: 'Não direto do celular. Existem apps de backup no Android, mas geram arquivos técnicos difíceis de ler. Os prints continuam sendo o jeito mais simples e claro.' },
      { q: 'É grátis?', a: 'Sim, até 2 prints. Acima disso, 4,99 € em pagamento único, versão Prova incluída.' },
      { q: 'Minhas mensagens são enviadas?', a: 'Não, o PDF é criado no seu navegador. Seus prints não saem do seu aparelho.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-em-pdf',
    label: 'Exportar uma conversa do iMessage em PDF',
    metaTitle: 'Exportar conversa do iMessage em PDF (iPhone e Mac)',
    metaDescription: 'Salvar uma conversa do iMessage em PDF pelo iPhone ou Mac: o método dos prints e o truque do Mac. Grátis até 2 prints.',
    h1: 'Exportar uma conversa do iMessage em PDF',
    intro: 'A Apple não tem um botão «exportar» no Mensagens. No iPhone, usa-se prints; no Mac, também dá para imprimir a conversa em PDF.',
    sections: [
      {
        h: 'No iPhone',
        steps: [
          'Abra a conversa no Mensagens e suba até o começo da parte importante.',
          'Print: botão lateral + aumentar volume. Desça e repita até o fim.',
          'No ConversaPDF, escolha os prints no Fotos: eles ficam em ordem.',
          'Baixe o PDF; ele é salvo no Arquivos.',
        ],
      },
      { h: 'No Mac', p: ['Se suas mensagens sincronizam com o iCloud, abra o Mensagens no Mac, selecione a conversa e vá em Arquivo > Imprimir > PDF. Útil para conversas longas, mas só sai o que está carregado na tela: role para cima antes.'] },
      { h: 'Para um processo', p: ['A versão Prova acrescenta uma capa e a impressão digital SHA-256 de cada print, útil para um advogado ou uma reclamação.'] },
    ],
    faqs: [
      { q: 'A outra pessoa é avisada dos prints?', a: 'Não. Prints no Mensagens não enviam nenhuma notificação.' },
      { q: 'As fotos enviadas aparecem?', a: 'Sim, tudo o que aparece nos seus prints vai para o PDF.' },
      { q: 'É grátis?', a: 'Sim, até 2 prints; depois, 4,99 € em pagamento único.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'conversa-telegram-em-pdf',
    label: 'Conversa do Telegram em PDF',
    metaTitle: 'Conversa do Telegram em PDF: o jeito simples',
    metaDescription: 'Salve uma conversa do Telegram em PDF pelo celular, sem o Telegram Desktop. Prints em ordem, PDF paginado, grátis até 2 prints.',
    h1: 'Salvar uma conversa do Telegram em PDF',
    intro: 'A exportação oficial do Telegram só existe no Telegram Desktop e gera arquivos HTML ou JSON. Pelo celular, o mais rápido é transformar prints num PDF.',
    sections: [
      {
        h: 'Pelo celular',
        steps: [
          'Abra a conversa do Telegram e suba até a primeira mensagem importante.',
          'Tire prints descendo tela por tela.',
          'Escolha os prints no ConversaPDF, confira a ordem e adicione um título.',
          'Baixe o PDF.',
        ],
      },
      { h: 'E o Telegram Desktop?', p: ['No computador, os três pontos > Exportar histórico cria um arquivo completo. Serve para guardar tudo, mas o resultado é uma página web, não um documento para enviar. Para mostrar uma troca específica, prints em PDF são mais claros.'] },
      { h: 'Mensagens temporárias', p: ['Mensagens de chats secretos ou com autoexclusão podem sumir: tire os prints na hora.'] },
    ],
    faqs: [
      { q: 'O Telegram avisa sobre prints?', a: 'Num chat normal, não. Num chat secreto, o Telegram pode avisar a outra pessoa.' },
      { q: 'É grátis?', a: 'Sim, até 2 prints; depois, 4,99 € em pagamento único.' },
      { q: 'Funciona com Signal ou Snapchat?', a: 'Sim, o método dos prints funciona com qualquer app de mensagens.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'provas-assedio-mensagens',
    label: 'Guardar provas de mensagens de assédio',
    metaTitle: 'Assédio por mensagens: como guardar provas',
    metaDescription: 'Recebendo mensagens ofensivas ou ameaças? Como guardá-las direito (prints, datas, PDF) para um boletim de ocorrência ou advogado. Grátis até 2 prints.',
    h1: 'Assédio por mensagens: como guardar provas',
    intro: 'Se você recebe mensagens ofensivas, ameaçadoras ou repetidas, o mais importante é guardá-las antes que sumam. Veja como mantê-las claras e datadas. Se estiver em perigo, procure a polícia primeiro.',
    sections: [
      {
        h: 'Os cuidados certos',
        bullets: [
          'Não apague nada, mesmo que seja difícil: bloqueie o remetente depois de salvar tudo.',
          'Tire print de cada mensagem com o nome ou número do remetente e a data visíveis.',
          'No WhatsApp, Instagram ou Messenger, exporte a conversa: o PDF mantém cada data e hora exatas.',
          'Anote à parte as datas do que não está por escrito (ligações, encontros).',
        ],
      },
      {
        h: 'Juntar as mensagens num PDF',
        steps: [
          'Escolha seus prints no ConversaPDF: eles são ordenados por data.',
          'Escolha a versão Prova: capa e impressão digital SHA-256 de cada print original.',
          'Guarde os prints originais e o celular: eles podem ser pedidos.',
        ],
      },
      { h: 'Para quem entregar', p: ['O PDF facilita o boletim de ocorrência e o trabalho de um advogado ou de uma associação de apoio às vítimas. Ele não substitui a orientação deles: são eles, e depois o juiz, que avaliam as provas.'] },
    ],
    faqs: [
      { q: 'Print vale como prova?', a: 'Pode ser considerado, mas o valor é avaliado caso a caso. Vários prints datados e coerentes, com os originais guardados, são mais fortes. Consulte um advogado ou a polícia.' },
      { q: 'O autor vai saber que tirei prints?', a: 'Não, WhatsApp, Instagram, Messenger e SMS não enviam nenhuma notificação.' },
      { q: 'Meus prints ficam privados?', a: 'Sim. O PDF é criado no seu navegador; nada é enviado aos nossos servidores.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'disputa-compra-venda-prova-conversa',
    label: 'Problema na OLX ou Mercado Livre: provar a conversa',
    metaTitle: 'Problema na OLX ou Mercado Livre: provar a conversa',
    metaDescription: 'Golpe ou disputa entre particulares? Transforme a conversa com o vendedor ou comprador num PDF claro e datado para a plataforma, o banco ou a polícia.',
    h1: 'Disputa entre particulares: provar o que foi dito',
    intro: 'Encomenda que não chegou, produto diferente do anúncio, pagamento fora da plataforma… Numa disputa, a conversa com a outra pessoa costuma ser seu melhor argumento. Coloque-a em PDF para enviar direito.',
    sections: [
      {
        h: 'Montar o dossiê',
        steps: [
          'Tire prints de toda a conversa no app (OLX, Mercado Livre, Marketplace…), incluindo o anúncio.',
          'Acrescente prints do pagamento e do rastreio da encomenda.',
          'Escolha tudo no ConversaPDF, confira a ordem e dê um título claro.',
          'Anexe o PDF à sua reclamação, ao banco ou ao boletim de ocorrência.',
        ],
      },
      { h: 'Se a conversa foi para o WhatsApp', p: ['Exporte a conversa do WhatsApp e converta na página inicial: cada mensagem mantém data e hora exatas.'] },
      { h: 'Aja rápido', p: ['Um anúncio ou uma conta podem ser apagados a qualquer momento. Tire os prints assim que o problema começar.'] },
    ],
    faqs: [
      { q: 'A plataforma aceita PDF?', a: 'A maioria dos atendimentos aceita anexos em PDF ou imagem. Um PDF organizado é mais fácil de ler que dez imagens soltas.' },
      { q: 'É grátis?', a: 'Sim, até 2 prints; depois, 4,99 € em pagamento único, versão Prova incluída.' },
      { q: 'Preciso registrar ocorrência?', a: 'Em caso de golpe, sim, e o PDF ajuda a expor os fatos. Para um simples desacordo, a mediação da plataforma costuma bastar.' },
    ],
  },
];

const it: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'sms-in-pdf',
    label: 'Salvare gli SMS in PDF',
    metaTitle: 'SMS in PDF: salvare una conversazione SMS',
    metaDescription: 'Come salvare una conversazione SMS in PDF su Android o iPhone: screenshot, ordine e date. Gratis fino a 2 screenshot, senza app né account.',
    h1: 'Come salvare una conversazione SMS in PDF',
    intro: 'Né Android né iPhone sanno esportare una conversazione SMS. Il modo più semplice: fare degli screenshot e riunirli in un PDF ordinato e impaginato. Bastano due minuti.',
    sections: [
      {
        h: 'Il metodo in 4 passi',
        steps: [
          'Apri la conversazione e risali fino al primo messaggio utile.',
          'Fai uno screenshot, scorri di una schermata e ripeti fino all’ultimo messaggio.',
          'Su ConversaPDF scegli tutti gli screenshot insieme: vengono ordinati per data.',
          'Aggiungi un titolo («SMS con il proprietario») e scarica il PDF.',
        ],
      },
      {
        h: 'Consigli per screenshot puliti',
        bullets: [
          'Lascia un po’ di sovrapposizione tra uno screenshot e l’altro per non perdere messaggi.',
          'Tocca un messaggio per vederne l’ora esatta prima dello screenshot, se serve.',
          'Non ritagliare né ritoccare le immagini: così restano più credibili.',
        ],
      },
      { h: 'E come prova?', p: ['La versione Prova aggiunge una copertina e l’impronta SHA-256 di ogni screenshot originale, per verificare in seguito che non siano stati modificati dopo la creazione del PDF. Conserva anche gli SMS sul telefono.'] },
    ],
    faqs: [
      { q: 'Si possono esportare gli SMS senza screenshot?', a: 'Non direttamente dal telefono. Su Android esistono app di backup, ma creano file tecnici poco leggibili. Gli screenshot restano il metodo più semplice e chiaro.' },
      { q: 'È gratis?', a: 'Sì, fino a 2 screenshot. Oltre, 4,99 € con pagamento unico, versione Prova inclusa.' },
      { q: 'I miei messaggi vengono caricati?', a: 'No, il PDF viene creato nel browser. I tuoi screenshot non lasciano il dispositivo.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-in-pdf',
    label: 'Esportare una chat iMessage in PDF',
    metaTitle: 'Esportare una chat iMessage in PDF (iPhone e Mac)',
    metaDescription: 'Salvare una conversazione iMessage in PDF da iPhone o Mac: il metodo degli screenshot e il trucco del Mac. Gratis fino a 2 screenshot.',
    h1: 'Esportare una conversazione iMessage in PDF',
    intro: 'Apple non ha un pulsante «esporta» in Messaggi. Su iPhone si usano gli screenshot; su Mac puoi anche stampare la conversazione in PDF.',
    sections: [
      {
        h: 'Da iPhone',
        steps: [
          'Apri la conversazione in Messaggi e risali all’inizio della parte utile.',
          'Screenshot: tasto laterale + volume su. Scorri e ripeti fino alla fine.',
          'Su ConversaPDF scegli gli screenshot da Foto: vengono messi in ordine.',
          'Scarica il PDF; viene salvato in File.',
        ],
      },
      { h: 'Da un Mac', p: ['Se i messaggi sono sincronizzati con iCloud, apri Messaggi sul Mac, seleziona la conversazione, poi File > Stampa > PDF. Comodo per thread lunghi, ma viene stampato solo ciò che è caricato a schermo: scorri prima verso l’alto.'] },
      { h: 'Per una pratica', p: ['La versione Prova aggiunge una copertina e l’impronta SHA-256 di ogni screenshot, utile per un avvocato o un reclamo.'] },
    ],
    faqs: [
      { q: 'L’altra persona viene avvisata degli screenshot?', a: 'No. Gli screenshot in Messaggi non inviano notifiche.' },
      { q: 'Le foto inviate nella chat compaiono?', a: 'Sì, tutto ciò che si vede negli screenshot finisce nel PDF.' },
      { q: 'È gratis?', a: 'Sì, fino a 2 screenshot; poi 4,99 € con pagamento unico.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'chat-telegram-in-pdf',
    label: 'Chat Telegram in PDF',
    metaTitle: 'Chat Telegram in PDF: il metodo semplice',
    metaDescription: 'Salva una conversazione Telegram in PDF dal telefono, senza Telegram Desktop. Screenshot ordinati, PDF impaginato, gratis fino a 2 screenshot.',
    h1: 'Salvare una chat Telegram in PDF',
    intro: 'L’esportazione ufficiale di Telegram esiste solo in Telegram Desktop e produce file HTML o JSON. Dal telefono, la cosa più rapida è trasformare gli screenshot in un PDF.',
    sections: [
      {
        h: 'Dal telefono',
        steps: [
          'Apri la chat Telegram e risali al primo messaggio utile.',
          'Fai gli screenshot scorrendo una schermata alla volta.',
          'Sceglili su ConversaPDF, controlla l’ordine e aggiungi un titolo.',
          'Scarica il PDF.',
        ],
      },
      { h: 'E Telegram Desktop?', p: ['Sul computer, i tre puntini > Esporta cronologia crea un archivio completo. Utile per salvare tutto, ma il risultato è una pagina web, non un documento da inviare. Per mostrare uno scambio preciso, gli screenshot in PDF sono più chiari.'] },
      { h: 'Messaggi a tempo', p: ['I messaggi delle chat segrete o con eliminazione automatica possono sparire: fai subito gli screenshot.'] },
    ],
    faqs: [
      { q: 'Telegram avvisa degli screenshot?', a: 'In una chat normale no. In una chat segreta Telegram può avvisare l’altra persona.' },
      { q: 'È gratis?', a: 'Sì, fino a 2 screenshot; poi 4,99 € con pagamento unico.' },
      { q: 'Funziona con Signal o Snapchat?', a: 'Sì, il metodo degli screenshot funziona con qualsiasi app di messaggi.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'prove-molestie-messaggi',
    label: 'Conservare le prove di messaggi molesti',
    metaTitle: 'Molestie via messaggio: conservare le prove',
    metaDescription: 'Ricevi messaggi offensivi o minacciosi? Come conservarli bene (screenshot, date, PDF) per una denuncia o un avvocato. Gratis fino a 2 screenshot.',
    h1: 'Molestie via messaggio: come conservare le prove',
    intro: 'Se ricevi messaggi offensivi, minacciosi o ripetuti, la cosa più importante è conservarli prima che spariscano. Ecco come tenerli chiari e datati. Se sei in pericolo, contatta prima le forze dell’ordine.',
    sections: [
      {
        h: 'I riflessi giusti',
        bullets: [
          'Non cancellare nulla, anche se è pesante: blocca il mittente dopo aver salvato tutto.',
          'Fai lo screenshot di ogni messaggio con nome o numero del mittente e data visibili.',
          'Per WhatsApp, Instagram o Messenger esporta la chat: il PDF conserva ogni data e ora esatte.',
          'Annota a parte le date di ciò che non è scritto (chiamate, incontri).',
        ],
      },
      {
        h: 'Riunire i messaggi in un PDF',
        steps: [
          'Scegli i tuoi screenshot su ConversaPDF: vengono ordinati per data.',
          'Scegli la versione Prova: copertina e impronta SHA-256 di ogni screenshot originale.',
          'Conserva gli screenshot originali e il telefono: potrebbero essere richiesti.',
        ],
      },
      { h: 'A chi consegnarlo', p: ['Il PDF facilita la denuncia e il lavoro di un avvocato o di un’associazione di aiuto alle vittime. Non sostituisce i loro consigli: sono loro, e poi il giudice, a valutare le prove.'] },
    ],
    faqs: [
      { q: 'Uno screenshot è una prova valida?', a: 'Può essere considerato, ma il suo valore si valuta caso per caso. Molti screenshot datati e coerenti, con gli originali conservati, sono più solidi. Chiedi a un avvocato o agli inquirenti.' },
      { q: 'L’autore saprà che faccio screenshot?', a: 'No, WhatsApp, Instagram, Messenger e gli SMS non inviano notifiche.' },
      { q: 'I miei screenshot restano privati?', a: 'Sì. Il PDF viene creato nel browser; nulla viene inviato ai nostri server.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'controversia-vendita-prova-chat',
    label: 'Problema su Vinted o Subito: provare la chat',
    metaTitle: 'Problema su Vinted o Subito: provare la conversazione',
    metaDescription: 'Truffa o controversia tra privati? Trasforma la chat con il venditore o l’acquirente in un PDF chiaro e datato per la piattaforma, la banca o una denuncia.',
    h1: 'Controversia tra privati: provare cosa è stato detto',
    intro: 'Pacco mai arrivato, oggetto diverso dall’annuncio, pagamento fuori piattaforma… In una controversia, la chat con l’altra persona è spesso il tuo argomento migliore. Mettila in PDF per inviarla in modo ordinato.',
    sections: [
      {
        h: 'Preparare la pratica',
        steps: [
          'Fai gli screenshot di tutta la chat nell’app (Vinted, Subito, Marketplace…), annuncio compreso.',
          'Aggiungi gli screenshot del pagamento e del tracciamento del pacco.',
          'Scegli tutto su ConversaPDF, controlla l’ordine e dai un titolo chiaro.',
          'Allega il PDF al reclamo, alla banca o alla denuncia.',
        ],
      },
      { h: 'Se la chat è continuata su WhatsApp', p: ['Esporta la chat di WhatsApp e convertila nella pagina iniziale: ogni messaggio conserva data e ora esatte.'] },
      { h: 'Agisci in fretta', p: ['Un annuncio o un account possono essere cancellati in qualsiasi momento. Fai gli screenshot appena inizia il problema.'] },
    ],
    faqs: [
      { q: 'La piattaforma accetta un PDF?', a: 'La maggior parte dei servizi clienti accetta allegati PDF o immagini. Un PDF ordinato si legge meglio di dieci immagini sparse.' },
      { q: 'È gratis?', a: 'Sì, fino a 2 screenshot; poi 4,99 € con pagamento unico, versione Prova inclusa.' },
      { q: 'Bisogna fare denuncia?', a: 'In caso di truffa sì, e il PDF aiuta a esporre i fatti. Per un semplice disaccordo, spesso basta la mediazione della piattaforma.' },
    ],
  },
];

const de: Guide[] = [
  {
    key: 'sms',
    tool: 'screens',
    slug: 'sms-als-pdf',
    label: 'SMS als PDF speichern',
    metaTitle: 'SMS als PDF speichern: SMS-Verlauf sichern',
    metaDescription: 'So speicherst du einen SMS-Verlauf auf Android oder iPhone als PDF: Screenshots, Reihenfolge, Datum. Kostenlos bis 2 Screenshots, ohne App und Konto.',
    h1: 'So speicherst du einen SMS-Verlauf als PDF',
    intro: 'Weder Android noch iPhone können einen SMS-Verlauf exportieren. Am einfachsten: Screenshots machen und zu einem geordneten PDF mit Seitenzahlen zusammenfügen. Das dauert zwei Minuten.',
    sections: [
      {
        h: 'Die Methode in 4 Schritten',
        steps: [
          'Öffne den Chat und scrolle bis zur ersten wichtigen Nachricht hoch.',
          'Mach einen Screenshot, scrolle eine Bildschirmhöhe weiter und wiederhole das bis zur letzten Nachricht.',
          'Wähle bei ConversaPDF alle Screenshots auf einmal aus: Sie werden nach Datum sortiert.',
          'Gib einen Titel ein („SMS mit dem Vermieter“) und lade das PDF herunter.',
        ],
      },
      {
        h: 'Tipps für saubere Screenshots',
        bullets: [
          'Lass zwischen zwei Screenshots etwas Überlappung, damit keine Nachricht fehlt.',
          'Tippe bei Bedarf auf eine Nachricht, um die genaue Uhrzeit anzuzeigen.',
          'Schneide die Bilder nicht zu und bearbeite sie nicht: So bleiben sie glaubwürdiger.',
        ],
      },
      { h: 'Als Beweis?', p: ['Die Beweis-Version ergänzt ein Deckblatt und den SHA-256-Fingerabdruck jedes Original-Screenshots, mit dem sich später prüfen lässt, dass seit der Erstellung des PDFs nichts verändert wurde. Behalte die SMS auch auf dem Handy.'] },
    ],
    faqs: [
      { q: 'Kann man SMS ohne Screenshots exportieren?', a: 'Nicht direkt am Handy. Für Android gibt es Backup-Apps, die aber schwer lesbare technische Dateien erzeugen. Screenshots bleiben die einfachste und klarste Methode.' },
      { q: 'Ist das kostenlos?', a: 'Ja, bis 2 Screenshots. Darüber 4,99 € als Einmalzahlung, Beweis-Version inklusive.' },
      { q: 'Werden meine Nachrichten hochgeladen?', a: 'Nein, das PDF entsteht in deinem Browser. Deine Screenshots verlassen dein Gerät nicht.' },
    ],
  },
  {
    key: 'imessage',
    tool: 'screens',
    slug: 'imessage-als-pdf',
    label: 'iMessage-Chat als PDF exportieren',
    metaTitle: 'iMessage als PDF exportieren (iPhone & Mac)',
    metaDescription: 'Einen iMessage-Verlauf auf iPhone oder Mac als PDF speichern: die Screenshot-Methode und der Mac-Trick. Kostenlos bis 2 Screenshots.',
    h1: 'Einen iMessage-Chat als PDF exportieren',
    intro: 'Apple hat in Nachrichten keinen „Exportieren“-Knopf. Auf dem iPhone geht es mit Screenshots, auf dem Mac kannst du den Chat auch als PDF drucken.',
    sections: [
      {
        h: 'Auf dem iPhone',
        steps: [
          'Öffne den Chat in Nachrichten und scrolle zum Anfang des wichtigen Teils.',
          'Screenshot: Seitentaste + Lauter. Weiterscrollen und wiederholen bis zum Ende.',
          'Wähle die Screenshots bei ConversaPDF aus Fotos: Sie werden sortiert.',
          'Lade das PDF herunter; es landet in Dateien.',
        ],
      },
      { h: 'Auf dem Mac', p: ['Wenn deine Nachrichten mit iCloud synchronisiert sind, öffne Nachrichten auf dem Mac, wähle den Chat und dann Ablage > Drucken > Als PDF sichern. Praktisch für lange Verläufe, aber gedruckt wird nur, was geladen ist: vorher nach oben scrollen.'] },
      { h: 'Für eine Akte', p: ['Die Beweis-Version ergänzt ein Deckblatt und den SHA-256-Fingerabdruck jedes Screenshots, nützlich für Anwalt oder Reklamation.'] },
    ],
    faqs: [
      { q: 'Wird die andere Person über Screenshots informiert?', a: 'Nein. Screenshots in Nachrichten lösen keine Benachrichtigung aus.' },
      { q: 'Erscheinen gesendete Fotos?', a: 'Ja, alles, was auf deinen Screenshots zu sehen ist, steht im PDF.' },
      { q: 'Ist das kostenlos?', a: 'Ja, bis 2 Screenshots, danach 4,99 € als Einmalzahlung.' },
    ],
  },
  {
    key: 'telegram',
    tool: 'screens',
    slug: 'telegram-chat-als-pdf',
    label: 'Telegram-Chat als PDF',
    metaTitle: 'Telegram-Chat als PDF speichern: so geht’s einfach',
    metaDescription: 'Einen Telegram-Chat vom Handy als PDF speichern, ohne Telegram Desktop. Sortierte Screenshots, PDF mit Seitenzahlen, kostenlos bis 2 Screenshots.',
    h1: 'Einen Telegram-Chat als PDF speichern',
    intro: 'Den offiziellen Export gibt es nur in Telegram Desktop, und er erzeugt HTML- oder JSON-Dateien. Vom Handy aus geht es am schnellsten, wenn du Screenshots in ein PDF umwandelst.',
    sections: [
      {
        h: 'Vom Handy',
        steps: [
          'Öffne den Telegram-Chat und scrolle zur ersten wichtigen Nachricht.',
          'Mach Screenshots, während du Bildschirm für Bildschirm nach unten scrollst.',
          'Wähle sie bei ConversaPDF aus, prüfe die Reihenfolge und gib einen Titel ein.',
          'Lade das PDF herunter.',
        ],
      },
      { h: 'Und Telegram Desktop?', p: ['Am Computer erzeugt Drei-Punkte-Menü > Chatverlauf exportieren ein vollständiges Archiv. Gut zum Sichern, aber das Ergebnis ist eine Webseite, kein Dokument zum Versenden. Für einen bestimmten Austausch sind Screenshots im PDF klarer.'] },
      { h: 'Selbstlöschende Nachrichten', p: ['Nachrichten in geheimen Chats oder mit automatischer Löschung können verschwinden: Mach die Screenshots sofort.'] },
    ],
    faqs: [
      { q: 'Meldet Telegram Screenshots?', a: 'In normalen Chats nicht. In geheimen Chats kann Telegram die andere Person informieren.' },
      { q: 'Ist das kostenlos?', a: 'Ja, bis 2 Screenshots, danach 4,99 € als Einmalzahlung.' },
      { q: 'Geht das auch mit Signal oder Snapchat?', a: 'Ja, die Screenshot-Methode funktioniert mit jeder Messenger-App.' },
    ],
  },
  {
    key: 'snapchat',
    slug: 'snapchat-chat-als-pdf',
    label: 'Snapchat-Chat als PDF',
    metaTitle: 'Snapchat-Chat als PDF speichern: so geht’s',
    metaDescription: 'Speichere einen Snapchat-Chat als PDF mit Namen, Datum und Uhrzeit, aus dem offiziellen Export „Meine Daten“. Text-PDF kostenlos, nichts wird hochgeladen.',
    h1: 'Snapchat-Chat als PDF speichern',
    intro: 'Snapchat lässt dich gespeicherte Nachrichten herunterladen, aber nur als unlesbare JSON-Datei. Zieh die Datei hierher, wähle den Chat und lade ein übersichtliches PDF herunter.',
    sections: [
      {
        h: 'Daten bei Snapchat anfordern',
        steps: [
          'Öffne dein Snapchat-Profil und dann Einstellungen > Meine Daten, oder melde dich auf accounts.snapchat.com an.',
          'Aktiviere den Export der JSON-Dateien: Ohne ihn kann ConversaPDF den Chat nicht lesen.',
          'Wähle den Chatverlauf aus, und die Chat-Medien, wenn du die Fotos möchtest.',
          'Lass Memories abgewählt: Sie werden hier nicht gebraucht und machen die Datei riesig.',
          'Wähle den Zeitraum, bestätige deine E-Mail-Adresse und sende die Anfrage ab.',
          'Sobald Snapchat sich meldet, lade die Datei oder Dateien mydata.zip herunter.',
        ],
      },
      {
        h: 'PDF erstellen',
        steps: [
          'Zieh die .zip-Datei auf ConversaPDF, ohne sie zu entpacken. Sind es mehrere, wähle alle zusammen aus.',
          'Wähle den Chat in der Liste.',
          'Prüfe den Zeitraum und lade das PDF herunter.',
        ],
      },
      {
        h: 'Was der Export enthält und was nicht',
        p: [
          'Snapchat exportiert nur Nachrichten, die im Chat gespeichert wurden. Bereits gelöschte Nachrichten sind nicht dabei, und kein Tool kann sie zurückholen.',
          'Fehlt ein Foto oder eine Sprachnachricht im Export, steht das im PDF an der passenden Stelle. Der Benutzername bleibt neben dem Namen sichtbar, weil sich Anzeigenamen ändern können.',
        ],
      },
      {
        h: 'Es fehlen Nachrichten?',
        p: [
          'Speichere wichtige Nachrichten im Chat, bevor du deine Daten anforderst. Von Nachrichten, die bald verschwinden, kannst du Screenshots machen: ConversaPDF macht auch daraus ein PDF, aber Snapchat informiert die andere Person.',
        ],
      },
    ],
    faqs: [
      { q: 'Ist das kostenlos?', a: 'Das Text-PDF ist in jeder Länge kostenlos, das PDF mit Fotos bis 100 Nachrichten auch. Darüber hinaus oder für die Beweis-Version sind es 4,99 € als Einmalzahlung pro Chat.' },
      { q: 'Werden meine Nachrichten hochgeladen?', a: 'Nein. Die Datei wird in deinem Browser gelesen und verlässt dein Gerät nicht.' },
      { q: 'Meine Datei ist zu groß. Was tun?', a: 'Fordere sie ohne Memories oder für einen kürzeren Zeitraum neu an. Ein Computer schafft außerdem größere Dateien als ein Handy.' },
    ],
  },
  {
    key: 'harassment',
    tool: 'screens',
    slug: 'belaestigung-nachrichten-beweise',
    label: 'Beweise für belästigende Nachrichten sichern',
    metaTitle: 'Belästigung per Nachricht: Beweise richtig sichern',
    metaDescription: 'Beleidigende oder bedrohliche Nachrichten? So sicherst du sie richtig (Screenshots, Datum, PDF) für Anzeige oder Anwalt. Kostenlos bis 2 Screenshots.',
    h1: 'Belästigung per Nachricht: Beweise sichern',
    intro: 'Wenn du beleidigende, bedrohliche oder wiederholte Nachrichten bekommst, ist das Wichtigste, sie zu sichern, bevor sie verschwinden. So bewahrst du sie klar und datiert auf. Wenn du in Gefahr bist, wende dich zuerst an die Polizei.',
    sections: [
      {
        h: 'Die richtigen Schritte',
        bullets: [
          'Lösch nichts, auch wenn es schwerfällt: Blockiere den Absender erst, wenn alles gesichert ist.',
          'Mach von jeder Nachricht einen Screenshot, auf dem Name oder Nummer des Absenders und das Datum zu sehen sind.',
          'Bei WhatsApp, Instagram oder Messenger exportiere den Chat: Das PDF behält jedes genaue Datum und jede Uhrzeit.',
          'Notiere getrennt die Daten von allem, was nicht schriftlich ist (Anrufe, Begegnungen).',
        ],
      },
      {
        h: 'Die Nachrichten in einem PDF bündeln',
        steps: [
          'Wähle deine Screenshots bei ConversaPDF: Sie werden nach Datum sortiert.',
          'Nimm die Beweis-Version: Deckblatt und SHA-256-Fingerabdruck jedes Original-Screenshots.',
          'Bewahre die Original-Screenshots und das Handy auf: Sie können angefordert werden.',
        ],
      },
      { h: 'Wem du es gibst', p: ['Das PDF erleichtert die Anzeige und die Arbeit von Anwalt oder Opferhilfe. Es ersetzt deren Rat nicht: Sie und danach das Gericht bewerten die Beweise.'] },
    ],
    faqs: [
      { q: 'Ist ein Screenshot ein gültiger Beweis?', a: 'Er kann berücksichtigt werden, sein Wert wird aber im Einzelfall beurteilt. Viele datierte, stimmige Screenshots mit aufbewahrten Originalen sind stärker. Frag einen Anwalt oder die Ermittler.' },
      { q: 'Erfährt der Absender von meinen Screenshots?', a: 'Nein, WhatsApp, Instagram, Messenger und SMS senden keine Benachrichtigung.' },
      { q: 'Bleiben meine Screenshots privat?', a: 'Ja. Das PDF entsteht in deinem Browser, nichts wird an unsere Server geschickt.' },
    ],
  },
  {
    key: 'dispute',
    tool: 'screens',
    slug: 'streit-kleinanzeigen-chat-beweis',
    label: 'Streit bei Kleinanzeigen oder Vinted: Chat beweisen',
    metaTitle: 'Streit bei Kleinanzeigen oder Vinted: den Chat beweisen',
    metaDescription: 'Betrug oder Streit unter Privatleuten? Mach aus dem Chat mit Verkäufer oder Käufer ein klares, datiertes PDF für Plattform, Bank oder Anzeige.',
    h1: 'Streit unter Privatleuten: beweisen, was gesagt wurde',
    intro: 'Paket nie angekommen, Artikel anders als beschrieben, Zahlung außerhalb der Plattform… Bei einem Streit ist der Chat mit der anderen Person oft dein bestes Argument. Mach ein PDF daraus, um ihn sauber zu verschicken.',
    sections: [
      {
        h: 'Unterlagen vorbereiten',
        steps: [
          'Mach Screenshots vom ganzen Chat in der App (Kleinanzeigen, Vinted, Marketplace…), samt Anzeige.',
          'Füge Screenshots der Zahlung und der Sendungsverfolgung hinzu.',
          'Wähle alles bei ConversaPDF aus, prüfe die Reihenfolge und gib einen klaren Titel ein.',
          'Häng das PDF an deine Reklamation, an die Bank oder an die Anzeige.',
        ],
      },
      { h: 'Ging es bei WhatsApp weiter?', p: ['Exportiere den WhatsApp-Chat und wandle ihn auf der Startseite um: Jede Nachricht behält ihr genaues Datum und ihre Uhrzeit.'] },
      { h: 'Schnell handeln', p: ['Eine Anzeige oder ein Konto kann jederzeit gelöscht werden. Mach die Screenshots, sobald das Problem beginnt.'] },
    ],
    faqs: [
      { q: 'Nimmt die Plattform ein PDF an?', a: 'Die meisten Kundendienste akzeptieren PDF- oder Bildanhänge. Ein geordnetes PDF liest sich leichter als zehn lose Bilder.' },
      { q: 'Ist das kostenlos?', a: 'Ja, bis 2 Screenshots, danach 4,99 € als Einmalzahlung, Beweis-Version inklusive.' },
      { q: 'Soll ich Anzeige erstatten?', a: 'Bei Betrug ja, und das PDF hilft, den Sachverhalt darzulegen. Bei einer einfachen Meinungsverschiedenheit reicht oft die Schlichtung der Plattform.' },
    ],
  },
];

export const extraGuides: Partial<Record<Locale, Guide[]>> = { es, pt, it, fr, de, en };
