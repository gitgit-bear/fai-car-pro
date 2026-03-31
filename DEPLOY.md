# 部署：GitHub + Cloudflare

本專案使用 [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare) 將 Next.js 部署到 **Cloudflare Workers**（非傳統靜態 Pages）。

## 1. 上傳到 GitHub

在專案根目錄（本資料夾）執行：

```bash
git init
git add .
git commit -m "Initial commit"
```

到 [GitHub](https://github.com/new) 建立新 repository（不要勾選建立 README），然後：

```bash
git remote add origin https://github.com/<你的帳號>/<repo 名稱>.git
git branch -M main
git push -u origin main
```

之後改動就照平常 `git add` / `commit` / `push`。

## 2. 連接 Cloudflare（從 Git 自動部署）

1. 登入 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages**。
2. **Create application** → **Connect to Git**，授權 GitHub 並選取剛才的 repository。
3. 建置設定建議：
   - **Root directory**：留空（若 repo 裡只有此專案）。
   - **Build command**：`npm ci`
   - **Deploy command**：`npm run deploy`
   - **Node 版本**：建議 **20**（與本機一致較穩）。
4. 在專案的 **Settings → Environment variables** 新增：
   - `ADMIN_KEY`：後台 `/admin` 密鑰（請改成強密碼）。
   - `CF_WORKER_NAME`：Cloudflare Worker 名稱（例如：`fai-car-pro`）
5. 儲存後觸發一次部署；網址會顯示在 Workers 詳情頁。

> 「零錯配」機制：`npm run sync:worker-name` 會把 `wrangler.jsonc` 的 `name` 與 `services[0].service` 自動同步成 `CF_WORKER_NAME`，可避免 `WORKER_SELF_REFERENCE` not found（10143）。
>
> 另請注意：Cloudflare Workers Builds 的 deploy 階段可能拿不到先前 build 產物，所以 deploy command 建議直接用 `npm run deploy`（內含 build + deploy），避免 `Could not find compiled Open Next config`。

若 Cloudflare 介面和你看到的選項略有不同，亦可本機登入後執行：

```bash
npm run deploy
```

（需先 `npx wrangler login`。）

## 3. 本機預覽（Workers 執行環境）

```bash
npm run preview
```

平常開發仍可用 `npm run dev`。

## 4. 重要限制：後台與檔案儲存

目前 `/api/admin` 會讀寫 **`data/*.json`** 與 **`public/uploads`**。在 Cloudflare Workers 上**沒有持久化本機磁碟**，因此：

- **正式環境**裡在後台儲存／上傳的內容**可能無法長期保留**（或行為與本機不同）。
- 若你要在 Cloudflare 上長期用 CMS，請之後改為 **R2、D1、KV 或外部資料庫** 等儲存；或將前台部署在 Cloudflare、後台 API 放在支援 Node 檔案系統的主機（例如傳統 VPS）。

純**展示網頁**（不改後台、內容已放進 repo）則通常沒問題。

## 5. 選用：用 GitHub Actions 部署（Linux 建置）

**請擇一**：若已在 Cloudflare「連接 Git」自動部署，可刪除或停用此 workflow，避免重複部署。

若不使用 Cloudflare「連接 Git」，可在 GitHub 設定 **Secrets**：

- `CLOUDFLARE_API_TOKEN`：具 Workers 部署權限的 [API Token](https://dash.cloudflare.com/profile/api-tokens)
- `CLOUDFLARE_ACCOUNT_ID`：帳號首頁右欄 **Account ID**

推送到 `main` 時會執行 `.github/workflows/deploy-cloudflare.yml`。**`ADMIN_KEY` 仍請在 Cloudflare Worker 的 Variables（執行時變數）設定**，不要寫進 GitHub Secrets（除非你刻意用 Wrangler 注入）。

## 6. 選用：R2 快取（進階）

若要啟用 OpenNext 建議的 **R2 incremental cache**，請參考 [OpenNext Caching](https://opennext.js.org/cloudflare/caching)，在 `wrangler.jsonc` 加入 `r2_buckets` 並建立 bucket。

## 7. 本機密鑰範例

複製 `.dev.vars.example` 為 `.dev.vars` 並填入 `ADMIN_KEY`（此檔已列入 `.gitignore`，不會被推上 GitHub）。
