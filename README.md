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

## 之後連接 GitHub 與 Cloudflare（尚未執行）

計畫沿用既有 repo `playlogtw/playlogtw` 清空歷史重建。推送前必須先在 Cloudflare 後台修改建置設定：

| 設定 | 目前 | 推送前改為 |
|---|---|---|
| Production branch | `main` | `main`（不變） |
| Build command | `None` | `npm run build` |
| Deploy command | `npx wrangler deploy` | `npx wrangler deploy`（不變） |
| Root directory | `/` | `/`（不變） |

`wrangler.jsonc` 已設定 Workers static assets 指向 Astro 的 `./dist`。
若不先把 build command 從 `None` 改為 `npm run build`，Cloudflare 會直接部署未建置的原始碼，導致部署失敗或網站空白。

流程：改 Cloudflare build command → 把本目錄內容推送到 repo 的 `main`（清空歷史）→ Cloudflare 自動建置部署 →
驗證 `playlogtw.com` 與 sitemap → 向 Google Search Console 重新提交 sitemap。
