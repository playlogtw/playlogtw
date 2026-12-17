# PlayLogTW（新站骨架）

乾淨重建的 Astro 靜態網站（zh-TW），部署目標為 Cloudflare Workers static assets。
品牌名稱為 **PlayLogTW**，集中設定在 `src/config/site.ts`。

## 本機開發

```bash
npm install
npm run dev      # 本機預覽（預設 http://localhost:4321）
npm run build    # 產出 dist/
npm run preview  # 預覽 build 結果
```

## 資料與頁面

- 平台資料唯一來源：`src/data/platforms.ts`。總覽、排名、專題、搜尋與 A–Z 索引都由這份資料產生。
- 第一版先上乾淨骨架：目前沒有真實平台資料，分類頁顯示「查核中，即將公布」空狀態，不捏造計數、排名或評分。
- 檔案內的範例條目（`isExample: true`）只是單篇評測模板示範：明確標示「範例／待查核」、評分為 `null`、
  不列入計數與排名，且頁面設有 `noindex, nofollow`，避免被搜尋引擎當真實評測收錄。
- 新增真實評測時：在 `platforms` 陣列加入查核完成的條目（slug、名稱、別名、分類、狀態、評分、核對日期、
  官網網域、摘要、標籤、證據/來源、FAQ），頁面會自動產生；未查核的欄位保持 `null`，不要捏造。

## GitHub 與 Cloudflare 部署

Repo `playlogtw/playlogtw` 已清空舊歷史重建，Cloudflare Workers Builds 已重新連接此 repo。
推送到 `main` 會自動建置並部署到 `playlogtw.com`。

| 設定 | 值 |
|---|---|
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |

`wrangler.jsonc` 已設定 Workers static assets 指向 Astro 的 `./dist`。

部署後驗證 `playlogtw.com` 與 sitemap，再向 Google Search Console 重新提交 sitemap。
