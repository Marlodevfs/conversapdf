/**
 * Writes messages the way WhatsApp's own "Export chat" does, so the site reads both alike.
 * Dates are year first: day and month can never be swapped.
 */
(() => {
  const p2 = (n) => String(n).padStart(2, '0');
  const EXT = {
    'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif',
    'video/mp4': 'mp4', 'audio/ogg': 'opus', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'application/pdf': 'pdf',
  };
  const PREFIX = { image: 'PHOTO', sticker: 'STICKER', video: 'VIDEO', ptv: 'VIDEO', audio: 'AUDIO', ptt: 'AUDIO', document: 'DOC' };
  /** Notices without an author ("Ana joined"...): the wording is not in the store. */
  const NOTICES = new Set(['e2e_notification', 'gp2', 'notification', 'notification_template', 'broadcast_notification', 'protocol', 'ciphertext', 'reaction', 'pin_message']);

  /** An author name the parser cannot mistake for something else. */
  const cleanName = (name) =>
    name.replace(/[‘’]/g, "'").replace(/["“”«»„]/g, '').replace(/:\s/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 70) || '?';

  function mediaName(m, n) {
    const mime = m.mimetype.split(';')[0].trim();
    const fromName = /\.([A-Za-z0-9]{2,5})$/.exec(m.filename)?.[1];
    const ext = fromName || EXT[mime] || { image: 'jpg', sticker: 'webp', video: 'mp4', ptv: 'mp4', ptt: 'opus', audio: 'opus' }[m.type] || 'bin';
    const base = m.type === 'document' && m.filename ? `-${m.filename.replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N}._-]+/gu, '_').slice(0, 60)}` : '';
    return `${String(n).padStart(5, '0')}-${PREFIX[m.type]}${base}.${ext}`;
  }

  /** @returns {{ text: string, photos: {id: string, name: string}[], count: number, first: number, last: number, unsupported: number, me: string }} */
  function buildExport(raw, { me, labels }) {
    const messages = raw.filter((m) => m.t && !NOTICES.has(m.type)).map((m, i) => ({ m, i })).sort((a, b) => a.m.t - b.m.t || a.i - b.i).map((x) => x.m);
    const unreadable = raw.filter((m) => m.type === 'unreadable').length;

    // Two people under the same name stay two people.
    const names = new Map();
    const taken = new Set();
    for (const m of messages) {
      if (m.fromMe || m.type === 'unreadable' || names.has(m.authorId)) continue;
      const base = cleanName(m.author || '');
      let name = base;
      for (let n = 2; taken.has(name); n++) name = `${base} (${n})`;
      taken.add(name);
      names.set(m.authorId, name);
    }
    let mine = cleanName(me || labels.me);
    if (taken.has(mine)) mine = `${mine} (${labels.me})`;

    const photos = [];
    const lines = [];
    let unsupported = unreadable;
    let count = 0;
    let first = 0;
    let last = 0;
    let n = 0;
    for (const m of messages) {
      if (m.type === 'unreadable') continue;
      let text;
      if (m.type === 'chat') text = m.body;
      else if (m.viewOnce) text = '<media omitted>';
      else if (PREFIX[m.type]) {
        const name = mediaName(m, ++n);
        if (m.type === 'image' || m.type === 'sticker') photos.push({ id: m.id, name });
        const caption = m.caption && m.caption !== m.filename ? `\n${m.caption}` : '';
        text = `${name} (file attached)${caption}`;
      } else if (m.type === 'revoked') text = 'This message was deleted';
      else if (m.type === 'call_log') text = m.videoCall ? labels.videoCall : labels.call;
      else if (m.type === 'vcard' || m.type === 'multi_vcard') text = `${labels.contact}${m.contact ? `: ${m.contact}` : ''}`;
      else if (m.type === 'location' || m.type === 'live_location')
        text = `${labels.location}${typeof m.lat === 'number' && typeof m.lng === 'number' ? `: https://maps.google.com/?q=${m.lat},${m.lng}` : ''}`;
      else if (m.type === 'poll_creation') text = `${labels.poll}: ${m.poll}`;
      else {
        unsupported++;
        text = `[${labels.unsupported}: ${m.type || '?'}]`;
      }
      const d = new Date(m.t * 1000);
      const stamp = `${d.getFullYear()}/${p2(d.getMonth() + 1)}/${p2(d.getDate())}, ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
      // A space keeps a pasted "[date] name:" line inside its message.
      const body = text.replace(/\r\n?/g, '\n').replace(/\n/g, '\n ').replace(/\n (?=\n|$)/g, '\n');
      lines.push(`[${stamp}] ${m.fromMe ? mine : names.get(m.authorId)}: ${body}`);
      count++;
      if (!first) first = m.t;
      last = m.t;
    }
    return { text: lines.join('\n'), photos, count, first, last, unsupported, me: mine };
  }

  globalThis.cpdfExport = { buildExport };
})();
