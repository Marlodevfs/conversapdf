import type { Locale } from '@/config/site';

export interface Faq {
  q: string;
  a: string;
}

export interface UiStrings {
  langName: string;
  meta: { title: string; description: string };
  nav: { how: string; pricing: string; faq: string; convert: string; convertShort: string; toPdf: string };
  hero: { kicker: string; title: string; subtitle: string; privacy: string; also: [string, string, string] };
  tool: {
    drop: string;
    /** Same, on phones (nothing to drag there). */
    dropMobile: string;
    dropHint: string;
    choose: string;
    /** Link under the drop zone to the export steps, for visitors with no export yet. */
    noExport: string;
    loading: string;
    errors: Record<'no-chat-file' | 'bad-zip' | 'empty' | 'not-whatsapp' | 'not-text' | 'snap-no-json' | 'snap-empty' | 'generic' | 'payment' | 'too-big', string>;
    summary: string;
    participants: string;
    messages: string;
    photos: string;
    period: string;
    me: string;
    meNone: string;
    from: string;
    to: string;
    preview: string;
    previewing: string;
    choosePlan: string;
    buy: string;
    generating: string;
    preparingPhotos: (done: number, total: number) => string;
    downloaded: string;
    downloadAgain: string;
    another: string;
    paidReload: string;
    threadsTitle: string;
    threadsHint: (n: number) => string;
    threadsSearch: string;
    threadsCount: (n: number) => string;
    threadsCancel: string;
  };
  plans: Record<'text' | 'photos' | 'proof', { name: string; desc: string; features: string[] }>;
  oneTime: string;
  howTitle: string;
  howIntro: string;
  iphone: { title: string; steps: string[] };
  android: { title: string; steps: string[] };
  howTip: string;
  usesTitle: string;
  uses: { title: string; text: string }[];
  pricingTitle: string;
  pricingIntro: string;
  privacySection: { title: string; points: { title: string; text: string }[] };
  faqTitle: string;
  faqs: Faq[];
  footer: { legal: string; privacy: string; terms: string; refund: string; notAffiliated: string; twemoji: string; languages: string };
}

const es: UiStrings = {
  langName: 'Español',
  meta: {
    title: 'Convertir chat de WhatsApp a PDF | ConversaPDF',
    description:
      'Convierte un chat de WhatsApp exportado en un PDF claro con fotos, fechas y horas. Para un abogado, una prueba o un recuerdo. Todo en tu navegador.',
  },
  nav: { how: 'Cómo funciona', pricing: 'Precios', faq: 'Preguntas', convert: 'Convertir a PDF', convertShort: 'Convertir', toPdf: '¿Prefieres el PDF de la conversación?' },
  hero: {
    also: ['También funciona con ', ' y ', '.'],
    kicker: 'Chat de WhatsApp → PDF',
    title: 'Tu chat de WhatsApp en PDF, listo para enseñarlo',
    subtitle:
      'Nombres, fechas, horas y fotos en su sitio, sin subir nada a internet. Para un abogado, un juicio, un propietario o simplemente para guardarla.',
    privacy: 'Tu conversación nunca sale de tu dispositivo: todo se procesa en tu navegador.',
  },
  tool: {
    drop: 'Suelta aquí la exportación de tu chat',
    dropMobile: 'Elige la exportación de tu chat',
    dropHint: 'El .zip de WhatsApp, el .txt de LINE, el .txt o .csv de KakaoTalk, la exportación de Instagram, Messenger o Snapchat (JSON), o capturas de pantalla',
    choose: 'Elegir archivo',
    noExport: '¿Aún no tienes el archivo? Cómo exportar el chat',
    loading: 'Leyendo la conversación…',
    errors: {
      'no-chat-file': 'No encontramos el chat dentro del .zip. Exporta de nuevo la conversación desde WhatsApp.',
      'bad-zip': 'No se puede abrir este .zip. Prueba a exportar de nuevo la conversación.',
      'snap-no-json': 'Esta exportación de Snapchat no incluye el chat en JSON. Pide tus datos otra vez en Ajustes › Mis datos, con el historial de chats y los archivos JSON activados.',
      'snap-empty': 'Esta exportación de Snapchat no contiene ningún mensaje guardado. Snapchat solo exporta los mensajes guardados en el chat.',
      empty: 'El archivo está vacío.',
      'not-whatsapp': 'Este archivo no parece una exportación de WhatsApp, LINE, KakaoTalk, Instagram, Messenger o Snapchat. Consulta nuestras guías para exportar bien la conversación.',
      'not-text': 'Es una foto, un PDF u otro documento, no una exportación del chat. Exporta la conversación como texto desde la app (WhatsApp: «Exportar chat»; LINE: «Enviar historial de chat» → «Enviar como texto») y elige ese archivo .txt o .zip.',
      generic: 'Algo ha fallado. Inténtalo de nuevo.',
      payment: 'El pago aún no está confirmado. Espera un minuto y vuelve a pulsar el botón: no se te cobrará dos veces. Si sigue fallando, escríbenos.',
      'too-big': 'El archivo es demasiado grande para este navegador. Prueba en un ordenador o exporta el chat sin archivos multimedia.',
    },
    summary: 'Conversación lista',
    participants: 'Participantes',
    messages: 'Mensajes',
    photos: 'Fotos',
    period: 'Periodo',
    me: '¿Quién eres tú? (tus mensajes irán a la derecha)',
    meNone: 'Nadie / prefiero no indicarlo',
    from: 'Desde',
    to: 'Hasta',
    preview: 'Ver vista previa gratis',
    previewing: 'Preparando la vista previa…',
    choosePlan: 'Elige tu PDF',
    buy: 'Descargar',
    generating: 'Creando tu PDF…',
    preparingPhotos: (d, t) => `Preparando fotos (${d}/${t})…`,
    downloaded: '¡Tu PDF está listo! La descarga ha empezado.',
    downloadAgain: 'Descargar otra vez',
    another: 'Convertir otra conversación',
    paidReload: 'Pago recibido. Vuelve a seleccionar tu conversación para descargar tu PDF.',
    threadsTitle: '¿Qué conversación quieres convertir?',
    threadsHint: (n) => `Tu exportación contiene ${n} conversaciones. Elige una.`,
    threadsSearch: 'Buscar un nombre',
    threadsCount: (n) => (n === 1 ? '1 mensaje' : `${n.toLocaleString('es')} mensajes`),
    threadsCancel: 'Cancelar',
  },
  plans: {
    text: { name: 'Texto', desc: 'Toda la conversación, ordenada y paginada.', features: ['Nombres, fechas y horas', 'Números de página', 'Adjuntos indicados por su nombre'] },
    photos: { name: 'Con fotos', desc: 'Las fotos aparecen en su sitio dentro del chat.', features: ['Todo lo de «Texto»', 'Fotos dentro de la conversación', 'Ideal para guardar recuerdos', 'Gratis hasta 100 mensajes'] },
    proof: { name: 'Prueba', desc: 'Para un abogado o un juicio: portada, mensajes numerados y una huella que demuestra que el archivo no fue modificado.', features: ['Todo lo de «Con fotos»', 'Portada con participantes y periodo', 'Huella SHA-256 del archivo original', 'Horas con segundos', 'Mensajes numerados, fáciles de citar'] },
  },
  oneTime: 'pago único por conversación',
  howTitle: 'Cómo exportar tu chat de WhatsApp',
  howIntro: 'WhatsApp permite exportar cualquier conversación. Elige «Adjuntar archivos» si quieres las fotos en el PDF.',
  iphone: {
    title: 'En iPhone',
    steps: ['Abre la conversación en WhatsApp.', 'Toca el nombre del contacto o del grupo arriba.', 'Baja y toca «Exportar chat».', 'Elige «Adjuntar archivos» o «Sin archivos».', 'Guarda el archivo en «Archivos» o envíatelo por correo.'],
  },
  android: {
    title: 'En Android',
    steps: ['Abre la conversación en WhatsApp.', 'Toca los tres puntos ⋮ arriba a la derecha.', 'Toca «Más» y luego «Exportar chat».', 'Elige «Incluir archivos» o «Sin archivos».', 'Guarda el archivo o envíatelo por correo.'],
  },
  howTip: 'Después, suelta el archivo .zip o .txt en ConversaPDF, desde el móvil o el ordenador.',
  usesTitle: 'Para qué sirve',
  uses: [
    { title: 'Juicios y abogados', text: 'Un PDF ordenado, paginado y con la huella del archivo original, mucho más claro que una pila de capturas de pantalla.' },
    { title: 'Alquiler, seguros y reclamaciones', text: 'Demuestra lo que se acordó con un propietario, una empresa o una aseguradora, con fechas y horas.' },
    { title: 'Recuerdos', text: 'Guarda las conversaciones con alguien importante, con sus fotos, para leerlas o imprimirlas.' },
  ],
  pricingTitle: 'Precios sencillos',
  pricingIntro: `El PDF de texto es gratis, sea cual sea la longitud del chat. Un solo pago añade las fotos y la versión Prueba, sin suscripción ni cuenta.`,
  privacySection: {
    title: 'Privacidad y seguridad',
    points: [
      { title: 'Procesado en tu dispositivo', text: 'El archivo se lee y el PDF se crea en tu navegador. Tu chat nunca se envía a nuestros servidores.' },
      { title: 'Sin cuenta, nada guardado', text: "No hace falta registrarse. No guardamos tus mensajes ni tus fotos." },
      { title: 'Pago seguro', text: 'El pago lo gestiona Polar, nuestro revendedor autorizado. Nunca vemos los datos de tu tarjeta.' },
    ],
  },
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { q: '¿Es gratis?', a: `Sí: el PDF de texto es gratis, sin límite de mensajes y sin cuenta. El PDF con fotos y la versión Prueba cuestan 4,99 € (pago único por los dos). Hasta 100 mensajes, las fotos también son gratis.` },
    { q: 'Solo tengo capturas de pantalla (SMS, iMessage, Telegram…), ¿funciona?', a: 'Sí. Elige tus capturas y ConversaPDF las junta en un PDF ordenado y paginado, gratis hasta 2 capturas. Funciona con cualquier app.' },
    { q: '¿Funciona con Instagram o Messenger?', a: 'Sí. Descarga tus mensajes de Instagram o Facebook en formato JSON y suelta el archivo: eliges la conversación y obtienes el mismo PDF. Nuestras guías explican cómo exportarlos.' },
    { q: '¿Mi conversación se sube a un servidor?', a: 'No. El archivo se lee y el PDF se crea directamente en tu navegador. Tu conversación y tus fotos nunca salen de tu dispositivo.' },
    { q: '¿Cómo exporto un chat de WhatsApp en iPhone o Android?', a: 'En iPhone: abre el chat, toca el nombre del contacto y luego «Exportar chat». En Android: ⋮ > Más > «Exportar chat». Elige incluir archivos para conservar las fotos y suelta el archivo aquí.' },
    { q: '¿Las fotos aparecen en el PDF?', a: 'Sí, con las versiones «Con fotos» y «Prueba», siempre que hayas exportado el chat con archivos. Cada foto aparece en su sitio dentro de la conversación.' },
    { q: '¿La otra persona se entera de que exporto el chat?', a: 'No. Exportar un chat desde WhatsApp no envía ninguna notificación a los demás participantes.' },
    { q: '¿Sirve como prueba en un juicio?', a: 'Un PDF claro y completo es mucho más útil que unas capturas, y la versión «Prueba» incluye la huella SHA-256 del archivo original para comprobar que un archivo es el mismo con el que se creó el PDF. Pero decidir si una prueba se admite corresponde al juez: consulta siempre a tu abogado.' },
    { q: '¿Funciona con chats de grupo?', a: 'Sí. Cada participante aparece con su nombre y un color distinto.' },
    { q: '¿Y los audios y vídeos?', a: 'Un PDF no puede reproducir audio ni vídeo: aparecen indicados en su sitio con el nombre del archivo.' },
    { q: '¿Funciona desde el móvil?', a: 'Sí, en iPhone y Android. Para chats muy largos con muchas fotos, un ordenador irá más rápido.' },
    { q: 'Mi archivo no se reconoce, ¿qué hago?', a: 'Asegúrate de usar la opción «Exportar chat» de WhatsApp y de enviar el archivo .zip o .txt sin modificarlo. Si sigue sin funcionar, escríbenos.' },
    { q: "¿Puedo recuperar mi PDF después de comprarlo?", a: "Tu compra queda guardada en este navegador, para este archivo concreto. Puedes volver a crear el PDF todas las veces que quieras, con otras fechas u opciones. La compra no pasa a otro dispositivo o navegador, y se pierde si borras los datos del navegador o vuelves a exportar el chat. Guarda tu PDF y el archivo original. ¿Algún problema? Escríbenos." },
    { q: '¿Puedo pedir un reembolso?', a: `Sí, en un plazo de 14 días y sea cual sea el motivo: escríbenos y te devolvemos el dinero.` },
  ],
  footer: {
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    terms: 'Condiciones',
    refund: 'Reembolsos',
    notAffiliated: 'ConversaPDF no está afiliado a WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger ni Meta. Son marcas de sus respectivos titulares.',
    twemoji: 'Emojis: Twemoji (CC-BY 4.0).',
    languages: 'Idiomas',
  },
};

