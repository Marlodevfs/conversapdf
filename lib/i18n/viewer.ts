import type { Locale } from '@/config/site';

/** The chat viewer on the "open a _chat.txt file" guide. Plain strings: the page passes one language to the browser. */
export interface ViewerStrings {
  title: string;
  search: string;
  /** "{n}" and "{total}" are replaced by numbers. */
  found: string;
  none: string;
  prev: string;
  next: string;
  goTo: string;
  me: string;
  noMe: string;
  missing: string;
  deleted: string;
  keep: string;
}

export const viewerStrings: Partial<Record<Locale, ViewerStrings>> = {
  es: { title: 'Tu chat', search: 'Buscar en el chat', found: '{n} de {total}', none: 'Sin resultados', prev: 'Resultado anterior', next: 'Resultado siguiente', goTo: 'Ir a una fecha', me: 'Tú eres', noMe: 'Sin elegir', missing: 'Archivo no incluido en la exportación', deleted: 'Mensaje eliminado', keep: '¿Quieres guardarlo, imprimirlo o enviarlo? Descárgalo en PDF.' },
  pt: { title: 'Sua conversa', search: 'Buscar na conversa', found: '{n} de {total}', none: 'Nenhum resultado', prev: 'Resultado anterior', next: 'Próximo resultado', goTo: 'Ir para uma data', me: 'Você é', noMe: 'Não escolhido', missing: 'Arquivo não incluído na exportação', deleted: 'Mensagem apagada', keep: 'Quer guardar, imprimir ou enviar? Baixe em PDF.' },
  it: { title: 'La tua chat', search: 'Cerca nella chat', found: '{n} di {total}', none: 'Nessun risultato', prev: 'Risultato precedente', next: 'Risultato successivo', goTo: 'Vai a una data', me: 'Tu sei', noMe: 'Non scelto', missing: 'File non incluso nell’esportazione', deleted: 'Messaggio eliminato', keep: 'Vuoi conservarla, stamparla o inviarla? Scaricala in PDF.' },
  fr: { title: 'Votre conversation', search: 'Chercher dans la conversation', found: '{n} sur {total}', none: 'Aucun résultat', prev: 'Résultat précédent', next: 'Résultat suivant', goTo: 'Aller à une date', me: 'Vous êtes', noMe: 'Non choisi', missing: 'Fichier non inclus dans l’export', deleted: 'Message supprimé', keep: 'Pour la garder, l’imprimer ou l’envoyer, téléchargez-la en PDF.' },
  de: { title: 'Dein Chat', search: 'Im Chat suchen', found: '{n} von {total}', none: 'Keine Treffer', prev: 'Vorheriger Treffer', next: 'Nächster Treffer', goTo: 'Zu einem Datum', me: 'Du bist', noMe: 'Nicht gewählt', missing: 'Datei nicht im Export enthalten', deleted: 'Nachricht gelöscht', keep: 'Aufbewahren, drucken oder verschicken? Lade den Chat als PDF herunter.' },
  en: { title: 'Your chat', search: 'Search the chat', found: '{n} of {total}', none: 'No results', prev: 'Previous result', next: 'Next result', goTo: 'Go to a date', me: 'You are', noMe: 'Not chosen', missing: 'File not included in the export', deleted: 'Message deleted', keep: 'Want to keep it, print it or send it? Download it as a PDF.' },
};
