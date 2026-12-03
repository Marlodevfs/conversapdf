import type { Locale } from '@/config/site';
import type { Faq } from '@/lib/i18n/ui';
import type { GuideSection } from '@/lib/guides/types';
import type { ColumnMethod } from './parse';

export interface StatementStrings {
  slug: string;
  /** Short label used in the footer. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** The promise shared with the chat converter, and the link to it. */
  bridge: { text: string; link: string };
  sections: GuideSection[];
  faqs: Faq[];

  // Tool
  drop: string;
  dropMobile: string;
  dropHint: string;
  /** Privacy badge under the tool, same promise as the chat converter. */
  privacy: string;
  choose: string;
  reading: (done: number, total: number) => string;
  errors: Record<'not-pdf' | 'password' | 'unreadable' | 'no-text' | 'no-operations' | 'too-big' | 'generic', string>;
  detected: (n: number) => string;
  totals: (debit: string, credit: string) => string;
  method: Record<ColumnMethod, string>;
  methodWarn: string;
  ignoredNote: (n: number) => string;
  editHint: string;
  cols: { date: string; label: string; debit: string; credit: string };
  swap: string;
  remove: string;
  hidden: (n: number) => string;
  hiddenHint: string;
  unlock: (price: string) => string;
  freeNote: (max: number) => string;
  exportXlsx: string;
  exportCsv: string;
  exported: string;
  advanced: string;
  tolerance: string;
  toleranceHint: string;
  reanalyze: string;
  another: string;
  /** Export file: sheet name. */
  sheet: string;
  fileName: string;
}

export interface ToolsNav {
  title: string;
  chat: string;
  statement: string;
}

const method = (headers: string, sign: string, position: string, keywords: string, none: string): Record<ColumnMethod, string> => ({ headers, sign, position, keywords, none });

const fr: StatementStrings = {
  slug: 'releve-bancaire-excel',
  label: 'Relevé bancaire PDF vers Excel',
  metaTitle: 'Relevé bancaire PDF en Excel et CSV, sans envoi | ConversaPDF',
  metaDescription: 'Convertissez un relevé bancaire PDF en tableau Excel (.xlsx) ou CSV : date, libellé, débit, crédit. Traitement dans votre navigateur, le relevé n’est jamais envoyé.',
  h1: 'Relevé bancaire PDF vers Excel et CSV',
  intro: 'Déposez votre relevé : les opérations sont extraites en colonnes Date, Libellé, Débit et Crédit, prêtes pour Excel. Le fichier est lu dans votre navigateur et ne quitte jamais votre appareil.',
  bridge: {
    text: 'Même principe que notre convertisseur de conversations : l’extraction et la mise en forme de vos documents sensibles se font en local, sans rien envoyer sur un serveur. Vous cherchez plutôt à transformer une conversation WhatsApp en PDF ?',
    link: 'Conversations vers PDF',
  },
  sections: [
    {
      h: 'Comment ça marche',
      steps: [
        'Téléchargez votre relevé au format PDF depuis l’espace client de votre banque.',
        'Déposez-le dans la zone ci-dessus. L’analyse prend quelques secondes.',
        'Vérifiez l’aperçu : vous pouvez corriger un libellé ou un montant directement dans le tableau.',
        'Exportez en Excel (.xlsx) ou en CSV.',
      ],
    },
    {
      h: 'Ce qui est détecté',
      bullets: [
        'Les lignes d’opérations : une date (JJ/MM ou JJ/MM/AAAA) et au moins un montant.',
        'Les libellés sur plusieurs lignes, rattachés à la bonne opération.',
        'Les colonnes Débit et Crédit, d’après les en-têtes du relevé, le signe des montants ou leur position.',
        'Ignorés : en-têtes de la banque, soldes reportés, totaux et mentions légales en bas de page.',
      ],
    },
    {
      h: 'Limites à connaître',
      p: [
        'Le relevé doit être un PDF avec du texte sélectionnable. Un relevé scanné ou photographié n’a pas de texte à lire : il faudrait d’abord passer par un logiciel de reconnaissance de caractères.',
        'Chaque banque a sa mise en page. Relisez toujours l’aperçu, et comparez les totaux affichés avec ceux de votre relevé avant d’utiliser le fichier.',
      ],
    },
  ],
  faqs: [
    { q: 'Mon relevé est-il envoyé sur un serveur ?', a: 'Non. Le PDF est lu par votre navigateur et le fichier Excel est généré sur votre appareil. Rien n’est envoyé ni enregistré. Vous pouvez le vérifier en coupant votre connexion après le chargement de la page : l’outil continue de fonctionner.' },
    { q: 'Quelles banques sont prises en charge ?', a: 'L’outil ne dépend pas d’une banque : il lit la position du texte dans le PDF et reconnaît les lignes qui commencent par une date et comportent un montant. Les relevés classiques de banques françaises et européennes fonctionnent. Si une mise en page pose problème, corrigez-la dans l’aperçu ou ajustez la tolérance de ligne dans les réglages.' },
    { q: 'Mon relevé est une image scannée, ça marche ?', a: 'Non, seulement les PDF qui contiennent du texte (ceux téléchargés depuis votre banque en ligne). Un scan ne contient que des images.' },
    { q: 'Les débits et crédits sont mal classés, que faire ?', a: 'Utilisez le bouton d’inversion sur la ligne concernée, ou modifiez directement les montants dans le tableau. L’aperçu indique comment les colonnes ont été déterminées.' },
    { q: 'Combien ça coûte ?', a: 'L’analyse et l’aperçu des 10 premières opérations sont gratuits. Un relevé de 10 opérations ou moins s’exporte gratuitement. Au-delà, l’export complet est un paiement unique par relevé, sans compte ni abonnement.' },
    { q: 'Mon PDF est protégé par un mot de passe.', a: 'L’outil ne peut pas lire un PDF chiffré. Retirez la protection (ouvrez-le avec son mot de passe puis réenregistrez-le sans protection), puis déposez-le à nouveau.' },
  ],

  drop: 'Déposez ici votre relevé bancaire (PDF)',
  dropMobile: 'Choisissez votre relevé bancaire (PDF)',
  dropHint: 'Le fichier reste strictement sur votre appareil : aucun envoi.',
  choose: 'Choisir un PDF',
  privacy: 'Votre relevé ne quitte jamais votre appareil : tout est traité dans votre navigateur.',
  reading: (d, t) => `Lecture de la page ${d} sur ${t}…`,
  errors: {
    'not-pdf': 'Ce fichier n’est pas un PDF.',
    password: 'Ce PDF est protégé par un mot de passe. Retirez la protection, puis réessayez.',
    unreadable: 'Impossible de lire ce PDF. Essayez de le télécharger à nouveau depuis votre banque.',
    'no-text': 'Ce PDF ne contient pas de texte (relevé scanné ou photographié). Seuls les PDF avec du texte sélectionnable sont pris en charge.',
    'no-operations': 'Aucune opération trouvée. Une opération doit avoir une date (JJ/MM) et un montant. Essayez d’augmenter la tolérance de ligne dans les réglages.',
    'too-big': 'Ce fichier est trop volumineux pour ce navigateur. Essayez sur un ordinateur.',
    generic: 'Une erreur s’est produite. Réessayez.',
  },
  detected: (n) => `${n} opération${n > 1 ? 's' : ''} détectée${n > 1 ? 's' : ''}`,
  totals: (d, c) => `Débits ${d} · Crédits ${c}`,
  method: method(
    'Colonnes Débit et Crédit lues d’après les en-têtes du relevé.',
    'Débit et crédit déterminés d’après le signe des montants.',
    'Débit et crédit déterminés d’après la position des montants.',
    'Aucune colonne ni signe trouvé : débit et crédit déduits des libellés.',
    ''
  ),
  methodWarn: 'Vérifiez bien les colonnes avant d’exporter.',
  ignoredNote: (n) => `${n} ligne${n > 1 ? 's' : ''} d’autres tableaux du PDF (détails, récapitulatifs de frais) ${n > 1 ? 'ont été ignorées' : 'a été ignorée'}, pour ne pas compter deux fois les mêmes opérations.`,
  editHint: 'Cliquez sur une cellule pour la corriger.',
  cols: { date: 'Date', label: 'Libellé', debit: 'Débit', credit: 'Crédit' },
  swap: 'Inverser débit et crédit',
  remove: 'Supprimer la ligne',
  hidden: (n) => `+ ${n} opération${n > 1 ? 's' : ''} détectée${n > 1 ? 's' : ''}`,
  hiddenHint: 'Les 10 premières sont affichées. Débloquez l’export pour toutes les obtenir.',
  unlock: (p) => `Débloquer l’export complet · ${p}`,
  freeNote: (max) => `Jusqu’à ${max} opérations, l’export est gratuit.`,
  exportXlsx: 'Télécharger en Excel (.xlsx)',
  exportCsv: 'Télécharger en CSV',
  exported: 'Fichier généré sur votre appareil.',
  advanced: 'Réglages de l’analyse',
  tolerance: 'Tolérance de ligne (pixels)',
  toleranceHint: 'Écart vertical maximum pour que deux morceaux de texte soient sur la même ligne. Augmentez-le si des lignes sont coupées en deux. Relancer l’analyse efface vos corrections.',
  reanalyze: 'Relancer l’analyse',
  another: 'Convertir un autre relevé',
  sheet: 'Relevé',
  fileName: 'releve-bancaire',
};

