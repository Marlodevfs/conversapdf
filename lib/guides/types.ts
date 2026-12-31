import type { Faq } from '@/lib/i18n/ui';

export const guideKeys = ['iphone', 'android', 'photos', 'evidence', 'group', 'print', 'txt', 'save', 'instagram', 'messenger', 'sms', 'imessage', 'telegram', 'snapchat', 'harassment', 'dispute', 'line', 'kakao'] as const;
export type GuideKey = (typeof guideKeys)[number];

export interface GuideSection {
  h: string;
  p?: string[];
  steps?: string[];
  bullets?: string[];
  /** Official sources quoted by the section. */
  links?: { label: string; href: string }[];
}

export interface Guide {
  key: GuideKey;
  slug: string;
  /** Short label used in link lists. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];
  /** Which tool the guide shows: the chat converter (default), the same with the chat shown in the page, or the screenshot tool. */
  tool?: 'viewer' | 'screens';
  /** Date of the last real change of this guide, when it is later than the site's. */
  updated?: string;
  /** A guide that also sells the Evidence edition: a sample to open above the tool, what is included and the price under it. */
  offer?: { lead: string; title: string; included: string[]; price: string; cta: string };
}

export interface GuideChrome {
  guidesTitle: string;
  guidesIntro: string;
  related: string;
  toolTitle: string;
  breadcrumbHome: string;
}
