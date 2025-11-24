  // ---------- QUESTIONS: your exact 15 ----------
  const QUESTIONS = [
    { q: ` Which language is used to structure a webpage?`, opts: ["A. CSS","B. JavaScript","C. HTML","D. Python"], a: "C" },
    { q: ` Which property is used to change text color in CSS?`, opts: ["A. text-color","B. font-color","C. color","D. fgcolor"], a: "C" },
    { q: ` What does DOM stand for?`, opts: ["A. Document Object Method","B. Data Object Model","C. Document Object Model","D. Document Order Machine"], a: "C" },
    { q: ` Which HTML tag is used to create a link?`, opts: ["A. <link>","B. <a>","C. <href>","D. <url>"], a: "B" },
    { q: ` What is the correct way to write a JavaScript array?`, opts: ["A. array = (1, 2, 3)","B. let a = [1, 2, 3]","C. let a = {1, 2, 3}","D. array = 1, 2, 3"], a: "B" },
    { q: ` Which CSS property controls the size of text?`, opts: ["A. size","B. font-size","C. text-size","D. font-style"], a: "B" },
    { q: ` Which tag is used to add JavaScript in HTML?`, opts: ["A. <js>","B. <script>","C. <javascript>","D. <code>"], a: "B" },
    { q: ` Which CSS property adds space inside an element?`, opts: ["A. margin","B. padding","C. spacing","D. border-spacing"], a: "B" },
    { q: ` Which selector targets an element by its id?`, opts: ["A. .","B. #","C. *","D. @"], a: "B" },
    { q: ` Which JavaScript keyword is used to declare a variable?`, opts: ["A. var","B. let","C. const","D. All of the above"], a: "D" },
    { q: ` Which method is used to select an element by ID?`, opts: ["A. getElementByTag()","B. getElementByClass()","C. getElementById()","D. querySelectorAll()"], a: "C" },
    { q: ` What does CSS stand for?`, opts: ["A. Creative Style Sheets","B. Cascading Style Sheets","C. Computer Style Sheets","D. Colorful Style Sheets"], a: "B" },
    { q: ` Which attribute is used to display an image from a URL?`, opts: ["A. link","B. src","C. href","D. target"], a: "B" },
    { q: ` JavaScript runs on the — ?`, opts: ["A. Server","B. Browser","C. Database","D. Only on Node.js"], a: "B" },
    { q: ` Which of the following is a semantic HTML tag?`, opts: ["A. <div>","B. <span>","C. <section>","D. <b>"], a: "C" }
  ];

  // ---------- state ----------
  let questions = [];
  let current = 0;
  let score = 0;
  const DELAY_MS = 1800; // pause after answer before next question

  // ---------- elements ----------
  const restartBtn = document.getElementById('restartBtn');
  const progressText = document.getElementById('progressText');
  const questionText = document.getElementById('questionText');
  const optionsGrid = document.getElementById('optionsGrid');
  const feedbackArea = document.getElementById('feedbackArea');
  const typingEl = document.getElementById('typing');
  const progressFill = document.getElementById('progressFill');
  const smallProgress = document.getElementById('smallProgress');
  const statProgressText = document.getElementById('progressText');

  // ---------- helpers ----------
  function shuffleArray(arr){
    const copy = arr.slice();
    for(let i = copy.length -1; i>0; i--){
      const j = Math.floor(Math.random()*(i+1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateUI(){
    const qnum = Math.min(current+1, questions.length);
    progressText.textContent = `Question ${qnum} / ${questions.length}`;
    const percent = Math.round((current / questions.length) * 100);
    progressFill.style.width = `${percent}%`;
    smallProgress.textContent = `${percent}%`;
  }

  function showTyping(ms = 700){
    typingEl.style.display = 'flex';
    questionText.style.visibility = 'hidden';
    optionsGrid.innerHTML = '';
    feedbackArea.innerHTML = '';
    return new Promise(res => setTimeout(()=>{
      typingEl.style.display = 'none';
      questionText.style.visibility = 'visible';
      res();
    }, ms));
  }

  // ---------- show question ----------
  async function showQuestion(){
    if(current >= questions.length){
      finishQuiz();
      return;
    }

    updateUI();
    await showTyping(700);

    const item = questions[current];
    questionText.textContent = item.q;

    optionsGrid.innerHTML = '';
    item.opts.forEach(optText => {
      const label = optText.split('.')[0].trim();
      const text = optText.substring(optText.indexOf('.')+1).trim();

      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.setAttribute('data-label', label);
      btn.setAttribute('aria-label', `${label} ${text}`);
      btn.innerHTML = `<span class="opt-label">${label}</span><span>${escapeHtml(text)}</span>`;

      btn.addEventListener('click', ()=> handleAnswer(label, btn));
      optionsGrid.appendChild(btn);
    });

    updateUI();
  }

  // ---------- handle answer ----------
  function handleAnswer(chosenLabel, buttonEl){
    // prevent double clicks
    const btns = Array.from(optionsGrid.querySelectorAll('button'));
    btns.forEach(b => b.disabled = true);

    const correctLabel = questions[current].a;

    // mark selected
    if(chosenLabel === correctLabel){
      buttonEl.classList.add('opt-correct');
      feedbackArea.innerHTML = `<div class="feedback correct">✅ Correct</div>`;
      score++;
    } else {
      buttonEl.classList.add('opt-wrong');
      const correctFull = questions[current].opts.find(o => o.startsWith(correctLabel + '.')) || '';
      feedbackArea.innerHTML = `<div class="feedback wrong">❌ Wrong — Correct: ${escapeHtml(correctFull)}</div>`;
      // highlight correct
      const correctBtn = btns.find(b => b.dataset.label === correctLabel);
      if(correctBtn) correctBtn.classList.add('opt-correct');
    }

    current++;
    updateUI();

    setTimeout(()=> {
      if(current < questions.length) showQuestion();
      else finishQuiz();
    }, DELAY_MS);
  }

  // ---------- finish ----------
  function finishQuiz(){
    // show final message in question area
    questionText.textContent = `🎉 Quiz completed! You scored ${score} / ${questions.length}`;
    optionsGrid.innerHTML = '';
    feedbackArea.innerHTML = `<div class="result">Well done! Click Restart to try again.</div>`;
    progressFill.style.width = `100%`;
    smallProgress.textContent = `100%`;
    progressText.textContent = `Completed ${questions.length} / ${questions.length}`;
  }

  // ---------- restart ----------
  function restartQuiz(){
    questions = shuffleArray(QUESTIONS);
    current = 0;
    score = 0;
    feedbackArea.innerHTML = '';
    questionText.textContent = '';
    optionsGrid.innerHTML = '';
    progressFill.style.width = `0%`;
    smallProgress.textContent = `0%`;
    updateUI();
    setTimeout(()=> showQuestion(), 300);
  }

  // ---------- utilities ----------
  function escapeHtml(str){
    return String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }

  // keyboard support: 1-4 and A-D
  document.addEventListener('keydown', (e)=>{
    if(current >= questions.length) return;
    const key = e.key.toUpperCase();
    const map = { '1':'A','2':'B','3':'C','4':'D', 'A':'A','B':'B','C':'C','D':'D' };
    if(map[key]){
      const targetBtn = Array.from(optionsGrid.querySelectorAll('button')).find(b => b.dataset.label === map[key]);
      if(targetBtn && !targetBtn.disabled) targetBtn.click();
    }
  });

  // init
  restartBtn.addEventListener('click', restartQuiz);
  // start first run
  restartQuiz();