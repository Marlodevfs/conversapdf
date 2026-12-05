import Link from 'next/link';
import { hasFeature, type Locale } from '@/config/site';
import { guidesFor } from '@/lib/guides';
import { guideGroup, guideGroupIds, groupTitles } from '@/lib/guides/groups';
import { analyzer } from '@/lib/analyzer/i18n';
import { screenStrings } from '@/lib/screens/i18n';

type Item = { href: string; label: string };

/**
 * The guides of a language in themed lists (tools, WhatsApp, other apps, evidence).
 * Only lists what exists in that language; an empty list is left out.
 */
export default function GuideGroups({ locale, withTools = false, size = 'lg' }: { locale: Locale; withTools?: boolean; size?: 'lg' | 'sm' }) {
  const titles = groupTitles[locale];
  const guides = guidesFor(locale);
  const groups: { id: string; title: string; items: Item[] }[] = [];

  if (withTools) {
    const tools: Item[] = [];
    if (hasFeature(locale, 'analyzer')) tools.push({ href: `/${locale}/${analyzer(locale).slug}`, label: analyzer(locale).label });
    if (hasFeature(locale, 'screens')) tools.push({ href: `/${locale}/${screenStrings(locale).slug}`, label: screenStrings(locale).label });
    groups.push({ id: 'tools', title: titles.tools, items: tools });
  }
  for (const id of guideGroupIds) {
    groups.push({
      id,
      title: titles[id],
      items: guides.filter((g) => guideGroup[g.key] === id).map((g) => ({ href: `/${locale}/${g.slug}`, label: g.label })),
    });
  }

  const shown = groups.filter((g) => g.items.length > 0);
  const lg = size === 'lg';
  return (
    <div className={`grid gap-x-12 ${lg ? 'gap-y-10 md:grid-cols-3' : 'gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8'}`}>
      {shown.map((g) => (
        <section key={g.id}>
          <h3 className={lg ? 'border-b border-sand pb-3 text-lg font-bold' : 'mb-1 text-sm font-semibold text-ink'}>{g.title}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i.href} className={lg ? 'border-b border-sand' : undefined}>
                <Link
                  href={i.href}
                  className={
                    lg
                      ? 'block py-3 font-medium decoration-leaf decoration-2 underline-offset-4 hover:underline'
                      : 'inline-block py-1.5 hover:text-ink'
                  }
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
