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
  {
    slug: 'jiuzhou-review-tw',
    name: '九州娛樂城',
    aliases: ['九州', 'LEO娛樂城', 'LEO'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    officialDomain: null,
    summary: '判決確認九州後更名 LEO、同屬九州集團，集團案一審判刑可上訴；現行自稱官網至少三處說法不一致，無一能證實由原集團經營，165 通報合計 40 件。未評分。',
    tags: ['牌照未證實', '165通報', '集團判決', '多網域'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '名稱含九州或為 LEO娛樂城者 16 筆紀錄合計 40 件（2022–2024），涉及 15 個網址，未區分自營或冒名' },
      { label: '警政署遭停止解析涉詐網站資料', url: 'https://data.gov.tw/dataset/176455', checkedAt: '2026-12-17', note: '歷史與通報網域逐一比對均無相符紀錄' },
      { label: '臺中地院九州集團案判決新聞稿', url: 'https://tcd.judicial.gov.tw/tw/dl-194824-0f7be34391d24baa94c41961ed3195f2.html', checkedAt: '2026-12-17', note: '認定九州集團經營 LEO、THA、KUBET，一審判決可上訴' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '全部離岸／網路博弈執照 2024-12-15 取消，認證名單查無九州／LEO' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '九州娛樂城官網是哪個？', a: '查核時至少 888k.com.tw、ts775.com.tw、tt-777.com 三處自稱九州／LEO 官方，內容混有其他品牌且說法互相不一致；888k.com.tw 幫助中心稱官網首頁為 ts777.net，但該網域已重新註冊。本站無法確認單一現行官方入口。' },
      { q: '九州有牌照嗎？', a: '自稱官網的 888k.com.tw 宣稱 CEZA 牌照編號 NO.CF-163，但未揭露公司登記資料，也無公開官方登記冊可核對該編號；PAGCOR 認證名單查無九州／LEO。牌照宣稱未能查證。' },
      { q: '為什麼沒有評分？', a: '現行經營者身分未能確認，且本站未做儲值或出金測試，因此不評分，只列查證事實。' },
    ],
    sections: {
      official: '法院判決記載「九州娛樂城」後更名為「LEO娛樂城」，歷史網址包括 ka77.net 與 888k.com.tw；臺中地院 2026-10-02 新聞稿認定九州集團經營管理 LEO、THA、KUBET 等線上賭博網站，集團負責人一審判刑 11 年 8 月，全案可上訴、尚未確定。歷史上另有代理招攬判刑與玩家罰金案件，也有早期經營指控獲判無罪的案件，須依個案區分。\n\n現行身分無法確認：自稱官網的 888k.com.tw 網域註冊人組織為 Zhuhai Gaomai Technology Co., Ltd.，未顯示九州集團公司；其條款稱業務由「Jiu Zhou Technologies」及 CEZA 授權監管之公司負責，未揭露登記號碼、地址或負責人。多個歷史網域已重新註冊並轉作無關用途，舊連結可能已非原平台。「結束營業、退出台灣市場」等說法僅見推廣站轉述，未能查證。',
      payments: '自稱官網的 888k.com.tw 公開條款未載明提款限額、次數、優惠流水倍數或 KYC 文件清單，僅稱提款將完成在會員指定銀行帳戶；條款並寫明不公平下注等情形平台得終止帳號、爭議由平台最終決定、服務暫停或終止不負賠償責任。\n\n歷史金流方面，法院新聞稿記載集團曾以 OnePaid 與 1177PAY 第三方支付串接金流。本站未註冊、未儲值、未做出金測試，現行出金速度與成功率未能查證。',
      bonuses: '現行優惠與流水條款未能查證；推廣頁的體驗金、首儲贈送與出款宣稱未經測試，不予證實。本站不提供優惠碼或註冊連結。',
      games: '判決記載集團旗下有 LEO、THA、KUBET 等網站；現行自稱官網站的遊戲供應與 App 情況未能以一手資料查證。',
      verdict: '風險重點在身分斷裂：原集團已有法院判決紀錄，但現行自稱官網者無一能證實由原集團經營，牌照宣稱無從核對，165 通報合計 40 件涉及 15 個網址（通報不等於法院認定詐騙）。在台灣以網際網路賭博財物涉刑法第 266 條罰金，已有玩家因此被判罰金。若已儲值，保存網域、餘額、條款與客服對話；被要求再匯保證金或解凍費時先停手並撥 165。',
    },
  },
  {
    slug: 'kaixuan-review-tw',
    name: '凱旋娛樂城',
    aliases: ['凱旋'],
    category: 'casino',
    status: 'pending',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    officialDomain: null,
    summary: '以一手來源無法確認現行面向台灣現金玩家的凱旋娛樂城官方網站；同名候選站多為 2026 年新註冊的範本頁，經營公司、牌照與條款全數未能查證。未評分。',
    tags: ['身分未確認', '牌照未證實', '條款未查證'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '無凱旋娛樂城紀錄；唯一含凱旋者為凱旋門（L’Arc Macau）2 件，屬不同品牌' },
      { label: '警政署遭停止解析涉詐網站資料', url: 'https://data.gov.tw/dataset/176455', checkedAt: '2026-12-17', note: '無凱旋或候選網域相符紀錄' },
      { label: 'chinese-kaixuan.com 網域註冊資料（RDAP）', url: 'https://rdap.org/domain/chinese-kaixuan.com', checkedAt: '2026-12-17', note: '2026-05-20 才註冊，與其自稱 2011 年創立的時間軸不一致' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '認證名單查無凱旋或候選網域' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '凱旋娛樂城官網是哪個？', a: '未能確認。查核時可達的同名站如 chinese-kaixuan.com、global-kaixuan.com 均為 2026 年新註冊，內容為範本式頁面，未見台灣現金娛樂城條款，其中一站的隱私政策主體甚至是攝影公司；舊連結指向的 vg168.cc 已無法連線。' },
      { q: '凱旋有 165 通報或法院判決嗎？', a: '165 通報與停止解析資料均無凱旋娛樂城相符紀錄（凱旋門為不同品牌）；本次查詢司法院裁判書與主流媒體亦未查得指名凱旋娛樂城的經營者、代理或玩家判決。查無不代表安全。' },
      { q: '為什麼沒有評分？', a: '連現行官方網站都無法確認，經營公司、牌照與條款無一手文本可查，因此不評分，本頁狀態列為待確認。' },
    ],
    sections: {
      official: '截至查核日，以一手來源無法確認一個現行、面向台灣現金玩家的「凱旋娛樂城」官方網站。候選網域逐一核對：vg168.cc 連線空回應且 RDAP 無註冊資料；chinese-kaixuan.com 自稱凱旋娛樂（中國）官方網站，但網域 2026-05-20 才註冊，與其自稱 2011 年創立不一致；global-kaixuan.com 自稱凱旋娛樂官方網站，隱私政策主體卻寫為攝影公司 LuxeLens Studio；其餘同名網域或連線失敗、或內容不穩定。\n\n候選站彼此未互相連結，也未共同揭露同一經營主體，無一手證據證明任一者是台灣現金平台的官方站。PAGCOR 認證名單與 MGA 官方站搜尋均無相符紀錄。此結論是身分未能確認，不等於該品牌不存在，也不等於安全或詐騙。',
      payments: '無可確認的現行官方站，因此沒有可歸屬於凱旋娛樂城的出金上限、KYC、流水或凍結沒收條款文本可引用，全數未能查證。本站不以評測站轉述代替。',
      bonuses: '現行優惠與流水條款未能查證。',
      games: '現行遊戲供應與 App 情況未能查證；候選站的範本式遊戲資訊不能視為該品牌的遊戲內容。',
      verdict: '主要風險是名稱可被任意套用：多個 2026 年新註冊的 kaixuan 網域自稱官方、內容拼湊且主體不一致。任何自稱凱旋娛樂城官方的連結，都應先核對經營主體與條款，不能只看名稱。在台灣網路賭博涉刑法第 266 條罰金。若有人以此名義要求儲值或再匯保證金、解凍費，先停手並撥 165。',
    },
  },
  {
    slug: 'taojin-review-tw',
    name: '淘金娛樂城',
    aliases: ['淘金', 'GOLD PUSH', 'GR66'],
    category: 'casino',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    officialDomain: 'dbi88.gr66.net',
    summary: '主站可達且條款公開，但未揭露經營公司、主站未宣稱牌照；多個同名網域並存且客服說法不一，165 無相符紀錄，同名判決與現行平台無證據連結。未評分。',
    tags: ['未宣稱牌照', '條款公開', '多網域'],
    evidence: [
      { label: '警政署 165 通報與停止解析資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '以淘金及全部候選網域比對，通報與停止解析均無相符紀錄；查無不代表安全' },
      { label: 'gr66.net 網域註冊資料（RDAP）', url: 'https://rdap.org/domain/gr66.net', checkedAt: '2026-12-17', note: '2017-01-24 註冊，未揭露註冊人公司' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '認證名單查無淘金、GOLD PUSH 與候選網域' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '淘金娛樂城官網是哪個？', a: '查核時 gr66.net 轉址至 dbi88.gr66.net，首頁與條款均為淘金娛樂城；另有 gr888.net、gr2727.com 共用同一組客服帳號，gr6667.com 則列不同的客服帳號。各網域的法律關係未能查證，僅憑名稱無法分辨官方入口。' },
      { q: '淘金有牌照嗎？', a: '主站公開頁未宣稱持有任何博彩牌照，也未揭露經營公司；宣傳站宣稱持有合法牌照，但未寫發照機關、號碼或持牌公司。PAGCOR 認證名單查無本品牌與網域，牌照未能查證。' },
      { q: '為什麼沒有評分？', a: '本站未做儲值或出金測試，出金可靠性無一手樣本，因此不評分。' },
    ],
    sections: {
      official: 'gr66.net（2017 年註冊）轉址至 dbi88.gr66.net，首頁、優惠、客服與網站聲明均在此網域，頁尾標示「© 淘金娛樂城 GOLD PUSH」。公開頁未揭露經營公司名稱、登記地、統一編號、地址或聯絡方式，條款僅以「本公司」自稱。\n\n同名網域至少還有 gr888.net、gr2727.com、gr9453.com、gr6667.com，其中 gr6667.com 的客服帳號與主站不同；共用客服或互連只能證明技術或推廣關聯，不能證明同一法律主體。165 通報與停止解析均無相符紀錄。法院的「淘金樂娛樂城」（2015 年）與「淘金網」（2017 年）案件，名稱、經營者與時期均與現行主站不同或無法連結，不得歸給現行平台。',
      payments: '平台公開條款：出售點數單筆最少 1,000 點，每日 1 次免手續費，之後每次收 45 點加出售點數 1%，投注量須達儲值量 1 倍；但首頁活動摘要卻寫 24 小時出售免手續費，與優惠頁不一致。公開頁未見單筆或單日提領上限與審核期限。出金前須完成手機驗證與實名認證並綁定本人銀行帳號。\n\n凍結沒收文字主要在各優惠注意事項：無風險投注、對打、套利等行為，平台得沒收彩金並凍結帳戶；多個活動保留最終解釋權。本站未做出金測試，實際到帳速度與成功率未能查證。',
      bonuses: '公開活動條款：首存 1,000 點送 500 點，須有效投注量達 6,000 分才可申請出售；體驗金活動標題與內文金額不一致，提領須有效投注量與錢包點數均超過 6,000，最高領 2,000 點且剩餘點數歸零；返水與 USDT 加贈均須 1 倍流水。優惠條件以平台當下公告為準，本站不提供優惠碼或註冊連結。',
      games: '平台自述提供真人、電子、體育、彩票等遊戲廳別；供應商與 App 情況未能以一手資料查證。',
      verdict: '主站與條款可公開查核、165 無紀錄，但經營公司未揭露、主站未宣稱牌照，多網域與客服說法不一是辨認風險，手續費說法前後矛盾亦須留意。在台灣網路賭博涉刑法第 266 條罰金。出金可靠性未測試，不予評分。',
    },
  },
  {
    slug: 'jinhaoyun-review-tw',
    name: '金好運娛樂城',
    aliases: ['金好運', 'GoodLuck777'],
    category: 'social-games',
    status: 'active',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    officialDomain: 'goodluck777.com',
    summary: '台灣公司經營的社交型遊戲，官方不提供遊戲幣兌現，與現金娛樂城分開列示；主要風險是第三方幣商私下買賣遊戲幣與同名冒名站。未評分。',
    tags: ['社交遊戲', '公司已揭露', '幣商風險', '165通報'],
    evidence: [
      { label: '金好運使用者合約（官網公開頁）', url: 'https://www.goodluck777.com/userRule?tab=contract', checkedAt: '2026-12-17', note: '揭露企業經營者為超遊國際有限公司；虛擬遊戲幣單向兌換、禁止買賣' },
      { label: 'App Store 金好運頁面', url: 'https://apps.apple.com/tw/app/id1267732467?l=zh', checkedAt: '2026-12-17', note: '開發者 ARC PLAY LTD CO.，說明不提供現金交易賭博、無機會贏得現金' },
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '同名 kca888.com 2 件（2022）；goodluck777.com 本身無紀錄' },
      { label: '臺中地院幣商買賣遊戲幣判決', url: 'https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TCDM%2c111%2c%e9%87%91%e7%b0%a1%2c23%2c20220221%2c1&ot=in', checkedAt: '2026-12-17', note: '第三方幣商以金好運等遊戲招攬買賣遊戲幣兌現，營運者非被告' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '以網際網路賭博財物處 5 萬元以下罰金；官方遊戲本身不提供兌現' },
    ],
    faq: [
      { q: '金好運娛樂城是現金版嗎？', a: '不是。官方條款明示提供購買虛擬遊戲幣的付費服務、不具備現金交易賭博功能，點數兌換遊戲幣為單向兌換，無法轉換回真實點數或現金。本站因此歸入社交遊戲，與現金娛樂城分開列示。' },
      { q: '金好運的經營公司是誰？', a: '使用者合約揭露企業經營者為超遊國際有限公司，App 商店開發者為 ARC PLAY LTD CO.，法院判決亦記載超遊國際經營金好運娛樂城。官網未宣稱持有博弈牌照，其自我定位為非現金交易遊戲。' },
      { q: '為什麼沒有評分？', a: '社交遊戲與現金娛樂城的風險結構不同，本站未做付費或退費測試，因此不評分，只列查證事實。' },
    ],
    sections: {
      official: '官方網站為 goodluck777.com，使用者合約明載企業經營者為超遊國際有限公司，App Store 與 Google Play 開發者均為 ARC PLAY LTD CO.；鈊象電子官方文件將金好運列為其網路遊戲主要 App 之一，但「IGS 正版授權」的具體法律關係未能以一手文件查證。\n\n官網未宣稱持有 PAGCOR、MGA 或其他博弈牌照，PAGCOR 認證名單亦查無本品牌；平台自我定位為非現金交易遊戲。165 通報僅同名 kca888.com 2 件（2022 年），與官方網域無證據連結；官方網域本身無通報或停止解析紀錄。',
      payments: '官方不提供出金或兌現，因此沒有出金上限與流水條款。付費購買的虛擬遊戲幣為單向兌換；契約終止時，未使用之付費點數扣除必要成本 37% 後於 30 日內退還，因公司停止營運而終止者不得扣除。\n\n平台禁止買賣遊戲幣與帳號，違者停權、情節嚴重者終止契約；終止契約時遊戲戰績與虛擬物品全數歸零。本站未做付費或退費測試。',
      bonuses: '首頁促銷宣稱未註冊驗證，活動條件以官網公告為準；社交遊戲無現金流水或出金門檻。',
      games: '社交型遊戲，遊戲幣不能換現金。客服專區設有機率揭露頁面連結，但本次未取得完整內容，各遊戲機率揭露範圍未能查證。',
      verdict: '與現金娛樂城不同，金好運的官方系統不兌現、經營公司有揭露；主要風險在官方系統之外：法院判決與媒體報導均記載第三方幣商以金好運等遊戲私下買賣遊戲幣兌現，營運者非該等案件被告，但玩家參與場外買賣可能涉賭博與詐騙風險，平台亦明文禁止並得停權歸零。另有同名站與冒充客服的風險，認明官方網域 goodluck777.com。',
    },
  },
  {
    slug: 'yabo-review-tw',
    name: '亞博娛樂城',
    aliases: ['亞博', 'YABO', '亞博體育'],
    category: 'casino',
    status: 'closed',
    score: null,
    checkedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    officialDomain: null,
    summary: '國際品牌名義上 2022 年已關閉；台灣現行落地頁 yabo-tw.com 實際把註冊導向富遊，非獨立平台，未揭露經營公司與牌照號碼。未評分。',
    tags: ['非獨立平台', '導流富遊', '牌照未證實'],
    evidence: [
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-17', note: '亞博娛樂城與 yabo-tw.com 無相符紀錄；名稱相近的亞博國際 9 筆合計 11 件，身分未連結' },
      { label: 'Dark Reading 亞博體育贊助與關閉報導', url: 'https://www.darkreading.com/threat-intelligence/chinese-forced-labor-ring-sponsors-football-clubs-hides-behind-stealth-tech', checkedAt: '2026-12-17', note: '報導原品牌名義上 2022 年關閉；相關指控屬媒體與研究機構說法，非台灣法院認定' },
      { label: 'yabo-tw.com 網域註冊資料（RDAP）', url: 'https://rdap.org/domain/yabo-tw.com', checkedAt: '2026-12-17', note: '2021-12-22 註冊，未揭露註冊人公司' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-17', note: '全部離岸／網路博弈執照 2024-12-15 取消，認證名單查無亞博' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-17', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '亞博娛樂城還在營運嗎？', a: '國際品牌 YABO／亞博體育名義上已於 2022 年關閉（媒體報導）。台灣現行可達的 yabo-tw.com 是落地導流頁，公告與富遊娛樂城合作，登入、註冊與 App 連結都指向富遊網域，不是名為亞博的獨立帳戶系統。本站因此列為已停業／非獨立平台。' },
      { q: '亞博有牌照嗎？', a: '落地頁條款宣稱由菲律賓政府授權監管，但未寫授權機關、持牌公司或執照編號，且與 PAGCOR 取消全部離岸牌照的官方公告牴觸；認證名單查無亞博。牌照宣稱未能查證。' },
      { q: '為什麼沒有評分？', a: '台灣頁面並非獨立平台，實際進入的是富遊，出金條件須看富遊規則；本站未做註冊或出金測試，因此不評分。' },
    ],
    sections: {
      official: '國際品牌 YABO／亞博體育曾大規模贊助歐洲足球，Dark Reading 2024 年報導其名義上已於 2022 年關閉，其後由其他品牌延續；報導所引人口販運、強迫勞動與洗錢指控屬媒體與研究機構說法，非台灣法院認定。\n\n台灣現行 yabo-tw.com 自稱亞博台灣官方網站，公告已與富遊娛樂城建立合作，其登入、註冊、開始遊玩與 App 連結均指向富遊網域 rggo5269.com，社群連結亦為富遊帳號。換言之，在該頁註冊實際進入的是富遊平台。落地頁未揭露公司全名、登記號碼、地址或牌照號碼，原品牌是否授權此頁未能查證。165 通報中亞博娛樂城與 yabo-tw.com 無相符紀錄；名稱相近的「亞博國際」通報 11 件與假投資詐騙判決，身分均未與本頁連結。',
      payments: '落地頁條款寫明多帳號或同 IP 使用不同帳號，平台得凍結帳號、收回盈利且不退本金；套取紅利者得凍結或取消帳戶及結餘；不公平下注得終止帳號，爭議由平台最終決定。但條款未載明出金限額、次數、手續費、流水倍數或 KYC 文件清單。\n\n實際註冊後適用的是富遊平台規則，本站未註冊測試，出金速度與成功率未能查證。法院曾就台灣客服據點與大陸亞博娛樂城合作案判被告賭博、洗錢部分無罪，並明言難確認亞博體育就是亞博娛樂城；另有詐騙集團冒用亞博娛樂城名義租卡的判決，判決未認定行為人為平台人員。',
      bonuses: '落地頁優惠與流水條款未能查證；評測站所稱體驗金與最低出款額僅見於聯盟站，不予採用。本站不提供優惠碼或註冊連結。',
      games: '落地頁以體育與娛樂城自述，但實際遊玩進入富遊平台；原品牌贊助宣稱的現行有效性與授權關係未能查證。',
      verdict: '重點是不要把落地頁當成獨立的亞博平台：原國際品牌名義上已關閉，台灣頁面把使用者導向富遊，經營公司與牌照均未揭露，合作的法律形式與資金保管責任亦未說明。富遊本身的查核見本站富遊娛樂城頁。在台灣網路賭博涉刑法第 266 條罰金；遇到冒用亞博名義租卡或要求匯款者，先停手並撥 165。',
    },
  },


  {
    slug: 'pinnacle-review-tw',
    name: 'Pinnacle',
    aliases: ['畢諾克', 'Pinnacle Sports'],
    category: 'sportsbook',
    status: 'active',
    score: null,
    checkedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    officialDomain: 'pinnacle.com',
    summary: '官網同時出現兩套營運主體與牌照敘述（Anjouan／Curaçao）且未說明關係；台灣未被條款點名限制，但概括禁止於違法地區使用。未評分。',
    tags: ['牌照待複核', '主體不一致', '冒名判決'],
    evidence: [
      { label: 'Pinnacle 條款（Curaçao 版）', url: 'https://www.pinnacle.com/en/future/termsandconditions/curacao', checkedAt: '2026-12-18', note: '限制國家未列台灣，概括禁止違法地區使用' },
      { label: 'Anjouan Gaming 公開名冊', url: 'https://anjouangaming.com/public-register/', checkedAt: '2026-12-18', note: '驗證頁顯示 VALID 但 seal 已過期、登記網站欄空白' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-18', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: 'Pinnacle 接受台灣玩家嗎？', a: '條款限制名單未列台灣，但明文禁止自線上博弈違法地區存取使用，並將合法性判斷責任歸於使用者。台灣網路賭博涉刑法第 266 條，不能以未列名推論合法。' },
      { q: 'Pinnacle 的牌照有效嗎？', a: '官網頁尾稱 Balder Media Ltd 持 Anjouan 牌照，驗證頁顯示 VALID 但 seal 已過期；條款另稱 Ragnarok Corporation N.V. 持 Curaçao 牌照，本次未取得 Curaçao 名冊原文核對。兩套敘述關係未說明，牌照狀態待複核。' },
      { q: '為什麼沒有評分？', a: '牌照與主體狀態待複核，且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '官網同時出現兩套敘述：頁尾與客服中心稱 pinnacle.com 由 Balder Media Ltd（貝里斯）營運、持 Anjouan 牌照 ALSI-202412052-FI2；條款稱由 Impyrial Holdings Ltd 經營、Ragnarok Corporation N.V.（Curaçao）持牌照 OGL/2023/105/0084。官網未公開說明兩者關係。\n\nAnjouan 驗證頁顯示 VALID，但 seal 已過期且登記網站欄空白；Curaçao 名冊原文未取得，牌照現行狀態未能以一手名冊證實。台灣法院有多件冒用「畢諾克（Pinnacle）線上運彩」名義租借人頭帳戶的幫助詐欺判決，未認定 Pinnacle 本公司涉案。',
      payments: '條款：投注前須完成身分驗證，存提合計達門檻追加 KYC，30 天未交文件停權；存款至少 1 倍流水才可提款，未達 3 倍收 10% 或 USD 20 孰高；原則退回原存款方式。平台得無理由關戶，違規、多帳戶等得沒收資金；賠償上限 €500；爭議須 3 天內以註冊 email 提出。\n\n各付款方式提款限額與費用未能查證，本站未做出金測試。',
      bonuses: '現行優惠與流水條款未能查證；本站不提供優惠碼或註冊連結。',
      games: '以體育博彩為主，條款亦涵蓋賭場產品；供應商情況未能以一手資料完整查證。',
      verdict: '主要風險是主體與牌照敘述不一致、牌照狀態待複核，以及沒收與賠償上限條款。台灣未被點名限制不等於合法，網路賭博涉刑法第 266 條罰金。165 列名本次未能直接查證，上線前應下載 CSV 複核。',
    },
  },
  {
    slug: 'bet365-review-tw',
    name: 'bet365',
    aliases: ['bet365體育', 'Hillside'],
    category: 'sportsbook',
    status: 'active',
    score: null,
    checkedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    officialDomain: 'bet365.com',
    summary: '英國與直布羅陀牌照可在監管名冊核到，但合約主體依市場而異；條款未明文開放台灣、不收台幣轉帳、禁止 VPN。未評分。',
    tags: ['牌照可查', '台灣未開放', '禁VPN'],
    evidence: [
      { label: 'UK Gambling Commission 名冊（體育）', url: 'https://www.gamblingcommission.gov.uk/public-register/business/detail/55148', checkedAt: '2026-12-18', note: 'Hillside (UK Sports) ENC 牌照 Active' },
      { label: '直布羅陀監管名冊', url: 'https://gamblingdivision.gov.gi/licence-holders', checkedAt: '2026-12-18', note: 'RGL 129/130 列於 Hillside (Gibraltar) Ltd' },
      { label: 'bet365 繁中條款', url: 'https://help.bet365.com/s/tch/terms-and-conditions', checkedAt: '2026-12-18', note: '未點名台灣，禁止 VPN 隱藏位置' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-18', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: 'bet365 可以在台灣使用嗎？', a: '條款未點名台灣，但說明頁適用國家清單未含台灣、不接受台幣銀行轉帳，並禁止以 VPN 隱藏位置。台灣網路賭博涉刑法第 266 條，境外牌照不等於台灣許可。' },
      { q: 'bet365 有牌照嗎？', a: '英國 UKGC 名冊兩張牌照狀態 Active，直布羅陀名冊列 RGL 129/130；但合約主體依市場而異，繁中條款主體名與直布羅陀名冊名不一致，關係未能查證。' },
      { q: '為什麼沒有評分？', a: '台灣存取狀態未測試、165 紀錄未能查證，且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: 'bet365.com 註冊於 1999 年。英國 UK Gambling Commission 名冊列 Hillside (UK Sports) ENC 與 Hillside (UK Gaming) ENC 兩張牌照，狀態 Active；2024 年曾因反洗錢與社會責任缺失達成監管和解合計 £582,120。直布羅陀名冊列 Hillside (Gibraltar) Ltd 與 RGL 129/130，號碼與繁中條款相符，但公司名與條款合約主體不同。\n\n台灣法院有玩家經本地第三方支付參與「BET365 職業運動簽賭網站」被判罰金的舊案，判決未認定 bet365.com 營運商為被告。',
      payments: '條款：須完成身分、地址、位置與資金來源驗證，未完成可限制或凍結帳戶並可能扣留資金；提款原路退回、無每日上限但各方式有單筆上限；休眠 365 天後每月扣管理費。參與非法或被禁止活動者，平台可不退還款項、扣留餘額並追回彩金。\n\n提款手續費未明載，本站未做出金測試。',
      bonuses: '優惠條款依地區版本而異，台灣適用情況未能查證；本站不提供優惠碼或註冊連結。',
      games: '體育投注為主，另有娛樂場、真人、撲克等產品，依市場由不同主體營運。',
      verdict: '牌照可查是相對透明的一點，但對台灣讀者：條款未明文開放、適用清單未含台灣、不收台幣轉帳、禁止 VPN，網路賭博涉刑法第 266 條。165 是否有紀錄本次未能查證，不得宣稱查無。',
    },
  },
  {
    slug: 'dafabet-review-tw',
    name: 'Dafabet',
    aliases: ['大發', 'Dafa'],
    category: 'sportsbook',
    status: 'active',
    score: null,
    checkedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    officialDomain: 'dafabet.com',
    summary: '條款明文將 Taiwan 列入禁止地區，台灣使用者註冊即違約；Curaçao 牌照效期已屆滿、續發未證實。未評分。',
    tags: ['台灣禁止地區', '牌照效期屆滿', '沒收條款'],
    evidence: [
      { label: 'Dafabet 條款', url: 'https://www.dafabet.com', checkedAt: '2026-12-18', note: '第 4.3.1 條 Taiwan 列入 Prohibited Jurisdictions' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-18', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: 'Dafabet 接受台灣玩家嗎？', a: '不接受。條款明文將 Taiwan 列入禁止地區，台灣使用者註冊即屬違約，平台得依條款關戶並沒收款項。' },
      { q: 'Dafabet 的牌照有效嗎？', a: '官網稱營運商 Osmila N.V. 依庫拉索法規營運；CGA 名冊列其 B2C 牌照效期至 2026-10-15、狀態評估中，效期已屆滿且續發未證實。' },
      { q: '為什麼沒有評分？', a: '台灣為禁止地區且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '官網條款載明主站 dafabet.com 依庫拉索法規營運，營運商 Osmila N.V.。CGA 名冊列其 B2C 牌照 OGL/2024/1276/0583，效期至 2026-10-15、狀態「Assessment in progress」，查核日時效期已屆滿、續發未證實；官網舊牌照號未於現行名冊核對到。曼島現行名冊查無 Dafabet。\n\n條款第 4.3.1 條明文將 Taiwan 列入 Prohibited Jurisdictions。',
      payments: '條款：平台得要求公證身分證件、地址證明與銀行資料，查核期間得限制提款；提款須同入金方式、無紅利須投注存款 1 倍。沒收條款嚴苛：資料不實立即關戶沒收全部款項、閒置 12 個月關戶沒收、違約或詐欺餘額不退還。\n\n付款頁未見台幣通道，本站未做出金測試。',
      bonuses: '優惠條款依地區而異，台灣為禁止地區，不適用；本站不提供優惠碼或註冊連結。',
      games: '體育投注與娛樂場產品；台灣地區不開放。',
      verdict: '對台灣讀者結論明確：條款明文禁止台灣，註冊即違約且有沒收條款，網路賭博另涉刑法第 266 條。牌照效期屆滿待審，續發狀態須複核。165 紀錄本次未能查證。',
    },
  },
  {
    slug: '188bet-review-tw',
    name: '188BET',
    aliases: ['188博金寶', 'taptap'],
    category: 'sportsbook',
    status: 'closed',
    score: null,
    checkedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    officialDomain: null,
    summary: '品牌已於 2025 年改名 taptap，歷史牌照全數終止（曼島繳回、PAGCOR 取消），現行牌照未能查證，不可呈現為持牌平台。未評分。',
    tags: ['已改名', '牌照終止', '條款未查證'],
    evidence: [
      { label: 'Isle of Man GSC 前持牌人名冊', url: 'https://www.isleofmangsc.com', checkedAt: '2026-12-18', note: 'Cube Limited 牌照 2007–2024，狀態 Surrendered' },
      { label: 'PAGCOR 離岸博弈牌照取消公告', url: 'https://www.pagcor.ph/offshore-gaming.php', checkedAt: '2026-12-18', note: '全部境外／網路博弈牌照 2024-12-15 取消' },
      { label: '警政署 165 假投資（博弈）網站通報資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-18', note: '188bet／taptap 逐字比對無紀錄' },
      { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-18', note: '網路賭博財物處 5 萬元以下罰金' },
    ],
    faq: [
      { q: '188BET 還在營運嗎？', a: '業者 2025-07 新聞稿宣佈 188BET 自 2025-07-01 改名 taptap，營運者 CyberArena（貝里斯）。188bet.com 條款頁本次無法取得，現行服務狀態未能查證。' },
      { q: '188BET 有牌照嗎？', a: '歷史牌照已終止：曼島牌照 2024 年繳回，PAGCOR 境外牌照 2024-12-15 全數取消；貝里斯官方稱目前無業者在當地持牌。現行牌照未能查證。' },
      { q: '為什麼沒有評分？', a: '品牌已改名、條款未能取得且未做出金測試，因此不評分。' },
    ],
    sections: {
      official: '業者 GlobeNewswire 新聞稿（2025-07-28）宣佈 188BET 自 2025-07-01 改名 taptap，營運者 CyberArena，地址在貝里斯，官網 taptap.asia。Isle of Man GSC 前持牌人名冊列 Cube Limited 牌照至 2024-03-19，狀態 Surrendered；PAGCOR 2024 年證實遷移菲律賓，但其境外牌照已於 2024-12-15 全數取消。貝里斯投資部公告稱目前無任何業者在貝里斯持線上博弈牌照。\n\n165 兩份資料逐字比對 188bet／taptap 均無紀錄；司法院未查得相關判決。',
      payments: '188bet.com 與 taptap.asia 條款頁本次均無法唯讀取得，台灣地區限制、KYC、提款限額、關戶與沒收條款全部未能查證。本站未做出金測試。',
      bonuses: '現行優惠條款未能查證；本站不提供優惠碼或註冊連結。',
      games: '歷史上以體育投注為主；改名後產品情況未能查證。',
      verdict: '188BET 已改名且歷史牌照全數終止，現行牌照與條款未能查證，不可呈現為持牌平台。搜尋到的同名仿冒站須特別小心。台灣網路賭博涉刑法第 266 條罰金。',
    },
  },
  {
  slug: '1xbet-review-tw',
  name: '1xBet',
  aliases: ['1xBET'],
  category: 'sportsbook',
  status: 'active',
  score: null,
  checkedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  officialDomain: '1xbet.com',
  summary: 'Curaçao 牌照可在監管機關證書頁核到（Caecus N.V.，Active），但台灣有選舉賭盤金流起訴案，經手逾 5.3 億元；現行條款原文未能取得。未評分。',
  tags: ['牌照可查', '選舉賭盤起訴', '條款未查證'],
  evidence: [
    { label: 'Curaçao Gaming Authority 證書頁', url: 'https://cert.cga.cw/token?id=493', checkedAt: '2026-12-18', note: 'Caecus N.V. 牌照 OGL/2024/1262/0493，狀態 Active，核准網域含 1xbet.com' },
    { label: '中央社：跨國選舉賭盤起訴 14 人', url: 'https://www.cna.com.tw/news/asoc/202611270210.aspx', checkedAt: '2026-12-18', note: '1xBET 開台灣選舉賭盤，台灣金流網絡經手逾 5.3 億元被起訴' },
    { label: '警政署 165 通報與停止解析資料', url: 'https://data.gov.tw/dataset/160055', checkedAt: '2026-12-18', note: 'CSV 逐字比對 1xbet 均無相符紀錄' },
    { label: '刑法第 266 條', url: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=266&pcode=C0000001', checkedAt: '2026-12-18', note: '網路賭博財物處 5 萬元以下罰金' },
  ],
  faq: [
    { q: '1xBet 有牌照嗎？', a: 'Curaçao Gaming Authority 證書頁顯示 Caecus N.V. 持牌照 OGL/2024/1262/0493、狀態 Active，核准網域含 1xbet.com。但 Curaçao 牌照不使台灣境內網路賭博合法。' },
    { q: '1xBet 可以在台灣使用嗎？', a: '現行條款原文未能取得，台灣是否列入限制名單未能查證。可以確定的是台灣網路賭博涉刑法第 266 條，且 2026 年有 1xBET 台灣選舉賭盤金流案起訴 14 人。' },
    { q: '為什麼沒有評分？', a: '條款原文未能查證，且未做出金測試，因此不評分。' },
  ],
  sections: {
    official: 'Curaçao Gaming Authority 證書頁載明：Caecus N.V.（Curaçao 公司編號 163779）自 2024-11-07 起持牌照 OGL/2024/1262/0493，狀態 Active，核准網域含 1xbet.com 等 15 個。牌照僅證明 Curaçao 授權，不代表台灣合法。\n\n台灣紀錄方面，中央社 2026-11-27 報導新北地檢署起訴 14 人：境外網站 1xBET 開設台灣地方大選與市長選舉賭盤，被告提供帳戶作為台灣賭客出入金管道，經手金流逾 5.3 億元。起訴不等於有罪，被起訴者為台灣金流網絡，報導未認定 Caecus N.V. 本公司為被告。165 通報與停止解析 CSV 逐字比對均無 1xbet 相符紀錄，查無不代表安全。',
    payments: '現行條款原文因網站地區封鎖擷取未能取得，KYC 文件、提款限額與費用、流水、凍結／沒收條款均未能查證，不以評測站轉述代替。本站未註冊、未存款、未做出金測試。',
    bonuses: '現行優惠與流水條款未能查證；本站不提供優惠碼或註冊連結。',
    games: '以體育投注為主，另有娛樂場等產品；供應商情況未能以一手資料完整查證。',
    verdict: '牌照可在監管機關證書頁核到是相對透明的一點，但對台灣讀者風險明確：選舉賭盤金流案顯示其台灣出入金網絡已被檢方起訴，網路賭博涉刑法第 266 條，選舉賭盤另涉選罷法。條款未能查證，不予評分。',
  },
},

];

export const realPlatforms = platforms.filter((p) => !p.isExample);

export const byCategory = (cat: CategorySlug) =>
  realPlatforms
    .filter((p) => p.category === cat)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name, 'zh-TW'));

export const reviewHref = (p: Platform) => `/review/zh-TW/${p.slug}/`;