const pt: UiStrings = {
  langName: 'Português (Brasil)',
  meta: {
    title: 'Converter conversa do WhatsApp em PDF | ConversaPDF',
    description:
      'Converta uma conversa exportada do WhatsApp em um PDF claro com fotos, datas e horários. Para advogado, prova ou lembrança. Tudo no seu navegador.',
  },
  nav: { how: 'Como funciona', pricing: 'Preços', faq: 'Dúvidas', convert: 'Converter em PDF', convertShort: 'Converter', toPdf: 'Prefere o PDF da conversa?' },
  hero: {
    also: ['Também funciona com ', ' e ', '.'],
    kicker: 'Conversa do WhatsApp → PDF',
    title: 'Sua conversa do WhatsApp em PDF, pronta para mostrar',
    subtitle:
      'Nomes, datas, horários e fotos no lugar certo, sem enviar nada para a internet. Para um advogado, um processo, um proprietário ou simplesmente para guardar.',
    privacy: 'Sua conversa nunca sai do seu aparelho: tudo é processado no seu navegador.',
  },
  tool: {
    drop: 'Solte aqui a exportação da sua conversa',
    dropMobile: 'Escolha a exportação da sua conversa',
    dropHint: 'O .zip do WhatsApp, o .txt do LINE, o .txt ou .csv do KakaoTalk, a exportação do Instagram, Messenger ou Snapchat (JSON), ou prints de tela',
    choose: 'Escolher arquivo',
    noExport: 'Ainda não tem o arquivo? Como exportar a conversa',
    loading: 'Lendo a conversa…',
    errors: {
      'no-chat-file': 'Não encontramos a conversa dentro do .zip. Exporte a conversa novamente pelo WhatsApp.',
      'bad-zip': 'Não foi possível abrir este .zip. Tente exportar a conversa novamente.',
      'snap-no-json': 'Esta exportação do Snapchat não inclui a conversa em JSON. Peça seus dados de novo em Configurações › Meus dados, com o histórico de chats e os arquivos JSON ativados.',
      'snap-empty': 'Esta exportação do Snapchat não tem nenhuma mensagem salva. O Snapchat só exporta as mensagens salvas no chat.',
      empty: 'O arquivo está vazio.',
      'not-whatsapp': 'Este arquivo não parece uma exportação do WhatsApp, LINE, KakaoTalk, Instagram, Messenger ou Snapchat. Veja nossos guias para exportar a conversa.',
      'not-text': 'Isto é uma foto, um PDF ou outro documento, não uma exportação da conversa. Exporte a conversa como texto pelo app (WhatsApp: "Exportar conversa"; LINE: "Enviar histórico de conversa" → "Enviar como texto") e escolha esse arquivo .txt ou .zip.',
      generic: 'Algo deu errado. Tente novamente.',
      payment: 'O pagamento ainda não foi confirmado. Aguarde um minuto e clique no botão de novo: você não será cobrado duas vezes. Se continuar, fale conosco.',
      'too-big': 'O arquivo é grande demais para este navegador. Tente em um computador ou exporte a conversa sem mídia.',
    },
    summary: 'Conversa pronta',
    participants: 'Participantes',
    messages: 'Mensagens',
    photos: 'Fotos',
    period: 'Período',
    me: 'Quem é você? (suas mensagens ficarão à direita)',
    meNone: 'Ninguém / prefiro não dizer',
    from: 'De',
    to: 'Até',
    preview: 'Ver prévia grátis',
    previewing: 'Preparando a prévia…',
    choosePlan: 'Escolha seu PDF',
    buy: 'Baixar',
    generating: 'Criando seu PDF…',
    preparingPhotos: (d, t) => `Preparando fotos (${d}/${t})…`,
    downloaded: 'Seu PDF está pronto! O download começou.',
    downloadAgain: 'Baixar novamente',
    another: 'Converter outra conversa',
    paidReload: 'Pagamento recebido. Selecione sua conversa de novo para baixar o PDF.',
    threadsTitle: 'Qual conversa você quer converter?',
    threadsHint: (n) => `Sua exportação contém ${n} conversas. Escolha uma.`,
    threadsSearch: 'Buscar um nome',
    threadsCount: (n) => (n === 1 ? '1 mensagem' : `${n.toLocaleString('pt-BR')} mensagens`),
    threadsCancel: 'Cancelar',
  },
  plans: {
    text: { name: 'Texto', desc: 'A conversa inteira, organizada e paginada.', features: ['Nomes, datas e horas', 'Números de página', 'Anexos indicados pelo nome'] },
    photos: { name: 'Com fotos', desc: 'As fotos aparecem no lugar certo dentro da conversa.', features: ['Tudo do plano “Texto”', 'Fotos dentro da conversa', 'Ideal para guardar lembranças', 'Grátis até 100 mensagens'] },
    proof: { name: 'Prova', desc: 'Para um advogado ou um processo: capa, mensagens numeradas e uma impressão digital que prova que o arquivo não foi alterado.', features: ['Tudo do plano “Com fotos”', 'Capa com participantes e período', 'Impressão digital SHA-256 do arquivo original', 'Horários com segundos', 'Mensagens numeradas, fáceis de citar'] },
  },
  oneTime: 'pagamento único por conversa',
  howTitle: 'Como exportar sua conversa do WhatsApp',
  howIntro: 'O WhatsApp permite exportar qualquer conversa. Escolha “Anexar mídia” se quiser as fotos no PDF.',
  iphone: {
    title: 'No iPhone',
    steps: ['Abra a conversa no WhatsApp.', 'Toque no nome do contato ou do grupo no topo.', 'Desça e toque em “Exportar conversa”.', 'Escolha “Anexar mídia” ou “Sem mídia”.', 'Salve o arquivo em “Arquivos” ou envie para o seu e-mail.'],
  },
  android: {
    title: 'No Android',
    steps: ['Abra a conversa no WhatsApp.', 'Toque nos três pontos ⋮ no canto superior direito.', 'Toque em “Mais” e depois em “Exportar conversa”.', 'Escolha “Incluir arquivos de mídia” ou “Sem arquivos de mídia”.', 'Salve o arquivo ou envie para o seu e-mail.'],
  },
  howTip: 'Depois, solte o arquivo .zip ou .txt no ConversaPDF, pelo celular ou pelo computador.',
  usesTitle: 'Para que serve',
  uses: [
    { title: 'Processos e advogados', text: 'Um PDF organizado, paginado e com a impressão digital do arquivo original, muito mais claro que uma pilha de capturas de tela.' },
    { title: 'Aluguel, seguros e reclamações', text: 'Mostre o que foi combinado com um proprietário, uma empresa ou uma seguradora, com datas e horas.' },
    { title: 'Lembranças', text: 'Guarde as conversas com alguém importante, com as fotos, para ler ou imprimir.' },
  ],
  pricingTitle: 'Preços simples',
  pricingIntro: `O PDF de texto é grátis, seja qual for o tamanho da conversa. Um único pagamento inclui as fotos e a versão Prova, sem assinatura e sem conta.`,
  privacySection: {
    title: 'Privacidade e segurança',
    points: [
      { title: 'Processado no seu aparelho', text: 'O arquivo é lido e o PDF é criado no seu navegador. Sua conversa nunca é enviada para os nossos servidores.' },
      { title: 'Sem conta, nada armazenado', text: "Sem cadastro. Não guardamos suas mensagens nem suas fotos." },
      { title: 'Pagamento seguro', text: 'O pagamento é feito pela Polar, nossa revendedora autorizada. Nunca vemos os dados do seu cartão.' },
    ],
  },
  faqTitle: 'Perguntas frequentes',
  faqs: [
    { q: 'É grátis?', a: `Sim: o PDF de texto é grátis, sem limite de mensagens e sem conta. O PDF com fotos e a versão Prova custam 4,99 € (pagamento único pelos dois). Até 100 mensagens, as fotos também são grátis.` },
    { q: 'Só tenho prints (SMS, iMessage, Telegram…), funciona?', a: 'Sim. Escolha seus prints e o ConversaPDF junta tudo num PDF organizado e paginado, grátis até 2 prints. Funciona com qualquer app.' },
    { q: 'Funciona com Instagram ou Messenger?', a: 'Sim. Baixe suas mensagens do Instagram ou do Facebook em formato JSON e solte o arquivo: você escolhe a conversa e recebe o mesmo PDF. Nossos guias explicam como exportar.' },
    { q: 'Minha conversa é enviada para um servidor?', a: 'Não. O arquivo é lido e o PDF é criado diretamente no seu navegador. Sua conversa e suas fotos nunca saem do seu aparelho.' },
    { q: 'Como exporto uma conversa do WhatsApp no iPhone ou Android?', a: 'No iPhone: abra a conversa, toque no nome do contato e depois em «Exportar conversa». No Android: ⋮ > Mais > «Exportar conversa». Escolha incluir mídia para manter as fotos e solte o arquivo aqui.' },
    { q: 'As fotos aparecem no PDF?', a: 'Sim, nas versões «Com fotos» e «Prova», desde que a conversa tenha sido exportada com mídia. Cada foto aparece no lugar certo da conversa.' },
    { q: 'A outra pessoa fica sabendo que exportei a conversa?', a: 'Não. Exportar uma conversa no WhatsApp não envia nenhuma notificação aos outros participantes.' },
    { q: 'Serve como prova em um processo?', a: 'Um PDF claro e completo é muito mais útil do que capturas de tela, e a versão “Prova” inclui a impressão digital SHA-256 do arquivo original para verificar que um arquivo é o mesmo que gerou o PDF. Mas quem decide se uma prova é aceita é o juiz: consulte sempre o seu advogado.' },
    { q: 'Funciona com conversas em grupo?', a: 'Sim. Cada participante aparece com o seu nome e uma cor diferente.' },
    { q: 'E os áudios e vídeos?', a: 'Um PDF não reproduz áudio nem vídeo: eles aparecem indicados no lugar certo com o nome do arquivo.' },
    { q: 'Funciona pelo celular?', a: 'Sim, no iPhone e no Android. Para conversas muito longas com muitas fotos, um computador será mais rápido.' },
    { q: 'Meu arquivo não é reconhecido, o que faço?', a: 'Use a opção “Exportar conversa” do WhatsApp e envie o arquivo .zip ou .txt sem modificá-lo. Se ainda não funcionar, fale conosco.' },
    { q: "Posso recuperar meu PDF depois da compra?", a: "Sua compra fica salva neste navegador, para este arquivo específico. Você pode refazer o PDF quantas vezes quiser, com outras datas ou opções. A compra não vai para outro aparelho ou navegador e se perde se você apagar os dados do navegador ou exportar a conversa de novo. Guarde o PDF e o arquivo original. Algum problema? Escreva para nós." },
    { q: 'Posso pedir reembolso?', a: `Sim, em até 14 dias e seja qual for o motivo: escreva para nós e devolvemos o seu dinheiro.` },
  ],
  footer: {
    legal: 'Aviso legal',
    privacy: 'Privacidade',
    terms: 'Termos',
    refund: 'Reembolsos',
    notAffiliated: 'O ConversaPDF não é afiliado ao WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger nem à Meta. São marcas dos seus respectivos titulares.',
    twemoji: 'Emojis: Twemoji (CC-BY 4.0).',
    languages: 'Idiomas',
  },
};

