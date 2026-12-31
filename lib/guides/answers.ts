import type { Locale } from '@/config/site';
import type { GuideKey } from './types';

/**
 * The short answer shown at the top of each guide, under the title: the whole method
 * in two or three sentences, so a reader in a hurry (or an answer engine quoting the
 * page) gets the full path without scrolling past the tool. It sums up the guide's own
 * steps and must stay true to them: update it when a guide's steps change.
 */
export const answerLabel: Record<Locale, string> = {
  es: 'En resumen',
  pt: 'Em resumo',
  it: 'In breve',
  fr: 'En bref',
  en: 'In short',
  de: 'Kurz gesagt',
  ja: '要点',
  ko: '요약',
  th: 'สรุปสั้น ๆ',
  'zh-tw': '重點整理',
  ar: 'باختصار',
  id: 'Singkatnya',
  tr: 'Kısaca',
};

type Answers = Partial<Record<GuideKey, string>>;

const fr: Answers = {
  iphone:
    'Pour mettre une conversation WhatsApp en PDF sur iPhone, ouvrez la conversation, touchez le nom du contact en haut, puis « Exporter la discussion » et « Enregistrer dans Fichiers ». Sélectionnez ensuite le .zip sur conversapdf.com dans Safari : le PDF est créé dans le navigateur, avec les dates, les heures et les photos, sans que le fichier soit envoyé.',
  android:
    'Sur Android, ouvrez la conversation WhatsApp, touchez ⋮ › « Plus » › « Exporter la discussion », puis enregistrez le fichier dans Drive, dans Fichiers ou par e-mail. Ouvrez conversapdf.com dans Chrome et sélectionnez le .zip, ou le .txt et les photos ensemble : le PDF, avec les dates et les heures, est créé dans le navigateur.',
  photos:
    'Pour avoir les photos dans le PDF, exportez la conversation WhatsApp avec « Joindre les médias » (iPhone) ou « Inclure les médias » (Android), puis sélectionnez le .zip entier sur conversapdf.com. Les photos apparaissent à leur place dans la conversation ; téléchargez la version « Avec photos » ou « Preuve ».',
  evidence:
    'Pour utiliser une conversation WhatsApp comme preuve, exportez-la en entier, gardez le fichier d’origine sans le modifier ainsi que le téléphone, puis créez la version « Preuve » sur ConversaPDF : page de garde avec participants et période, heures à la seconde et empreinte SHA-256 du fichier d’origine. Remettez le PDF et le fichier d’origine à votre avocat.',
  group:
    'Un groupe WhatsApp s’exporte comme une conversation : ouvrez le groupe, touchez son nom (iPhone) ou ⋮ › « Plus » (Android), puis « Exporter la discussion ». Sélectionnez le fichier sur conversapdf.com : le PDF garde le nom de chaque participant avec la date et l’heure de chaque message.',
  print:
    'WhatsApp ne permet pas d’imprimer une conversation directement. Exportez-la avec « Exporter la discussion », ouvrez le fichier sur conversapdf.com, choisissez la période, téléchargez le PDF, puis imprimez-le depuis votre ordinateur, votre téléphone ou un point d’impression.',
  txt:
    'Le fichier _chat.txt est l’export texte d’une conversation WhatsApp. Pour le lire comme une vraie conversation, sélectionnez-le sur conversapdf.com, ou le .zip qui le contient sans le décompresser : les formats iPhone et Android sont reconnus dans toutes les langues, et vous pouvez télécharger le résultat en PDF.',
  save:
    'Pour garder une conversation WhatsApp pour toujours, exportez-la avec les médias, transformez-la en PDF sur conversapdf.com avec la version « Avec photos », puis gardez le PDF et le .zip d’origine à deux endroits, par exemple l’ordinateur et un cloud. Refaites l’export de temps en temps si la conversation continue.',
  instagram:
    'Instagram n’exporte pas une conversation seule : demandez vos données dans l’Espace Comptes › « Vos informations et autorisations » › « Exporter vos informations », en cochant seulement « Messages », au format JSON. Déposez le .zip reçu sur ConversaPDF sans le décompresser, puis choisissez la conversation à mettre en PDF.',
  messenger:
    'Pour mettre une conversation Messenger en PDF, téléchargez d’abord vos messages : sur messenger.com, « Confidentialité et sécurité » › « Stockage des messages » pour les discussions chiffrées, ou l’Espace Comptes Facebook › « Exporter vos informations » (Messages, format JSON). Déposez le fichier sur ConversaPDF et choisissez la conversation.',
  sms:
    'Le téléphone ne permet pas d’exporter des SMS en fichier. Le plus simple : faites des captures d’écran de toute la conversation, puis choisissez-les toutes d’un coup sur ConversaPDF. Elles sont triées par date et réunies dans un seul PDF, avec le titre de votre choix.',
  imessage:
    'L’iPhone ne permet pas d’exporter une conversation iMessage en fichier. Faites des captures (bouton latéral + volume haut) en faisant défiler la conversation, puis choisissez-les depuis Photos sur ConversaPDF : elles sont mises dans l’ordre et réunies dans un PDF enregistré dans Fichiers.',
  snapchat:
    'Pour mettre une conversation Snapchat en PDF, demandez vos données dans Réglages › Mes données, avec l’historique des chats et les fichiers JSON. Déposez ensuite le mydata.zip sur ConversaPDF et choisissez la conversation. Seuls les messages enregistrés dans le chat figurent dans l’export.',
  telegram:
    'Pour mettre une conversation Telegram en PDF depuis le téléphone, faites des captures d’écran en descendant écran par écran, puis choisissez-les sur ConversaPDF : vérifiez l’ordre, ajoutez un titre et téléchargez un seul PDF.',
  harassment:
    'Pour garder une preuve de messages de harcèlement, faites des captures de chaque message avec la date visible et ne supprimez rien. Sur ConversaPDF, choisissez la version Preuve : les captures sont triées par date, avec une page de garde et l’empreinte SHA-256 de chaque original. Gardez aussi les captures originales et le téléphone.',
  dispute:
    'En cas de litige entre particuliers (Vinted, Leboncoin, Marketplace…), faites des captures de toute la conversation et de l’annonce, ajoutez celles du paiement et du suivi de colis, puis réunissez-les dans un PDF sur ConversaPDF. Joignez ce PDF à votre réclamation, à votre banque ou à votre plainte.',
  line:
    'Pour mettre une conversation LINE en PDF, ouvrez-la, touchez ≡ › « Autres paramètres » › « Exporter l’historique de discussion » et enregistrez le .txt. Choisissez ce fichier sur conversapdf.com : le PDF garde les noms, les dates et les heures. LINE n’exporte pas les photos.',
  kakao:
    'Pour mettre une conversation KakaoTalk en PDF, ouvrez-la, touchez ≡ › engrenage › « Exporter la discussion » en texte et enregistrez le .txt. Choisissez ce fichier sur conversapdf.com : le PDF garde les noms, les dates et les heures, sans les photos.',
};

