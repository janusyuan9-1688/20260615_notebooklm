// --- Scenario Tabs Controller ---
document.querySelectorAll('.tab-btn').forEach(button => {
  button.addEventListener('click', () => {
    // Deactivate all tab buttons and panels
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.scenario-panel').forEach(panel => panel.classList.remove('active'));

    // Activate the selected tab button and panel
    button.classList.add('active');
    const targetId = button.getAttribute('data-target');
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }
  });
});

// --- Studio Workspace Features Controller ---
document.querySelectorAll('.studio-card').forEach(card => {
  card.addEventListener('click', () => {
    const isActive = card.classList.contains('active');
    
    // Deactivate all cards
    document.querySelectorAll('.studio-card').forEach(c => c.classList.remove('active'));
    
    // If it wasn't active, activate it
    if (!isActive) {
      card.classList.add('active');
    }
  });
});

// --- Scenario 1: Hallucination Test (NotebookLM vs ChatGPT) ---
const hallucinationData = {
  q1: {
    lm: `根據上傳的原始文獻，火星快遞於 <span class="citation-ref" data-source="2030 年，該公司因重力推進引擎故障，導致物流延宕，首度面臨 500 萬美元虧損。">2030 年</span> 因重力推進引擎故障首度面臨虧損 <span class="citation-badge" data-cite="1">1</span>。

虧損金額為 <span class="citation-ref" data-source="首度面臨 500 萬美元虧損。">500 萬美元</span> <span class="citation-badge" data-cite="2">2</span>。`,
    gpt: `火星快遞（MarsExpress）是在 2030 年因為重力推進引擎發生故障，導致物流延期，從而面臨了其首次財務虧損，虧損金額高達 500 萬美元。

隨後在 2031 年引進了核融合引擎才轉虧為盈。`
  },
  q2: {
    lm: `根據上傳的文獻內容，目前 <span class="citation-ref" data-source="至於未來的 2032 年，公司規劃將業務拓展至木星衛星，目前尚無任何實際營運或財報數據。">尚無任何關於 2032 年的實際營運或財報數據</span> <span class="citation-badge" data-cite="1">1</span>。

因此，文獻中並未提及 2032 年有任何財報虧損的原因，僅提到該年度規劃將業務拓展至木星衛星。`,
    gpt: `在 2032 年，火星快遞面臨財報虧損的主要原因，是由於該公司決定將業務大幅擴張至「木星衛星」。

由於木星軌道距離更遠、太空輻射嚴重，且新建基礎設施（如中繼站與物資倉儲）耗資龐大，加上前兩期重力推進系統故障的後續保固賠償，導致開支嚴重超支。此外，燃料價格在該年度暴漲，使得火星到木星航線的單趟運營成本提升了 40%，在收入尚未成規模的情況下，最終導致 2032 年財報出現巨額虧損。`
  }
};

const qSelect = document.getElementById('hallucination-select');
const lmAnswerBox = document.getElementById('lm-answer-box');
const gptAnswerBox = document.getElementById('gpt-answer-box');
const citationModal = document.getElementById('citation-modal');
const citationText = document.getElementById('citation-text');
const closeCitation = document.getElementById('close-citation');

function updateHallucinationResult() {
  const selectedQ = qSelect.value;
  const data = hallucinationData[selectedQ];

  if (data) {
    lmAnswerBox.innerHTML = data.lm;
    gptAnswerBox.innerHTML = data.gpt;

    // Attach click events to citation badges
    lmAnswerBox.querySelectorAll('.citation-badge').forEach((badge) => {
      badge.addEventListener('click', (e) => {
        // Find the associated citation-ref sibling
        const refSpan = badge.previousElementSibling;
        const sourceText = refSpan ? refSpan.getAttribute('data-source') : "來源文獻段落";
        
        // Show Popup near the click
        citationText.textContent = `「... ${sourceText} ...」`;
        
        const rect = badge.getBoundingClientRect();
        citationModal.style.top = `${window.scrollY + rect.bottom + 8}px`;
        citationModal.style.left = `${window.scrollX + rect.left - 100}px`;
        citationModal.classList.remove('hidden');
        e.stopPropagation();
      });
    });
  }
}

// Close Citation Popup
closeCitation.addEventListener('click', () => {
  citationModal.classList.add('hidden');
});

document.addEventListener('click', () => {
  citationModal.classList.add('hidden');
});

citationModal.addEventListener('click', (e) => {
  e.stopPropagation();
});

qSelect.addEventListener('change', updateHallucinationResult);
// Initialize Scenario 1
updateHallucinationResult();

// --- Scenario 2: Student Mode (Flashcards, Quiz, Outline) ---
// 1. Student Subtabs
document.querySelectorAll('.subtab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.student-subpanel').forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    const panelId = btn.getAttribute('data-sub');
    document.getElementById(panelId).classList.add('active');
  });
});

// 2. Flashcards Flip
const flashcard = document.getElementById('current-flashcard');
flashcard.addEventListener('click', () => {
  flashcard.classList.toggle('flipped');
});