const en: StatementStrings = {
  slug: 'bank-statement-pdf-to-excel',
  label: 'Bank statement PDF to Excel',
  metaTitle: 'Bank Statement PDF to Excel and CSV, Nothing Uploaded | ConversaPDF',
  metaDescription: 'Convert a bank statement PDF into an Excel (.xlsx) or CSV table: date, description, debit, credit. Runs in your browser, the statement is never uploaded.',
  h1: 'Bank statement PDF to Excel and CSV',
  intro: 'Drop your statement and the transactions come out in Date, Description, Debit and Credit columns, ready for Excel. The file is read in your browser and never leaves your device.',
  bridge: {
    text: 'Same principle as our chat converter: your sensitive documents are extracted and formatted locally, without anything being sent to a server. Looking to turn a WhatsApp chat into a PDF instead?',
    link: 'Chats to PDF',
  },
  sections: [
    {
      h: 'How it works',
      steps: [
        'Download your statement as a PDF from your bank’s online banking.',
        'Drop it in the box above. The analysis takes a few seconds.',
        'Check the preview: you can fix a description or an amount directly in the table.',
        'Export to Excel (.xlsx) or CSV.',
      ],
    },
    {
      h: 'What is detected',
      bullets: [
        'Transaction lines: a date (DD/MM or DD/MM/YYYY) and at least one amount.',
        'Descriptions running over several lines, attached to the right transaction.',
        'Debit and credit columns, from the statement’s column headers, the sign of the amounts or their position.',
        'Ignored: bank headers, brought-forward balances, totals and legal notices in the page footer.',
      ],
    },
    {
      h: 'Limits to know about',
      p: [
        'The statement must be a PDF with selectable text. A scanned or photographed statement has no text to read: it would first need optical character recognition software.',
        'Every bank has its own layout. Always read the preview, and compare the totals shown with those on your statement before using the file.',
      ],
    },
  ],
  faqs: [
    { q: 'Is my statement uploaded to a server?', a: 'No. Your browser reads the PDF and the Excel file is built on your device. Nothing is sent or stored. You can check by going offline once the page has loaded: the tool keeps working.' },
    { q: 'Which banks are supported?', a: 'The tool does not depend on a bank: it reads where the text sits in the PDF and recognises lines that start with a date and carry an amount. Standard statements from European banks work. If a layout gives trouble, fix it in the preview or adjust the line tolerance in the settings.' },
    { q: 'My statement is a scanned image. Will it work?', a: 'No, only PDFs that contain text (the ones you download from online banking). A scan contains only images.' },
    { q: 'Debits and credits are in the wrong columns. What now?', a: 'Use the swap button on the row, or edit the amounts directly in the table. The preview says how the columns were worked out.' },
    { q: 'How much does it cost?', a: 'The analysis and the preview of the first 10 transactions are free. A statement with 10 transactions or fewer exports for free. Beyond that, the full export is a one-time payment per statement, with no account and no subscription.' },
    { q: 'My PDF is password-protected.', a: 'The tool cannot read an encrypted PDF. Remove the protection (open it with its password, then save a copy without protection) and drop it again.' },
  ],

  drop: 'Drop your bank statement (PDF) here',
  dropMobile: 'Choose your bank statement (PDF)',
  dropHint: 'The file stays strictly on your device: nothing is uploaded.',
  choose: 'Choose a PDF',
  privacy: 'Your statement never leaves your device: everything runs in your browser.',
  reading: (d, t) => `Reading page ${d} of ${t}…`,
  errors: {
    'not-pdf': 'This file is not a PDF.',
    password: 'This PDF is password-protected. Remove the protection and try again.',
    unreadable: 'This PDF cannot be read. Try downloading it again from your bank.',
    'no-text': 'This PDF has no text (a scanned or photographed statement). Only PDFs with selectable text are supported.',
    'no-operations': 'No transactions found. A transaction needs a date (DD/MM) and an amount. Try raising the line tolerance in the settings.',
    'too-big': 'This file is too large for this browser. Try on a computer.',
    generic: 'Something went wrong. Please try again.',
  },
  detected: (n) => `${n} transaction${n > 1 ? 's' : ''} detected`,
  totals: (d, c) => `Debits ${d} · Credits ${c}`,
  method: method(
    'Debit and credit columns read from the statement’s headers.',
    'Debit and credit worked out from the sign of the amounts.',
    'Debit and credit worked out from the position of the amounts.',
    'No column or sign found: debit and credit guessed from the descriptions.',
    ''
  ),
  methodWarn: 'Check the columns carefully before exporting.',
  ignoredNote: (n) => `${n} row${n > 1 ? 's' : ''} from other tables in the PDF (details, fee summaries) ${n > 1 ? 'were' : 'was'} left out, so operations are not counted twice.`,
  editHint: 'Click a cell to fix it.',
  cols: { date: 'Date', label: 'Description', debit: 'Debit', credit: 'Credit' },
  swap: 'Swap debit and credit',
  remove: 'Delete row',
  hidden: (n) => `+ ${n} transaction${n > 1 ? 's' : ''} detected`,
  hiddenHint: 'The first 10 are shown. Unlock the export to get all of them.',
  unlock: (p) => `Unlock the full export · ${p}`,
  freeNote: (max) => `Up to ${max} transactions, the export is free.`,
  exportXlsx: 'Download as Excel (.xlsx)',
  exportCsv: 'Download as CSV',
  exported: 'File built on your device.',
  advanced: 'Analysis settings',
  tolerance: 'Line tolerance (pixels)',
  toleranceHint: 'Largest vertical gap for two pieces of text to count as one line. Raise it if lines are split in two. Re-running the analysis clears your edits.',
  reanalyze: 'Re-run the analysis',
  another: 'Convert another statement',
  sheet: 'Statement',
  fileName: 'bank-statement',
};