const en: Answers = {
  iphone:
    'To save a WhatsApp chat as a PDF on iPhone, open the chat, tap the contact name at the top, then “Export Chat” and “Save to Files”. Then select the .zip on conversapdf.com in Safari: the PDF is made in your browser, with dates, times and photos, and the file is never uploaded.',
  android:
    'On Android, open the WhatsApp chat, tap ⋮ › “More” › “Export chat”, then save the file to Drive, Files or your email. Open conversapdf.com in Chrome and select the .zip, or the .txt and photos together: the PDF, with dates and times, is made in your browser.',
  photos:
    'To get photos in the PDF, export the WhatsApp chat with “Attach Media” (iPhone) or “Include media” (Android), then select the whole .zip on conversapdf.com. The photos appear in place in the conversation; download the “With photos” or “Evidence” edition.',
  evidence:
    'To use a WhatsApp chat as evidence, export the full conversation, keep the original file unedited and keep the phone, then make the Evidence edition on ConversaPDF: a cover page with participants and period, times to the second, and the SHA-256 fingerprint of the original file. Give your lawyer both the PDF and the original file.',
  group:
    'A WhatsApp group exports like any chat: open the group, tap its name (iPhone) or ⋮ › “More” (Android), then “Export chat”. Select the file on conversapdf.com: the PDF keeps each participant’s name with the date and time of every message.',
  print:
    'WhatsApp can’t print a chat directly. Export it with “Export chat”, open the file on conversapdf.com, pick the period, download the PDF, then print it from your computer, your phone or a print shop.',
  txt:
    'The _chat.txt file is the text export of a WhatsApp chat. To read it as a real conversation, select it on conversapdf.com, or the .zip that holds it without unzipping: iPhone and Android formats are recognized in any language, and you can download the result as a PDF.',
  save:
    'To keep a WhatsApp chat forever, export it with media, turn it into a PDF on conversapdf.com with the “With photos” edition, then store the PDF and the original .zip in two places, such as your computer and a cloud drive. Repeat the export now and then if the chat continues.',
  instagram:
    'Instagram doesn’t export a single conversation: request your data in Accounts Center › “Your information and permissions” › “Export your information”, ticking only “Messages”, in JSON format. Drop the .zip you get onto ConversaPDF without unzipping it, then pick the conversation to turn into a PDF.',
  messenger:
    'To turn a Messenger chat into a PDF, first download your messages: on messenger.com, “Privacy & safety” › “Message storage” for encrypted chats, or Facebook Accounts Center › “Export your information” (Messages, JSON format). Drop the file onto ConversaPDF and pick the conversation.',
  line:
    'To save a LINE chat as a PDF, open the chat, tap ≡ › “Other settings” › “Export chat history”, choose to send it as text and save the .txt file. Select it on conversapdf.com: the PDF, with dates and times, is made in your browser.',
  kakao:
    'To save a KakaoTalk chat as a PDF, open the chat, tap ≡ › the settings gear › “Export chat”, choose text messages only and save the .txt file. Select it on conversapdf.com: the PDF, with dates and times, is made in your browser.',
  sms:
    'Phones can’t export text messages as a file. The simplest way: screenshot the whole conversation, then pick all the screenshots at once on ConversaPDF. They are sorted by date and put into a single PDF with the title of your choice.',
  imessage:
    'iPhone can’t export an iMessage conversation as a file. Take screenshots (side button + volume up) as you scroll through the conversation, then pick them from Photos on ConversaPDF: they are put in order and combined into one PDF saved to Files.',
  snapchat:
    'To save a Snapchat chat as a PDF, request your data in Settings › My Data with chat history and JSON files turned on. Then drop the mydata.zip onto ConversaPDF and pick the conversation. Only messages that were saved in the chat are in the export.',
  telegram:
    'To turn a Telegram chat into a PDF from your phone, take screenshots as you scroll down one screen at a time, then pick them on ConversaPDF: check the order, add a title and download a single PDF.',
  harassment:
    'To keep evidence of harassing messages, screenshot every message with its date visible and delete nothing. On ConversaPDF, choose the Evidence edition: the screenshots are sorted by date, with a cover page and the SHA-256 fingerprint of each original. Keep the original screenshots and the phone too.',
  dispute:
    'In a dispute with a private seller or buyer (Marketplace, eBay, Vinted…), screenshot the whole conversation and the listing, add the payment and parcel tracking, then combine everything into one PDF on ConversaPDF. Attach that PDF to your claim, your bank dispute or your police report.',
};

