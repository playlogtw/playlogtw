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
  /** Verified review body. Paragraphs separated by blank lines. */
  sections?: {
    official: string;
    payments: string;
    bonuses: string;
    games: string;
    verdict: string;
  };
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
  {
    slug: 'jucheng-casino-review-tw',
    name: '鉅城娛樂城',
    aliases: ['鉅城', 'Jucheng Casino'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    officialDomain: null,
    summary: '平台宣稱唯一官網，卻有多個 ofa 網域並存；未揭露經營公司與牌照號碼，165 通報合計 12 件，ofa177.net 已被停止解析。未評分。',
    tags: ['牌照未證實', '165通報', '停止解析', '多網域'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '「鉅城娛樂城」10 筆紀錄合計 12 件（2023–2024）' },
      { label: '警政署遭停止解析涉詐網站資料', url: 'https://data.gov.tw/dataset/176455', checkedAt: '2026-12-17', note: 'www.ofa177.net 於 2026-10 列入停止解析' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '全部離岸／網路博弈執照 2024-12-15 取消' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '鉅城娛樂城官網是哪個？', a: '平台公告宣稱 ofa77.net 為唯一官方網址，但 ofa177.net、ofa277.net、ofa377.net 同時提供相同或高度相同的平台內容，客服 LINE 也有兩組不一致的說法。本站無法確認單一官方入口。' },
      { q: '鉅城有牌照嗎？', a: '平台未揭露經營公司、牌照號碼或持牌主體；PAGCOR 已取消全部離岸網路博弈執照，其認證名單查無鉅城。牌照宣稱未能查證。' },
      { q: '為什麼沒有評分？', a: '本站未做儲值或出金測試，出金速度與成功率無一手樣本，因此不評分，只列查證事實。' },
    ],
    sections: {
      official: '平台首頁公告宣稱「唯一官方網址：ofa77.net」，但同一公告同時出現在 ofa177.net、ofa277.net、ofa377.net，四個網域提供相同或高度相同的平台內容；聯絡資料寫的網域與 LINE 又與首頁公告不一致。法院判決曾把 ofa177.net 子網域記載為鉅城代理招攬連結，也有玩家因在 ofa377.net 下注被判罰金。\n\n「關於我們」未揭露公司名稱、登記號碼、地址或牌照號碼。PAGCOR 官方已公告全部離岸／網路博弈執照於 2024-12-15 取消，其 2026-11-30 認證名單查無鉅城品牌與網域。',
      payments: '平台公開條款：每日可託售 1 次，單筆 1,000 至 100 萬；首次託售須聯繫客服綁定審核，銀行卡姓名須與註冊姓名一致；儲值須達 1 倍流水。條款並寫明多帳號得凍結帳號及取消勝出遊戲、「不正常的遊戲行為」得沒收盈利、IP 異常帳戶只退最後一筆儲值，平台保留最終解釋及裁決權。\n\n本站未註冊、未儲值、未做出金測試，實際出金速度與成功率未能查證。',
      bonuses: '首儲優惠公開條款：台幣流水為（本金＋優惠禮金）×1 倍，USDT 為 ×10 倍；違規投注扣除所有盈利與優惠點數，套利者扣除所有點數並永久禁用帳號。優惠條件以平台當下公告為準，本站不提供優惠碼或註冊連結。',
      games: '平台自述提供真人、電子、體育、彩票等遊戲；TST、GLI 測試認可宣稱未附證書、受測範圍或日期，未能查證。',
      verdict: '風險重點在身分不透明：多網域並存、經營公司與牌照均未揭露，165 通報合計 12 件且 ofa177.net 已被停止解析（通報與停止解析不等於法院認定詐騙）。在台灣以網際網路賭博財物涉刑法第 266 條罰金。若已儲值，保存網域、餘額、條款與客服對話；被要求再匯保證金或解凍費時先停手並撥 165。',
    },
  },
  {
    slug: 'winbet-yingjia-review-tw',
    name: '贏家娛樂城',
    aliases: ['WINBET', 'WGaming', '贏家'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    officialDomain: null,
    summary: '歷史經營集團機房曾被查獲，起訴書記載調整賠率／機率；165 無相符紀錄。現行網站與歷史經營者是否同一未能證實，條款未能查證。未評分。',
    tags: ['牌照未證實', '機房判決', '條款未查證'],
    evidence: [
      { label: '警政署 165 通報與停止解析資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '以贏家娛樂城、WINBET、WGaming 及候選網域比對均無相符紀錄' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '認證名單查無 WINBET／WGaming' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '贏家娛樂城現在的官網是哪個？', a: '本次查核時 win666.net、wg1888.com 公開頁擷取回傳 HTTP 403，無法以一手頁面確認現行官方網域、條款與客服；判決也未載明這些網域，現行網站與歷史經營者是否同一未能證實。' },
      { q: '贏家有 165 通報嗎？', a: '以品牌名、WINBET、WGaming 與候選網域比對 165 通報及停止解析開放資料，均無相符紀錄。查無不代表安全。' },
      { q: '為什麼沒有評分？', a: '現行條款未能查證，且本站未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '歷史紀錄：判決記載贏家娛樂城早期網址為 wg5015.win666.cc，2022 年臺中機房案的 WINBET 網址為 iwin688.com.tw，起訴書記載機房主管「針對賭客輸贏之金額調整賠率或機率」；順豐集團被認定主要經營 WINBET 並介接 WG 真人百家 API。2026 年另有 RSG-WINBET 起訴新聞（起訴不等於有罪）。\n\n現行 win666.net、wg1888.com 本次擷取回傳 HTTP 403，經營公司、牌照宣稱與條款原文未能查證；判決未載明現行網域，不能憑名稱認定同一經營者。PAGCOR 認證名單查無 WINBET／WGaming。',
      payments: '現行出金條件、限額、KYC 與流水規定因官網擷取受阻未能查證，本站不以評測站轉述代替。歷史判決記載金流曾使用他人銀行帳戶收受賭資；另有冒名客服以「流水」為由拒付的洗錢判決，判決未認定對話者即平台經營者。',
      bonuses: '現行優惠與流水條款未能查證。',
      games: '歷史上與 WG 真人百家有關；現行遊戲供應與 App 情況未能查證。',
      verdict: '165 無相符紀錄是相對少見的一點，但歷史機房判決、調整賠率／機率的起訴書記載，以及現行網站身分與條款無法查證，仍是主要風險。在台灣網路賭博涉刑法第 266 條罰金，已有玩家因此被判罰金。',
    },
  },
  {
    slug: 'rg-fuyou-review-tw',
    name: '富遊娛樂城',
    aliases: ['RG富遊', 'Rich Game', '富遊'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    officialDomain: 'rggo5269.com',
    summary: '判決連結的主站網域有兩起臺中機房判刑與金流洗錢起訴報導；未揭露經營公司，牌照宣稱與 PAGCOR 官方公告牴觸。未評分。',
    tags: ['牌照未證實', '機房判決', '165通報'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '富遊娛樂（Rich Game）4 筆合計 8 件，為其他網域；rggo5269.com 本身無相符通報' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '認證名單查無 rggo5269／Rich Game' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '富遊娛樂城官網是哪個？', a: '法院判決明確把 RG富遊娛樂城與 rggo5269.com 連結；其他自稱富遊的網域與現行經營者關係未能證實。判決證明 2024、2025 年曾有台灣機房以該網域經營，不證明今日控制者相同。' },
      { q: '富遊有牌照嗎？', a: '公開頁未揭露公司或執照號碼；同名頁面的 PAGCOR 牌照宣稱與 PAGCOR 官方取消公告牴觸，MGA 亦無號碼可查。未能查證持有有效牌照。' },
      { q: '為什麼沒有評分？', a: '現行繁中條款全文未能取得，且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '臺中地院兩份判決將 RG富遊娛樂城與 rggo5269.com 連結：2024、2025 年各有臺中機房以該網域招募人員經營、供台灣及越南賭客下注，相關人員判刑。公開頁未揭露法人名稱、登記號碼或地址。\n\nPAGCOR 已取消全部離岸網路博弈執照，認證名單查無 rggo5269／Rich Game；身分未確認的同名頁面宣稱 PAGCOR 牌照，與官方公告牴觸。165 通報 8 件在其他富遊網域，主站網域本身無通報或停止解析紀錄。',
      payments: '現行主站繁中條款全文本次未能取得，託售限額、流水與凍結條文列為未能查證。金流方面，中央社報導檢方起訴金流集團以人頭公司與第三方支付提供 RG富遊等網站儲值入金並多層轉匯（被起訴者為金流集團，不等於平台法人定罪）。本站未做出金測試。',
      bonuses: '現行優惠與流水條款未能查證；推廣頁的快速出金、體驗金說法未證實。',
      games: '平台自述提供真人、電子、體育等遊戲；供應商與 App 情況未能以一手資料查證。',
      verdict: '主要風險是經營主體不透明與司法紀錄：兩起機房判刑、幹部扣押裁定、金流洗錢起訴報導。在台灣網路賭博涉刑法第 266 條罰金，已有玩家被判罰金。165 通報在其他同名網域，辨認網址時須特別小心冒名站。',
    },
  },
  {
    slug: 'dalaoye-review-tw',
    name: '大老爺娛樂城',
    aliases: ['大老爺', 'GM1688'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    officialDomain: 'gm1688.net',
    summary: '網域與條款證據最完整：未宣稱牌照、未揭露經營公司，首儲 5 倍流水，條款含沒收盈利與 IP 異常只退最後一筆。165 通報僅 2 件舊紀錄。未評分。',
    tags: ['未宣稱牌照', '條款公開', '165通報'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: 'oni618.gm1788.net 2 件（2022）；gm1688.net 本身無相符通報' },
      { label: 'gm1688.net 網域註冊資料（RDAP）', url: 'https://rdap.org/domain/gm1688.net', checkedAt: '2026-12-17', note: '2019-01-29 註冊，未揭露註冊人公司' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '大老爺娛樂城官網是哪個？', a: '證據最完整的網域是 gm1688.net（2019 年註冊，多份判決連結此網域）。gm1688.tw 自稱官方但 2026-08 才註冊，身分未能查證，不要混為一談。' },
      { q: '大老爺有牌照嗎？', a: '已讀公開頁未發現 PAGCOR、MGA 或其他牌照宣稱與號碼，也未揭露經營公司。TST／GLI 測試宣稱未附證書，未能查證。' },
      { q: '為什麼沒有評分？', a: '本站未做出金測試，出金可靠性無一手樣本，因此不評分。' },
    ],
    sections: {
      official: 'gm1688.net 自 2019 年註冊，多份法院判決將大老爺娛樂城與此網域連結，包括招攬與客服人員判刑的案件；判決記載最上游經營者身分未認定。公開頁未揭露公司全名、登記地、統一編號或地址，條款僅以「本公司」自稱。\n\n已讀頁面未宣稱任何博弈牌照。165 通報僅 oni618.gm1788.net 2 件（2022 年），gm1688.net 本身無相符通報，停止解析資料亦無相符紀錄。',
      payments: '平台公開條款：首次交易前須與線上客服辦理實名認證；一人一帳號／一 IP，多帳號得凍結並取消勝出遊戲；「不正常的遊戲行為」得沒收盈利（未完整定義）；IP 異常帳戶不得拋售、只退最後一筆儲值且費用由會員承擔；平台保留最終解釋及裁決權。最低託售、每日上限與審核期限未能查證。\n\n「3 分鐘內到帳」為平台宣稱，本站未做出金測試。',
      bonuses: '首儲滿千送千須完成（儲值＋紅利）5 倍流水才可託售，輪盤不計有效押注；其他活動有 12 倍、20 倍流水；同家庭／地址／IP／支付工具僅限一份優惠，違規可取消活動並沒收紅利及盈利。',
      games: '平台自述提供真人、電子、體育、棋牌等遊戲；TST 考核、GLI 測試宣稱未附證書或報告編號，未能查證。',
      verdict: '五家中條款與網域證據最完整、165 紀錄最少，但經營公司未揭露、未宣稱牌照，沒收盈利與只退最後一筆的條款對玩家不利。在台灣網路賭博涉刑法第 266 條罰金。出金可靠性未測試，不予評分。',
    },
  },
  {
    slug: 'tongbo-review-tw',
    name: '通博娛樂城',
    aliases: ['通博', 'TB娛樂城'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    officialDomain: null,
    summary: '判決記載的 tb657.com 已被停止解析，出金帳戶涉洗錢案；被指現行主站 tb668.com 身分未能以一手資料證實，條款全數未能查證。未評分。',
    tags: ['牌照未證實', '停止解析', '條款未查證'],
    evidence: [
      { label: '警政署遭停止解析涉詐網站資料', url: 'https://data.gov.tw/dataset/176455', checkedAt: '2026-12-17', note: 'tb657.com 於 2026-04 列入停止解析' },
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '以通博及候選網域比對無相符通報紀錄' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '全部離岸／網路博弈執照 2024-12-15 取消' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '通博娛樂城官網是哪個？', a: '判決記載的網域是 tb588.net 與 tb657.com，其中 tb657.com 已於 2026-04 被停止解析。被指為現行主站的 tb668.com 本次擷取回傳 HTTP 403，且無一手紀錄連結其經營者，身分未能證實。' },
      { q: '通博有牌照嗎？', a: '未揭露經營公司或牌照號碼；PAGCOR 離岸牌照已全數取消，MGA／CEZA 未能查證。' },
      { q: '為什麼沒有評分？', a: '現行條款全數未能查證，且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '法院判決記載通博娛樂城網域為 ab-ti.tb588.net 與 tb657.com；tb657.com 於 2026-04 被列入停止解析。被指現行主站 tb668.com（2024 年註冊）本次擷取回傳 HTTP 403，裁判書與警政署資料均未將其連結至通博經營者，官方身分未能證實。\n\n裁判書多記載負責人「真實姓名不詳」，未揭露公司全名或登記資料。165 通報資料無相符紀錄。',
      payments: '現行條款因主站擷取受阻全數未能查證。司法紀錄方面，出金帳戶洗錢案兩名被告與通博等十個網站負責人共同供給賭博場所並隱匿所得，各判鉅額洗錢 2 年 4 個月（合計金額為十站總和，非通博單站）；另有詐欺集團冒名通博以「流水量不夠」拒付的判決，判決未認定經營者即詐欺集團。',
      bonuses: '現行優惠與流水條款未能查證。',
      games: '現行遊戲供應與 App 情況未能查證。',
      verdict: '主要風險是身分無法確認：判決網域已被停止解析，現行主站說法無一手證據，條款與客服全數未能查證。在台灣網路賭博涉刑法第 266 條罰金，已有玩家被判罰金並沒收所得。',
    },
  },
];

export const realPlatforms = platforms.filter((p) => !p.isExample);

export const byCategory = (cat: CategorySlug) =>
  realPlatforms
    .filter((p) => p.category === cat)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name, 'zh-TW'));

export const reviewHref = (p: Platform) => `/review/zh-TW/${p.slug}/`;