const es: StatementStrings = {
  slug: 'extracto-bancario-pdf-a-excel',
  label: 'Extracto bancario PDF a Excel',
  metaTitle: 'Extracto bancario PDF a Excel y CSV, sin subir nada | ConversaPDF',
  metaDescription: 'Convierte un extracto bancario en PDF a una tabla Excel (.xlsx) o CSV: fecha, concepto, cargo, abono. Todo en tu navegador, el extracto nunca se sube.',
  h1: 'Extracto bancario PDF a Excel y CSV',
  intro: 'Suelta tu extracto y los movimientos salen en columnas Fecha, Concepto, Cargo y Abono, listos para Excel. El archivo se lee en tu navegador y no sale de tu dispositivo.',
  bridge: {
    text: 'Mismo principio que nuestro conversor de chats: la extracción y el formato de tus documentos sensibles se hacen en local, sin enviar nada a un servidor. ¿Buscas convertir un chat de WhatsApp a PDF?',
    link: 'Chats a PDF',
  },
  sections: [
    {
      h: 'Cómo funciona',
      steps: [
        'Descarga tu extracto en PDF desde la banca online de tu banco.',
        'Suéltalo en la zona de arriba. El análisis tarda unos segundos.',
        'Revisa la vista previa: puedes corregir un concepto o un importe directamente en la tabla.',
        'Exporta a Excel (.xlsx) o CSV.',
      ],
    },
    {
      h: 'Qué se detecta',
      bullets: [
        'Las líneas de movimientos: una fecha (DD/MM o DD/MM/AAAA) y al menos un importe.',
        'Los conceptos en varias líneas, unidos al movimiento correcto.',
        'Las columnas de cargo y abono, según los encabezados del extracto, el signo de los importes o su posición.',
        'Se ignoran: encabezados del banco, saldos anteriores, totales y avisos legales a pie de página.',
      ],
    },
    {
      h: 'Límites a tener en cuenta',
      p: [
        'El extracto debe ser un PDF con texto seleccionable. Un extracto escaneado o fotografiado no tiene texto que leer: habría que pasarlo antes por un programa de reconocimiento de texto.',
        'Cada banco tiene su formato. Revisa siempre la vista previa y compara los totales mostrados con los de tu extracto antes de usar el archivo.',
      ],
    },
  ],
  faqs: [
    { q: '¿Se envía mi extracto a un servidor?', a: 'No. Tu navegador lee el PDF y el archivo Excel se genera en tu dispositivo. No se envía ni se guarda nada. Puedes comprobarlo desconectándote de internet tras cargar la página: la herramienta sigue funcionando.' },
    { q: '¿Qué bancos son compatibles?', a: 'La herramienta no depende de un banco: lee la posición del texto en el PDF y reconoce las líneas que empiezan con una fecha y llevan un importe. Los extractos habituales de bancos europeos funcionan. Si un formato da problemas, corrígelo en la vista previa o ajusta la tolerancia de línea en los ajustes.' },
    { q: 'Mi extracto es una imagen escaneada, ¿funciona?', a: 'No, solo los PDF que contienen texto (los que descargas de la banca online). Un escaneo solo contiene imágenes.' },
    { q: 'Cargos y abonos están en la columna equivocada, ¿qué hago?', a: 'Usa el botón de invertir de la fila o edita los importes directamente en la tabla. La vista previa indica cómo se determinaron las columnas.' },
    { q: '¿Cuánto cuesta?', a: 'El análisis y la vista previa de los 10 primeros movimientos son gratis. Un extracto de 10 movimientos o menos se exporta gratis. Por encima, la exportación completa es un pago único por extracto, sin cuenta ni suscripción.' },
    { q: 'Mi PDF tiene contraseña.', a: 'La herramienta no puede leer un PDF cifrado. Quita la protección (ábrelo con su contraseña y guarda una copia sin protección) y vuelve a soltarlo.' },
  ],

  drop: 'Suelta aquí tu extracto bancario (PDF)',
  dropMobile: 'Elige tu extracto bancario (PDF)',
  dropHint: 'El archivo se queda estrictamente en tu dispositivo: no se sube nada.',
  choose: 'Elegir un PDF',
  privacy: 'Tu extracto nunca sale de tu dispositivo: todo se procesa en tu navegador.',
  reading: (d, t) => `Leyendo la página ${d} de ${t}…`,
  errors: {
    'not-pdf': 'Este archivo no es un PDF.',
    password: 'Este PDF tiene contraseña. Quita la protección e inténtalo de nuevo.',
    unreadable: 'No se puede leer este PDF. Prueba a descargarlo de nuevo desde tu banco.',
    'no-text': 'Este PDF no tiene texto (extracto escaneado o fotografiado). Solo se admiten PDF con texto seleccionable.',
    'no-operations': 'No se encontró ningún movimiento. Un movimiento necesita una fecha (DD/MM) y un importe. Prueba a subir la tolerancia de línea en los ajustes.',
    'too-big': 'Este archivo es demasiado grande para este navegador. Prueba en un ordenador.',
    generic: 'Ha ocurrido un error. Inténtalo de nuevo.',
  },
  detected: (n) => `${n} movimiento${n > 1 ? 's' : ''} detectado${n > 1 ? 's' : ''}`,
  totals: (d, c) => `Cargos ${d} · Abonos ${c}`,
  method: method(
    'Columnas de cargo y abono leídas según los encabezados del extracto.',
    'Cargo y abono determinados según el signo de los importes.',
    'Cargo y abono determinados según la posición de los importes.',
    'No se encontró columna ni signo: cargo y abono deducidos de los conceptos.',
    ''
  ),
  methodWarn: 'Revisa bien las columnas antes de exportar.',
  ignoredNote: (n) => `Se ${n > 1 ? 'omitieron' : 'omitió'} ${n} línea${n > 1 ? 's' : ''} de otras tablas del PDF (detalles, resúmenes de comisiones) para no contar dos veces los mismos movimientos.`,
  editHint: 'Haz clic en una celda para corregirla.',
  cols: { date: 'Fecha', label: 'Concepto', debit: 'Cargo', credit: 'Abono' },
  swap: 'Invertir cargo y abono',
  remove: 'Eliminar la fila',
  hidden: (n) => `+ ${n} movimiento${n > 1 ? 's' : ''} detectado${n > 1 ? 's' : ''}`,
  hiddenHint: 'Se muestran los 10 primeros. Desbloquea la exportación para obtenerlos todos.',
  unlock: (p) => `Desbloquear la exportación completa · ${p}`,
  freeNote: (max) => `Hasta ${max} movimientos, la exportación es gratis.`,
  exportXlsx: 'Descargar en Excel (.xlsx)',
  exportCsv: 'Descargar en CSV',
  exported: 'Archivo generado en tu dispositivo.',
  advanced: 'Ajustes del análisis',
  tolerance: 'Tolerancia de línea (píxeles)',
  toleranceHint: 'Separación vertical máxima para que dos fragmentos de texto cuenten como una línea. Súbela si hay líneas partidas en dos. Repetir el análisis borra tus correcciones.',
  reanalyze: 'Repetir el análisis',
  another: 'Convertir otro extracto',
  sheet: 'Extracto',
  fileName: 'extracto-bancario',
};

