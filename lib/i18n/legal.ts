import type { Locale } from '@/config/site';
import { siteConfig } from '@/config/site';
import { legalJa } from './ja';
import { legalKo } from './ko';
import { legalTh } from './th';
import { legalZhTw } from './zhtw';
import { legalAr } from './ar';
import { legalId } from './id';
import { legalTr } from './tr';

export type LegalSlug = 'privacy' | 'terms' | 'refund' | 'legal';
export const legalSlugs: LegalSlug[] = ['privacy', 'terms', 'refund', 'legal'];

export interface LegalPage {
  title: string;
  /** `links`: followed by the links to the privacy policies of the services named (see privacyLinks). */
  sections: { h: string; p: string[]; links?: boolean }[];
}

/** Date of the last change of the legal pages, shown under their title. Change it with their texts. */
export const legalUpdated = '2026-12-31';

export const privacyLinks = [
  { label: 'Polar', href: 'https://polar.sh/legal/privacy' },
  { label: 'Cloudflare', href: 'https://www.cloudflare.com/privacypolicy/' },
  { label: 'GoatCounter', href: 'https://www.goatcounter.com/help/privacy' },
  { label: 'jsDelivr', href: 'https://www.jsdelivr.com/privacy-policy-jsdelivr-net' },
];

const mail = siteConfig.contact.email;
const l = siteConfig.legal;
const publisher = [l.publisherName, l.publisherStatus, l.publisherAddress].filter(Boolean);

type Pages = Record<LegalSlug, LegalPage>;