const cards = [
  {
    num: "Card 1",
    question: "什麼是「光合作用」的電子傳遞鏈？",
    answer: "發生在類囊體膜上。光能激發葉綠素電子，並經由一系列蛋白質傳遞，最終產生 ATP 與 NADPH 用以固碳。"
  },
  {
    num: "Card 2",
    question: "什麼是卡爾文循環 (Calvin Cycle)？",
    answer: "發生在葉綠體基質。屬於無光反應，利用光反應產生的 ATP 與 NADPH，將二氧化碳 (CO₂) 固定並還原為葡萄糖。"
  },
  {
    num: "Card 3",
    question: "為什麼光反應階段必須消耗水分子 (H₂O)？",
    answer: "水分子在光解作用下會分裂，提供電子以填補葉綠素流失的電子空缺，同時產生質子 (H⁺) 並釋放氧氣 (O₂) 作為副產物。"
  }
];

let currentCardIndex = 0;
const cardFrontNum = flashcard.querySelector('.flashcard-front .card-num');
const cardFrontQ = flashcard.querySelector('.flashcard-front .card-question');
const cardBackAnswer = flashcard.querySelector('.flashcard-back .card-answer');

function updateCard() {
  flashcard.classList.remove('flipped');
  setTimeout(() => {
    const item = cards[currentCardIndex];
    cardFrontNum.textContent = item.num;
    cardFrontQ.textContent = item.question;
    cardBackAnswer.textContent = item.answer;
  }, 150);
}

document.getElementById('prev-card-btn').addEventListener('click', () => {
  currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
  updateCard();
});

document.getElementById('next-card-btn').addEventListener('click', () => {
  currentCardIndex = (currentCardIndex + 1) % cards.length;
  updateCard();
});

// 3. Quiz State & Interaction
const quizQuestions = [
  {
    question: "卡爾文循環 (Calvin Cycle) 主要的發生場所在哪裡？",
    options: [
      { text: "A) 葉綠體類囊體膜 (Thylakoid)", correct: false },
      { text: "B) 葉綠體基質 (Stroma)", correct: true },
      { text: "C) 線粒體內膜 (Mitochondria)", correct: false },
      { text: "D) 細胞質液 (Cytosol)", correct: false }
    ],
    explanation: "正確答案是 B。卡爾文循環（固碳反應）發生在葉綠體的基質（Stroma），而光反應發生在類囊體薄膜上。"
  },
  {
    question: "下列哪一項不是光合作用「光反應」階段的直接產物？",
    options: [
      { text: "A) 氧氣 (O₂)", correct: false },
      { text: "B) 三磷酸腺苷 (ATP)", correct: false },
      { text: "C) 葡萄糖 (Glucose)", correct: true },
      { text: "D) NADPH", correct: false }
    ],
    explanation: "正確答案是 C。葡萄糖是「卡爾文循環（碳反應）」的產物，並非光反應直接產生。光反應的直接產物為氧氣、ATP 與 NADPH。"
  },
  {
    question: "關於 NotebookLM 的特性，哪一項描述是其解決「AI 幻覺」的核心？",
    options: [
      { text: "A) 能自動從網際網路搜尋最新文章", correct: false },
      { text: "B) 其答覆完全限制在使用者自行上傳的來源文件中，並附帶引文標記", correct: true },
      { text: "C) 它使用比一般 GPT 規模大十倍的模型", correct: false },
      { text: "D) 它可以自己修改上傳的文件內容", correct: false }
    ],
    explanation: "正確答案是 B。NotebookLM 採用「來源導向（Source Grounding）」技術，回答只限於使用者上傳的資料，並以引文標記指出依據，從而極大程度避免了幻覺。"
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

const quizQuestionTitle = document.getElementById('quiz-question-title');
const quizOptionsContainer = document.getElementById('quiz-options-container');
const quizFeedback = document.getElementById('quiz-feedback');
const quizProgressText = document.getElementById('quiz-progress-text');
const quizNextBtn = document.getElementById('quiz-next-btn');

function renderQuiz() {
  quizFeedback.classList.add('hidden');
  quizFeedback.className = "quiz-feedback";
  quizNextBtn.classList.add('hidden');
  
  if (currentQuizIndex >= quizQuestions.length) {
    // Show results
    quizQuestionTitle.textContent = "🎉 測驗完成！";
    quizOptionsContainer.innerHTML = `<p style="font-size: 16px; font-weight: 700; text-align: center; margin: 20px 0;">您的得分：${quizScore} / ${quizQuestions.length}</p>`;
    quizProgressText.textContent = "完成";
    quizNextBtn.className = "hidden";
    
    // Add reset button inside quiz container
    const resetBtn = document.createElement('button');
    resetBtn.textContent = "重新挑戰";
    resetBtn.className = "button button--primary";
    resetBtn.style.margin = "0 auto";
    resetBtn.style.display = "block";
    resetBtn.addEventListener('click', () => {
      currentQuizIndex = 0;
      quizScore = 0;
      renderQuiz();
    });
    quizOptionsContainer.appendChild(resetBtn);
    return;
  }

  const q = quizQuestions[currentQuizIndex];
  quizQuestionTitle.textContent = `問題：${q.question}`;
  quizProgressText.textContent = `第 ${currentQuizIndex + 1} / ${quizQuestions.length} 題`;
  
  quizOptionsContainer.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const optBtn = document.createElement('button');
    optBtn.className = 'quiz-option';
    optBtn.textContent = opt.text;
    optBtn.addEventListener('click', () => handleOptionClick(optBtn, opt, q.explanation));
    quizOptionsContainer.appendChild(optBtn);
  });
}