const pt: StatementStrings = {
  slug: 'extrato-bancario-pdf-para-excel',
  label: 'Extrato bancário PDF para Excel',
  metaTitle: 'Extrato bancário PDF para Excel e CSV, sem enviar nada | ConversaPDF',
  metaDescription: 'Converta um extrato bancário em PDF numa tabela Excel (.xlsx) ou CSV: data, descrição, débito, crédito. Tudo no seu navegador, o extrato nunca é enviado.',
  h1: 'Extrato bancário PDF para Excel e CSV',
  intro: 'Solte o seu extrato e os movimentos saem em colunas Data, Descrição, Débito e Crédito, prontas para o Excel. O arquivo é lido no seu navegador e não sai do seu aparelho.',
  bridge: {
    text: 'Mesmo princípio do nosso conversor de conversas: a extração e a formatação dos seus documentos sensíveis são feitas localmente, sem enviar nada para um servidor. Procura transformar uma conversa do WhatsApp em PDF?',
    link: 'Conversas para PDF',
  },
  sections: [
    {
      h: 'Como funciona',
      steps: [
        'Baixe o seu extrato em PDF no internet banking do seu banco.',
        'Solte-o na área acima. A análise leva alguns segundos.',
        'Confira a pré-visualização: pode corrigir uma descrição ou um valor diretamente na tabela.',
        'Exporte para Excel (.xlsx) ou CSV.',
      ],
    },
    {
      h: 'O que é detectado',
      bullets: [
        'As linhas de movimentos: uma data (DD/MM ou DD/MM/AAAA) e pelo menos um valor.',
        'As descrições em várias linhas, ligadas ao movimento certo.',
        'As colunas de débito e crédito, conforme os cabeçalhos do extrato, o sinal dos valores ou a sua posição.',
        'Ignorados: cabeçalhos do banco, saldos transportados, totais e avisos legais no rodapé.',
      ],
    },
    {
      h: 'Limites a conhecer',
      p: [
        'O extrato deve ser um PDF com texto selecionável. Um extrato digitalizado ou fotografado não tem texto para ler: seria preciso passá-lo antes por um programa de reconhecimento de texto.',
        'Cada banco tem o seu formato. Leia sempre a pré-visualização e compare os totais exibidos com os do seu extrato antes de usar o arquivo.',
      ],
    },
  ],
  faqs: [
    { q: 'O meu extrato é enviado para um servidor?', a: 'Não. O seu navegador lê o PDF e o arquivo Excel é gerado no seu aparelho. Nada é enviado nem guardado. Pode confirmar desligando a internet depois de carregar a página: a ferramenta continua a funcionar.' },
    { q: 'Que bancos são compatíveis?', a: 'A ferramenta não depende de um banco: lê a posição do texto no PDF e reconhece as linhas que começam por uma data e têm um valor. Os extratos habituais de bancos europeus funcionam. Se um formato der problemas, corrija-o na pré-visualização ou ajuste a tolerância de linha nas definições.' },
    { q: 'O meu extrato é uma imagem digitalizada, funciona?', a: 'Não, apenas PDF que contenham texto (os que baixa do internet banking). Uma digitalização só tem imagens.' },
    { q: 'Débitos e créditos estão na coluna errada, e agora?', a: 'Use o botão de inverter na linha ou edite os valores diretamente na tabela. A pré-visualização indica como as colunas foram determinadas.' },
    { q: 'Quanto custa?', a: 'A análise e a pré-visualização dos 10 primeiros movimentos são grátis. Um extrato com 10 movimentos ou menos exporta-se grátis. Acima disso, a exportação completa é um pagamento único por extrato, sem conta nem assinatura.' },
    { q: 'O meu PDF tem palavra-passe.', a: 'A ferramenta não consegue ler um PDF cifrado. Retire a proteção (abra-o com a palavra-passe e guarde uma cópia sem proteção) e solte-o de novo.' },
  ],

  drop: 'Solte aqui o seu extrato bancário (PDF)',
  dropMobile: 'Escolha o seu extrato bancário (PDF)',
  dropHint: 'O arquivo fica estritamente no seu aparelho: nada é enviado.',
  choose: 'Escolher um PDF',
  privacy: 'O seu extrato nunca sai do seu aparelho: tudo é processado no seu navegador.',
  reading: (d, t) => `A ler a página ${d} de ${t}…`,
  errors: {
    'not-pdf': 'Este arquivo não é um PDF.',
    password: 'Este PDF tem palavra-passe. Retire a proteção e tente de novo.',
    unreadable: 'Não foi possível ler este PDF. Tente baixá-lo de novo no seu banco.',
    'no-text': 'Este PDF não tem texto (extrato digitalizado ou fotografado). Só são aceites PDF com texto selecionável.',
    'no-operations': 'Nenhum movimento encontrado. Um movimento precisa de uma data (DD/MM) e de um valor. Tente aumentar a tolerância de linha nas definições.',
    'too-big': 'Este arquivo é grande demais para este navegador. Tente num computador.',
    generic: 'Ocorreu um erro. Tente de novo.',
  },
  detected: (n) => `${n} movimento${n > 1 ? 's' : ''} detectado${n > 1 ? 's' : ''}`,
  totals: (d, c) => `Débitos ${d} · Créditos ${c}`,
  method: method(
    'Colunas de débito e crédito lidas pelos cabeçalhos do extrato.',
    'Débito e crédito determinados pelo sinal dos valores.',
    'Débito e crédito determinados pela posição dos valores.',
    'Nenhuma coluna nem sinal encontrado: débito e crédito deduzidos das descrições.',
    ''
  ),
  methodWarn: 'Confira bem as colunas antes de exportar.',
  ignoredNote: (n) => `${n} linha${n > 1 ? 's' : ''} de outras tabelas do PDF (detalhes, resumos de tarifas) ${n > 1 ? 'foram ignoradas' : 'foi ignorada'}, para não contar duas vezes os mesmos movimentos.`,
  editHint: 'Clique numa célula para corrigi-la.',
  cols: { date: 'Data', label: 'Descrição', debit: 'Débito', credit: 'Crédito' },
  swap: 'Inverter débito e crédito',
  remove: 'Apagar a linha',
  hidden: (n) => `+ ${n} movimento${n > 1 ? 's' : ''} detectado${n > 1 ? 's' : ''}`,
  hiddenHint: 'Os 10 primeiros são exibidos. Desbloqueie a exportação para obter todos.',
  unlock: (p) => `Desbloquear a exportação completa · ${p}`,
  freeNote: (max) => `Até ${max} movimentos, a exportação é grátis.`,
  exportXlsx: 'Baixar em Excel (.xlsx)',
  exportCsv: 'Baixar em CSV',
  exported: 'Arquivo gerado no seu aparelho.',
  advanced: 'Definições da análise',
  tolerance: 'Tolerância de linha (pixels)',
  toleranceHint: 'Maior distância vertical para dois pedaços de texto contarem como uma linha. Aumente se houver linhas cortadas ao meio. Refazer a análise apaga as suas correções.',
  reanalyze: 'Refazer a análise',
  another: 'Converter outro extrato',
  sheet: 'Extrato',
  fileName: 'extrato-bancario',
};