const es: Pages = {
  privacy: {
    title: 'Política de privacidad',
    sections: [
      { h: 'Tu conversación no sale de tu dispositivo', p: ["El archivo que eliges se lee y el PDF se crea en tu navegador. No subimos, no guardamos y no vemos tus conversaciones ni tus fotos."] },
      { h: "Lo que queda en tu dispositivo", p: ["Tu navegador recuerda los archivos que has pagado mediante un código calculado a partir del archivo, nunca su contenido. Durante un pago, la conversación también se guarda en tu dispositivo por si la página se recarga. Se borra al terminar el pago o, si cierras la página antes, en tu próxima visita. Puedes borrarlo todo eliminando los datos de este sitio en tu navegador."] },
      { h: 'Pagos', p: ["Los pagos los gestiona Polar (polar.sh), vendedor oficial (Merchant of Record), según su propia política de privacidad. Nunca vemos tu tarjeta. En Polar vemos tu pedido y tu correo electrónico."] },
      { h: 'Datos técnicos', p: ["Nuestro proveedor de alojamiento (Cloudflare) registra datos técnicos como la dirección IP para el funcionamiento y la seguridad del sitio. Al pulsar para pagar, el programa que abre la ventana de pago se carga desde jsDelivr, que por tanto también recibe tu dirección IP. GoatCounter cuenta las visitas y algunas acciones (archivo añadido, PDF creado, clic en comprar), sin cookies y sin guardar la dirección IP. El contenido de tus conversaciones nunca se envía."], links: true },
      { h: 'Tus derechos', p: [`Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a ${mail}.`, "También puedes dirigirte a la autoridad de protección de datos de tu país."] },
    ],
  },
  terms: {
    title: 'Condiciones de uso',
    sections: [
      { h: 'El servicio', p: ["ConversaPDF convierte en PDF las conversaciones exportadas desde WhatsApp, Instagram, Messenger, LINE y KakaoTalk, y también las capturas de pantalla de cualquier app de mensajería. El PDF de texto es gratis. El PDF con fotos es gratis hasta 100 mensajes y de pago a partir de ahí. La versión Prueba es de pago. Con capturas, el PDF sencillo es gratis hasta 2 imágenes. Una compra vale para una conversación."] },
      { h: 'Tu responsabilidad', p: ['Solo debes convertir conversaciones de las que formas parte o que tienes derecho a usar, y respetar la privacidad de los demás participantes.'] },
      { h: 'Uso como prueba', p: ['ConversaPDF no es un servicio de certificación ni un despacho de abogados. El valor de un documento como prueba lo decide el tribunal.'] },
      { h: 'Compra', p: ['Las compras se realizan a través de Polar (polar.sh), vendedor oficial, cuyas condiciones de compra también se aplican.', "El precio se muestra antes de comprar, con impuestos incluidos: es el importe que pagas."] },
      { h: "Tu compra", p: ["Tu compra queda guardada en este navegador, para este archivo concreto. Puedes volver a crear el PDF todas las veces que quieras, con otras fechas u opciones. La compra no pasa a otro dispositivo o navegador, y se pierde si borras los datos del navegador o vuelves a exportar el chat. Guarda tu PDF y el archivo original. ¿Algún problema? Escríbenos."] },
    ],
  },
  refund: {
    title: 'Política de reembolso',
    sections: [
      { h: 'Reembolso', p: [`¿No te convence, sea cual sea el motivo? Escríbenos a ${mail} en los 14 días siguientes al pago y te devolvemos el importe.`] },
      { h: 'Contenido digital', p: ['El PDF es un contenido digital que se entrega de inmediato. Al iniciar la descarga, aceptas que comience la ejecución, lo que pone fin al derecho de desistimiento; aun así, aplicamos la garantía anterior.'] },
    ],
  },
  legal: {
    title: 'Aviso legal',
    sections: [
      { h: 'Editor', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Contacto', p: [mail] },
      { h: 'Alojamiento', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Marcas', p: ["ConversaPDF no está afiliado a WhatsApp, Instagram, Messenger, Meta, LINE ni KakaoTalk. Son marcas de sus respectivos titulares."] },
    ],
  },
};

const pt: Pages = {
  privacy: {
    title: 'Política de privacidade',
    sections: [
      { h: 'Sua conversa não sai do seu aparelho', p: ["O arquivo que você escolhe é lido e o PDF é criado no seu navegador. Não enviamos, não guardamos e não vemos suas conversas nem suas fotos."] },
      { h: "O que fica no seu aparelho", p: ["Seu navegador lembra os arquivos que você pagou por meio de um código calculado a partir do arquivo, nunca o conteúdo. Durante um pagamento, a conversa também fica guardada no seu aparelho, caso a página recarregue. Ela é apagada quando o pagamento termina ou, se você fechar a página antes, na próxima visita. Você pode apagar tudo removendo os dados deste site no navegador."] },
      { h: 'Pagamentos', p: ["Os pagamentos são processados pela Polar (polar.sh), revendedora oficial (Merchant of Record), conforme a própria política de privacidade. Nunca vemos o seu cartão. Na Polar, vemos o seu pedido e o seu e-mail."] },
      { h: 'Dados técnicos', p: ["Nosso provedor de hospedagem (Cloudflare) registra dados técnicos como o endereço IP para o funcionamento e a segurança do site. Quando você clica para pagar, o programa que abre a janela de pagamento é carregado do jsDelivr, que por isso também recebe o seu endereço IP. O GoatCounter conta as visitas e algumas ações (arquivo adicionado, PDF criado, clique em comprar), sem cookies e sem guardar o endereço IP. O conteúdo das suas conversas nunca é enviado."], links: true },
      { h: 'Seus direitos', p: [`Você pode exercer seus direitos de acesso, correção e exclusão escrevendo para ${mail}.`, "Você também pode procurar a autoridade de proteção de dados do seu país."] },
    ],
  },
  terms: {
    title: 'Termos de uso',
    sections: [
      { h: 'O serviço', p: ["O ConversaPDF converte em PDF as conversas exportadas do WhatsApp, Instagram, Messenger, LINE e KakaoTalk, e também capturas de tela de qualquer app de mensagens. O PDF de texto é grátis. O PDF com fotos é grátis até 100 mensagens e pago acima disso. A versão Prova é paga. Com capturas de tela, o PDF simples é grátis até 2 imagens. Uma compra vale para uma conversa."] },
      { h: 'Sua responsabilidade', p: ['Converta apenas conversas das quais você participa ou que tem o direito de usar, e respeite a privacidade dos outros participantes.'] },
      { h: 'Uso como prova', p: ['O ConversaPDF não é um serviço de certificação nem um escritório de advocacia. O valor de um documento como prova é decidido pelo tribunal.'] },
      { h: 'Compra', p: ['As compras são feitas pela Polar (polar.sh), revendedora oficial, cujos termos de compra também se aplicam.', "O preço aparece antes da compra, com impostos incluídos: é o valor que você paga."] },
      { h: "Sua compra", p: ["Sua compra fica salva neste navegador, para este arquivo específico. Você pode refazer o PDF quantas vezes quiser, com outras datas ou opções. A compra não vai para outro aparelho ou navegador e se perde se você apagar os dados do navegador ou exportar a conversa de novo. Guarde o PDF e o arquivo original. Algum problema? Escreva para nós."] },
    ],
  },
  refund: {
    title: 'Política de reembolso',
    sections: [
      { h: 'Reembolso', p: [`Não ficou satisfeito, seja qual for o motivo? Escreva para ${mail} em até 14 dias após o pagamento e devolvemos o valor.`] },
      { h: 'Conteúdo digital', p: ['O PDF é um conteúdo digital entregue na hora. Ao iniciar o download, você concorda com o início da execução, o que encerra o direito de arrependimento; mesmo assim, aplicamos a garantia acima.'] },
    ],
  },
  legal: {
    title: 'Aviso legal',
    sections: [
      { h: 'Editor', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Contato', p: [mail] },
      { h: 'Hospedagem', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Marcas', p: ["O ConversaPDF não é afiliado ao WhatsApp, Instagram, Messenger, Meta, LINE nem KakaoTalk. São marcas dos respectivos titulares."] },
    ],
  },
};

const it: Pages = {
  privacy: {
    title: 'Informativa sulla privacy',
    sections: [
      { h: 'La tua chat non lascia il tuo dispositivo', p: ["Il file che scegli viene letto e il PDF viene creato nel tuo browser. Non carichiamo, non conserviamo e non vediamo le tue chat né le tue foto."] },
      { h: "Cosa resta sul tuo dispositivo", p: ["Il tuo browser ricorda i file che hai pagato tramite un codice calcolato dal file, mai il suo contenuto. Durante un pagamento, anche la chat viene conservata sul tuo dispositivo nel caso la pagina si ricarichi. Viene cancellata alla fine del pagamento o, se chiudi prima la pagina, alla visita successiva. Puoi cancellare tutto eliminando i dati di questo sito nel browser."] },
      { h: 'Pagamenti', p: ["I pagamenti sono gestiti da Polar (polar.sh), rivenditore ufficiale (Merchant of Record), secondo la propria informativa. Non vediamo mai la tua carta. In Polar vediamo il tuo ordine e il tuo indirizzo email."] },
      { h: 'Dati tecnici', p: ["Il nostro fornitore di hosting (Cloudflare) registra dati tecnici come l’indirizzo IP per il funzionamento e la sicurezza del sito. Quando clicchi per pagare, il programma che apre la finestra di pagamento viene caricato da jsDelivr, che quindi riceve anch’esso il tuo indirizzo IP. GoatCounter conta le visite e alcune azioni (file aggiunto, PDF creato, clic sull’acquisto), senza cookie e senza conservare l’indirizzo IP. Il contenuto delle tue chat non viene mai trasmesso."], links: true },
      { h: 'I tuoi diritti', p: [`Puoi esercitare i tuoi diritti di accesso, rettifica e cancellazione scrivendo a ${mail}.`, "Puoi anche rivolgerti all’autorità per la protezione dei dati del tuo Paese."] },
    ],
  },
  terms: {
    title: 'Condizioni d’uso',
    sections: [
      { h: 'Il servizio', p: ["ConversaPDF converte in PDF le chat esportate da WhatsApp, Instagram, Messenger, LINE e KakaoTalk, e anche gli screenshot di qualsiasi app di messaggistica. Il PDF di testo è gratis. Il PDF con foto è gratis fino a 100 messaggi, poi a pagamento. La versione Prova è a pagamento. Con gli screenshot, il PDF semplice è gratis fino a 2 immagini. Un acquisto vale per una chat."] },
      { h: 'La tua responsabilità', p: ['Converti solo chat di cui fai parte o che hai il diritto di usare, rispettando la privacy degli altri partecipanti.'] },
      { h: 'Uso come prova', p: ['ConversaPDF non è un servizio di certificazione né uno studio legale. Il valore di un documento come prova è deciso dal giudice.'] },
      { h: 'Acquisto', p: ['Gli acquisti avvengono tramite Polar (polar.sh), rivenditore ufficiale, le cui condizioni di acquisto si applicano anch’esse.', "Il prezzo è mostrato prima dell’acquisto, tasse incluse: è l’importo che paghi."] },
      { h: "Il tuo acquisto", p: ["L’acquisto viene salvato in questo browser, per questo preciso file. Puoi rifare il PDF tutte le volte che vuoi, con altre date o opzioni. L’acquisto non passa a un altro dispositivo o browser e si perde se cancelli i dati del browser o esporti di nuovo la chat. Conserva il PDF e il file originale. Qualche problema? Scrivici."] },
    ],
  },
  refund: {
    title: 'Politica di rimborso',
    sections: [
      { h: 'Rimborso', p: [`Non sei soddisfatto, qualunque sia il motivo? Scrivici a ${mail} entro 14 giorni dal pagamento e ti rimborsiamo.`] },
      { h: 'Contenuto digitale', p: ['Il PDF è un contenuto digitale consegnato subito. Avviando il download accetti l’inizio dell’esecuzione, che fa venir meno il diritto di recesso; applichiamo comunque la garanzia qui sopra.'] },
    ],
  },
  legal: {
    title: 'Note legali',
    sections: [
      { h: 'Editore', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Contatto', p: [mail] },
      { h: 'Hosting', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Marchi', p: ["ConversaPDF non è affiliato a WhatsApp, Instagram, Messenger, Meta, LINE né KakaoTalk. Sono marchi dei rispettivi titolari."] },
    ],
  },
};

const fr: Pages = {
  privacy: {
    title: 'Politique de confidentialité',
    sections: [
      { h: 'Votre conversation ne quitte pas votre appareil', p: ["Le fichier que vous choisissez est lu et le PDF est créé dans votre navigateur. Nous n’envoyons, ne conservons et ne voyons ni vos conversations ni vos photos."] },
      { h: "Ce qui reste sur votre appareil", p: ["Votre navigateur retient les fichiers que vous avez payés, sous forme d’un code calculé à partir du fichier, jamais son contenu. Pendant un paiement, la conversation est aussi gardée sur votre appareil au cas où la page se recharge. Elle est effacée à la fin du paiement ou, si vous fermez la page avant, à votre prochaine visite. Vous pouvez tout effacer en supprimant les données du site dans votre navigateur."] },
      { h: 'L’extension Chrome', p: ["Quand vous cliquez sur « Faire le PDF », l’extension lit la discussion ouverte dans WhatsApp Web : noms, numéros, messages, dates et photos. Elle s’en sert seulement pour créer votre fichier.", "La discussion passe de l’onglet WhatsApp à l’onglet conversapdf.com, à l’intérieur de votre navigateur. Elle n’est envoyée à aucun serveur, ni à nous ni à personne d’autre. Elle est effacée de l’extension dès que la page l’a reçue ou, si la page ne s’ouvre pas, au prochain démarrage de Chrome ou au prochain export.", "L’extension ne lit rien tant que vous n’avez pas donné votre accord, n’envoie aucun message et ne vend aucune donnée. Pour tout effacer, supprimez-la dans Chrome."] },
      { h: 'Paiements', p: ["Les paiements sont gérés par Polar (polar.sh), revendeur officiel (Merchant of Record), selon sa propre politique de confidentialité. Nous ne voyons jamais votre carte bancaire. Dans Polar, nous voyons votre commande et votre adresse e-mail."] },
      { h: 'Données techniques', p: ["Notre hébergeur (Cloudflare) enregistre des données techniques comme l’adresse IP pour le fonctionnement et la sécurité du site. Lorsque vous cliquez pour payer, le programme qui ouvre la fenêtre de paiement est chargé depuis jsDelivr, qui reçoit donc aussi votre adresse IP. GoatCounter compte les visites et quelques actions (fichier ajouté, PDF créé, clic sur l’achat), sans cookies et sans conserver l’adresse IP. Le contenu de vos conversations n’est jamais transmis."], links: true },
      { h: 'Vos droits', p: [`Vous pouvez exercer vos droits d’accès, de rectification et de suppression en écrivant à ${mail}.`, "Vous pouvez aussi vous adresser à l’autorité de protection des données de votre pays (en France, la CNIL)."] },
    ],
  },
  terms: {
    title: "Conditions d’utilisation",
    sections: [
      { h: 'Le service', p: ["ConversaPDF convertit en PDF les conversations exportées depuis WhatsApp, Instagram, Messenger, LINE et KakaoTalk, ainsi que les captures d’écran de n’importe quelle messagerie. Le PDF texte est gratuit. Le PDF avec photos est gratuit jusqu’à 100 messages, puis payant. La version Preuve est payante. Pour les captures d’écran, le PDF simple est gratuit jusqu’à 2 images. Un achat vaut pour une conversation."] },
      { h: 'Votre responsabilité', p: ['Ne convertissez que des conversations auxquelles vous participez ou que vous avez le droit d’utiliser, en respectant la vie privée des autres participants.'] },
      { h: 'Usage comme preuve', p: ["ConversaPDF n’est ni un service de certification ni un cabinet d’avocats. La valeur de preuve d’un document est appréciée par le juge."] },
      { h: 'Achat', p: ["Les achats se font via Polar (polar.sh), revendeur officiel, dont les conditions d’achat s’appliquent également.", "Le prix est affiché avant l’achat, taxes comprises : c’est le montant que vous payez."] },
      { h: "Votre achat", p: ["Votre achat est enregistré dans ce navigateur, pour ce fichier précis. Vous pouvez refaire le PDF autant de fois que vous voulez, avec d’autres dates ou options. L’achat ne suit pas sur un autre appareil ou navigateur, ni si vous effacez les données du navigateur ou exportez à nouveau la conversation. Gardez votre PDF et le fichier d’origine. Un souci ? Écrivez-nous."] },
    ],
  },
  refund: {
    title: 'Politique de remboursement',
    sections: [
      { h: 'Remboursement', p: [`Vous n’êtes pas satisfait, quelle que soit la raison ? Écrivez-nous à ${mail} dans les 14 jours suivant le paiement et nous vous remboursons.`] },
      { h: 'Contenu numérique', p: ["Le PDF est un contenu numérique livré immédiatement. En lançant le téléchargement, vous acceptez le début de l’exécution, ce qui met fin au droit de rétractation ; nous appliquons malgré tout la garantie ci-dessus."] },
    ],
  },
  legal: {
    title: 'Mentions légales',
    sections: [
      { h: 'Éditeur', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Contact', p: [mail] },
      { h: 'Vente et paiement', p: ["Les achats sont vendus et encaissés par Polar (polar.sh), revendeur officiel (« Merchant of Record ») : c’est Polar qui débite votre carte, émet le reçu et reverse la TVA ou les taxes de votre pays. Ses conditions d’achat s’appliquent aussi. ConversaPDF ne voit jamais vos données de carte."] },
      { h: 'Hébergement', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Marques', p: ["ConversaPDF n’est affilié ni à WhatsApp, ni à Instagram, ni à Messenger, ni à Meta, ni à LINE, ni à KakaoTalk. Ce sont des marques de leurs détenteurs respectifs."] },
    ],
  },
};

const de: Pages = {
  privacy: {
    title: 'Datenschutzerklärung',
    sections: [
      { h: 'Dein Chat verlässt nicht dein Gerät', p: ["Die ausgewählte Datei wird in deinem Browser gelesen, und dort entsteht auch das PDF. Wir laden deine Chats und Fotos nicht hoch, speichern sie nicht und sehen sie nicht."] },
      { h: "Was auf deinem Gerät bleibt", p: ["Dein Browser merkt sich bezahlte Dateien über einen Code, der aus der Datei berechnet wird, nie über ihren Inhalt. Während einer Zahlung bleibt auch der Chat auf deinem Gerät gespeichert, falls die Seite neu lädt. Er wird nach der Zahlung gelöscht oder, wenn du die Seite vorher schließt, bei deinem nächsten Besuch. Du kannst alles löschen, indem du die Daten dieser Website im Browser entfernst."] },
      { h: 'Zahlungen', p: ["Zahlungen wickelt Polar (polar.sh) als offizieller Verkäufer (Merchant of Record) nach der eigenen Datenschutzerklärung ab. Deine Karte sehen wir nie. In Polar sehen wir deine Bestellung und deine E-Mail-Adresse."] },
      { h: 'Technische Daten', p: ["Unser Hosting-Anbieter (Cloudflare) erfasst technische Daten wie die IP-Adresse für Betrieb und Sicherheit der Website. Wenn du auf Bezahlen klickst, wird das Programm, das das Zahlungsfenster öffnet, von jsDelivr geladen, das dadurch ebenfalls deine IP-Adresse erhält. GoatCounter zählt Besuche und einige Aktionen (Datei hinzugefügt, PDF erstellt, Klick auf Kaufen), ohne Cookies und ohne die IP-Adresse zu speichern. Der Inhalt deiner Chats wird nie übertragen."], links: true },
      { h: 'Deine Rechte', p: [`Du kannst deine Rechte auf Auskunft, Berichtigung und Löschung per E-Mail an ${mail} ausüben.`, "Du kannst dich auch an die Datenschutzbehörde deines Landes wenden."] },
    ],
  },
  terms: {
    title: 'Allgemeine Geschäftsbedingungen',
    sections: [
      { h: 'Der Dienst', p: ["ConversaPDF wandelt exportierte Chats aus WhatsApp, Instagram, Messenger, LINE und KakaoTalk in PDFs um, ebenso Screenshots aus jeder Messenger-App. Das Text-PDF ist kostenlos. Das PDF mit Fotos ist bis 100 Nachrichten kostenlos, darüber kostenpflichtig. Die Version „Beweis“ ist kostenpflichtig. Bei Screenshots ist das einfache PDF bis 2 Bilder kostenlos. Ein Kauf gilt für einen Chat."] },
      { h: 'Deine Verantwortung', p: ['Wandle nur Chats um, an denen du teilnimmst oder die du verwenden darfst, und achte die Privatsphäre der anderen Teilnehmer.'] },
      { h: 'Verwendung als Beweis', p: ['ConversaPDF ist weder ein Beglaubigungsdienst noch eine Anwaltskanzlei. Über den Beweiswert eines Dokuments entscheidet das Gericht.'] },
      { h: 'Kauf', p: ['Käufe erfolgen über Polar (polar.sh), den offiziellen Verkäufer, dessen Kaufbedingungen ebenfalls gelten.', "Der Preis wird vor dem Kauf inklusive Steuern angezeigt: Das ist der Betrag, den du bezahlst."] },
      { h: "Dein Kauf", p: ["Dein Kauf wird in diesem Browser für genau diese Datei gespeichert. Du kannst das PDF beliebig oft neu erstellen, auch mit anderen Daten oder Optionen. Der Kauf gilt nicht auf einem anderen Gerät oder in einem anderen Browser und geht verloren, wenn du die Browserdaten löschst oder den Chat neu exportierst. Bewahre dein PDF und die Originaldatei auf. Probleme? Schreib uns."] },
    ],
  },
  refund: {
    title: 'Erstattungsrichtlinie',
    sections: [
      { h: 'Erstattung', p: [`Nicht zufrieden, egal aus welchem Grund? Schreib uns innerhalb von 14 Tagen nach der Zahlung an ${mail} und wir erstatten dir den Betrag.`] },
      { h: 'Digitale Inhalte', p: ['Das PDF ist ein digitaler Inhalt, der sofort geliefert wird. Mit dem Start des Downloads stimmst du dem Beginn der Ausführung zu, wodurch das Widerrufsrecht erlischt; die obige Garantie gilt trotzdem.'] },
    ],
  },
  legal: {
    title: 'Impressum',
    sections: [
      { h: 'Anbieter', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Kontakt', p: [mail] },
      { h: 'Hosting', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Marken', p: ["ConversaPDF ist weder mit WhatsApp, Instagram, Messenger oder Meta noch mit LINE oder KakaoTalk verbunden. Dies sind Marken der jeweiligen Inhaber."] },
    ],
  },
};

const en: Pages = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      { h: 'Your chat never leaves your device', p: ["The file you choose is read and the PDF is created in your browser. We don’t upload, store or see your chats or photos."] },
      { h: "What stays on your device", p: ["Your browser remembers which files you have paid for, as a code calculated from the file, never its content. During a payment, the chat is also kept on your device in case the page reloads. It is deleted when the payment ends or, if you close the page before that, on your next visit. You can erase everything by deleting this site’s data in your browser."] },
      { h: 'The Chrome extension', p: ["When you click “Make the PDF”, the extension reads the chat open in WhatsApp Web: names, numbers, messages, dates and photos. It only uses them to make your file.", "The chat goes from the WhatsApp tab to the conversapdf.com tab, inside your browser. It is not sent to any server, ours or anyone else’s. It is erased from the extension as soon as the page has received it or, if the page does not open, the next time Chrome starts or you export a chat.", "The extension reads nothing until you agree, sends no message and sells no data. To erase everything, remove it from Chrome."] },
      { h: 'Payments', p: ["Payments are handled by Polar (polar.sh), our Merchant of Record, under its own privacy policy. We never see your card. In Polar, we can see your order and your email address."] },
      { h: 'Technical data', p: ["Our hosting provider (Cloudflare) records technical data such as the IP address to run and secure the site. When you click to pay, the script that opens the payment window is loaded from jsDelivr, which therefore also receives your IP address. GoatCounter counts visits and a few actions (file added, PDF created, click on buy), without cookies and without storing the IP address. The content of your chats is never sent."], links: true },
      { h: 'Your rights', p: [`You can exercise your rights of access, correction and deletion by writing to ${mail}.`, "You can also contact the data protection authority of your country."] },
    ],
  },
  terms: {
    title: 'Terms of use',
    sections: [
      { h: 'The service', p: ["ConversaPDF turns chats exported from WhatsApp, Instagram, Messenger, LINE and KakaoTalk into PDFs, as well as screenshots from any messaging app. The text PDF is free. The PDF with photos is free up to 100 messages, then paid. The Evidence edition is paid. For screenshots, the plain PDF is free up to 2 images. One purchase covers one chat."] },
      { h: 'Your responsibility', p: ['Only convert chats you are part of or have the right to use, and respect the privacy of the other participants.'] },
      { h: 'Use as evidence', p: ['ConversaPDF is neither a certification service nor a law firm. The weight of a document as evidence is for the court to decide.'] },
      { h: 'Purchases', p: ['Purchases are made through Polar (polar.sh), our Merchant of Record, whose terms of sale also apply.', "The price is shown before you buy, taxes included: it is the amount you pay."] },
      { h: "Your purchase", p: ["Your purchase is saved in this browser, for this exact file. You can make the PDF again as many times as you like, with other dates or options. The purchase doesn’t follow you to another device or browser, and it is lost if you clear your browser data or export the chat again. Keep your PDF and the original file. Any trouble? Write to us."] },
    ],
  },
  refund: {
    title: 'Refund policy',
    sections: [
      { h: 'Refunds', p: [`Not happy, whatever the reason? Write to ${mail} within 14 days of your payment and we will refund you.`] },
      { h: 'Digital content', p: ['The PDF is digital content delivered immediately. By starting the download you agree that performance begins, which ends the right of withdrawal; we still apply the guarantee above.'] },
    ],
  },
  legal: {
    title: 'Legal notice',
    sections: [
      { h: 'Publisher', p: publisher.length ? publisher : ['ConversaPDF'] },
      { h: 'Sales and payment', p: ["Purchases are sold and processed by Polar (polar.sh), the official reseller (Merchant of Record): Polar charges your card, issues the receipt and pays the VAT or sales tax of your country. Its terms of purchase also apply. ConversaPDF never sees your card details."] },
      { h: 'Contact', p: [mail] },
      { h: 'Hosting', p: [`${l.host.name}, ${l.host.address}`] },
      { h: 'Trademarks', p: ["ConversaPDF is not affiliated with WhatsApp, Instagram, Messenger, Meta, LINE or KakaoTalk. They are trademarks of their respective owners."] },
    ],
  },
};

const all: Record<Locale, Pages> = { es, pt, it, fr, de, en, ja: legalJa, ko: legalKo, th: legalTh, 'zh-tw': legalZhTw, ar: legalAr, id: legalId, tr: legalTr };

export function legalPage(locale: Locale, slug: LegalSlug): LegalPage {
  return all[locale][slug];
}
