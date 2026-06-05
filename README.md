# n8n 教學網站

這是一個從零開始的 n8n 教學網站第一版，內容包含：

- n8n 架設路線圖
- Google API 與 OAuth 憑證建立流程
- n8n 案例練習
- 網站開發與 GitHub Pages 發佈步驟

## 開啟網站

直接用瀏覽器開啟 `index.html` 即可。

## 發佈到 GitHub

```bash
git init
git add .
git commit -m "Build n8n tutorial website"
git branch -M main
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```

推送後可在 GitHub repository 的 Settings > Pages 選擇 `main` branch 發佈。