const es: Answers = {
  iphone:
    'Para pasar un chat de WhatsApp a PDF en iPhone, abre la conversación, toca el nombre del contacto arriba y luego «Exportar chat» y «Guardar en Archivos». Después selecciona el .zip en conversapdf.com desde Safari: el PDF se crea en el navegador, con fechas, horas y fotos, sin enviar el archivo.',
  android:
    'En Android, abre el chat de WhatsApp, toca ⋮ › «Más» › «Exportar chat» y guarda el archivo en Drive, en Archivos o por correo. Abre conversapdf.com en Chrome y selecciona el .zip, o el .txt y las fotos a la vez: el PDF, con fechas y horas, se crea en el navegador.',
  photos:
    'Para tener las fotos en el PDF, exporta el chat de WhatsApp con archivos («Incluir archivos» en Android) y selecciona el .zip entero en conversapdf.com. Las fotos aparecen en su sitio dentro de la conversación; descarga la versión «Con fotos» o «Prueba».',
  evidence:
    'Para usar un chat de WhatsApp como prueba, expórtalo entero, guarda el archivo original sin modificarlo y conserva el móvil; después crea la versión «Prueba» en ConversaPDF: portada con participantes y periodo, horas al segundo y huella SHA-256 del archivo original. Entrega a tu abogado el PDF y el archivo original.',
  group:
    'Un grupo de WhatsApp se exporta como cualquier chat: abre el grupo, toca su nombre (iPhone) o ⋮ › «Más» (Android) y luego «Exportar chat». Selecciona el archivo en conversapdf.com: el PDF conserva el nombre de cada participante con la fecha y la hora de cada mensaje.',
  print:
    'WhatsApp no permite imprimir un chat directamente. Expórtalo con «Exportar chat», abre el archivo en conversapdf.com, elige el periodo, descarga el PDF e imprímelo desde tu ordenador, tu móvil o una copistería.',
  txt:
    'El archivo _chat.txt es la exportación en texto de un chat de WhatsApp. Para leerlo como una conversación de verdad, selecciónalo en conversapdf.com, o el .zip que lo contiene sin descomprimirlo: reconoce los formatos de iPhone y Android en cualquier idioma, y puedes descargar el resultado en PDF.',
  save:
    'Para guardar un chat de WhatsApp para siempre, expórtalo con archivos, pásalo a PDF en conversapdf.com con la versión «Con fotos» y guarda el PDF y el .zip original en dos sitios, por ejemplo el ordenador y la nube. Repite la exportación de vez en cuando si la conversación sigue.',
  instagram:
    'Instagram no exporta una conversación suelta: pide tus datos en el Centro de cuentas › «Tu información y permisos» › «Exportar tu información», marcando solo «Mensajes», en formato JSON. Sube el .zip que recibas a ConversaPDF sin descomprimirlo y elige la conversación que quieres en PDF.',
  messenger:
    'Para pasar un chat de Messenger a PDF, descarga antes tus mensajes: en messenger.com, «Privacidad y seguridad» › «Almacenamiento de mensajes» para los chats cifrados, o en el Centro de cuentas de Facebook › «Exportar tu información» (Mensajes, formato JSON). Sube el archivo a ConversaPDF y elige la conversación.',
  sms:
    'El móvil no permite exportar los SMS en un archivo. Lo más sencillo: haz capturas de pantalla de toda la conversación y elígelas todas a la vez en ConversaPDF. Se ordenan por fecha y se juntan en un solo PDF, con el título que quieras.',
  imessage:
    'El iPhone no permite exportar una conversación de iMessage en un archivo. Haz capturas (botón lateral + subir volumen) mientras bajas por la conversación y elígelas desde Fotos en ConversaPDF: se ponen en orden y se juntan en un PDF que se guarda en Archivos.',
  snapchat:
    'Para pasar una conversación de Snapchat a PDF, pide tus datos en Ajustes › Mis datos con el historial de chats y los archivos JSON. Después suelta el mydata.zip en ConversaPDF y elige la conversación. La exportación solo incluye los mensajes guardados en el chat.',
  telegram:
    'Para pasar un chat de Telegram a PDF desde el móvil, haz capturas de pantalla bajando pantalla a pantalla y elígelas en ConversaPDF: revisa el orden, pon un título y descarga un solo PDF.',
  harassment:
    'Para guardar pruebas de mensajes de acoso, haz capturas de cada mensaje con la fecha visible y no borres nada. En ConversaPDF, elige la versión Prueba: las capturas se ordenan por fecha, con portada y la huella SHA-256 de cada original. Conserva también las capturas originales y el móvil.',
  dispute:
    'En un conflicto entre particulares (Wallapop, Vinted, Milanuncios…), haz capturas de toda la conversación y del anuncio, añade las del pago y del seguimiento del paquete, y júntalo todo en un PDF en ConversaPDF. Adjunta ese PDF a tu reclamación, a tu banco o a tu denuncia.',
};

