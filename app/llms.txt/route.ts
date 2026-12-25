import { hasFeature, publicLocales as locales, siteConfig } from '@/config/site';
import { guidesFor } from '@/lib/guides';
import { analyzer } from '@/lib/analyzer/i18n';
import { screenStrings } from '@/lib/screens/i18n';
import { ui } from '@/lib/i18n/ui';

export const dynamic = 'force-static';

// Généré au build depuis les guides : plus besoin de le tenir à jour à la main.
const intro = `# ConversaPDF

> ConversaPDF (conversapdf.com) converts exported chats into clean, paginated PDFs with names, dates, times and page numbers. Works with WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger and screenshots from any messaging app. Everything is processed in the browser: the chat is never uploaded to a server. No account, no subscription.

## What it does
- WhatsApp chat to PDF (.zip or .txt export), with or without photos
- LINE and KakaoTalk chats to PDF (.txt export, text only)
- Instagram DMs and Messenger chats to PDF (JSON export)
- Snapchat saved chats to PDF (My Data export with JSON files)
- Chat screenshots from any app (SMS, iMessage, Telegram...) combined into one ordered, numbered PDF
- Free WhatsApp chat analyzer (message stats)

## Common uses
Evidence for lawyers and court cases, rental or insurance disputes, harassment records, marketplace disputes, printing or keeping a conversation as a souvenir.

## Pricing (one-time payment per chat)
- Text PDF of a whole chat: free, no message limit, no sign-up (the site's name in the footer)
- PDF with photos: free up to ${siteConfig.free.messages} messages
- Screenshots: free up to ${siteConfig.free.screenshots}
- PDF with photos of longer chats, and the Evidence PDF (cover page with participants and period, SHA-256 fingerprint of the original file, numbered messages, times with seconds): ${siteConfig.price.amount} ${siteConfig.price.currency}, one payment for both, 14-day refund whatever the reason

## Privacy
The file is read and the PDF is built locally in the browser. No messages or photos are stored. Payments handled by Polar. Not affiliated with WhatsApp, LINE, KakaoTalk, Snapchat, Instagram, Messenger or Meta.

## Languages
English (/en), Español (/es), Português (/pt), Italiano (/it), Français (/fr), Deutsch (/de)`;

export function GET() {
  const u = siteConfig.url;
  const parts = [intro, ''];
  for (const l of locales) {
    parts.push(`## ${ui(l).langName}`);
    parts.push(`- [${siteConfig.name}](${u}/${l})`);
    if (hasFeature(l, 'screens')) parts.push(`- [${screenStrings(l).label}](${u}/${l}/${screenStrings(l).slug})`);
    if (hasFeature(l, 'analyzer')) parts.push(`- [${analyzer(l).label}](${u}/${l}/${analyzer(l).slug})`);
    for (const g of guidesFor(l)) parts.push(`- [${g.label}](${u}/${l}/${g.slug})`);
    parts.push('');
  }
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
