export const site = {
  brand: 'PlayLogTW',
  tagline: '台灣娛樂城查核與平台評測',
  url: 'https://playlogtw.com',
  locale: 'zh-TW',
  description:
    'PlayLogTW 是台灣娛樂城查核與平台評測網站，整理台灣玩家常查的平台分類、評測方法與查核紀錄；收錄不等於推薦，評分不保證出金。',
  author: 'PlayLogTW 編輯部',
  email: 'drinkanytime6@gmail.com',
} as const;

export const nav = [
  { label: '評測總覽', href: '/review/zh-TW/' },
  { label: '娛樂城', href: '/review/zh-TW/rankings/casino/' },
  { label: '運彩', href: '/review/zh-TW/rankings/sportsbook/' },
  { label: 'USDT', href: '/review/zh-TW/rankings/crypto-casino/' },
  { label: '社交遊戲', href: '/review/zh-TW/rankings/social-games/' },
  { label: '出金風險', href: '/review/zh-TW/topics/payout-risk/' },
  { label: '體驗金查核', href: '/review/zh-TW/topics/bonus-experience/' },
  { label: '百家樂', href: '/guide/baccarat/' },
] as const;