const it: StatementStrings = {
  slug: 'estratto-conto-pdf-in-excel',
  label: 'Estratto conto PDF in Excel',
  metaTitle: 'Estratto conto PDF in Excel e CSV, senza caricare nulla | ConversaPDF',
  metaDescription: 'Converti un estratto conto PDF in una tabella Excel (.xlsx) o CSV: data, descrizione, addebiti, accrediti. Tutto nel browser, l’estratto non viene mai caricato.',
  h1: 'Estratto conto PDF in Excel e CSV',
  intro: 'Trascina il tuo estratto conto e i movimenti escono in colonne Data, Descrizione, Addebito e Accredito, pronte per Excel. Il file viene letto nel tuo browser e non lascia il dispositivo.',
  bridge: {
    text: 'Stesso principio del nostro convertitore di chat: estrazione e formattazione dei tuoi documenti sensibili avvengono in locale, senza inviare nulla a un server. Cerchi invece di trasformare una chat WhatsApp in PDF?',
    link: 'Chat in PDF',
  },
  sections: [
    {
      h: 'Come funziona',
      steps: [
        'Scarica l’estratto conto in PDF dall’home banking.',
        'Trascinalo nell’area qui sopra. L’analisi richiede pochi secondi.',
        'Controlla l’anteprima: puoi correggere una descrizione o un importo direttamente nella tabella.',
        'Esporta in Excel (.xlsx) o CSV.',
      ],
    },
    {
      h: 'Cosa viene rilevato',
      bullets: [
        'Le righe dei movimenti: una data (GG/MM o GG/MM/AAAA) e almeno un importo.',
        'Le descrizioni su più righe, collegate al movimento giusto.',
        'Le colonne di addebito e accredito, in base alle intestazioni dell’estratto, al segno degli importi o alla loro posizione.',
        'Ignorati: intestazioni della banca, saldi riportati, totali e note legali a piè di pagina.',
      ],
    },
    {
      h: 'Limiti da conoscere',
      p: [
        'L’estratto deve essere un PDF con testo selezionabile. Un estratto scansionato o fotografato non ha testo da leggere: andrebbe prima passato da un programma di riconoscimento del testo.',
        'Ogni banca ha il suo formato. Controlla sempre l’anteprima e confronta i totali mostrati con quelli del tuo estratto prima di usare il file.',
      ],
    },
  ],
  faqs: [
    { q: 'Il mio estratto conto viene inviato a un server?', a: 'No. Il browser legge il PDF e il file Excel viene creato sul tuo dispositivo. Non viene inviato né salvato nulla. Puoi verificarlo scollegandoti da internet dopo il caricamento della pagina: lo strumento continua a funzionare.' },
    { q: 'Quali banche sono supportate?', a: 'Lo strumento non dipende da una banca: legge la posizione del testo nel PDF e riconosce le righe che iniziano con una data e contengono un importo. Gli estratti standard delle banche europee funzionano. Se un formato dà problemi, correggilo nell’anteprima o regola la tolleranza di riga nelle impostazioni.' },
    { q: 'Il mio estratto è un’immagine scansionata, funziona?', a: 'No, solo i PDF che contengono testo (quelli scaricati dall’home banking). Una scansione contiene solo immagini.' },
    { q: 'Addebiti e accrediti sono nella colonna sbagliata, cosa faccio?', a: 'Usa il pulsante di inversione sulla riga oppure modifica gli importi direttamente nella tabella. L’anteprima indica come sono state determinate le colonne.' },
    { q: 'Quanto costa?', a: 'L’analisi e l’anteprima dei primi 10 movimenti sono gratuite. Un estratto con 10 movimenti o meno si esporta gratis. Oltre, l’esportazione completa è un pagamento unico per estratto, senza account né abbonamento.' },
    { q: 'Il mio PDF è protetto da password.', a: 'Lo strumento non può leggere un PDF cifrato. Rimuovi la protezione (aprilo con la password e salva una copia senza protezione) e trascinalo di nuovo.' },
  ],

  drop: 'Trascina qui il tuo estratto conto (PDF)',
  dropMobile: 'Scegli il tuo estratto conto (PDF)',
  dropHint: 'Il file resta rigorosamente sul tuo dispositivo: non viene caricato nulla.',
  choose: 'Scegli un PDF',
  privacy: 'Il tuo estratto conto non lascia mai il tuo dispositivo: tutto viene elaborato nel browser.',
  reading: (d, t) => `Lettura della pagina ${d} di ${t}…`,
  errors: {
    'not-pdf': 'Questo file non è un PDF.',
    password: 'Questo PDF è protetto da password. Rimuovi la protezione e riprova.',
    unreadable: 'Impossibile leggere questo PDF. Prova a scaricarlo di nuovo dalla tua banca.',
    'no-text': 'Questo PDF non contiene testo (estratto scansionato o fotografato). Sono supportati solo i PDF con testo selezionabile.',
    'no-operations': 'Nessun movimento trovato. Un movimento richiede una data (GG/MM) e un importo. Prova ad aumentare la tolleranza di riga nelle impostazioni.',
    'too-big': 'Questo file è troppo grande per questo browser. Prova da un computer.',
    generic: 'Si è verificato un errore. Riprova.',
  },
  detected: (n) => `${n} moviment${n > 1 ? 'i rilevati' : 'o rilevato'}`,
  totals: (d, c) => `Addebiti ${d} · Accrediti ${c}`,
  method: method(
    'Colonne di addebito e accredito lette dalle intestazioni dell’estratto.',
    'Addebito e accredito determinati dal segno degli importi.',
    'Addebito e accredito determinati dalla posizione degli importi.',
    'Nessuna colonna né segno trovato: addebito e accredito dedotti dalle descrizioni.',
    ''
  ),
  methodWarn: 'Controlla bene le colonne prima di esportare.',
  ignoredNote: (n) => `${n} rig${n > 1 ? 'he' : 'a'} di altre tabelle del PDF (dettagli, riepiloghi di spese) ${n > 1 ? 'sono state ignorate' : 'è stata ignorata'}, per non contare due volte gli stessi movimenti.`,
  editHint: 'Fai clic su una cella per correggerla.',
  cols: { date: 'Data', label: 'Descrizione', debit: 'Addebito', credit: 'Accredito' },
  swap: 'Inverti addebito e accredito',
  remove: 'Elimina la riga',
  hidden: (n) => `+ ${n} moviment${n > 1 ? 'i rilevati' : 'o rilevato'}`,
  hiddenHint: 'Vengono mostrati i primi 10. Sblocca l’esportazione per ottenerli tutti.',
  unlock: (p) => `Sblocca l’esportazione completa · ${p}`,
  freeNote: (max) => `Fino a ${max} movimenti l’esportazione è gratuita.`,
  exportXlsx: 'Scarica in Excel (.xlsx)',
  exportCsv: 'Scarica in CSV',
  exported: 'File creato sul tuo dispositivo.',
  advanced: 'Impostazioni dell’analisi',
  tolerance: 'Tolleranza di riga (pixel)',
  toleranceHint: 'Distanza verticale massima perché due pezzi di testo contino come una riga. Aumentala se alcune righe sono spezzate. Rifare l’analisi cancella le tue correzioni.',
  reanalyze: 'Rifai l’analisi',
  another: 'Converti un altro estratto',
  sheet: 'Estratto',
  fileName: 'estratto-conto',
};