const it: Answers = {
  iphone:
    'Per salvare una chat WhatsApp in PDF su iPhone, apri la chat, tocca il nome del contatto in alto, poi «Esporta chat» e «Salva su File». Seleziona poi lo .zip su conversapdf.com da Safari: il PDF viene creato nel browser, con date, orari e foto, senza inviare il file.',
  android:
    'Su Android, apri la chat WhatsApp, tocca ⋮ › «Altro» › «Esporta chat» e salva il file su Drive, in File o via email. Apri conversapdf.com in Chrome e seleziona lo .zip, oppure il .txt e le foto insieme: il PDF, con date e orari, viene creato nel browser.',
  photos:
    'Per avere le foto nel PDF, esporta la chat WhatsApp con i media («Includi file multimediali» su Android) e seleziona lo .zip intero su conversapdf.com. Le foto compaiono al loro posto nella conversazione; scarica la versione «Con foto» o «Prova».',
  evidence:
    'Per usare una chat WhatsApp come prova, esportala per intero, conserva il file originale senza modificarlo e tieni il telefono, poi crea la versione «Prova» su ConversaPDF: copertina con partecipanti e periodo, orari al secondo e impronta SHA-256 del file originale. Consegna all’avvocato il PDF e il file originale.',
  group:
    'Un gruppo WhatsApp si esporta come una chat qualsiasi: apri il gruppo, tocca il suo nome (iPhone) o ⋮ › «Altro» (Android), poi «Esporta chat». Seleziona il file su conversapdf.com: il PDF conserva il nome di ogni partecipante con data e ora di ogni messaggio.',
  print:
    'WhatsApp non permette di stampare una chat direttamente. Esportala con «Esporta chat», apri il file su conversapdf.com, scegli il periodo, scarica il PDF e stampalo dal computer, dal telefono o in copisteria.',
  txt:
    'Il file _chat.txt è l’esportazione in testo di una chat WhatsApp. Per leggerlo come una vera conversazione, selezionalo su conversapdf.com, oppure lo .zip che lo contiene senza decomprimerlo: i formati iPhone e Android sono riconosciuti in ogni lingua e puoi scaricare il risultato in PDF.',
  save:
    'Per conservare una chat WhatsApp per sempre, esportala con i media, trasformala in PDF su conversapdf.com con la versione «Con foto» e conserva il PDF e lo .zip originale in due posti, per esempio il computer e un cloud. Ripeti l’esportazione ogni tanto se la chat continua.',
  instagram:
    'Instagram non esporta una singola conversazione: richiedi i tuoi dati nel Centro gestione account › «Le tue informazioni e autorizzazioni» › «Esporta le tue informazioni», selezionando solo «Messaggi», in formato JSON. Carica lo .zip ricevuto su ConversaPDF senza decomprimerlo e scegli la conversazione da mettere in PDF.',
  messenger:
    'Per mettere una chat Messenger in PDF, scarica prima i tuoi messaggi: su messenger.com, «Privacy e sicurezza» › «Archiviazione dei messaggi» per le chat crittografate, oppure dal Centro gestione account di Facebook › «Esporta le tue informazioni» (Messaggi, formato JSON). Carica il file su ConversaPDF e scegli la conversazione.',
  sms:
    'Il telefono non permette di esportare gli SMS in un file. La soluzione più semplice: fai gli screenshot di tutta la conversazione e sceglili tutti insieme su ConversaPDF. Vengono ordinati per data e riuniti in un solo PDF, con il titolo che preferisci.',
  imessage:
    'L’iPhone non permette di esportare una conversazione iMessage in un file. Fai gli screenshot (tasto laterale + volume su) scorrendo la conversazione e sceglili da Foto su ConversaPDF: vengono messi in ordine e riuniti in un PDF salvato in File.',
  telegram:
    'Per mettere una chat Telegram in PDF dal telefono, fai gli screenshot scorrendo una schermata alla volta e sceglili su ConversaPDF: controlla l’ordine, aggiungi un titolo e scarica un solo PDF.',
  harassment:
    'Per conservare le prove di messaggi molesti, fai lo screenshot di ogni messaggio con la data visibile e non cancellare nulla. Su ConversaPDF scegli la versione Prova: gli screenshot sono ordinati per data, con copertina e impronta SHA-256 di ogni originale. Conserva anche gli screenshot originali e il telefono.',
  dispute:
    'In una controversia tra privati (Vinted, Subito, Marketplace…), fai gli screenshot di tutta la chat e dell’annuncio, aggiungi quelli del pagamento e del tracciamento del pacco e riunisci tutto in un PDF su ConversaPDF. Allega quel PDF al reclamo, alla banca o alla denuncia.',
};

