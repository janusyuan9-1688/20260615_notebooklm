const caseTasks = {
  "case-1": [
    "建立 Webhook Trigger，接收姓名、Email、需求內容。",
    "使用 Set 節點整理欄位命名。",
    "新增 Google Sheets 節點，把資料寫入指定工作表。",
    "回傳成功訊息給表單前端。"
  ],
  "case-2": [
    "建立 Cron Trigger，每天固定時間執行。",
    "讀取 Google Sheets 當日資料。",
    "用 Function 或 Code 節點整理摘要文字。",
    "使用 Gmail 節點寄出每日報表。"
  ],
  "case-3": [
    "讀取客戶名單並設定分類條件。",
    "使用 IF 節點區分高、中、低優先級。",
    "把分類結果寫回 Google Sheets。",
    "高優先級名單發送 Email 或 Slack 通知。"
  ],
  "case-4": [
    "用表單或 Webhook 輸入主題與受眾。",
    "串接 AI 節點產生文章大綱與草稿。",
    "儲存草稿到 Google Docs 或 Sheets。",
    "通知審稿者確認內容。"
  ]
};

const detail = document.querySelector("#caseDetail");

document.querySelectorAll("[data-case]").forEach((button) => {
  button.addEventListener("click", () => {
    const tasks = caseTasks[button.dataset.case];
    detail.innerHTML = `<ol>${tasks.map((task) => `<li>${task}</li>`).join("")}</ol>`;
  });
});
