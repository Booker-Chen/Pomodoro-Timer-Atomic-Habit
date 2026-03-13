<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5cade4d2-1ce3-4dc9-98d1-b424ca28199f

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

---

## 📝 近期專案環境與部署配置紀錄

身為專案的 Senior React 工程師，我已經幫你完成了以下設定：

1. **`package.json` 環境與套件確認**
   - 已經確保 `package.json` 具備完整的 React 19、Vite、Tailwind CSS v4 等現代化開發套件以及 `better-sqlite3` 等後端相關依賴。
   - **⚠️ 注意**：目前你的系統終端機尚未安裝 Node.js 環境。請先至 [Node.js 官方網站](https://nodejs.org/) 下載並安裝。安裝完成後，才能順利執行 `npm install` 來安裝依賴，並用 `npm run dev` 在本地啟動與測試。

2. **設計 GitHub Action 自動部署**
   - 已新增 `.github/workflows/deploy.yml`，設計了一套標準的 CI/CD 流程。
   - 只要將程式碼推送到 `main` 或 `master` 分支，GitHub Actions 就會自動安裝套件、打包建置 (build)，並將靜態檔案部署至 **GitHub Pages** 上線。
   - *提醒：如果之後部署的網址帶有子路徑（如 `https://<User>.github.io/<Repo-Name>/`），請記得在 `vite.config.ts` 中加入 `base: '/<Repo-Name>/'` 配置，並且到您的 GitHub Repository Settings > Pages 中將來源設定為 GitHub Actions。*

3. **設計 `.gitignore` 以保護專案**
   - 已經為你新增/擴充了 `.gitignore`，從最基本的 `node_modules/` 與 `dist/`，到各種可能不小心上傳的開發者暫存檔（如 `.DS_Store`, `.eslintcache` 等）、日誌 (`*.log`)。
   - 嚴格過濾了環境變數檔案 (包含了 `.env`, `.env.local`, `.env.production` 等) 以免密碼外洩，並且刻意保留了 `!.env.example` 讓協作者有範本可看。
