import type { Guide, GuideChrome } from './types';

export const chromeFr: GuideChrome = {
  guidesTitle: 'Guides',
  guidesIntro: 'Pas à pas pour exporter, imprimer et sauvegarder vos conversations WhatsApp.',
  related: 'Autres guides',
  toolTitle: 'Convertissez votre conversation maintenant',
  breadcrumbHome: 'Accueil',
};

export const guidesFr: Guide[] = [
  {
    key: 'iphone',
    slug: 'exporter-conversation-whatsapp-iphone',
    label: 'Exporter une conversation WhatsApp sur iPhone',
    metaTitle: 'Exporter une conversation WhatsApp en PDF sur iPhone',
    metaDescription:
      'Exportez une conversation WhatsApp depuis votre iPhone et transformez-la en PDF clair, avec dates, heures et photos. Guide pas à pas, sans rien installer.',
    h1: 'Exporter une conversation WhatsApp en PDF sur iPhone',
    intro:
      'WhatsApp n’a pas de bouton « Enregistrer en PDF », mais l’iPhone permet d’exporter n’importe quelle conversation dans un fichier .zip. Avec ce fichier, ConversaPDF crée un PDF propre en quelques secondes, directement dans votre navigateur.',
    sections: [
      {
        h: 'Exporter la conversation depuis l’iPhone',
        steps: [
          'Ouvrez WhatsApp et entrez dans la conversation à garder.',
          'Touchez le nom du contact ou du groupe en haut de l’écran.',
          'Descendez tout en bas et touchez « Exporter la discussion ».',
          'Choisissez « Joindre les médias » (pour avoir les photos dans le PDF) ou « Sans médias » (texte seul, plus rapide).',
          'Dans le menu de partage, touchez « Enregistrer dans Fichiers » et choisissez un dossier.',
        ],
      },
      {
        h: 'Transformer le fichier en PDF',
        steps: [
          'Ouvrez conversapdf.com dans Safari, sur le même iPhone.',
          'Touchez « Choisir un fichier » et sélectionnez le .zip enregistré dans Fichiers.',
          'Indiquez qui vous êtes pour que vos messages s’affichent à droite, et choisissez des dates si vous ne voulez qu’une partie.',
          'Regardez l’aperçu gratuit puis téléchargez le PDF complet.',
        ],
      },
      {
        h: 'Conseils',
        bullets: [
          'Le fichier s’appelle « WhatsApp Chat - Nom.zip » et contient un _chat.txt avec les messages, plus les photos.',
          'Ne renommez pas et ne modifiez pas le .zip : la version « Preuve » calcule l’empreinte du fichier d’origine.',
          'Pour les très longues conversations, WhatsApp peut limiter l’export aux messages les plus récents (on parle souvent d’environ 10 000 messages avec médias et 40 000 sans).',
          'Vous pouvez aussi vous envoyer le .zip par e-mail et l’ouvrir sur ordinateur.',
        ],
      },
    ],
    faqs: [
      { q: 'Où se trouve « Exporter la discussion » sur iPhone ?', a: 'Dans les infos de la conversation : touchez le nom du contact ou du groupe en haut, puis descendez tout en bas.' },
      { q: 'Faut-il installer une application ?', a: 'Non. WhatsApp et Safari suffisent. ConversaPDF fonctionne dans le navigateur et n’envoie votre conversation sur aucun serveur.' },
      { q: 'L’autre personne est-elle prévenue ?', a: 'Non. Exporter une conversation n’envoie aucune notification aux autres participants.' },
    ],
  },
  {
    key: 'android',
    slug: 'exporter-conversation-whatsapp-android',
    label: 'Exporter une conversation WhatsApp sur Android',
    metaTitle: 'Exporter une conversation WhatsApp en PDF sur Android',
    metaDescription:
      'Exportez une conversation WhatsApp depuis Android et transformez-la en PDF avec noms, dates, heures et photos. Pas à pas, sans rien installer.',
    h1: 'Exporter une conversation WhatsApp en PDF sur Android',
    intro:
      'Sur Android, WhatsApp exporte la conversation sous forme de fichier texte (.txt), parfois accompagné des photos. ConversaPDF transforme ces fichiers en un PDF clair et paginé, sans que la conversation quitte votre appareil.',
    sections: [
      {
        h: 'Exporter la conversation depuis Android',
        steps: [
          'Ouvrez WhatsApp et entrez dans la conversation.',
          'Touchez les trois points ⋮ en haut à droite.',
          'Touchez « Plus » puis « Exporter la discussion ».',
          'Choisissez « Inclure les médias » pour avoir les photos dans le PDF, ou « Sans médias » pour le texte seul.',
          'Enregistrez le résultat dans Google Drive, dans « Fichiers » ou envoyez-le vous par e-mail.',
        ],
      },
      {
        h: 'Transformer les fichiers en PDF',
        steps: [
          'Ouvrez conversapdf.com dans Chrome.',
          'Touchez « Choisir un fichier » et sélectionnez le .zip. Si WhatsApp vous a donné le .txt et les photos séparément, sélectionnez-les tous en même temps.',
          'Indiquez qui vous êtes et, si besoin, la période qui vous intéresse.',
          'Vérifiez l’aperçu gratuit puis téléchargez le PDF complet.',
        ],
      },
      {
        h: 'Conseils',
        bullets: [
          'Le fichier texte s’appelle généralement « Discussion WhatsApp avec Nom.txt ».',
          'Selon la version d’Android, les photos arrivent dans un .zip ou en fichiers séparés : ConversaPDF accepte les deux.',
          'Certaines messageries refusent les pièces jointes lourdes : Google Drive est souvent plus fiable.',
        ],
      },
    ],
    faqs: [
      { q: 'Je ne trouve pas « Exporter la discussion », que faire ?', a: 'Mettez WhatsApp à jour et cherchez dans ⋮ > Plus. Dans certains pays, l’export n’est pas disponible.' },
      { q: 'Peut-on tout faire depuis le téléphone ?', a: 'Oui. ConversaPDF fonctionne dans Chrome sur Android. Pour les très longues conversations avec beaucoup de photos, un ordinateur ira plus vite.' },
      { q: 'Mes messages sont-ils envoyés sur internet ?', a: 'Non. Les fichiers sont lus et le PDF est créé dans votre navigateur.' },
    ],
  },
  {
    key: 'photos',
    slug: 'exporter-whatsapp-avec-photos',
    label: 'Exporter une conversation WhatsApp avec les photos',
    metaTitle: 'Exporter WhatsApp en PDF avec photos | ConversaPDF',
    metaDescription:
      'Comment obtenir un PDF d’une conversation WhatsApp avec les photos à leur place, à côté des messages. Export avec médias sur iPhone et Android.',
    h1: 'Exporter une conversation WhatsApp en PDF avec les photos',
    intro:
      'Une conversation sans ses photos perd son contexte : l’appartement à louer, les dégâts sur la voiture, le reçu… ConversaPDF place chaque photo exactement là où elle a été envoyée.',
    sections: [
      {
        h: 'L’essentiel : exporter « avec médias »',
        p: [
          'Les photos n’arrivent dans le PDF que si WhatsApp les inclut dans l’export. Quand vous touchez « Exporter la discussion », choisissez l’option avec médias (« Joindre les médias » sur iPhone, « Inclure les médias » sur Android).',
          'Si vous choisissez « Sans médias », le PDF indique quand même où se trouvait une photo, mais sans l’image.',
        ],
      },
      {
        h: 'Pas à pas',
        steps: [
          'Exportez la conversation avec médias et gardez le .zip (ou le .txt et les photos).',
          'Ouvrez conversapdf.com et sélectionnez le .zip, ou tous les fichiers en même temps.',
          'Vérifiez dans le résumé le nombre de photos trouvées.',
          'Ouvrez l’aperçu gratuit pour voir les photos à leur place.',
          'Téléchargez la version « Avec photos » ou « Preuve ».',
        ],
      },
      {
        h: 'Bon à savoir',
        bullets: [
          'Les photos sont réduites pour que le PDF reste léger, tout en gardant une bonne qualité pour la lecture et l’impression.',
          'Les audios et vidéos ne peuvent pas être lus dans un PDF : ils sont indiqués avec leur nom de fichier.',
          'Avec médias, WhatsApp peut limiter l’export aux messages les plus récents (on parle souvent d’environ 10 000).',
        ],
      },
    ],
    faqs: [
      { q: 'Pourquoi mes photos n’apparaissent pas dans le PDF ?', a: 'Vous avez sans doute exporté « sans médias », ou sélectionné uniquement le .txt. Exportez à nouveau avec médias et sélectionnez le .zip complet.' },
      { q: 'Les photos sont-elles de bonne qualité ?', a: 'Oui, suffisante pour lire, imprimer ou présenter le document. Elles sont réduites uniquement pour garder un PDF léger.' },
      { q: 'Les stickers sont-ils inclus ?', a: 'Les stickers apparaissent comme pièce jointe avec leur nom de fichier ; les photos normales s’affichent en image.' },
    ],
  },
  {
    key: 'evidence',
    slug: 'conversation-whatsapp-preuve-justice',
    label: 'Utiliser une conversation WhatsApp comme preuve',
    updated: '2026-12-27',
    metaTitle: 'Conversation WhatsApp comme preuve : un PDF pour votre avocat',
    metaDescription:
      'Transformez une conversation WhatsApp en PDF que votre avocat peut lire et citer : messages numérotés, dates, heures, photos et empreinte du fichier. Rien n’est envoyé.',
    h1: 'Conversation WhatsApp comme preuve : un PDF que votre avocat peut lire et citer',
    offer: {
      lead: 'Chaque message reçoit un numéro, une date et une heure, dans un seul document. Le fichier est lu sur votre appareil : vos messages privés ne sont jamais envoyés en ligne.',
      title: 'Ce que contient le PDF Preuve',
      included: [
        'Un numéro sur chaque message, pour que votre avocat puisse écrire « voir message 214 »',
        'Une page de garde avec les participants, la période et le nombre de messages',
        'Les dates et les heures, à la seconde quand votre export les contient',
        'Vos photos, à l’endroit de la conversation où elles ont été envoyées',
        'L’empreinte SHA-256 de votre fichier d’export d’origine',
        'Une option pour masquer les numéros de téléphone',
      ],
      price: 'Le PDF Preuve coûte 4,99 € par conversation, en un seul paiement. Vous voyez le début de votre propre PDF avant de payer, et vous pouvez demander un remboursement sous 14 jours, quelle que soit la raison. Le PDF texte de toute la conversation est gratuit.',
      cta: 'Choisir mon export',
    },
    intro:
      'Propriétaire, employeur, ex-conjoint, assurance, acheteur sur Leboncoin ou Vinted : beaucoup de litiges se jouent sur ce qui s’est dit sur WhatsApp. Un avocat avance bien plus vite avec un document complet et numéroté qu’avec quarante captures d’écran envoyées en vrac.',
    sections: [
      {
        h: 'Pourquoi les captures d’écran posent problème',
        bullets: [
          'Elles coupent ce qui vient avant et après : l’autre partie peut dire que vous n’avez gardé que les passages qui vous arrangent.',
          'La date manque souvent, et l’ordre des messages se perd vite.',
          'Personne ne peut désigner un message précis dans une pile d’images.',
          'Une capture se retouche facilement, ce qui la rend plus facile à contester.',
        ],
      },
      {
        h: 'Comment préparer le document',
        steps: [
          'Exportez toute la conversation depuis WhatsApp, avec les médias si les photos comptent : « Exporter la discussion » dans le nom du contact (iPhone) ou dans ⋮ › « Plus » (Android).',
          'Gardez le fichier exporté tel quel : ne le renommez pas, ne le décompressez pas, ne le modifiez pas. Gardez aussi le téléphone et la conversation.',
          'Choisissez ce fichier sur cette page et prenez la version Preuve.',
          'Remettez à votre avocat le PDF et le fichier d’export d’origine, et indiquez-lui les numéros des messages importants.',
        ],
      },
      {
        h: 'Ce que montre l’empreinte, et ce qu’elle ne montre pas',
        p: [
          'L’empreinte SHA-256 est un code calculé à partir de votre fichier d’export. N’importe qui peut la recalculer : si le code correspond à celui de la page de garde, le fichier est bien celui qui a servi à faire le PDF. Changez une seule lettre du fichier, et le code change complètement.',
          'Elle ne prouve pas qui a tapé un message, ni que rien n’a été modifié avant l’export. C’est pour cela que le téléphone compte : si la conversation est contestée, un expert ou un commissaire de justice pourra l’examiner.',
        ],
      },
      {
        h: 'En France : la preuve par tout moyen',
        p: [
          'En matière civile, l’article 1358 du Code civil pose qu’en dehors des cas où la loi en dispose autrement, la preuve peut être apportée par tout moyen. L’article 1366 donne à l’écrit électronique la même force que l’écrit sur papier, à condition que l’on puisse identifier son auteur et que son intégrité soit garantie. En matière pénale, l’article 427 du Code de procédure pénale prévoit aussi la liberté de la preuve, et le juge décide d’après son intime conviction.',
          'Dans tous les cas, c’est le juge qui apprécie la valeur d’une conversation. Elle pèse plus lourd si elle est complète, datée et cohérente avec d’autres éléments (courriers, virements, témoignages). Certaines procédures, comme un contrat de plus de 1 500 €, demandent en principe un écrit signé : votre avocat vous dira si une conversation suffit.',
        ],
        links: [
          { label: 'Articles 1358 à 1362 du Code civil, Légifrance', href: 'https://www.legifrance.gouv.fr/codes/id/LEGISCTA000032035939/' },
          { label: 'Article 1366 du Code civil, Légifrance', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032042461' },
        ],
      },
      {
        h: 'Si l’autre partie conteste : le constat de commissaire de justice',
        p: [
          'Quand l’authenticité d’une conversation risque d’être discutée, beaucoup d’avocats conseillent de faire constater les messages sur le téléphone par un commissaire de justice (l’ancien huissier). Il décrit ce qu’il voit, avec la date, dans un procès-verbal de constat. Le PDF Preuve ne remplace pas ce constat, mais il le complète bien : le commissaire peut vérifier que l’empreinte du fichier exporté correspond à celle du PDF.',
        ],
      },
      {
        h: 'Quelques précautions',
        bullets: [
          'Ne supprimez aucun message, même gênant : un trou dans la conversation fragilise tout le reste.',
          'Utilisez le filtre de dates pour imprimer seulement la période utile, mais gardez l’export complet pour le contexte.',
          'Masquez les numéros de téléphone des tiers si le document circule.',
          'Ne produisez que des conversations auxquelles vous avez participé : lire le téléphone de quelqu’un d’autre peut être une infraction.',
        ],
      },
      {
        h: 'Ce que ce PDF ne remplace pas',
        p: [
          'Le juge décide si une conversation est recevable et quel poids elle a. ConversaPDF n’est pas un cabinet d’avocats : le PDF n’est ni une certification ni un conseil juridique. Vérifiez avec votre avocat ce que votre tribunal attend.',
        ],
      },
    ],
    faqs: [
      { q: 'Un tribunal acceptera-t-il ce PDF ?', a: 'Aucun outil ne peut le promettre : c’est le juge qui décide, et les règles dépendent du pays et de la procédure. Le PDF donne à votre avocat un document complet et numéroté, avec une empreinte pour vérifier le fichier d’origine.' },
      { q: 'Ma conversation est-elle envoyée sur un serveur ?', a: 'Non. Le fichier est lu et le PDF est fabriqué dans votre navigateur. Vos messages et vos photos ne quittent jamais votre appareil.' },
      { q: 'C’est quoi l’empreinte SHA-256 ?', a: 'Un code calculé à partir du fichier exporté. Si l’on change une seule lettre du fichier, le code change : chacun peut ainsi vérifier qu’un fichier est bien celui qui a servi à créer le PDF.' },
      { q: 'Puis-je ne garder qu’une période ?', a: 'Oui, vous pouvez choisir une date de début et de fin. Gardez aussi le fichier d’export complet, pour que votre avocat puisse vérifier le contexte.' },
      { q: 'L’autre personne saura-t-elle que j’ai exporté la conversation ?', a: 'Non, WhatsApp ne prévient pas les participants.' },
      { q: 'Je n’ai que des captures d’écran. Puis-je les utiliser ?', a: 'Oui. Choisissez vos captures dans l’outil ci-dessus : elles sont mises dans l’ordre dans un seul PDF, et la version Preuve ajoute une page de garde et l’empreinte de chaque image.' },
    ],
  },
  {
    key: 'line',
    slug: 'exporter-conversation-line-pdf',
    label: 'Exporter une conversation LINE en PDF',
    updated: '2026-12-30',
    metaTitle: 'Exporter une conversation LINE en PDF (iPhone et Android)',
    metaDescription:
      'Exportez une conversation LINE en fichier texte et transformez-la en PDF clair, avec noms, dates et heures. Rien à installer, tout reste dans votre navigateur.',
    h1: 'Comment exporter une conversation LINE en PDF',
    intro:
      'LINE sait enregistrer l’historique d’une discussion dans un fichier texte, une ligne par message avec l’heure et l’auteur. ConversaPDF range ces lignes en pages avec un titre par jour : des mois d’échanges restent faciles à suivre.',
    sections: [
      {
        h: 'Exporter la conversation depuis LINE',
        steps: [
          'Ouvrez LINE et entrez dans la conversation à garder.',
          'Touchez le menu ≡ en haut à droite.',
          'Touchez « Autres paramètres », puis « Exporter l’historique de discussion ».',
          'Choisissez l’envoi en texte.',
          'Dans le menu de partage, enregistrez le fichier .txt : « Enregistrer dans Fichiers » sur iPhone, Google Drive ou e-mail sur Android.',
        ],
      },
      {
        h: 'De l’historique LINE au PDF',
        steps: [
          'Allez sur conversapdf.com depuis le téléphone ou l’ordinateur qui contient le fichier.',
          'Chargez le fichier dont le nom commence par « [LINE] ».',
          'Sélectionnez votre pseudo LINE : vos bulles passent à droite.',
          'Réduisez la période si quelques semaines suffisent, parcourez les pages, puis enregistrez le PDF.',
        ],
      },
      {
        h: 'Les particularités d’un fichier LINE',
        bullets: [
          'Une ligne de titre nomme la discussion et une seconde indique le jour de la sauvegarde.',
          'Un message sur plusieurs lignes arrive entre guillemets : il est recollé dans une seule bulle.',
          'Les exports en thaï comptent en ère bouddhique (2569 pour 2026). L’année est convertie dans le PDF.',
          'LINE pour PC ou Mac sépare les champs par des espaces, là où le téléphone met des tabulations. Ce format est lu aussi.',
          '« [Photo] » et « [Sticker] » signalent l’emplacement d’une image, que LINE ne met pas dans le fichier.',
        ],
      },
    ],
    faqs: [
      { q: 'Comment trouver l’export dans les menus de LINE ?', a: 'Ouvrez la discussion, touchez ≡ puis « Autres paramètres ». LINE déplace et renomme parfois cette entrée.' },
      { q: 'Pourquoi mes dates diffèrent-elles de celles d’un ami ?', a: 'LINE écrit chaque jour dans sa langue d’affichage : année en tête en japonais, jour de la semaine en tête en anglais. Les formats courants sont reconnus.' },
      { q: 'Que deviennent les messages annulés ?', a: 'LINE garde seulement la mention d’un envoi annulé. Le PDF ne peut pas retrouver le texte d’origine.' },
    ],
  },
  {
    key: 'kakao',
    slug: 'exporter-conversation-kakaotalk-pdf',
    label: 'Exporter une conversation KakaoTalk en PDF',
    updated: '2026-12-30',
    metaTitle: 'Conversation KakaoTalk en PDF (iPhone et Android)',
    metaDescription:
      'Exportez une conversation KakaoTalk en fichier texte et transformez-la en PDF clair, avec noms, dates et heures. Rien à installer, tout reste dans votre navigateur.',
    h1: 'Comment exporter une conversation KakaoTalk en PDF',
    intro:
      'KakaoTalk exporte du texte brut où le pseudo et l’heure sont entre crochets, avec un séparateur daté entre deux journées. C’est pénible à relire tel quel : ConversaPDF en fait des bulles de discussion sur des pages numérotées.',
    sections: [
      {
        h: 'Exporter la conversation depuis KakaoTalk',
        steps: [
          'Ouvrez KakaoTalk et entrez dans la conversation à garder.',
          'Touchez le menu ≡ en haut à droite.',
          'Touchez l’engrenage des réglages, puis « Exporter la discussion ».',
          'Choisissez l’envoi des messages texte uniquement.',
          'Dans le menu de partage, enregistrez le fichier .txt : « Enregistrer dans Fichiers » sur iPhone, Google Drive ou e-mail sur Android.',
        ],
      },
      {
        h: 'Rendre lisible le fichier KakaoTalk',
        steps: [
          'Sur conversapdf.com, choisissez l’export KakaoTalk (.txt ou .csv).',
          'Indiquez quel surnom est le vôtre.',
          'Gardez tout l’historique ou fixez un premier et un dernier jour.',
          'Vérifiez l’échantillon de pages avant de télécharger.',
        ],
      },
      {
        h: 'Ce que contient un export KakaoTalk',
        bullets: [
          'Depuis un téléphone, une ligne ressemble à « [Minsu] [오후 3:10] 안녕 ». 오전 désigne le matin, 오후 l’après-midi.',
          'L’application PC et l’iPhone répètent parfois la date complète devant chaque message : les deux présentations fonctionnent.',
          'Un fichier .csv avec les colonnes Date, User et Message est également accepté.',
          'Les avis d’arrivée ou de départ d’un groupe restent séparés de ce que les gens ont écrit.',
          'Les surnoms et messages en coréen sont imprimés tels quels, sans traduction.',
        ],
      },
    ],
    faqs: [
      { q: 'Sous quel nom chercher l’export sur un KakaoTalk en coréen ?', a: 'Dans le salon, ouvrez ≡ puis la roue dentée : l’option s’appelle 대화 내용 내보내기.' },
      { q: 'Peut-on avoir les photos KakaoTalk dans le PDF ?', a: 'Pas avec un export texte, qui écrit seulement 사진 à la place. Pour garder les images, faites des captures et utilisez l’outil de captures du site.' },
      { q: 'Les messages supprimés réapparaissent-ils ?', a: 'Non. L’export conserve la ligne 삭제된 메시지입니다 (message supprimé) et rien d’autre.' },
    ],
  },
  {
    key: 'group',
    slug: 'exporter-groupe-whatsapp',
    label: 'Exporter un groupe WhatsApp',
    metaTitle: 'Exporter un groupe WhatsApp en PDF | ConversaPDF',
    metaDescription:
      'Transformez la conversation d’un groupe WhatsApp en PDF lisible : chaque participant avec son nom et sa couleur, messages du groupe, dates et photos.',
    h1: 'Exporter un groupe WhatsApp en PDF',
    intro:
      'Groupe de copropriété, de parents d’élèves, de travail ou de famille : un groupe accumule vite des milliers de messages. ConversaPDF les transforme en un document clair où l’on voit qui a dit quoi, et quand.',
    sections: [
      {
        h: 'Exporter le groupe',
        steps: [
          'Ouvrez le groupe dans WhatsApp.',
          'Sur iPhone, touchez le nom du groupe en haut ; sur Android, touchez ⋮ puis « Plus ».',
          'Touchez « Exporter la discussion » et choisissez avec ou sans médias.',
          'Enregistrez le fichier et ouvrez-le sur conversapdf.com.',
        ],
      },
      {
        h: 'À quoi ressemble un groupe dans le PDF',
        bullets: [
          'Chaque participant apparaît avec son nom et sa propre couleur.',
          'Les messages du groupe (« X a ajouté Y », changement de nom…) sont centrés en gris.',
          'Vous pouvez indiquer qui vous êtes pour que vos messages soient à droite.',
          'Un séparateur par jour aide à retrouver une date précise.',
        ],
      },
      {
        h: 'Conseils pour les gros groupes',
        bullets: [
          'Utilisez les dates « Du » et « Au » pour ne garder que la période utile.',
          'Pour les groupes avec beaucoup de photos, l’ordinateur ira plus vite que le téléphone.',
        ],
      },
    ],
    faqs: [
      { q: 'N’importe quel membre peut-il exporter le groupe ?', a: 'Oui, chaque participant peut exporter l’historique présent sur son propre téléphone.' },
      { q: 'Ce sont les noms ou les numéros qui apparaissent ?', a: 'Comme sur votre téléphone : le nom si le contact est enregistré, sinon le numéro.' },
      { q: 'Y a-t-il une limite de participants ?', a: 'Non. ConversaPDF fonctionne avec des groupes de toute taille.' },
    ],
  },
  {
    key: 'print',
    slug: 'imprimer-conversation-whatsapp',
    label: 'Imprimer une conversation WhatsApp',
    metaTitle: 'Imprimer une conversation WhatsApp | ConversaPDF',
    metaDescription:
      'La façon la plus propre d’imprimer une conversation WhatsApp : un PDF paginé avec noms, dates, heures et photos, prêt à imprimer.',
    h1: 'Comment imprimer une conversation WhatsApp',
    intro:
      'WhatsApp n’a pas de bouton imprimer. Faire des captures et les coller dans un document prend des heures, et le résultat est difficile à lire. Le plus rapide : transformer la conversation en PDF paginé, puis l’imprimer.',
    sections: [
      {
        h: 'Pas à pas',
        steps: [
          'Exportez la conversation depuis WhatsApp (« Exporter la discussion »).',
          'Ouvrez le fichier sur conversapdf.com et choisissez la période à imprimer.',
          'Téléchargez le PDF.',
          'Ouvrez-le sur votre ordinateur ou téléphone et imprimez-le, ou apportez-le sur une clé USB dans un point d’impression.',
        ],
      },
      {
        h: 'Pour une impression propre',
        bullets: [
          'Le PDF est au format A4, avec marges et numéro de page sur chaque feuille.',
          'Les fonds sont clairs pour ne pas gaspiller d’encre.',
          'Si vous n’avez besoin que de quelques pages, choisissez une période plus courte avant de télécharger.',
        ],
      },
    ],
    faqs: [
      { q: 'Puis-je imprimer une partie seulement ?', a: 'Oui. Choisissez les dates « Du » et « Au » avant de générer le PDF.' },
      { q: 'Les photos s’impriment-elles aussi ?', a: 'Oui, si vous avez exporté avec médias et choisi la version « Avec photos » ou « Preuve ».' },
      { q: 'Et si je n’ai pas d’imprimante ?', a: 'Envoyez le PDF par e-mail ou apportez-le sur une clé USB dans une papeterie ou un point d’impression.' },
    ],
  },
  {
    key: 'txt',
    tool: 'viewer',
    updated: '2026-12-31',
    slug: 'ouvrir-fichier-chat-txt-whatsapp',
    label: 'Ouvrir le fichier _chat.txt de WhatsApp',
    metaTitle: 'Lire un export WhatsApp (_chat.txt ou .zip) | ConversaPDF',
    metaDescription:
      'Ouvrez une conversation WhatsApp exportée dans votre navigateur et lisez-la comme un vrai chat : photos, vocaux, recherche par mot ou par date. Gratuit, sans envoi.',
    h1: 'Ouvrir et lire le fichier _chat.txt de WhatsApp',
    intro:
      'Quand vous exportez une conversation, WhatsApp crée un fichier texte : _chat.txt sur iPhone ou « Discussion WhatsApp avec Nom.txt » sur Android. Il s’ouvre avec n’importe quel éditeur de texte, mais c’est une liste interminable de lignes difficile à lire.',
    sections: [
      {
        h: 'Ce que contient le fichier',
        bullets: [
          'Une ligne par message : date, heure, nom de l’auteur et texte.',
          'Des références aux photos et audios (« <pièce jointe : …jpg> » ou « IMG-…jpg (fichier joint) »).',
          'Les messages système : chiffrement, changements dans le groupe, messages supprimés.',
        ],
      },
      {
        h: 'L’ouvrir de façon lisible',
        steps: [
          'Si vous avez un .zip, inutile de le décompresser : sélectionnez-le directement sur conversapdf.com.',
          'Si vous n’avez que le .txt, sélectionnez-le tel quel (et les photos en même temps si elles sont séparées).',
          'ConversaPDF reconnaît le format iPhone et Android dans toutes les langues et l’affiche comme une conversation.',
          'Lisez-la comme dans un chat : photos et vocaux à leur place s’ils sont dans l’export, recherche par mot, accès direct à une date.',
          'Pour la garder, l’imprimer ou l’envoyer, téléchargez-la en PDF.',
        ],
      },
      {
        h: 'Et avec un éditeur de texte ?',
        p: [
          'Sur Windows, le Bloc-notes l’ouvre, et TextEdit sur Mac. C’est pratique pour chercher une phrase, mais pour lire, imprimer ou envoyer à quelqu’un, un PDF bien présenté est beaucoup plus confortable.',
        ],
      },
    ],
    faqs: [
      { q: 'Peut-on lire la conversation sans faire de PDF ?', a: 'Oui. La conversation s’ouvre dans la page, gratuitement et quelle que soit sa longueur, sans être envoyée. Le PDF est là si vous voulez la garder.' },
      { q: 'Le fichier affiche des caractères bizarres, c’est normal ?', a: 'Les anciens éditeurs lisent parfois mal les accents et les emojis. ConversaPDF lit correctement le fichier en UTF-8.' },
      { q: 'Peut-on convertir un .txt sans les photos ?', a: 'Oui. Le PDF indique où se trouvait une photo, avec son nom de fichier.' },
      { q: 'Ça marche avec d’anciens exports ?', a: 'Oui, tant que c’est le fichier d’origine exporté par WhatsApp.' },
    ],
  },
  {
    key: 'save',
    slug: 'sauvegarder-conversation-whatsapp',
    label: 'Sauvegarder une conversation WhatsApp pour toujours',
    metaTitle: 'Sauvegarder une conversation WhatsApp en PDF | ConversaPDF',
    metaDescription:
      'Gardez vos conversations WhatsApp importantes dans un PDF lisible sur n’importe quel appareil, avec les photos, même si vous changez de téléphone.',
    h1: 'Sauvegarder une conversation WhatsApp pour toujours',
    intro:
      'La sauvegarde WhatsApp (iCloud ou Google Drive) sert uniquement à restaurer l’application : on ne peut pas la lire comme un document. Pour vraiment garder une conversation avec quelqu’un qui compte, le mieux est de la transformer en PDF.',
    sections: [
      {
        h: 'Pourquoi un PDF',
        bullets: [
          'Il s’ouvre sur n’importe quel ordinateur, téléphone ou tablette, aujourd’hui comme dans vingt ans.',
          'Il ne dépend ni de WhatsApp ni de votre téléphone.',
          'On peut l’imprimer, le relier ou l’envoyer à la famille.',
        ],
      },
      {
        h: 'Comment faire',
        steps: [
          'Exportez la conversation avec médias pour garder les photos.',
          'Transformez-la en PDF sur conversapdf.com avec la version « Avec photos ».',
          'Gardez le PDF et le .zip d’origine à deux endroits différents (par exemple l’ordinateur et un cloud).',
          'Refaites l’export de temps en temps si la conversation continue.',
        ],
      },
    ],
    faqs: [
      { q: 'La sauvegarde WhatsApp ne suffit pas ?', a: 'Elle sert à restaurer les discussions sur un téléphone, mais ce n’est pas un fichier lisible. Si un jour vous n’utilisez plus WhatsApp, vous ne pourrez pas la lire.' },
      { q: 'Peut-on l’imprimer comme un livre ?', a: 'Oui. Le PDF est en A4 et paginé : vous pouvez l’imprimer et le faire relier.' },
      { q: 'Ça marche avec des conversations vieilles de plusieurs années ?', a: 'Oui, tant qu’elles sont encore dans votre WhatsApp pour pouvoir les exporter.' },
    ],
  },
  {
    "key": "instagram",
    "slug": "conversation-instagram-pdf",
    "label": "Conversation Instagram en PDF",
    "metaTitle": "Convertir une conversation Instagram en PDF",
    "metaDescription": "Exportez vos messages privés Instagram et transformez une conversation en PDF lisible, avec dates, heures et photos. Tout se fait dans votre navigateur.",
    "h1": "Conversation Instagram en PDF : exporter et imprimer vos DM",
    "intro": "Instagram ne propose pas de bouton « exporter la discussion ». Il faut passer par le téléchargement de vos informations, qui donne un fichier illisible. ConversaPDF le transforme en un PDF propre, comme la conversation sur votre téléphone.",
    "sections": [
      {
        "h": "1. Demander l’export de vos messages",
        "steps": [
          "Dans Instagram, ouvrez votre profil, puis le menu ☰ et l’Espace Comptes.",
          "Allez dans « Vos informations et autorisations », puis « Exporter vos informations » et « Créer une exportation ».",
          "Choisissez « Exporter vers l’appareil », votre compte, puis « Personnaliser les informations » : cochez seulement « Messages ».",
          "Format : JSON (important). Choisissez la période, puis lancez l’export.",
          "Instagram prévient quand le fichier est prêt, en général de quelques minutes à quelques heures. Téléchargez le .zip."
        ]
      },
      {
        "h": "2. Le convertir en PDF",
        "steps": [
          "Déposez le .zip tel quel dans l’outil ci-dessous, sans le décompresser.",
          "Choisissez la conversation dans la liste : l’export contient toutes vos discussions.",
          "Indiquez qui vous êtes pour placer vos messages à droite, vérifiez l’aperçu gratuit et téléchargez le PDF."
        ]
      },
      {
        "h": "Discussions chiffrées de bout en bout",
        "p": [
          "Les discussions chiffrées de bout en bout n’apparaissent pas dans l’export classique. Sur un ordinateur, Instagram permet de les télécharger à part depuis « Votre activité » › « Télécharger les données chiffrées de bout en bout », si le stockage sécurisé est activé. Le fichier obtenu se dépose aussi dans l’outil."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Mes messages sont-ils envoyés sur un serveur ?",
        "a": "Non. Le fichier est lu dans votre navigateur et rien n’est envoyé à ConversaPDF, même pas la conversation choisie."
      },
      {
        "q": "Pourquoi le format JSON ?",
        "a": "C’est le format que l’outil sait lire de façon fiable, avec les accents, les emojis et les photos. L’export HTML n’est pas pris en charge."
      },
      {
        "q": "L’autre personne est-elle prévenue ?",
        "a": "Non. L’export concerne uniquement votre compte et n’envoie aucune notification."
      }
    ]
  },
  {
    "key": "messenger",
    "slug": "conversation-messenger-pdf",
    "label": "Conversation Messenger en PDF",
    "metaTitle": "Convertir une conversation Messenger en PDF",
    "metaDescription": "Exportez une conversation Facebook Messenger et transformez-la en PDF clair, avec dates, heures et photos. Conversion privée, dans le navigateur.",
    "h1": "Conversation Messenger en PDF : exporter et imprimer vos messages",
    "intro": "Facebook Messenger range vos messages dans des fichiers techniques quand vous les exportez. ConversaPDF en fait un document lisible et paginé, utile pour un dossier, un litige ou simplement pour garder une conversation qui compte.",
    "sections": [
      {
        "h": "1. Discussions chiffrées (la plupart des conversations privées)",
        "p": [
          "Depuis 2024, les conversations privées de Messenger sont chiffrées de bout en bout. Elles se téléchargent à part, depuis un ordinateur :"
        ],
        "steps": [
          "Ouvrez messenger.com et cliquez sur votre photo de profil.",
          "Allez dans « Confidentialité et sécurité », puis « Discussions chiffrées de bout en bout » et « Stockage des messages ».",
          "Choisissez de télécharger les données du stockage sécurisé, puis récupérez le fichier."
        ]
      },
      {
        "h": "2. Autres conversations : export Facebook",
        "steps": [
          "Dans Facebook, ouvrez l’Espace Comptes › « Vos informations et autorisations » › « Exporter vos informations ».",
          "Créez une exportation vers l’appareil et ne cochez que « Messages ».",
          "Format : JSON. Lancez l’export, puis téléchargez le .zip quand Facebook vous prévient."
        ]
      },
      {
        "h": "3. Le convertir en PDF",
        "steps": [
          "Déposez le fichier ou le .zip tel quel dans l’outil ci-dessous.",
          "Si l’export contient plusieurs conversations, choisissez celle qui vous intéresse.",
          "Indiquez qui vous êtes, vérifiez l’aperçu gratuit et téléchargez le PDF."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Je ne trouve pas ma conversation dans l’export Facebook",
        "a": "Elle est sûrement chiffrée de bout en bout. Téléchargez-la depuis messenger.com, dans « Stockage des messages », comme expliqué plus haut."
      },
      {
        "q": "Mes messages sont-ils envoyés sur un serveur ?",
        "a": "Non. Tout est lu et converti dans votre navigateur. ConversaPDF ne voit jamais vos messages."
      },
      {
        "q": "Les photos sont-elles incluses ?",
        "a": "Oui, si elles sont dans l’export. Choisissez la version « Avec photos » pour les voir à leur place dans la conversation."
      }
    ]
  },
];