const de: StatementStrings = {
  slug: 'kontoauszug-pdf-in-excel',
  label: 'Kontoauszug-PDF in Excel',
  metaTitle: 'Kontoauszug-PDF in Excel und CSV, ohne Upload | ConversaPDF',
  metaDescription: 'Wandle einen Kontoauszug als PDF in eine Excel-Tabelle (.xlsx) oder CSV um: Datum, Buchungstext, Soll, Haben. Alles im Browser, der Auszug wird nie hochgeladen.',
  h1: 'Kontoauszug-PDF in Excel und CSV',
  intro: 'Lade deinen Kontoauszug hoch und die Buchungen erscheinen in den Spalten Datum, Buchungstext, Soll und Haben, bereit für Excel. Die Datei wird in deinem Browser gelesen und verlässt dein Gerät nicht.',
  bridge: {
    text: 'Dasselbe Prinzip wie bei unserem Chat-Konverter: Das Auslesen und Formatieren deiner sensiblen Dokumente passiert lokal, ohne dass etwas an einen Server gesendet wird. Du willst stattdessen einen WhatsApp-Chat in ein PDF umwandeln?',
    link: 'Chats in PDF',
  },
  sections: [
    {
      h: 'So funktioniert’s',
      steps: [
        'Lade deinen Kontoauszug als PDF im Online-Banking deiner Bank herunter.',
        'Ziehe ihn in das Feld oben. Die Analyse dauert wenige Sekunden.',
        'Prüfe die Vorschau: Du kannst einen Buchungstext oder Betrag direkt in der Tabelle korrigieren.',
        'Exportiere nach Excel (.xlsx) oder CSV.',
      ],
    },
    {
      h: 'Was erkannt wird',
      bullets: [
        'Buchungszeilen: ein Datum (TT.MM. oder TT.MM.JJJJ) und mindestens ein Betrag.',
        'Buchungstexte über mehrere Zeilen, der richtigen Buchung zugeordnet.',
        'Soll- und Haben-Spalten, anhand der Spaltenüberschriften, des Vorzeichens der Beträge oder ihrer Position.',
        'Ignoriert werden: Kopfzeilen der Bank, Übertragssalden, Summen und rechtliche Hinweise im Fußbereich.',
      ],
    },
    {
      h: 'Grenzen',
      p: [
        'Der Kontoauszug muss ein PDF mit markierbarem Text sein. Ein gescannter oder fotografierter Auszug enthält keinen Text: Er müsste zuerst durch eine Texterkennung laufen.',
        'Jede Bank hat ihr eigenes Layout. Prüfe immer die Vorschau und vergleiche die angezeigten Summen mit denen deines Auszugs, bevor du die Datei verwendest.',
      ],
    },
  ],
  faqs: [
    { q: 'Wird mein Kontoauszug an einen Server gesendet?', a: 'Nein. Dein Browser liest das PDF und die Excel-Datei wird auf deinem Gerät erstellt. Nichts wird gesendet oder gespeichert. Du kannst es prüfen, indem du nach dem Laden der Seite offline gehst: Das Tool funktioniert weiter.' },
    { q: 'Welche Banken werden unterstützt?', a: 'Das Tool hängt nicht von einer Bank ab: Es liest die Position des Textes im PDF und erkennt Zeilen, die mit einem Datum beginnen und einen Betrag enthalten. Übliche Kontoauszüge europäischer Banken funktionieren. Macht ein Layout Probleme, korrigiere es in der Vorschau oder passe die Zeilentoleranz in den Einstellungen an.' },
    { q: 'Mein Auszug ist ein gescanntes Bild. Geht das?', a: 'Nein, nur PDFs mit Text (die du aus dem Online-Banking herunterlädst). Ein Scan enthält nur Bilder.' },
    { q: 'Soll und Haben stehen in der falschen Spalte. Was tun?', a: 'Nutze die Tauschen-Schaltfläche in der Zeile oder bearbeite die Beträge direkt in der Tabelle. Die Vorschau zeigt, wie die Spalten bestimmt wurden.' },
    { q: 'Was kostet das?', a: 'Die Analyse und die Vorschau der ersten 10 Buchungen sind kostenlos. Ein Auszug mit 10 Buchungen oder weniger lässt sich kostenlos exportieren. Darüber hinaus ist der vollständige Export eine Einmalzahlung pro Auszug, ohne Konto und ohne Abo.' },
    { q: 'Mein PDF ist passwortgeschützt.', a: 'Das Tool kann kein verschlüsseltes PDF lesen. Entferne den Schutz (mit dem Passwort öffnen und eine Kopie ohne Schutz speichern) und lade es erneut hoch.' },
  ],

  drop: 'Kontoauszug (PDF) hier ablegen',
  dropMobile: 'Kontoauszug (PDF) auswählen',
  dropHint: 'Die Datei bleibt ausschließlich auf deinem Gerät: Es wird nichts hochgeladen.',
  choose: 'PDF auswählen',
  privacy: 'Dein Kontoauszug verlässt nie dein Gerät: Alles wird in deinem Browser verarbeitet.',
  reading: (d, t) => `Lese Seite ${d} von ${t}…`,
  errors: {
    'not-pdf': 'Diese Datei ist kein PDF.',
    password: 'Dieses PDF ist passwortgeschützt. Entferne den Schutz und versuche es erneut.',
    unreadable: 'Dieses PDF kann nicht gelesen werden. Lade es noch einmal bei deiner Bank herunter.',
    'no-text': 'Dieses PDF enthält keinen Text (gescannter oder fotografierter Auszug). Nur PDFs mit markierbarem Text werden unterstützt.',
    'no-operations': 'Keine Buchungen gefunden. Eine Buchung braucht ein Datum (TT.MM.) und einen Betrag. Erhöhe die Zeilentoleranz in den Einstellungen.',
    'too-big': 'Diese Datei ist für diesen Browser zu groß. Versuche es an einem Computer.',
    generic: 'Ein Fehler ist aufgetreten. Bitte versuche es erneut.',
  },
  detected: (n) => `${n} Buchung${n > 1 ? 'en' : ''} erkannt`,
  totals: (d, c) => `Soll ${d} · Haben ${c}`,
  method: method(
    'Soll- und Haben-Spalten anhand der Überschriften des Auszugs gelesen.',
    'Soll und Haben anhand des Vorzeichens der Beträge bestimmt.',
    'Soll und Haben anhand der Position der Beträge bestimmt.',
    'Keine Spalte und kein Vorzeichen gefunden: Soll und Haben aus den Buchungstexten geschätzt.',
    ''
  ),
  methodWarn: 'Prüfe die Spalten vor dem Export genau.',
  ignoredNote: (n) => `${n} Zeile${n > 1 ? 'n' : ''} aus anderen Tabellen des PDFs (Details, Gebührenübersichten) ${n > 1 ? 'wurden' : 'wurde'} ausgelassen, damit Buchungen nicht doppelt gezählt werden.`,
  editHint: 'Klicke auf eine Zelle, um sie zu korrigieren.',
  cols: { date: 'Datum', label: 'Buchungstext', debit: 'Soll', credit: 'Haben' },
  swap: 'Soll und Haben tauschen',
  remove: 'Zeile löschen',
  hidden: (n) => `+ ${n} Buchung${n > 1 ? 'en' : ''} erkannt`,
  hiddenHint: 'Die ersten 10 werden angezeigt. Schalte den Export frei, um alle zu erhalten.',
  unlock: (p) => `Vollständigen Export freischalten · ${p}`,
  freeNote: (max) => `Bis zu ${max} Buchungen ist der Export kostenlos.`,
  exportXlsx: 'Als Excel (.xlsx) herunterladen',
  exportCsv: 'Als CSV herunterladen',
  exported: 'Datei auf deinem Gerät erstellt.',
  advanced: 'Analyse-Einstellungen',
  tolerance: 'Zeilentoleranz (Pixel)',
  toleranceHint: 'Größter vertikaler Abstand, damit zwei Textstücke als eine Zeile gelten. Erhöhe ihn, wenn Zeilen zweigeteilt werden. Eine neue Analyse verwirft deine Korrekturen.',
  reanalyze: 'Analyse neu starten',
  another: 'Weiteren Auszug umwandeln',
  sheet: 'Kontoauszug',
  fileName: 'kontoauszug',
};

const all: Record<Locale, StatementStrings> = { es, pt, it, fr, de, en };
export const statementStrings = (l: Locale) => all[l];

const nav: Record<Locale, ToolsNav> = {
  fr: { title: 'Outils locaux', chat: 'Conversations vers PDF', statement: 'Relevés bancaires vers Excel' },
  en: { title: 'Local tools', chat: 'Chats to PDF', statement: 'Bank statements to Excel' },
  es: { title: 'Herramientas locales', chat: 'Chats a PDF', statement: 'Extractos bancarios a Excel' },
  pt: { title: 'Ferramentas locais', chat: 'Conversas para PDF', statement: 'Extratos bancários para Excel' },
  it: { title: 'Strumenti locali', chat: 'Chat in PDF', statement: 'Estratti conto in Excel' },
  de: { title: 'Lokale Tools', chat: 'Chats in PDF', statement: 'Kontoauszüge in Excel' },
};
export const toolsNav = (l: Locale) => nav[l];