const pt: Answers = {
  iphone:
    'Para salvar uma conversa do WhatsApp em PDF no iPhone, abra a conversa, toque no nome do contato no topo e depois em «Exportar conversa» e «Salvar em Arquivos». Em seguida, selecione o .zip em conversapdf.com no Safari: o PDF é criado no navegador, com datas, horários e fotos, sem enviar o arquivo.',
  android:
    'No Android, abra a conversa do WhatsApp, toque em ⋮ › «Mais» › «Exportar conversa» e salve o arquivo no Drive, em Arquivos ou no seu e-mail. Abra conversapdf.com no Chrome e selecione o .zip, ou o .txt e as fotos juntos: o PDF, com datas e horários, é criado no navegador.',
  photos:
    'Para ter as fotos no PDF, exporte a conversa do WhatsApp com mídia («Incluir mídia» no Android) e selecione o .zip inteiro em conversapdf.com. As fotos aparecem no lugar certo da conversa; baixe a versão «Com fotos» ou «Prova».',
  evidence:
    'Para usar uma conversa do WhatsApp como prova, exporte-a inteira, guarde o arquivo original sem alterá-lo e mantenha o celular; depois crie a versão «Prova» no ConversaPDF: capa com participantes e período, horários com segundos e impressão digital SHA-256 do arquivo original. Entregue ao seu advogado o PDF e o arquivo original.',
  group:
    'Um grupo do WhatsApp é exportado como qualquer conversa: abra o grupo, toque no nome dele (iPhone) ou em ⋮ › «Mais» (Android) e depois em «Exportar conversa». Selecione o arquivo em conversapdf.com: o PDF mantém o nome de cada participante com a data e a hora de cada mensagem.',
  print:
    'O WhatsApp não permite imprimir uma conversa diretamente. Exporte-a com «Exportar conversa», abra o arquivo em conversapdf.com, escolha o período, baixe o PDF e imprima pelo computador, pelo celular ou em uma gráfica.',
  txt:
    'O arquivo _chat.txt é a exportação em texto de uma conversa do WhatsApp. Para lê-lo como uma conversa de verdade, selecione-o em conversapdf.com, ou o .zip que o contém sem descompactar: os formatos de iPhone e Android são reconhecidos em qualquer idioma, e você pode baixar o resultado em PDF.',
  save:
    'Para guardar uma conversa do WhatsApp para sempre, exporte-a com mídia, transforme-a em PDF em conversapdf.com com a versão «Com fotos» e guarde o PDF e o .zip original em dois lugares, por exemplo o computador e a nuvem. Refaça a exportação de vez em quando se a conversa continuar.',
  instagram:
    'O Instagram não exporta uma conversa isolada: peça seus dados na Central de Contas › «Suas informações e permissões» › «Exportar suas informações», marcando só «Mensagens», em formato JSON. Envie o .zip recebido ao ConversaPDF sem descompactar e escolha a conversa que quer em PDF.',
  messenger:
    'Para colocar uma conversa do Messenger em PDF, baixe antes suas mensagens: em messenger.com, «Privacidade e segurança» › «Armazenamento de mensagens» para as conversas criptografadas, ou na Central de Contas do Facebook › «Exportar suas informações» (Mensagens, formato JSON). Envie o arquivo ao ConversaPDF e escolha a conversa.',
  sms:
    'O celular não permite exportar SMS em um arquivo. O mais simples: tire prints de toda a conversa e escolha todos de uma vez no ConversaPDF. Eles são ordenados por data e reunidos em um único PDF, com o título que você quiser.',
  imessage:
    'O iPhone não permite exportar uma conversa do iMessage em um arquivo. Tire prints (botão lateral + aumentar volume) enquanto desce pela conversa e escolha-os no Fotos pelo ConversaPDF: eles ficam em ordem e são reunidos em um PDF salvo no Arquivos.',
  telegram:
    'Para colocar uma conversa do Telegram em PDF pelo celular, tire prints descendo tela por tela e escolha-os no ConversaPDF: confira a ordem, dê um título e baixe um único PDF.',
  harassment:
    'Para guardar provas de mensagens de assédio, tire print de cada mensagem com a data visível e não apague nada. No ConversaPDF, escolha a versão Prova: os prints são ordenados por data, com capa e a impressão digital SHA-256 de cada original. Guarde também os prints originais e o celular.',
  dispute:
    'Em um conflito entre particulares (OLX, Mercado Livre, Marketplace…), tire prints de toda a conversa e do anúncio, acrescente os do pagamento e do rastreio da encomenda e reúna tudo em um PDF no ConversaPDF. Anexe esse PDF à sua reclamação, ao banco ou ao boletim de ocorrência.',
};

