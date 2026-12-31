import type { Locale } from '@/config/site';
import { pdfJa } from './ja';
import { pdfKo } from './ko';
import { pdfTh } from './th';
import { pdfZhTw } from './zhtw';
import { pdfAr } from './ar';
import { pdfId } from './id';
import { pdfTr } from './tr';

export interface PdfStrings {
  page: (n: number, total: number) => string;
  /** Takes the app name: WhatsApp, Instagram, Messenger. */
  conversation: (app: string) => string;
  participants: string;
  period: string;
  messages: string;
  sourceFile: string;
  fileFingerprint: string;
  generatedOn: string;
  proofTitle: string;
  proofNote: (app: string) => string;
  attachment: string;
  photoMissing: string;
  mediaOmitted: string;
  deleted: string;
  previewWatermark: string;
  previewEnd: string;
  notAffiliated: string;
  /** Cover page, when the visitor chose to hide phone numbers. */
  phonesHidden: string;
}

const strings: Record<Locale, PdfStrings> = {
  ja: pdfJa,
  ko: pdfKo,
  th: pdfTh,
  'zh-tw': pdfZhTw,
  ar: pdfAr,
  id: pdfId,
  tr: pdfTr,
  es: {
    page: (n, t) => `Página ${n} de ${t}`,
    conversation: (a) => `Conversación de ${a}`,
    participants: 'Participantes',
    period: 'Periodo',
    messages: 'Mensajes',
    sourceFile: 'Archivo de origen',
    fileFingerprint: 'Huella SHA-256 del archivo exportado',
    generatedOn: 'Documento generado el',
    proofTitle: 'Registro de conversación',
    proofNote:
      (a) =>
      `Este documento reproduce fielmente el archivo exportado desde ${a}. La huella SHA-256 permite comprobar que el archivo de origen no ha sido modificado desde la creación de este documento: si se vuelve a calcular sobre el mismo archivo, el resultado es idéntico. Este documento no es una certificación ni un asesoramiento jurídico; su valor como prueba lo decide el tribunal.`,
    attachment: 'Archivo adjunto',
    photoMissing: 'Foto no incluida en la exportación',
    mediaOmitted: 'Archivo no incluido en la exportación',
    deleted: 'Mensaje eliminado',
    previewWatermark: 'VISTA PREVIA',
    previewEnd: 'Fin de la vista previa. Descarga el PDF completo en conversapdf.com',
    phonesHidden: 'Los números de teléfono se han ocultado en parte a petición de quien generó este documento. El archivo original no se ha modificado.',
    notAffiliated: 'ConversaPDF no está afiliado a WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE ni KakaoTalk.',
  },
  pt: {
    page: (n, t) => `Página ${n} de ${t}`,
    conversation: (a) => `Conversa do ${a}`,
    participants: 'Participantes',
    period: 'Período',
    messages: 'Mensagens',
    sourceFile: 'Arquivo de origem',
    fileFingerprint: 'Impressão digital SHA-256 do arquivo exportado',
    generatedOn: 'Documento gerado em',
    proofTitle: 'Registro de conversa',
    proofNote:
      (a) =>
      `Este documento reproduz fielmente o arquivo exportado do ${a}. A impressão digital SHA-256 permite verificar que o arquivo de origem não foi alterado desde a criação deste documento: se calculada novamente sobre o mesmo arquivo, o resultado é idêntico. Este documento não é uma certificação nem aconselhamento jurídico; o seu valor como prova é decidido pelo tribunal.`,
    attachment: 'Anexo',
    photoMissing: 'Foto não incluída na exportação',
    mediaOmitted: 'Arquivo não incluído na exportação',
    deleted: 'Mensagem apagada',
    previewWatermark: 'PRÉ-VISUALIZAÇÃO',
    previewEnd: 'Fim da pré-visualização. Baixe o PDF completo em conversapdf.com',
    phonesHidden: 'Os números de telefone foram parcialmente ocultados a pedido de quem gerou este documento. O arquivo original não foi modificado.',
    notAffiliated: 'O ConversaPDF não é afiliado ao WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE nem KakaoTalk.',
  },
  it: {
    page: (n, t) => `Pagina ${n} di ${t}`,
    conversation: (a) => `Chat di ${a}`,
    participants: 'Partecipanti',
    period: 'Periodo',
    messages: 'Messaggi',
    sourceFile: 'File di origine',
    fileFingerprint: 'Impronta SHA-256 del file esportato',
    generatedOn: 'Documento generato il',
    proofTitle: 'Registro della conversazione',
    proofNote:
      (a) =>
      `Questo documento riproduce fedelmente il file esportato da ${a}. L'impronta SHA-256 permette di verificare che il file di origine non sia stato modificato dopo la creazione di questo documento: ricalcolata sullo stesso file, dà lo stesso risultato. Questo documento non è una certificazione né una consulenza legale; il suo valore come prova è deciso dal giudice.`,
    attachment: 'Allegato',
    photoMissing: "Foto non inclusa nell'esportazione",
    mediaOmitted: "File non incluso nell'esportazione",
    deleted: 'Messaggio eliminato',
    previewWatermark: 'ANTEPRIMA',
    previewEnd: "Fine dell'anteprima. Scarica il PDF completo su conversapdf.com",
    phonesHidden: 'I numeri di telefono sono stati in parte nascosti su richiesta di chi ha generato il documento. Il file originale non è stato modificato.',
    notAffiliated: 'ConversaPDF non è affiliato a WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE né KakaoTalk.',
  },
  fr: {
    page: (n, t) => `Page ${n} sur ${t}`,
    conversation: (a) => `Conversation ${a}`,
    participants: 'Participants',
    period: 'Période',
    messages: 'Messages',
    sourceFile: "Fichier d’origine",
    fileFingerprint: 'Empreinte SHA-256 du fichier exporté',
    generatedOn: 'Document généré le',
    proofTitle: 'Relevé de conversation',
    proofNote:
      (a) =>
      `Ce document reproduit fidèlement le fichier exporté depuis ${a}. L’empreinte SHA-256 permet de vérifier que le fichier d’origine n’a pas été modifié depuis la création de ce document : recalculée sur le même fichier, elle donne le même résultat. Ce document n’est ni une certification ni un conseil juridique ; sa valeur de preuve est appréciée par le juge.`,
    attachment: 'Pièce jointe',
    photoMissing: "Photo non incluse dans l’export",
    mediaOmitted: "Fichier non inclus dans l’export",
    deleted: 'Message supprimé',
    previewWatermark: 'APERÇU',
    previewEnd: "Fin de l’aperçu. Téléchargez le PDF complet sur conversapdf.com",
    phonesHidden: 'Les numéros de téléphone ont été masqués en partie à la demande de la personne qui a généré ce document. Le fichier d’origine n’a pas été modifié.',
    notAffiliated: "ConversaPDF n’est affilié ni à WhatsApp, ni à Instagram, ni à Messenger, ni à Meta, ni à LINE, ni à KakaoTalk, ni à Snapchat.",
  },
  de: {
    page: (n, t) => `Seite ${n} von ${t}`,
    conversation: (a) => `${a}-Chat`,
    participants: 'Teilnehmer',
    period: 'Zeitraum',
    messages: 'Nachrichten',
    sourceFile: 'Originaldatei',
    fileFingerprint: 'SHA-256-Fingerabdruck der exportierten Datei',
    generatedOn: 'Dokument erstellt am',
    proofTitle: 'Chatprotokoll',
    proofNote:
      (a) =>
      `Dieses Dokument gibt die aus ${a} exportierte Datei originalgetreu wieder. Mit dem SHA-256-Fingerabdruck lässt sich prüfen, dass die Originaldatei seit der Erstellung dieses Dokuments nicht verändert wurde: Erneut über dieselbe Datei berechnet, ergibt er dasselbe Ergebnis. Dieses Dokument ist weder eine Beglaubigung noch eine Rechtsberatung; über seinen Beweiswert entscheidet das Gericht.`,
    attachment: 'Anhang',
    photoMissing: 'Foto nicht im Export enthalten',
    mediaOmitted: 'Datei nicht im Export enthalten',
    deleted: 'Nachricht gelöscht',
    previewWatermark: 'VORSCHAU',
    previewEnd: 'Ende der Vorschau. Lade das vollständige PDF auf conversapdf.com herunter',
    phonesHidden: 'Telefonnummern wurden auf Wunsch der Person, die dieses Dokument erstellt hat, teilweise verborgen. Die Originaldatei wurde nicht verändert.',
    notAffiliated: 'ConversaPDF ist weder mit WhatsApp noch mit Snapchat, Instagram, Messenger, Meta, LINE oder KakaoTalk verbunden.',
  },
  en: {
    page: (n, t) => `Page ${n} of ${t}`,
    conversation: (a) => `${a} conversation`,
    participants: 'Participants',
    period: 'Period',
    messages: 'Messages',
    sourceFile: 'Source file',
    fileFingerprint: 'SHA-256 fingerprint of the exported file',
    generatedOn: 'Document generated on',
    proofTitle: 'Conversation record',
    proofNote:
      (a) =>
      `This document faithfully reproduces the file exported from ${a}. The SHA-256 fingerprint makes it possible to check that the source file has not been modified since this document was created: computed again on the same file, it gives the same result. This document is neither a certification nor legal advice; its weight as evidence is for the court to decide.`,
    attachment: 'Attachment',
    photoMissing: 'Photo not included in the export',
    mediaOmitted: 'File not included in the export',
    deleted: 'Deleted message',
    previewWatermark: 'PREVIEW',
    previewEnd: 'End of preview. Download the full PDF at conversapdf.com',
    phonesHidden: 'Phone numbers were partly hidden at the request of the person who generated this document. The original file was not changed.',
    notAffiliated: 'ConversaPDF is not affiliated with WhatsApp, Snapchat, Instagram, Messenger, Meta, LINE or KakaoTalk.',
  },
};

export function pdfStrings(locale: Locale): PdfStrings {
  return strings[locale];
}

/** BCP-47 tags used for date formatting. */
export { intlLocale } from './intl';

export const appName = (app: string | undefined) =>
  app === 'instagram' ? 'Instagram' : app === 'messenger' ? 'Messenger' : app === 'meta' ? 'Instagram / Messenger' : app === 'line' ? 'LINE' : app === 'kakao' ? 'KakaoTalk' : app === 'snapchat' ? 'Snapchat' : 'WhatsApp';