const it: UiStrings = {
  langName: 'Italiano',
  meta: {
    title: 'Convertire una chat WhatsApp in PDF | ConversaPDF',
    description:
      'Converti una chat WhatsApp esportata in un PDF chiaro con foto, date e orari. Per un avvocato, una prova o un ricordo. Tutto nel tuo browser.',
  },
  nav: { how: 'Come funziona', pricing: 'Prezzi', faq: 'Domande', convert: 'Converti in PDF', convertShort: 'Converti', toPdf: 'Preferisci il PDF della chat?' },
  hero: {
    also: ['Funziona anche con ', ' e ', '.'],
    kicker: 'Chat WhatsApp → PDF',
    title: 'La tua chat WhatsApp in PDF, pronta da mostrare',
    subtitle:
      'Nomi, date, orari e foto al posto giusto, senza caricare nulla online. Per un avvocato, una causa, un proprietario o semplicemente per conservarla.',
    privacy: 'La tua chat non lascia mai il tuo dispositivo: tutto viene elaborato nel browser.',
  },
  tool: {
    drop: 'Trascina qui l’esportazione della chat',
    dropMobile: 'Scegli l’esportazione della chat',
    dropHint: 'Lo .zip di WhatsApp, il .txt di LINE, il .txt o .csv di KakaoTalk, l’esportazione di Instagram, Messenger o Snapchat (JSON), oppure degli screenshot',
    choose: 'Scegli file',
    noExport: 'Non hai ancora il file? Come esportare la chat',
    loading: 'Lettura della chat…',
    errors: {
      'no-chat-file': 'Non troviamo la chat dentro lo .zip. Esporta di nuovo la chat da WhatsApp.',
      'bad-zip': 'Impossibile aprire questo .zip. Prova a esportare di nuovo la chat.',
      'snap-no-json': 'Questa esportazione di Snapchat non include la chat in JSON. Richiedi di nuovo i tuoi dati in Impostazioni › I miei dati, attivando la cronologia chat e i file JSON.',
      'snap-empty': 'Questa esportazione di Snapchat non contiene messaggi salvati. Snapchat esporta solo i messaggi salvati nella chat.',
      empty: 'Il file è vuoto.',
      'not-whatsapp': 'Questo file non sembra un’esportazione di WhatsApp, LINE, KakaoTalk, Instagram, Messenger o Snapchat. Consulta le nostre guide per esportare la chat.',
      'not-text': 'Questa è una foto, un PDF o un altro documento, non un’esportazione della chat. Esporta la chat come testo dall’app (WhatsApp: «Esporta chat»; LINE: «Invia cronologia chat» → «Invia come testo») e scegli quel file .txt o .zip.',
      generic: 'Qualcosa è andato storto. Riprova.',
      payment: 'Il pagamento non è ancora confermato. Attendi un minuto e premi di nuovo il pulsante: non ti verrà addebitato due volte. Se continua, scrivici.',
      'too-big': 'Il file è troppo grande per questo browser. Prova da un computer o esporta la chat senza media.',
    },
    summary: 'Chat pronta',
    participants: 'Partecipanti',
    messages: 'Messaggi',
    photos: 'Foto',
    period: 'Periodo',
    me: 'Chi sei tu? (i tuoi messaggi andranno a destra)',
    meNone: 'Nessuno / preferisco non dirlo',
    from: 'Dal',
    to: 'Al',
    preview: 'Vedi anteprima gratis',
    previewing: 'Preparazione dell’anteprima…',
    choosePlan: 'Scegli il tuo PDF',
    buy: 'Scarica',
    generating: 'Creazione del PDF…',
    preparingPhotos: (d, t) => `Preparazione foto (${d}/${t})…`,
    downloaded: 'Il tuo PDF è pronto! Il download è iniziato.',
    downloadAgain: 'Scarica di nuovo',
    another: 'Converti un’altra chat',
    paidReload: 'Pagamento ricevuto. Seleziona di nuovo la tua chat per scaricare il PDF.',
    threadsTitle: 'Quale chat vuoi convertire?',
    threadsHint: (n) => `La tua esportazione contiene ${n} chat. Scegline una.`,
    threadsSearch: 'Cerca un nome',
    threadsCount: (n) => (n === 1 ? '1 messaggio' : `${n.toLocaleString('it')} messaggi`),
    threadsCancel: 'Annulla',
  },
  plans: {
    text: { name: 'Testo', desc: 'Tutta la chat, ordinata e impaginata.', features: ['Nomi, date e orari', 'Numeri di pagina', 'Allegati indicati per nome'] },
    photos: { name: 'Con foto', desc: 'Le foto compaiono al loro posto nella chat.', features: ['Tutto di «Testo»', 'Foto dentro la chat', 'Ideale per conservare i ricordi', 'Gratis fino a 100 messaggi'] },
    proof: { name: 'Prova', desc: 'Per un avvocato o una causa: copertina, messaggi numerati e un’impronta che dimostra che il file non è stato modificato.', features: ['Tutto di «Con foto»', 'Copertina con partecipanti e periodo', 'Impronta SHA-256 del file originale', 'Orari con i secondi', 'Messaggi numerati, facili da citare'] },
  },
  oneTime: 'pagamento unico per chat',
  howTitle: 'Come esportare la tua chat WhatsApp',
  howIntro: 'WhatsApp permette di esportare qualsiasi chat. Scegli «Allega media» se vuoi le foto nel PDF.',
  iphone: {
    title: 'Su iPhone',
    steps: ['Apri la chat in WhatsApp.', 'Tocca il nome del contatto o del gruppo in alto.', 'Scorri e tocca «Esporta chat».', 'Scegli «Allega media» o «Senza media».', 'Salva il file in «File» o invialo alla tua email.'],
  },
  android: {
    title: 'Su Android',
    steps: ['Apri la chat in WhatsApp.', 'Tocca i tre puntini ⋮ in alto a destra.', 'Tocca «Altro» e poi «Esporta chat».', 'Scegli «Includi file multimediali» o «Senza file multimediali».', 'Salva il file o invialo alla tua email.'],
  },
  howTip: 'Poi trascina il file .zip o .txt su ConversaPDF, dal telefono o dal computer.',
  usesTitle: 'A cosa serve',
  uses: [
    { title: 'Cause e avvocati', text: 'Un PDF ordinato, impaginato e con l’impronta del file originale, molto più chiaro di una pila di screenshot.' },
    { title: 'Affitti, assicurazioni e reclami', text: 'Dimostra cosa è stato concordato con un proprietario, un’azienda o un’assicurazione, con date e orari.' },
    { title: 'Ricordi', text: 'Conserva le chat con una persona importante, con le foto, da rileggere o stampare.' },
  ],
  pricingTitle: 'Prezzi semplici',
  pricingIntro: `Il PDF di testo è gratis, qualunque sia la lunghezza della chat. Un solo pagamento aggiunge le foto e la versione Prova, senza abbonamento e senza account.`,
  privacySection: {
    title: 'Privacy e sicurezza',
    points: [
      { title: 'Elaborato sul tuo dispositivo', text: 'Il file viene letto e il PDF creato nel tuo browser. La tua chat non viene mai inviata ai nostri server.' },
      { title: 'Nessun account, niente salvato', text: "Nessuna registrazione. Non conserviamo i tuoi messaggi né le tue foto." },
      { title: 'Pagamento sicuro', text: 'Il pagamento è gestito da Polar, il nostro rivenditore autorizzato. Non vediamo mai i dati della tua carta.' },
    ],
  },
  faqTitle: 'Domande frequenti',
  faqs: [
    { q: 'È gratis?', a: `Sì: il PDF di testo è gratis, senza limite di messaggi e senza account. Il PDF con foto e la versione Prova costano 4,99 € (pagamento unico per entrambi). Fino a 100 messaggi sono gratis anche le foto.` },
    { q: 'Ho solo degli screenshot (SMS, iMessage, Telegram…), funziona?', a: 'Sì. Scegli gli screenshot e ConversaPDF li raccoglie in un PDF ordinato e impaginato, gratis fino a 2 screenshot. Funziona con qualsiasi app.' },
    { q: 'Funziona con Instagram o Messenger?', a: 'Sì. Scarica i messaggi di Instagram o Facebook in formato JSON e trascina il file: scegli la chat e ottieni lo stesso PDF. Le nostre guide spiegano come esportarli.' },
    { q: 'La mia chat viene caricata su un server?', a: 'No. Il file viene letto e il PDF viene creato direttamente nel tuo browser. La chat e le foto non lasciano mai il tuo dispositivo.' },
    { q: 'Come esporto una chat WhatsApp su iPhone o Android?', a: 'Su iPhone: apri la chat, tocca il nome del contatto e poi «Esporta chat». Su Android: ⋮ > Altro > «Esporta chat». Scegli di includere i media per tenere le foto, poi trascina qui il file.' },
    { q: 'Le foto sono incluse nel PDF?', a: 'Sì, con le versioni «Con foto» e «Prova», purché tu abbia esportato la chat con i media. Ogni foto appare al suo posto nella conversazione.' },
    { q: 'L’altra persona sa che ho esportato la chat?', a: 'No. Esportare una chat da WhatsApp non invia nessuna notifica agli altri partecipanti.' },
    { q: 'Vale come prova in tribunale?', a: 'Un PDF chiaro e completo è molto più utile degli screenshot, e la versione «Prova» include l’impronta SHA-256 del file originale per verificare che un file sia proprio quello usato per creare il PDF. Ma è il giudice a decidere se una prova è ammessa: chiedi sempre al tuo avvocato.' },
    { q: 'Funziona con le chat di gruppo?', a: 'Sì. Ogni partecipante compare con il suo nome e un colore diverso.' },
    { q: 'E gli audio e i video?', a: 'Un PDF non può riprodurre audio o video: sono indicati al loro posto con il nome del file.' },
    { q: 'Funziona dal telefono?', a: 'Sì, su iPhone e Android. Per chat molto lunghe con tante foto, un computer sarà più veloce.' },
    { q: 'Il mio file non viene riconosciuto, cosa faccio?', a: 'Usa l’opzione «Esporta chat» di WhatsApp e carica il file .zip o .txt senza modificarlo. Se ancora non funziona, scrivici.' },
    { q: "Posso recuperare il mio PDF dopo l’acquisto?", a: "L’acquisto viene salvato in questo browser, per questo preciso file. Puoi rifare il PDF tutte le volte che vuoi, con altre date o opzioni. L’acquisto non passa a un altro dispositivo o browser e si perde se cancelli i dati del browser o esporti di nuovo la chat. Conserva il PDF e il file originale. Qualche problema? Scrivici." },
    { q: 'Posso chiedere un rimborso?', a: `Sì, entro 14 giorni e qualunque sia il motivo: scrivici e ti rimborsiamo.` },
  ],
  footer: {
    legal: 'Note legali',
    privacy: 'Privacy',
    terms: 'Condizioni',
    refund: 'Rimborsi',
    notAffiliated: 'ConversaPDF non è affiliato a WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger né a Meta. Sono marchi dei rispettivi titolari.',
    twemoji: 'Emoji: Twemoji (CC-BY 4.0).',
    languages: 'Lingue',
  },
};

