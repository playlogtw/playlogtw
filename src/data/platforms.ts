export type CategorySlug = 'casino' | 'sportsbook' | 'crypto-casino' | 'social-games';
export type PlatformStatus = 'active' | 'closed' | 'impersonated' | 'pending';

export interface EvidenceSource {
  label: string;
  url?: string;
  checkedAt?: string;
  note?: string;
}

export interface Platform {
  slug: string;
  name: string;
  aliases: string[];
  category: CategorySlug;
  status: PlatformStatus;
  /** Editorial score out of 10. null = not yet reviewed; never invent a score. */
  score: number | null;
  checkedAt: string | null;
  updatedAt: string;
  officialDomain: string | null;
  summary: string;
  tags: string[];
  evidence: EvidenceSource[];
  faq: { q: string; a: string }[];
  /** Example/template entries: excluded from counts, rankings and search index (noindex). */
  isExample?: boolean;
}

export const categories: Record<
  CategorySlug,
  { label: string; short: string; description: string }
> = {
  casino: {
    label: '現金娛樂城',
    short: '娛樂城',
    description: '以現金或等值點數遊玩的線上娛樂城。逐間核對官網、營運公司、牌照自述、條款、付款與出金規則。',
  },
  sportsbook: {
    label: '國際運彩',
    short: '運彩',
    description: '境外體育投注平台。官網已核對不代表在台灣可以使用，須另查所在地限制、付款與出金。',
  },
  'crypto-casino': {
    label: '加密貨幣／USDT 平台',
    short: 'USDT',
    description: '以 USDT 等加密貨幣儲值或提領的平台。先查鏈別、錢包、實名驗證與出金限額。',
  },
  'social-games': {
    label: '社交遊戲',
    short: '社交遊戲',
    description: '遊戲幣不能換現金的社交遊戲，與現金娛樂城分開列示，分數不可互相比較。',
  },
};

/**
 * Single source of truth. Hub, rankings, topics, search and A-Z index are all
 * generated from this array. Real entries are added only after verification.
 * The entries below are TEMPLATE EXAMPLES ONLY (isExample: true): they carry no
 * real score, licence or payout conclusion, are excluded from counts/rankings,
 * and their pages are noindex.
 */
export const platforms: Platform[] = [
  {
    slug: 'example-casino-review-tw',
    name: '範例娛樂城（待查核）',
    aliases: ['Example Casino', '範例'],
    category: 'casino',
    status: 'pending',
    score: null,
    checkedAt: null,
    updatedAt: '2026-12-17',
    officialDomain: null,
    summary: '這是評測模板範例頁，尚未查核任何真實平台，不構成推薦或評價。',
    tags: ['範例', '待查核'],
    evidence: [{ label: '尚無證據來源（範例頁）', note: '正式評測須附官網、條款與查核日期。' }],
    faq: [
      { q: '這頁是真實評測嗎？', a: '不是。這是模板範例，用來示範單篇評測的版面與欄位，內容待逐批查核後才會換成真實資料。' },
      { q: '為什麼沒有評分？', a: '評分必須來自實際查核證據。未查核前一律顯示待查核，不捏造分數。' },
    ],
    isExample: true,
  },
];

export const realPlatforms = platforms.filter((p) => !p.isExample);

export const byCategory = (cat: CategorySlug) =>
  realPlatforms
    .filter((p) => p.category === cat)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name, 'zh-TW'));

export const reviewHref = (p: Platform) => `/review/zh-TW/${p.slug}/`;