const de: Answers = {
  iphone:
    'Um einen WhatsApp-Chat auf dem iPhone als PDF zu speichern, öffne den Chat, tippe oben auf den Namen des Kontakts, dann auf „Chat exportieren“ und „In Dateien sichern“. Wähle danach die .zip-Datei auf conversapdf.com in Safari aus: Das PDF entsteht im Browser, mit Datum, Uhrzeit und Fotos, ohne dass die Datei hochgeladen wird.',
  android:
    'Auf Android öffnest du den WhatsApp-Chat, tippst auf ⋮ › „Mehr“ › „Chat exportieren“ und speicherst die Datei in Drive, in „Dateien“ oder per E-Mail. Öffne conversapdf.com in Chrome und wähle die .zip-Datei oder die .txt-Datei und die Fotos zusammen aus: Das PDF mit Datum und Uhrzeit entsteht im Browser.',
  photos:
    'Damit die Fotos im PDF landen, exportiere den WhatsApp-Chat mit „Medien anhängen“ (iPhone) oder „Medien einbeziehen“ (Android) und wähle die ganze .zip-Datei auf conversapdf.com aus. Die Fotos erscheinen an ihrer Stelle im Chat; lade die Version „Mit Fotos“ oder „Beweis“ herunter.',
  evidence:
    'Um einen WhatsApp-Chat als Beweis zu nutzen, exportiere ihn vollständig, bewahre die Originaldatei unverändert und das Handy auf und erstelle dann auf ConversaPDF die Version „Beweis“: Deckblatt mit Teilnehmern und Zeitraum, Uhrzeit auf die Sekunde und SHA-256-Fingerabdruck der Originaldatei. Gib deinem Anwalt das PDF und die Originaldatei.',
  group:
    'Eine WhatsApp-Gruppe wird wie ein normaler Chat exportiert: Öffne die Gruppe, tippe auf ihren Namen (iPhone) oder auf ⋮ › „Mehr“ (Android) und dann auf „Chat exportieren“. Wähle die Datei auf conversapdf.com aus: Das PDF zeigt den Namen jedes Teilnehmers mit Datum und Uhrzeit jeder Nachricht.',
  print:
    'WhatsApp kann einen Chat nicht direkt drucken. Exportiere ihn mit „Chat exportieren“, öffne die Datei auf conversapdf.com, wähle den Zeitraum, lade das PDF herunter und druck es am Computer, am Handy oder im Copyshop aus.',
  txt:
    'Die Datei _chat.txt ist der Textexport eines WhatsApp-Chats. Um sie als echten Chat zu lesen, wähle sie auf conversapdf.com aus, oder die .zip-Datei, in der sie steckt, ohne sie zu entpacken: iPhone- und Android-Format werden in allen Sprachen erkannt, und du kannst das Ergebnis als PDF herunterladen.',
  save:
    'Um einen WhatsApp-Chat dauerhaft zu speichern, exportiere ihn mit Medien, wandle ihn auf conversapdf.com mit der Version „Mit Fotos“ in ein PDF um und bewahre das PDF und die Original-.zip-Datei an zwei Orten auf, etwa am Computer und in einer Cloud. Exportiere ab und zu erneut, wenn der Chat weitergeht.',
  instagram:
    'Instagram exportiert keinen einzelnen Chat: Fordere deine Daten in der Kontenübersicht › „Deine Informationen und Berechtigungen“ › „Deine Informationen exportieren“ an, markiere nur „Nachrichten“ und wähle das Format JSON. Lade die erhaltene .zip-Datei unentpackt bei ConversaPDF hoch und wähle den Chat aus, der ins PDF soll.',
  messenger:
    'Um einen Messenger-Chat als PDF zu speichern, lade zuerst deine Nachrichten herunter: auf messenger.com über „Privatsphäre und Sicherheit“ › „Nachrichtenspeicher“ für verschlüsselte Chats oder in der Facebook-Kontenübersicht › „Deine Informationen exportieren“ (Nachrichten, Format JSON). Lade die Datei bei ConversaPDF hoch und wähle den Chat aus.',
  sms:
    'Das Handy kann SMS nicht als Datei exportieren. Am einfachsten: Mach Screenshots vom ganzen Verlauf und wähle sie bei ConversaPDF alle auf einmal aus. Sie werden nach Datum sortiert und zu einem einzigen PDF mit dem Titel deiner Wahl zusammengefügt.',
  imessage:
    'Das iPhone kann einen iMessage-Chat nicht als Datei exportieren. Mach Screenshots (Seitentaste + Lauter), während du durch den Chat scrollst, und wähle sie bei ConversaPDF aus Fotos aus: Sie werden sortiert und zu einem PDF zusammengefügt, das in „Dateien“ gespeichert wird.',
  snapchat:
    'Um einen Snapchat-Chat als PDF zu speichern, fordere unter Einstellungen › Meine Daten deinen Chatverlauf mit JSON-Dateien an. Zieh dann die mydata.zip auf ConversaPDF und wähle den Chat. Im Export stehen nur Nachrichten, die im Chat gespeichert wurden.',
  telegram:
    'Um einen Telegram-Chat am Handy als PDF zu speichern, mach Screenshots, während du Bildschirm für Bildschirm nach unten scrollst, und wähle sie bei ConversaPDF aus: Prüfe die Reihenfolge, gib einen Titel ein und lade ein einziges PDF herunter.',
  harassment:
    'Um Beweise für belästigende Nachrichten zu sichern, mach von jeder Nachricht einen Screenshot mit sichtbarem Datum und lösche nichts. Wähle bei ConversaPDF die Beweis-Version: Die Screenshots werden nach Datum sortiert, mit Deckblatt und SHA-256-Fingerabdruck jedes Originals. Bewahre auch die Original-Screenshots und das Handy auf.',
  dispute:
    'Bei einem Streit unter Privatleuten (Kleinanzeigen, Vinted, Marketplace…) mach Screenshots vom ganzen Chat und von der Anzeige, füge Zahlung und Sendungsverfolgung hinzu und fasse alles bei ConversaPDF in einem PDF zusammen. Häng dieses PDF an deine Reklamation, an die Bank oder an die Anzeige.',
};