const fr: UiStrings = {
  langName: 'Français',
  meta: {
    title: 'Convertir une conversation WhatsApp en PDF | ConversaPDF',
    description:
      'Exportez votre conversation WhatsApp en PDF clair, avec photos, dates et heures. Pour un avocat, une preuve ou un souvenir. Tout dans votre navigateur.',
  },
  nav: { how: 'Comment ça marche', pricing: 'Tarifs', faq: 'Questions', convert: 'Convertir en PDF', convertShort: 'Convertir', toPdf: 'Vous voulez plutôt le PDF de la conversation ?' },
  hero: {
    also: ['Marche aussi avec ', ' et ', '.'],
    kicker: 'Conversation WhatsApp → PDF',
    title: 'Votre conversation WhatsApp en PDF, prête à montrer',
    subtitle:
      'Noms, dates, heures et photos à leur place, sans rien envoyer en ligne. Pour un avocat, une procédure, un propriétaire ou simplement pour la garder.',
    privacy: 'Votre conversation ne quitte jamais votre appareil : tout est traité dans votre navigateur.',
  },
  tool: {
    drop: "Déposez ici l’export de votre conversation",
    dropMobile: "Choisissez l’export de votre conversation",
    dropHint: "Le .zip de WhatsApp, le .txt de LINE, le .txt ou .csv de KakaoTalk, l’export Instagram, Messenger ou Snapchat (JSON), ou des captures d’écran",
    choose: 'Choisir un fichier',
    noExport: 'Pas encore d’export ? Voir comment l’obtenir',
    loading: 'Lecture de la conversation…',
    errors: {
      'no-chat-file': 'Impossible de trouver la conversation dans le .zip. Exportez-la à nouveau depuis WhatsApp.',
      'bad-zip': "Impossible d’ouvrir ce .zip. Essayez d’exporter à nouveau la conversation.",
      'snap-no-json': 'Cet export Snapchat ne contient pas la conversation au format JSON. Refaites la demande dans Réglages › Mes données, en activant l’historique des chats et les fichiers JSON.',
      'snap-empty': 'Cet export Snapchat ne contient aucun message enregistré. Snapchat n’exporte que les messages enregistrés dans le chat.',
      empty: 'Le fichier est vide.',
      'not-whatsapp': "Ce fichier ne ressemble pas à un export WhatsApp, LINE, KakaoTalk, Instagram, Messenger ou Snapchat. Suivez nos guides pour bien exporter la conversation.",
      'not-text': 'C’est une photo, un PDF ou un autre document, pas un export de la conversation. Exportez la conversation en texte depuis l’application (WhatsApp : « Exporter la discussion » ; LINE : « Envoyer l’historique » → « Envoyer en texte ») puis choisissez ce fichier .txt ou .zip.',
      generic: "Une erreur s’est produite. Réessayez.",
      payment: "Le paiement n’est pas encore confirmé. Attendez une minute puis recliquez sur le bouton : vous ne serez pas débité deux fois. Si ça bloque encore, écrivez-nous.",
      'too-big': 'Le fichier est trop gros pour ce navigateur. Essayez sur un ordinateur, ou exportez la conversation sans les médias.',
    },
    summary: 'Conversation prête',
    participants: 'Participants',
    messages: 'Messages',
    photos: 'Photos',
    period: 'Période',
    me: 'Qui êtes-vous ? (vos messages seront à droite)',
    meNone: 'Personne / je préfère ne pas le dire',
    from: 'Du',
    to: 'Au',
    preview: "Voir l’aperçu gratuit",
    previewing: "Préparation de l’aperçu…",
    choosePlan: 'Choisissez votre PDF',
    buy: 'Télécharger',
    generating: 'Création de votre PDF…',
    preparingPhotos: (d, t) => `Préparation des photos (${d}/${t})…`,
    downloaded: 'Votre PDF est prêt ! Le téléchargement a commencé.',
    downloadAgain: 'Télécharger à nouveau',
    another: 'Convertir une autre conversation',
    paidReload: 'Paiement reçu. Sélectionnez à nouveau votre conversation pour télécharger votre PDF.',
    threadsTitle: 'Quelle conversation voulez-vous convertir ?',
    threadsHint: (n) => `Votre export contient ${n} conversations. Choisissez-en une.`,
    threadsSearch: 'Chercher un nom',
    threadsCount: (n) => (n === 1 ? '1 message' : `${n.toLocaleString('fr')} messages`),
    threadsCancel: 'Annuler',
  },
  plans: {
    text: { name: 'Texte', desc: 'Toute la conversation, ordonnée et paginée.', features: ['Noms, dates et heures', 'Numéros de page', 'Pièces jointes indiquées par leur nom'] },
    photos: { name: 'Avec photos', desc: 'Les photos apparaissent à leur place dans la conversation.', features: ['Tout le contenu de « Texte »', 'Photos dans la conversation', 'Idéal pour garder des souvenirs', 'Gratuit jusqu’à 100 messages'] },
    proof: { name: 'Preuve', desc: 'Pour un avocat ou une procédure : page de garde, messages numérotés et une empreinte qui permet de vérifier que le fichier n’a pas été modifié.', features: ['Tout le contenu de « Avec photos »', 'Page de garde avec participants et période', 'Empreinte SHA-256 du fichier original', 'Heures avec les secondes', 'Messages numérotés, faciles à citer'] },
  },
  oneTime: 'paiement unique par conversation',
  howTitle: 'Comment exporter votre conversation WhatsApp',
  howIntro: "WhatsApp permet d’exporter n’importe quelle conversation. Choisissez « Joindre les médias » si vous voulez les photos dans le PDF.",
  iphone: {
    title: 'Sur iPhone',
    steps: ['Ouvrez la conversation dans WhatsApp.', 'Touchez le nom du contact ou du groupe en haut.', 'Descendez et touchez « Exporter la discussion ».', 'Choisissez « Joindre les médias » ou « Sans médias ».', "Enregistrez le fichier dans « Fichiers » ou envoyez-le-vous par e-mail."],
  },
  android: {
    title: 'Sur Android',
    steps: ['Ouvrez la conversation dans WhatsApp.', 'Touchez les trois points ⋮ en haut à droite.', 'Touchez « Plus » puis « Exporter la discussion ».', 'Choisissez « Inclure les médias » ou « Sans médias ».', 'Enregistrez le fichier ou envoyez-le-vous par e-mail.'],
  },
  howTip: "Ensuite, déposez le fichier .zip ou .txt sur ConversaPDF, depuis votre téléphone ou votre ordinateur.",
  usesTitle: 'À quoi ça sert',
  uses: [
    { title: 'Procédures et avocats', text: "Un PDF ordonné, paginé et avec l’empreinte du fichier original, bien plus clair qu’une pile de captures d’écran." },
    { title: 'Location, assurances et réclamations', text: 'Montrez ce qui a été convenu avec un propriétaire, une entreprise ou une assurance, avec dates et heures.' },
    { title: 'Souvenirs', text: "Gardez les conversations avec quelqu’un d’important, avec ses photos, pour les relire ou les imprimer." },
  ],
  pricingTitle: 'Des tarifs simples',
  pricingIntro: `Le PDF texte est gratuit, quelle que soit la longueur de la conversation. Un seul paiement ajoute les photos et la version Preuve, sans abonnement ni compte.`,
  privacySection: {
    title: 'Confidentialité et sécurité',
    points: [
      { title: 'Traité sur votre appareil', text: 'Le fichier est lu et le PDF est créé dans votre navigateur. Votre conversation n’est jamais envoyée sur nos serveurs.' },
      { title: 'Sans compte, rien de stocké', text: "Pas d’inscription. Nous ne gardons ni vos messages ni vos photos." },
      { title: 'Paiement sécurisé', text: 'Le paiement est géré par Polar, notre revendeur officiel. Nous ne voyons jamais vos coordonnées bancaires.' },
    ],
  },
  faqTitle: 'Questions fréquentes',
  faqs: [
    { q: 'C’est gratuit ?', a: `Oui : le PDF texte est gratuit, sans limite de messages et sans compte. Le PDF avec photos et la version Preuve coûtent 4,99 € (paiement unique pour les deux). Jusqu’à 100 messages, les photos sont gratuites aussi.` },
    { q: 'Je n’ai que des captures d’écran (SMS, iMessage, Telegram…), ça marche ?', a: 'Oui. Choisissez vos captures et ConversaPDF les rassemble dans un PDF ordonné et paginé, gratuit jusqu’à 2 captures. Ça marche avec n’importe quelle appli.' },
    { q: 'Ça marche avec Instagram ou Messenger ?', a: 'Oui. Téléchargez vos messages Instagram ou Facebook au format JSON et déposez le fichier : vous choisissez la conversation et obtenez le même PDF. Nos guides expliquent comment les exporter.' },
    { q: 'Ma conversation est-elle envoyée sur un serveur ?', a: 'Non. Le fichier est lu et le PDF est créé directement dans votre navigateur. Votre conversation et vos photos ne quittent jamais votre appareil.' },
    { q: 'Comment exporter une conversation WhatsApp sur iPhone ou Android ?', a: 'Sur iPhone : ouvrez la conversation, touchez le nom du contact, puis « Exporter la discussion ». Sur Android : ⋮ > Plus > « Exporter la discussion ». Choisissez avec médias pour garder les photos, puis déposez le fichier ici.' },
    { q: 'Les photos sont-elles incluses dans le PDF ?', a: 'Oui, avec les versions « Avec photos » et « Preuve », à condition d’avoir exporté la discussion avec les médias. Chaque photo apparaît à sa place dans la conversation.' },
    { q: "L’autre personne sait-elle que j’exporte la conversation ?", a: "Non. Exporter une discussion depuis WhatsApp n’envoie aucune notification aux autres participants." },
    { q: 'Est-ce valable comme preuve devant un tribunal ?', a: "Un PDF clair et complet est bien plus utile que des captures d’écran, et la version « Preuve » contient l’empreinte SHA-256 du fichier original pour vérifier qu’un fichier est bien celui qui a servi à créer le PDF. Mais c’est le juge qui apprécie la valeur d’une preuve : demandez toujours conseil à votre avocat." },
    { q: 'Ça marche avec les groupes ?', a: 'Oui. Chaque participant apparaît avec son nom et une couleur différente.' },
    { q: 'Et les messages vocaux et vidéos ?', a: 'Un PDF ne peut pas lire de son ni de vidéo : ils sont indiqués à leur place avec le nom du fichier.' },
    { q: 'Ça marche sur téléphone ?', a: 'Oui, sur iPhone et Android. Pour les très longues conversations avec beaucoup de photos, un ordinateur ira plus vite.' },
    { q: "Mon fichier n’est pas reconnu, que faire ?", a: "Utilisez bien l’option « Exporter la discussion » de WhatsApp et déposez le fichier .zip ou .txt sans le modifier. Si ça ne marche toujours pas, écrivez-nous." },
    { q: "Puis-je retrouver mon PDF après l’achat ?", a: "Votre achat est enregistré dans ce navigateur, pour ce fichier précis. Vous pouvez refaire le PDF autant de fois que vous voulez, avec d’autres dates ou options. L’achat ne suit pas sur un autre appareil ou navigateur, ni si vous effacez les données du navigateur ou exportez à nouveau la conversation. Gardez votre PDF et le fichier d’origine. Un souci ? Écrivez-nous." },
    { q: 'Puis-je être remboursé ?', a: `Oui, sous 14 jours et quelle que soit la raison : écrivez-nous et nous vous remboursons.` },
  ],
  footer: {
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    refund: 'Remboursements',
    notAffiliated: "ConversaPDF n’est affilié ni à WhatsApp, ni à LINE, ni à KakaoTalk, ni à Snapchat, ni à Instagram, ni à Messenger, ni à Meta. Ce sont des marques de leurs détenteurs respectifs.",
    twemoji: 'Emojis : Twemoji (CC-BY 4.0).',
    languages: 'Langues',
  },
};