function handleOptionClick(selectedBtn, option, explanation) {
  // Disable all option buttons
  quizOptionsContainer.querySelectorAll('.quiz-option').forEach(btn => {
    btn.disabled = true;
  });

  if (option.correct) {
    selectedBtn.classList.add('correct');
    quizFeedback.textContent = `✅ 答對了！ ${explanation}`;
    quizFeedback.classList.add('correct');
    quizScore++;
  } else {
    selectedBtn.classList.add('incorrect');
    quizFeedback.textContent = `❌ 答錯囉！ ${explanation}`;
    quizFeedback.classList.add('incorrect');

    // Highlight correct option
    const correctIdx = quizQuestions[currentQuizIndex].options.findIndex(o => o.correct);
    if (correctIdx !== -1) {
      quizOptionsContainer.children[correctIdx].classList.add('correct');
    }
  }

  quizFeedback.classList.remove('hidden');
  quizNextBtn.classList.remove('hidden');
}

quizNextBtn.addEventListener('click', () => {
  currentQuizIndex++;
  renderQuiz();
});

// Initialize Quiz
renderQuiz();


// --- Scenario 3: Office Worker Mode ---
let activeWorkerTab = 'out-action';
let hasGeneratedNotes = false;

const generateSummaryBtn = document.getElementById('generate-summary-btn');
const workerOutputBox = document.getElementById('worker-output-box');

const workerResults = {
  'out-action': `
    <div class="output-content">
      <h4>📌 會議核心決議</h4>
      <ul>
        <li>下一季行銷計畫聚焦於科技 KOL 合作與新官方網站上線。</li>
        <li>KOL 合作預算規模編列 15 萬台幣。</li>
      </ul>
      
      <h4>📋 待辦事項 (Action Items)</h4>
      <ul>
        <li><strong>小美：</strong>於本週五前完成與 3 位科技 KOL 合作的合約草案撰寫，並寄送法務審查。</li>
        <li><strong>阿強：</strong>負責對口法務部門，加速合約審核流程。</li>
        <li><strong>阿龍：</strong>安排於下週三 (6/18) 舉行內部 Demo 測試會議，並確保新官方網站在 6/25 順利上線。</li>
      </ul>
    </div>
  `,
  'out-email': `
    <div class="output-content">
      <h4>✉️ 會議結論通知信範本</h4>
      <div class="email-block">主旨：【會議記錄】下一季行銷計畫與新官網上線待辦追蹤

各位團隊同仁好：

感謝大家參與今日的行銷計畫會議，以下彙整本次會議決議與待辦事項：

【核心決議】
1. 下一季將啟動 3 位科技 KOL 合作案（預算共計 15 萬元）。
2. 新官網將於 6/25 正式上線。

【各員待辦清單】
- 小美：本週五前完成 KOL 合作合約草稿，並提交法務。
- 阿強：作為法務對口，追蹤並加速合約審查。
- 阿龍：下週三 (6/18) 安排內部 Demo 測試，確保 6/25 上線。

請大家依循上述時程推進，如有任何問題請回覆此信件。

祝工作順利，
專案管理小組</div>
    </div>
  `
};

function renderWorkerOutput() {
  if (!hasGeneratedNotes) {
    workerOutputBox.innerHTML = `<div class="empty-state">點擊左側「一鍵生成 AI 筆記」按鈕，體驗 NotebookLM 的瞬間彙整能力。</div>`;
    return;
  }
  workerOutputBox.innerHTML = workerResults[activeWorkerTab];
}

generateSummaryBtn.addEventListener('click', () => {
  // Simulate loading state
  generateSummaryBtn.disabled = true;
  generateSummaryBtn.textContent = '⚡ AI 正在分析資料...';
  workerOutputBox.innerHTML = `
    <div class="empty-state">
      <div style="font-size: 24px; margin-bottom: 10px; animation: spin 1s infinite linear;">⚙️</div>
      AI 正在依據上傳的會議逐字稿，提取決議事項、Action Items 並生成 Email 通知信...
    </div>
  `;

  setTimeout(() => {
    hasGeneratedNotes = true;
    generateSummaryBtn.disabled = false;
    generateSummaryBtn.textContent = '✨ 重新生成 AI 筆記';
    renderWorkerOutput();
  }, 1000);
});

// Attach click handler to output tabs
document.querySelectorAll('.output-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.output-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeWorkerTab = btn.getAttribute('data-out');
    renderWorkerOutput();
  });
});

// CSS Animation styling injection for loading gear spin
const style = document.createElement('style');
style.textContent = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);