const answers: Partial<Record<Locale, Answers>> = {
  fr,
  en,
  es,
  it,
  pt,
  de,
  ja: {
    line: 'LINEのトークをPDFにするには、トークルームを開き、右上の「≡」→「その他」→「トーク履歴を送信」→「テキストで送信」の順に進み、.txtファイルを保存します。そのファイルをconversapdf.comで選ぶと、日付と時刻つきのPDFがブラウザの中で作成されます。ファイルがアップロードされることはありません。',
  },
  ko: {
    kakao:
      '카카오톡 대화를 PDF로 만들려면 채팅방에서 오른쪽 위 메뉴(≡) → 설정(⚙) → ‘대화 내용 내보내기’ → ‘텍스트 메시지만 보내기’를 선택해 .txt 파일을 저장하세요. 그 파일을 conversapdf.com에서 선택하면 날짜와 시간이 포함된 PDF가 브라우저 안에서 만들어지며, 파일은 업로드되지 않습니다.',
  },
  th: {
    line: 'หากต้องการบันทึกแชท LINE เป็น PDF ให้เปิดห้องแชท แตะเมนู ≡ ที่มุมขวาบน › “อื่น ๆ” › “ส่งประวัติแชท” › “ส่งเป็นข้อความ” แล้วบันทึกไฟล์ .txt จากนั้นเลือกไฟล์นั้นใน conversapdf.com ระบบจะสร้าง PDF พร้อมวันที่และเวลาในเบราว์เซอร์ โดยไม่อัปโหลดไฟล์',
  },
  'zh-tw': {
    line: '要將 LINE 聊天記錄存成 PDF，請開啟聊天室，點選右上角「≡」›「其他設定」›「傳送聊天記錄」›「以文字檔傳送」，並儲存 .txt 檔。接著在 conversapdf.com 選取該檔案，就會在瀏覽器中產生含日期與時間的 PDF，檔案不會被上傳。',
  },
  ar: {
    android:
      'لتحويل محادثة واتساب إلى PDF، افتح المحادثة، ثم على أندرويد اضغط ⋮ ثم «المزيد» ثم «تصدير الدردشة»، وعلى آيفون اضغط اسم جهة الاتصال ثم «تصدير المحادثة»، واحفظ الملف. بعد ذلك اختر الملف على conversapdf.com: يُنشأ ملف PDF بالتواريخ والأوقات داخل المتصفح دون رفع الملف.',
  },
  id: {
    android:
      'Untuk mengubah chat WhatsApp menjadi PDF, buka chat-nya, lalu di Android ketuk ⋮ › “Lainnya” › “Ekspor chat”, atau di iPhone ketuk nama kontak › “Ekspor Chat”, dan simpan filenya. Pilih file itu di conversapdf.com: PDF lengkap dengan tanggal dan jam dibuat di browser, tanpa mengunggah file.',
  },
  tr: {
    android:
      'Bir WhatsApp sohbetini PDF’e aktarmak için sohbeti açın; Android’de ⋮ › “Daha fazla” › “Sohbeti dışa aktar”a, iPhone’da kişi adına › “Sohbeti Dışa Aktar”a dokunun ve dosyayı kaydedin. Ardından dosyayı conversapdf.com’da seçin: tarih ve saatleri içeren PDF, dosya yüklenmeden tarayıcıda oluşturulur.',
  },
};

export function guideAnswer(locale: Locale, key: GuideKey): string | undefined {
  return answers[locale]?.[key];
}