const en: UiStrings = {
  langName: 'English',
  meta: {
    title: 'WhatsApp Chat to PDF Converter | ConversaPDF',
    description:
      'Convert an exported WhatsApp chat to a clean PDF with photos, dates and times. For lawyers, evidence or keepsakes. Runs entirely in your browser.',
  },
  nav: { how: 'How it works', pricing: 'Pricing', faq: 'FAQ', convert: 'Convert to PDF', convertShort: 'Convert', toPdf: 'Want the PDF of the chat instead?' },
  hero: {
    also: ['Also works with ', ' and ', '.'],
    kicker: 'WhatsApp chat → PDF',
    title: 'Your WhatsApp chat as a PDF you can show',
    subtitle:
      'Names, dates, times and photos where they belong, without uploading anything. For a lawyer, a court case, a landlord, or just to keep it.',
    privacy: 'Your chat never leaves your device: everything runs in your browser.',
  },
  tool: {
    drop: 'Drop your chat export here',
    dropMobile: 'Choose your chat export',
    dropHint: 'The WhatsApp .zip, the LINE .txt, the KakaoTalk .txt or .csv, your Instagram, Messenger or Snapchat export (JSON), or screenshots',
    choose: 'Choose file',
    noExport: 'No export yet? See how to get it',
    loading: 'Reading the chat…',
    errors: {
      'no-chat-file': 'We could not find the chat inside the .zip. Export the chat again from WhatsApp.',
      'bad-zip': 'This .zip cannot be opened. Try exporting the chat again.',
      'snap-no-json': 'This Snapchat export does not include the chat as JSON. Request your data again in Settings › My Data, with chat history and JSON files turned on.',
      'snap-empty': 'This Snapchat export has no saved messages. Snapchat only exports messages that were saved in the chat.',
      empty: 'The file is empty.',
      'not-whatsapp': 'This file does not look like a WhatsApp, LINE, KakaoTalk, Instagram, Messenger or Snapchat export. See our guides to export the chat.',
      'not-text': 'This is a photo, a PDF or another document, not a chat export. Export the chat as text from the app (WhatsApp: "Export chat"; LINE: "Send chat history" → "Send as text") and choose that .txt or .zip file.',
      generic: 'Something went wrong. Please try again.',
      payment: 'Your payment is not confirmed yet. Wait a minute and click the button again: you will not be charged twice. If it still fails, write to us.',
      'too-big': 'The file is too large for this browser. Try on a computer, or export the chat without media.',
    },
    summary: 'Chat ready',
    participants: 'Participants',
    messages: 'Messages',
    photos: 'Photos',
    period: 'Period',
    me: 'Who are you? (your messages go on the right)',
    meNone: 'Nobody / prefer not to say',
    from: 'From',
    to: 'To',
    preview: 'See free preview',
    previewing: 'Preparing the preview…',
    choosePlan: 'Choose your PDF',
    buy: 'Download',
    generating: 'Creating your PDF…',
    preparingPhotos: (d, t) => `Preparing photos (${d}/${t})…`,
    downloaded: 'Your PDF is ready! The download has started.',
    downloadAgain: 'Download again',
    another: 'Convert another chat',
    paidReload: 'Payment received. Select your chat again to download your PDF.',
    threadsTitle: 'Which conversation do you want to convert?',
    threadsHint: (n) => `Your export holds ${n} conversations. Pick one.`,
    threadsSearch: 'Search a name',
    threadsCount: (n) => (n === 1 ? '1 message' : `${n.toLocaleString('en')} messages`),
    threadsCancel: 'Cancel',
  },
  plans: {
    text: { name: 'Text', desc: 'The whole chat, in order and paginated.', features: ['Names, dates and times', 'Page numbers', 'Attachments listed by name'] },
    photos: { name: 'With photos', desc: 'Photos appear in place inside the chat.', features: ['Everything in “Text”', 'Photos inside the chat', 'Great for keeping memories', 'Free for chats of up to 100 messages'] },
    proof: { name: 'Evidence', desc: 'For a lawyer or a court case: a cover page, numbered messages and a fingerprint that shows the file was not changed.', features: ['Everything in “With photos”', 'Cover page with participants and period', 'SHA-256 fingerprint of the original file', 'Times with seconds', 'Numbered messages, easy to cite'] },
  },
  oneTime: 'one-time payment per chat',
  howTitle: 'How to export your WhatsApp chat',
  howIntro: 'WhatsApp lets you export any chat. Choose “Attach Media” if you want the photos in the PDF.',
  iphone: {
    title: 'On iPhone',
    steps: ['Open the chat in WhatsApp.', 'Tap the contact or group name at the top.', 'Scroll down and tap “Export Chat”.', 'Choose “Attach Media” or “Without Media”.', 'Save the file to Files or email it to yourself.'],
  },
  android: {
    title: 'On Android',
    steps: ['Open the chat in WhatsApp.', 'Tap the three dots ⋮ at the top right.', 'Tap “More”, then “Export chat”.', 'Choose “Include media” or “Without media”.', 'Save the file or email it to yourself.'],
  },
  howTip: 'Then drop the .zip or .txt file on ConversaPDF, from your phone or your computer.',
  usesTitle: 'What it is for',
  uses: [
    { title: 'Court cases and lawyers', text: 'A tidy, paginated PDF with the fingerprint of the original file, far clearer than a pile of screenshots.' },
    { title: 'Rentals, insurance and claims', text: 'Show what was agreed with a landlord, a company or an insurer, with dates and times.' },
    { title: 'Memories', text: 'Keep the chats with someone who matters, photos included, to read again or print.' },
  ],
  pricingTitle: 'Simple pricing',
  pricingIntro: `The text PDF is free, whatever the length of the chat. One payment adds the photos and the Evidence edition, with no subscription and no account.`,
  privacySection: {
    title: 'Privacy and security',
    points: [
      { title: 'Processed on your device', text: 'The file is read and the PDF is built in your browser. Your chat is never sent to our servers.' },
      { title: 'No account, nothing stored', text: "No sign-up. We keep none of your messages or photos." },
      { title: 'Secure payment', text: 'Payment is handled by Polar, our authorized reseller. We never see your card details.' },
    ],
  },
  faqTitle: 'Frequently asked questions',
  faqs: [
    { q: 'Is it free?', a: `Yes: the text PDF is free, with no message limit and no account. The PDF with photos and the Evidence edition cost €4.99 (one-time payment for both). For chats of up to 100 messages, the photos are free too.` },
    { q: 'I only have screenshots (texts, iMessage, Telegram…). Does it work?', a: 'Yes. Pick your screenshots and ConversaPDF puts them into one ordered, numbered PDF, free up to 2 screenshots. It works with any app.' },
    { q: 'Does it work with Instagram or Messenger?', a: 'Yes. Download your Instagram or Facebook messages in JSON format and drop the file: you pick the conversation and get the same PDF. Our guides explain how to export them.' },
    { q: 'Is my chat uploaded to a server?', a: 'No. The file is read and the PDF is built directly in your browser. Your chat and photos never leave your device.' },
    { q: 'How do I export a WhatsApp chat on iPhone or Android?', a: 'On iPhone: open the chat, tap the contact name, then “Export Chat”. On Android: ⋮ > More > “Export chat”. Choose to include media to keep the photos, then drop the file here.' },
    { q: 'Are photos included in the PDF?', a: 'Yes, with the “With photos” and “Evidence” editions, as long as you exported the chat with media. Each photo appears in place in the conversation.' },
    { q: 'Will the other person know I exported the chat?', a: 'No. Exporting a chat from WhatsApp does not notify the other participants.' },
    { q: 'Can I use it as evidence in court?', a: 'A clear, complete PDF is far more useful than screenshots, and the “Evidence” edition includes the SHA-256 fingerprint of the original file to check that a file is the one the PDF was made from. But whether evidence is admitted is for the court to decide: always check with your lawyer.' },
    { q: 'Does it work with group chats?', a: 'Yes. Each participant appears with their name in a different color.' },
    { q: 'What about voice notes and videos?', a: 'A PDF cannot play sound or video: they are listed in place with their file name.' },
    { q: 'Does it work on a phone?', a: 'Yes, on iPhone and Android. For very long chats with many photos, a computer will be faster.' },
    { q: 'My file is not recognized, what should I do?', a: 'Make sure you used WhatsApp’s “Export chat” option and drop the .zip or .txt file unchanged. If it still fails, write to us.' },
    { q: "Can I get my PDF again after buying it?", a: "Your purchase is saved in this browser, for this exact file. You can make the PDF again as many times as you like, with other dates or options. The purchase doesn’t follow you to another device or browser, and it is lost if you clear your browser data or export the chat again. Keep your PDF and the original file. Any trouble? Write to us." },
    { q: 'Can I get a refund?', a: `Yes, within 14 days and whatever the reason: write to us and we refund you.` },
  ],
  footer: {
    legal: 'Legal notice',
    privacy: 'Privacy',
    terms: 'Terms',
    refund: 'Refunds',
    notAffiliated: 'ConversaPDF is not affiliated with WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger or Meta. They are trademarks of their respective owners.',
    twemoji: 'Emoji: Twemoji (CC-BY 4.0).',
    languages: 'Languages',
  },
};

