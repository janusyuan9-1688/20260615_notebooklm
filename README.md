# NotebookLM 互動教學與實戰指南網站

這是一個針對 Google NotebookLM 打造的互動式教學與實戰模擬網站，內容包含：

- **NotebookLM 核心功能介紹**：精準來源導向 (Source Grounding)、引文標記 (Inline Citations)、語音懶人包 (Audio Overview) 以及智慧學習筆記。
- **免費版 vs 企業版 (Enterprise) 差異比較**：包含筆記本總數上限、單一來源字數與最重要的**資料隱私與安全性**。
- **三大實戰場景模擬**：
  1. **場景一：幻覺實測** —— 在線發問並比對 NotebookLM (嚴格依據文獻，附點擊式引文腳註) 與 ChatGPT (通用常識推理，易產生幻覺) 的差異。
  2. **場景二：學生模式** —— 提供模擬備考工具，包括「學習字卡 (Flashcards) 點擊翻面機制」、「互動測驗 (Interactive Quiz) 即時防錯與評分計分系統」與「結構化大綱 (Outline)」。
  3. **場景三：上班族模式** —— 模擬上傳會議逐字稿，點擊按鈕一鍵提取結構化的「決議與待辦事項 (Action Items)」及「Email 通知信範本」。

## 開啟網站

直接在本地使用瀏覽器開啟 [index.html](file:///d:/Antigravity_project_n8n教學/index.html) 即可。

## 設計特色

- **高質感配色**：採用 NotebookLM 紫 (`#6c5ce7`)、智慧青綠 (`#00cec9`) 與簡約白/淺灰，打造出具科技感又明亮舒適的視覺體驗。
- **毛玻璃效果**：在頂部導覽列與卡片元件採用 `backdrop-filter: blur` 的 Glassmorphism 毛玻璃特效。
- **純前端互動**：所有互動模擬均透過原生 JavaScript 與 CSS Transitions 實現，無須安裝額外框架。

## 發佈到 GitHub Pages

1. **初始化並提交代碼**：
   ```bash
   git init
   git add .
   git commit -m "feat: build NotebookLM interactive guide site"
   ```
2. **建立遠端庫並推送**：
   ```bash
   git branch -M main
   git remote add origin https://github.com/您的帳號/您的倉庫名稱.git
   git push -u origin main
   ```
3. **啟用 GitHub Pages**：
   - 前往 GitHub 該專案頁面的 **Settings**。
   - 點擊左側選單的 **Pages**。
   - 在 **Build and deployment** 下的 **Branch**，選擇 `main`，並點擊 **Save**。
   - 稍等 1-2 分鐘，即可取得專屬的公開網站網址！