const de: UiStrings = {
  langName: 'Deutsch',
  meta: {
    title: 'WhatsApp-Chat als PDF speichern | ConversaPDF',
    description:
      'Exportiere deinen WhatsApp-Chat als übersichtliches PDF, mit Fotos, Datum und Uhrzeit. Für den Anwalt, als Beweis oder als Erinnerung. Alles in deinem Browser.',
  },
  nav: { how: "So funktioniert's", pricing: 'Preise', faq: 'Fragen', convert: 'In PDF umwandeln', convertShort: 'Umwandeln', toPdf: 'Lieber den Chat als PDF?' },
  hero: {
    also: ['Funktioniert auch mit ', ' und ', '.'],
    kicker: 'WhatsApp-Chat → PDF',
    title: 'Dein WhatsApp-Chat als PDF, bereit zum Vorlegen',
    subtitle:
      'Namen, Datum, Uhrzeit und Fotos bleiben an ihrem Platz, ohne dass etwas hochgeladen wird. Für den Anwalt, ein Verfahren, den Vermieter oder einfach zum Aufbewahren.',
    privacy: 'Dein Chat verlässt nie dein Gerät: Alles wird in deinem Browser verarbeitet.',
  },
  tool: {
    drop: 'Zieh den Export deines Chats hierher',
    dropMobile: 'Wähle den Export deines Chats',
    dropHint: 'Die .zip-Datei von WhatsApp, die .txt-Datei von LINE, die .txt- oder .csv-Datei von KakaoTalk, der Instagram-, Messenger- bzw. Snapchat-Export (JSON) oder Screenshots',
    choose: 'Datei auswählen',
    noExport: 'Noch kein Export? So bekommst du ihn',
    loading: 'Chat wird gelesen…',
    errors: {
      'no-chat-file': 'Der Chat wurde in der .zip-Datei nicht gefunden. Exportiere ihn erneut aus WhatsApp.',
      'bad-zip': 'Diese .zip-Datei lässt sich nicht öffnen. Exportiere den Chat bitte erneut.',
      'snap-no-json': 'Dieser Snapchat-Export enthält den Chat nicht als JSON. Fordere deine Daten unter Einstellungen › Meine Daten erneut an, mit Chatverlauf und JSON-Dateien.',
      'snap-empty': 'Dieser Snapchat-Export enthält keine gespeicherten Nachrichten. Snapchat exportiert nur Nachrichten, die im Chat gespeichert wurden.',
      empty: 'Die Datei ist leer.',
      'not-whatsapp': 'Diese Datei sieht nicht wie ein WhatsApp-, LINE-, KakaoTalk-, Instagram-, Messenger- oder Snapchat-Export aus. Folge unseren Anleitungen, um den Chat richtig zu exportieren.',
      'not-text': 'Das ist ein Foto, ein PDF oder ein anderes Dokument, kein Chat-Export. Exportiere den Chat als Text aus der App (WhatsApp: „Chat exportieren“; LINE: „Chatverlauf senden“ → „Als Text senden“) und wähle diese .txt- oder .zip-Datei.',
      generic: 'Etwas ist schiefgelaufen. Versuch es noch einmal.',
      payment: 'Die Zahlung ist noch nicht bestätigt. Warte eine Minute und klicke dann erneut auf den Button: Du zahlst nicht doppelt. Wenn es weiter hakt, schreib uns.',
      'too-big': 'Die Datei ist zu groß für diesen Browser. Versuch es am Computer oder exportiere den Chat ohne Medien.',
    },
    summary: 'Chat ist bereit',
    participants: 'Teilnehmer',
    messages: 'Nachrichten',
    photos: 'Fotos',
    period: 'Zeitraum',
    me: 'Wer bist du? (deine Nachrichten stehen rechts)',
    meNone: 'Niemand / möchte ich nicht sagen',
    from: 'Von',
    to: 'Bis',
    preview: 'Kostenlose Vorschau ansehen',
    previewing: 'Vorschau wird erstellt…',
    choosePlan: 'Wähle dein PDF',
    buy: 'Herunterladen',
    generating: 'Dein PDF wird erstellt…',
    preparingPhotos: (d, t) => `Fotos werden vorbereitet (${d}/${t})…`,
    downloaded: 'Dein PDF ist fertig! Der Download hat begonnen.',
    downloadAgain: 'Erneut herunterladen',
    another: 'Einen weiteren Chat umwandeln',
    paidReload: 'Zahlung erhalten. Wähle deinen Chat erneut aus, um dein PDF herunterzuladen.',
    threadsTitle: 'Welchen Chat möchtest du umwandeln?',
    threadsHint: (n) => `Dein Export enthält ${n} Chats. Wähle einen aus.`,
    threadsSearch: 'Namen suchen',
    threadsCount: (n) => (n === 1 ? '1 Nachricht' : `${n.toLocaleString('de')} Nachrichten`),
    threadsCancel: 'Abbrechen',
  },
  plans: {
    text: { name: 'Text', desc: 'Der ganze Chat, chronologisch und mit Seitenzahlen.', features: ['Namen, Datum und Uhrzeit', 'Seitenzahlen', 'Anhänge mit Dateinamen'] },
    photos: { name: 'Mit Fotos', desc: 'Die Fotos erscheinen an ihrer Stelle im Chat.', features: ['Alles aus „Text“', 'Fotos im Chat', 'Ideal als Erinnerung', 'Kostenlos bis 100 Nachrichten'] },
    proof: { name: 'Beweis', desc: 'Für Anwalt oder Verfahren: Deckblatt, nummerierte Nachrichten und ein Fingerabdruck, der zeigt, dass die Datei nicht verändert wurde.', features: ['Alles aus „Mit Fotos“', 'Deckblatt mit Teilnehmern und Zeitraum', 'SHA-256-Fingerabdruck der Originaldatei', 'Uhrzeit mit Sekunden', 'Nummerierte Nachrichten, leicht zu zitieren'] },
  },
  oneTime: 'Einmalzahlung pro Chat',
  howTitle: 'So exportierst du deinen WhatsApp-Chat',
  howIntro: 'In WhatsApp lässt sich jeder Chat exportieren. Wähle „Medien anhängen“, wenn die Fotos im PDF erscheinen sollen.',
  iphone: {
    title: 'Auf dem iPhone',
    steps: ['Öffne den Chat in WhatsApp.', 'Tippe oben auf den Namen des Kontakts oder der Gruppe.', 'Scrolle nach unten und tippe auf „Chat exportieren“.', 'Wähle „Medien anhängen“ oder „Ohne Medien“.', 'Speichere die Datei in „Dateien“ oder schick sie dir per E-Mail.'],
  },
  android: {
    title: 'Auf Android',
    steps: ['Öffne den Chat in WhatsApp.', 'Tippe oben rechts auf die drei Punkte ⋮.', 'Tippe auf „Mehr“ und dann auf „Chat exportieren“.', 'Wähle „Medien einbeziehen“ oder „Ohne Medien“.', 'Speichere die Datei oder schick sie dir per E-Mail.'],
  },
  howTip: 'Lade danach die .zip- oder .txt-Datei auf ConversaPDF hoch, vom Handy oder vom Computer.',
  usesTitle: 'Wofür?',
  uses: [
    { title: 'Gericht und Anwalt', text: 'Ein chronologisches PDF mit Seitenzahlen und dem Fingerabdruck der Originaldatei, viel klarer als ein Stapel Screenshots.' },
    { title: 'Miete, Versicherung und Reklamationen', text: 'Zeig, was mit dem Vermieter, einer Firma oder der Versicherung vereinbart wurde, mit Datum und Uhrzeit.' },
    { title: 'Erinnerungen', text: 'Bewahre Gespräche mit einem wichtigen Menschen auf, mit Fotos, zum Wiederlesen oder Ausdrucken.' },
  ],
  pricingTitle: 'Einfache Preise',
  pricingIntro: `Das Text-PDF ist kostenlos, egal wie lang der Chat ist. Eine einzige Zahlung ergänzt die Fotos und die Version „Beweis“, ohne Abo und ohne Konto.`,
  privacySection: {
    title: 'Datenschutz und Sicherheit',
    points: [
      { title: 'Verarbeitung auf deinem Gerät', text: 'Die Datei wird in deinem Browser gelesen und das PDF dort erstellt. Dein Chat wird nie an unsere Server geschickt.' },
      { title: 'Kein Konto, nichts gespeichert', text: "Keine Anmeldung. Wir speichern weder deine Nachrichten noch deine Fotos." },
      { title: 'Sichere Zahlung', text: 'Die Zahlung läuft über Polar, unseren autorisierten Wiederverkäufer. Wir sehen deine Bankdaten nie.' },
    ],
  },
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Ist das kostenlos?', a: `Ja: Das Text-PDF ist kostenlos, ohne Nachrichtenlimit und ohne Konto. Das PDF mit Fotos und die Version „Beweis“ kosten 4,99 € (eine Zahlung für beides). Bis 100 Nachrichten sind auch die Fotos kostenlos.` },
    { q: 'Ich habe nur Screenshots (SMS, iMessage, Telegram…). Geht das?', a: 'Ja. Wähle deine Screenshots, und ConversaPDF fügt sie zu einem geordneten PDF mit Seitenzahlen zusammen, kostenlos bis 2 Screenshots. Das klappt mit jeder App.' },
    { q: 'Funktioniert es mit Instagram oder Messenger?', a: 'Ja. Lade deine Instagram- oder Facebook-Nachrichten im JSON-Format herunter und lade die Datei hoch: Du wählst den Chat aus und bekommst dasselbe PDF. Unsere Anleitungen erklären, wie du sie exportierst.' },
    { q: 'Wird mein Chat an einen Server geschickt?', a: 'Nein. Die Datei wird direkt in deinem Browser gelesen und das PDF dort erstellt. Dein Chat und deine Fotos verlassen nie dein Gerät.' },
    { q: 'Wie exportiere ich einen WhatsApp-Chat auf iPhone oder Android?', a: 'Auf dem iPhone: Öffne den Chat, tippe auf den Namen des Kontakts und dann auf „Chat exportieren“. Auf Android: ⋮ > Mehr > „Chat exportieren“. Wähle mit Medien, damit die Fotos erhalten bleiben, und lade die Datei hier hoch.' },
    { q: 'Sind die Fotos im PDF enthalten?', a: 'Ja, in den Versionen „Mit Fotos“ und „Beweis“, sofern du den Chat mit Medien exportiert hast. Jedes Foto erscheint an seiner Stelle im Chat.' },
    { q: 'Merkt die andere Person, dass ich den Chat exportiere?', a: 'Nein. Beim Exportieren eines Chats in WhatsApp werden die anderen Teilnehmer nicht benachrichtigt.' },
    { q: 'Ist das vor Gericht als Beweis gültig?', a: 'Ein übersichtliches, vollständiges PDF ist viel nützlicher als Screenshots, und die Version „Beweis“ enthält den SHA-256-Fingerabdruck der Originaldatei, mit dem sich prüfen lässt, ob eine Datei dieselbe ist, aus der das PDF erstellt wurde. Wie ein Beweis gewertet wird, entscheidet aber das Gericht: Frag immer deinen Anwalt um Rat.' },
    { q: 'Funktioniert es mit Gruppen?', a: 'Ja. Jeder Teilnehmer erscheint mit seinem Namen und einer eigenen Farbe.' },
    { q: 'Was ist mit Sprachnachrichten und Videos?', a: 'Ein PDF kann weder Ton noch Video abspielen: Sie werden an ihrer Stelle mit dem Dateinamen angezeigt.' },
    { q: 'Funktioniert es auf dem Handy?', a: 'Ja, auf iPhone und Android. Bei sehr langen Chats mit vielen Fotos geht es am Computer schneller.' },
    { q: 'Meine Datei wird nicht erkannt. Was tun?', a: 'Nutze die Funktion „Chat exportieren“ von WhatsApp und lade die .zip- oder .txt-Datei unverändert hoch. Wenn es immer noch nicht klappt, schreib uns.' },
    { q: "Kann ich mein PDF nach dem Kauf erneut abrufen?", a: "Dein Kauf wird in diesem Browser für genau diese Datei gespeichert. Du kannst das PDF beliebig oft neu erstellen, auch mit anderen Daten oder Optionen. Der Kauf gilt nicht auf einem anderen Gerät oder in einem anderen Browser und geht verloren, wenn du die Browserdaten löschst oder den Chat neu exportierst. Bewahre dein PDF und die Originaldatei auf. Probleme? Schreib uns." },
    { q: 'Bekomme ich mein Geld zurück?', a: `Ja, innerhalb von 14 Tagen und egal aus welchem Grund: Schreib uns und wir erstatten dir den Betrag.` },
  ],
  footer: {
    legal: 'Impressum',
    privacy: 'Datenschutz',
    terms: 'AGB',
    refund: 'Erstattungen',
    notAffiliated: 'ConversaPDF ist weder mit WhatsApp noch mit LINE, KakaoTalk, Snapchat, Instagram, Messenger oder Meta verbunden. Dies sind Marken der jeweiligen Inhaber.',
    twemoji: 'Emojis: Twemoji (CC-BY 4.0).',
    languages: 'Sprachen',
  },
};

export { es as uiEs, pt as uiPt, it as uiIt, fr as uiFr, de as uiDe, en as uiEn };
