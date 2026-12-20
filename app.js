/**
 * Interactive Python Quiz & Knowledge Tester (Web App)
 * Features: 30 curated MCQs, Fisher-Yates shuffle, SVG timer ring,
 * keyboard shortcuts, instant explanations, and localStorage leaderboard.
 */

const SCORE_KEY = "pyquiz_highscores_v1";
const THEME_KEY = "pyquiz_theme_v1";
const PLAYER_KEY = "pyquiz_player_v1";
const LABELS = ["A", "B", "C", "D"];

const QUESTION_BANK = [
  // Python Basics (8)
  {
    category: "Python Basics",
    difficulty: "Easy",
    prompt: "Which of the following Python data types is immutable?",
    options: ["list", "dict", "tuple", "set"],
    answer: 2,
    explanation: "Tuples cannot be changed after creation, whereas lists, dicts, and sets are mutable.",
  },
  {
    category: "Python Basics",
    difficulty: "Easy",
    prompt: "What is the output of this Python expression?",
    code: "print(len([1, 2, 3] * 2))",
    options: ["3", "6", "5", "TypeError"],
    answer: 1,
    explanation: "Multiplying a list by 2 repeats its items: [1, 2, 3, 1, 2, 3], which has length 6.",
  },
  {
    category: "Python Basics",
    difficulty: "Easy",
    prompt: "Which keyword is used to handle exceptions in Python?",
    options: ["catch", "except", "handle", "rescue"],
    answer: 1,
    explanation: "Python uses try / except blocks (not try / catch) to handle runtime exceptions.",
  },
  {
    category: "Python Basics",
    difficulty: "Medium",
    prompt: "What does the slicing expression 'Python'[::-1] return?",
    options: ["'Python'", "'nohtyP'", "'Pto'", "IndexError"],
    answer: 1,
    explanation: "A negative step of -1 reverses the string from end to start.",
  },
  {
    category: "Python Basics",
    difficulty: "Medium",
    prompt: "What is the key difference between 'is' and '==' in Python?",
    options: [
      "'is' checks value equality; '==' checks memory address",
      "'is' checks object identity; '==' checks value equality",
      "They behave identically for all types",
      "'is' only works with strings",
    ],
    answer: 1,
    explanation: "'==' compares values while 'is' checks whether both names point to the exact same object.",
  },
  {
    category: "Python Basics",
    difficulty: "Medium",
    prompt: "What does this list comprehension produce?",
    code: "[x * x for x in range(4) if x % 2 == 0]",
    options: ["[0, 1, 4, 9]", "[0, 4]", "[4, 16]", "[0, 2]"],
    answer: 1,
    explanation: "range(4) gives 0, 1, 2, 3; even values are 0 and 2, whose squares are [0, 4].",
  },
  {
    category: "Python Basics",
    difficulty: "Hard",
    prompt: "What will this snippet print?",
    code: "def add(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(add(1), add(2))",
    options: ["[1] [2]", "[1] [1, 2]", "[1, 2] [1, 2]", "TypeError"],
    answer: 2,
    explanation: "The default list is created once at function definition, and both calls mutate and return that same list before print() runs.",
  },
  {
    category: "Python Basics",
    difficulty: "Hard",
    prompt: "What is the main advantage of a generator over a list in Python?",
    options: [
      "Generators are always sorted automatically",
      "Generators yield items lazily, saving memory",
      "Generators support random index slicing",
      "Generators run in separate CPU cores",
    ],
    answer: 1,
    explanation: "Generators compute one value at a time on demand instead of storing the entire sequence in memory.",
  },

  // OOPs (8)
  {
    category: "OOPs",
    difficulty: "Easy",
    prompt: "Which method runs automatically to initialize a newly created object?",
    options: ["__start__", "__init__", "__create__", "__setup__"],
    answer: 1,
    explanation: "__init__ initializes instance attributes right after Python allocates the object.",
  },
  {
    category: "OOPs",
    difficulty: "Easy",
    prompt: "Which OOP pillar bundles data and methods while hiding internal state?",
    options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
    answer: 1,
    explanation: "Encapsulation groups state and behavior together and restricts direct outside mutation.",
  },
  {
    category: "OOPs",
    difficulty: "Easy",
    prompt: "What does the first parameter 'self' represent inside an instance method?",
    options: [
      "The parent module",
      "The current class object itself",
      "The specific instance calling the method",
      "A global keyword",
    ],
    answer: 2,
    explanation: "Python automatically passes the calling instance as the first argument ('self').",
  },
  {
    category: "OOPs",
    difficulty: "Medium",
    prompt: "What is the purpose of super() in Python subclasses?",
    options: [
      "Deletes parent attributes",
      "Calls methods from the parent class in MRO order",
      "Marks a class as final",
      "Creates a private variable",
    ],
    answer: 1,
    explanation: "super() delegates method calls to the next class in the Method Resolution Order.",
  },
  {
    category: "OOPs",
    difficulty: "Medium",
    prompt: "Which decorator defines a method that receives the class (cls) instead of self?",
    options: ["@staticmethod", "@classmethod", "@property", "@abstractmethod"],
    answer: 1,
    explanation: "@classmethod binds the class object as the first argument (conventionally 'cls').",
  },
  {
    category: "OOPs",
    difficulty: "Medium",
    prompt: "Which standard module helps define Abstract Base Classes?",
    options: ["oop", "abstract", "abc", "protocol"],
    answer: 2,
    explanation: "The built-in 'abc' module provides ABC and @abstractmethod.",
  },
  {
    category: "OOPs",
    difficulty: "Hard",
    prompt: "Which algorithm does Python use to resolve multiple inheritance?",
    options: ["Depth-first only", "Alphabetical order", "C3 Linearization (MRO)", "Round-robin"],
    answer: 2,
    explanation: "Python computes a consistent Method Resolution Order using C3 Linearization.",
  },
  {
    category: "OOPs",
    difficulty: "Hard",
    prompt: "What does __slots__ primarily optimize on a Python class?",
    options: [
      "Faster network I/O",
      "Lower memory usage per instance by omitting __dict__",
      "Automatic JSON serialization",
      "Thread synchronization",
    ],
    answer: 1,
    explanation: "__slots__ prevents creating a per-instance __dict__, cutting memory overhead for many objects.",
  },

  // DSA & Algorithms (7)
  {
    category: "DSA & Algorithms",
    difficulty: "Easy",
    prompt: "Which data structure follows LIFO (Last In, First Out)?",
    options: ["Queue", "Stack", "Graph", "Heap"],
    answer: 1,
    explanation: "In a stack, the last element pushed is always the first one popped.",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Easy",
    prompt: "What is the time complexity of Binary Search on a sorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    explanation: "Each comparison cuts the remaining search interval in half → O(log n).",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Medium",
    prompt: "What is the average-case lookup time complexity of a Python dict?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: 0,
    explanation: "Dictionaries are backed by hash tables, giving O(1) average lookup time.",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Medium",
    prompt: "Which sorting algorithm powers Python's built-in sorted() function?",
    options: ["Quick Sort", "Bubble Sort", "Timsort", "Selection Sort"],
    answer: 2,
    explanation: "Timsort is a hybrid stable sort combining merge sort and insertion sort.",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Medium",
    prompt: "Which traversal uses a Queue data structure?",
    options: ["DFS", "BFS", "In-order DFS", "Post-order DFS"],
    answer: 1,
    explanation: "Breadth-First Search explores nodes level by level using a FIFO queue.",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Hard",
    prompt: "Which traversal of a Binary Search Tree yields keys in sorted ascending order?",
    options: ["Pre-order", "In-order", "Post-order", "Level-order"],
    answer: 1,
    explanation: "In-order traversal (Left → Root → Right) visits BST values in sorted order.",
  },
  {
    category: "DSA & Algorithms",
    difficulty: "Hard",
    prompt: "What is the worst-case time complexity of inserting into a hash table without resizing?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 2,
    explanation: "If all keys collide into one bucket, lookup/insertion degrades to O(n).",
  },

  // SQL & CS Core (7)
  {
    category: "SQL & CS Core",
    difficulty: "Easy",
    prompt: "Which SQL command removes rows while keeping the table schema intact?",
    options: ["DROP TABLE", "DELETE", "ALTER TABLE", "CREATE"],
    answer: 1,
    explanation: "DELETE removes rows (with optional WHERE) while keeping the table structure.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Easy",
    prompt: "Which Git command fetches remote commits and merges them into your branch?",
    options: ["git push", "git commit", "git pull", "git status"],
    answer: 2,
    explanation: "git pull performs git fetch followed by git merge.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Easy",
    prompt: "Which HTTP status code indicates a requested page was not found?",
    options: ["200 OK", "301 Moved", "404 Not Found", "500 Server Error"],
    answer: 2,
    explanation: "HTTP 404 tells the client the server couldn't find the requested resource.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Medium",
    prompt: "Which SQL JOIN keeps all rows from the left table and matches from the right?",
    options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
    answer: 1,
    explanation: "LEFT JOIN preserves every left-table row and inserts NULL when there is no right match.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Medium",
    prompt: "Which key uniquely identifies each row in a relational database table?",
    options: ["Foreign Key", "Primary Key", "Sort Key", "Index Key"],
    answer: 1,
    explanation: "A Primary Key enforces uniqueness and NOT NULL on each record in a table.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Hard",
    prompt: "What does ACID stand for in Relational Database Management Systems?",
    options: [
      "Atomicity, Consistency, Isolation, Durability",
      "Accuracy, Concurrency, Integrity, Data",
      "Access, Control, Index, Design",
      "Async, Cached, Indexed, Distributed",
    ],
    answer: 0,
    explanation: "ACID ensures database transactions are processed reliably and safely.",
  },
  {
    category: "SQL & CS Core",
    difficulty: "Hard",
    prompt: "Which HTTP method is designed to be idempotent for replacing a resource?",
    options: ["POST", "PUT", "CONNECT", "PATCH"],
    answer: 1,
    explanation: "Repeating an identical PUT request leaves the server state the same (idempotent).",
  },
];

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

class HighScoreStore {
  constructor() {
    this.scores = this.load();
  }
  load() {
    try {
      const raw = localStorage.getItem(SCORE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  save() {
    this.scores.sort((a, b) => b.percent - a.percent || b.score - a.score || a.timeTaken - b.timeTaken);
    this.scores = this.scores.slice(0, 10);
    localStorage.setItem(SCORE_KEY, JSON.stringify(this.scores));
  }
  add(entry) {
    this.scores.push(entry);
    this.save();
  }
  clear() {
    this.scores = [];
    this.save();
  }
  best() {
    return this.scores[0] || null;
  }
}

/* ---------- State & DOM ---------- */

const store = new HighScoreStore();
let quizConfig = null;
let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let answeredCurrent = false;
let timerInterval = null;
let timeLeft = 20;
let quizStartTime = 0;
let reviewItems = [];

const el = {
  brandHome: document.getElementById("brand-home"),
  themeToggle: document.getElementById("theme-toggle"),
  themeIcon: document.getElementById("theme-icon"),
  btnOpenLeaderboard: document.getElementById("btn-open-leaderboard"),
  btnExportScores: document.getElementById("btn-export-scores"),
  screenSetup: document.getElementById("screen-setup"),
  screenQuiz: document.getElementById("screen-quiz"),
  screenResults: document.getElementById("screen-results"),
  setupForm: document.getElementById("setup-form"),
  bankCount: document.getElementById("bank-count"),
  inputPlayer: document.getElementById("input-player"),
  selectCategory: document.getElementById("select-category"),
  selectDifficulty: document.getElementById("select-difficulty"),
  selectCount: document.getElementById("select-count"),
  selectTimer: document.getElementById("select-timer"),
  poolInfo: document.getElementById("pool-info"),
  homeBestScore: document.getElementById("home-best-score"),
  homeBestMeta: document.getElementById("home-best-meta"),
  quizProgressLabel: document.getElementById("quiz-progress-label"),
  quizCategoryLabel: document.getElementById("quiz-category-label"),
  quizDifficultyLabel: document.getElementById("quiz-difficulty-label"),
  quizStreak: document.getElementById("quiz-streak"),
  quizScore: document.getElementById("quiz-score"),
  btnQuitQuiz: document.getElementById("btn-quit-quiz"),
  quizProgressFill: document.getElementById("quiz-progress-fill"),
  questionText: document.getElementById("question-text"),
  questionCode: document.getElementById("question-code"),
  timerWrap: document.getElementById("timer-wrap"),
  timerCircle: document.getElementById("timer-circle"),
  timerText: document.getElementById("timer-text"),
  optionsGrid: document.getElementById("options-grid"),
  explanationBox: document.getElementById("explanation-box"),
  explanationHead: document.getElementById("explanation-head"),
  explanationText: document.getElementById("explanation-text"),
  btnNext: document.getElementById("btn-next"),
  resultRing: document.getElementById("result-ring"),
  resultPercent: document.getElementById("result-percent"),
  resultFraction: document.getElementById("result-fraction"),
  resultBadge: document.getElementById("result-badge"),
  resultTitle: document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  resultTime: document.getElementById("result-time"),
  resultStreak: document.getElementById("result-streak"),
  resultCw: document.getElementById("result-cw"),
  btnRetryQuiz: document.getElementById("btn-retry-quiz"),
  btnNewSetup: document.getElementById("btn-new-setup"),
  btnResultsLb: document.getElementById("btn-results-lb"),
  reviewCount: document.getElementById("review-count"),
  reviewList: document.getElementById("review-list"),
  leaderboardModal: document.getElementById("leaderboard-modal"),
  btnClearScores: document.getElementById("btn-clear-scores"),
  lbTable: document.getElementById("lb-table"),
  lbTbody: document.getElementById("lb-tbody"),
  lbEmpty: document.getElementById("lb-empty"),
  toastContainer: document.getElementById("toast-container"),
};

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

/* Theme */
function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    el.themeIcon.className = "fa-solid fa-sun";
  } else {
    document.documentElement.removeAttribute("data-theme");
    el.themeIcon.className = "fa-solid fa-moon";
  }
  localStorage.setItem(THEME_KEY, theme);
}
applyTheme(localStorage.getItem(THEME_KEY) || "light");
el.themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* Screens */
function showScreen(target) {
  el.screenSetup.classList.add("hidden");
  el.screenQuiz.classList.add("hidden");
  el.screenResults.classList.add("hidden");
  target.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Setup helpers */
function getMatchingPool(category, difficulty) {
  return QUESTION_BANK.filter(
    (q) =>
      (category === "All Topics" || q.category === category) &&
      (difficulty === "All Levels" || q.difficulty === difficulty)
  );
}

function updatePoolInfo() {
  const pool = getMatchingPool(el.selectCategory.value, el.selectDifficulty.value);
  el.poolInfo.innerHTML = pool.length
    ? `Matching questions available: <strong>${pool.length}</strong>`
    : `No exact match — quiz will draw from all <strong>${QUESTION_BANK.length}</strong> questions.`;
}

function updateHomeBest() {
  const best = store.best();
  if (!best) {
    el.homeBestScore.textContent = "—";
    el.homeBestMeta.textContent = "Play your first quiz to set a record!";
    return;
  }
  el.homeBestScore.textContent = `${best.percent}%`;
  el.homeBestMeta.textContent = `${best.player} • ${best.score}/${best.total} • ${best.category}`;
}

el.bankCount.textContent = `${QUESTION_BANK.length} Questions`;
el.inputPlayer.value = localStorage.getItem(PLAYER_KEY) || "";
el.selectCategory.addEventListener("change", updatePoolInfo);
el.selectDifficulty.addEventListener("change", updatePoolInfo);
updatePoolInfo();
updateHomeBest();

/* Build & Start Quiz */
function startQuiz(config) {
  quizConfig = config;
  localStorage.setItem(PLAYER_KEY, config.player);

  let pool = getMatchingPool(config.category, config.difficulty);
  if (!pool.length) pool = [...QUESTION_BANK];

  quizQuestions = shuffle(pool)
    .slice(0, Math.min(config.count, pool.length))
    .map((q) => {
      const pairs = shuffle(q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer })));
      return {
        ...q,
        shuffledOptions: pairs.map((p) => p.text),
        correctIndex: pairs.findIndex((p) => p.isCorrect),
      };
    });

  currentIndex = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  reviewItems = [];
  quizStartTime = Date.now();
  showScreen(el.screenQuiz);
  renderQuestion();
}

el.setupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  startQuiz({
    player: el.inputPlayer.value.trim() || "Guest",
    category: el.selectCategory.value,
    difficulty: el.selectDifficulty.value,
    count: Number(el.selectCount.value),
    timerSec: Number(el.selectTimer.value),
  });
});

/* Timer */
const TIMER_CIRC = 2 * Math.PI * 27;
el.timerCircle.style.strokeDasharray = `${TIMER_CIRC}`;

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerVisual() {
  const total = quizConfig.timerSec;
  const ratio = total > 0 ? Math.max(0, timeLeft / total) : 1;
  el.timerCircle.style.strokeDashoffset = `${TIMER_CIRC * (1 - ratio)}`;
  el.timerText.textContent = timeLeft;
  el.timerCircle.classList.remove("warn", "danger");
  if (timeLeft <= Math.max(5, Math.floor(total * 0.25))) {
    el.timerCircle.classList.add("danger");
  } else if (timeLeft <= Math.floor(total * 0.5)) {
    el.timerCircle.classList.add("warn");
  }
}

function startTimer() {
  stopTimer();
  if (!quizConfig.timerSec) {
    el.timerWrap.classList.add("hidden");
    return;
  }
  el.timerWrap.classList.remove("hidden");
  timeLeft = quizConfig.timerSec;
  updateTimerVisual();
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    updateTimerVisual();
    if (timeLeft <= 0) {
      stopTimer();
      handleAnswer(-1);
    }
  }, 1000);
}

/* Render Question */
function renderQuestion() {
  answeredCurrent = false;
  const q = quizQuestions[currentIndex];
  el.quizProgressLabel.textContent = `Question ${currentIndex + 1} / ${quizQuestions.length}`;
  el.quizCategoryLabel.textContent = q.category;
  el.quizDifficultyLabel.textContent = q.difficulty;
  el.quizDifficultyLabel.className = `meta-pill diff ${q.difficulty.toLowerCase()}`;
  el.quizStreak.textContent = streak;
  el.quizScore.textContent = score;
  el.quizProgressFill.style.width = `${(currentIndex / quizQuestions.length) * 100}%`;

  el.questionText.textContent = q.prompt;
  if (q.code) {
    el.questionCode.classList.remove("hidden");
    el.questionCode.querySelector("code").textContent = q.code;
  } else {
    el.questionCode.classList.add("hidden");
  }

  el.optionsGrid.innerHTML = q.shuffledOptions
    .map(
      (opt, idx) => `
        <button type="button" class="option-btn" data-index="${idx}">
          <span class="option-key">${LABELS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `
    )
    .join("");

  el.explanationBox.classList.add("hidden");
  el.btnNext.classList.add("hidden");
  el.btnNext.querySelector("span").textContent =
    currentIndex === quizQuestions.length - 1 ? "See Results" : "Next Question";
  startTimer();
}

el.optionsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".option-btn");
  if (!btn || answeredCurrent) return;
  handleAnswer(Number(btn.dataset.index));
});

function handleAnswer(chosenIndex) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  stopTimer();

  const q = quizQuestions[currentIndex];
  const isTimeout = chosenIndex === -1;
  const isCorrect = chosenIndex === q.correctIndex;

  if (isCorrect) {
    score += 1;
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    streak = 0;
  }

  el.quizScore.textContent = score;
  el.quizStreak.textContent = streak;

  [...el.optionsGrid.querySelectorAll(".option-btn")].forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add("correct");
    if (idx === chosenIndex && !isCorrect) btn.classList.add("wrong");
  });

  el.explanationBox.classList.remove("hidden", "correct", "wrong");
  el.explanationBox.classList.add(isCorrect ? "correct" : "wrong");
  el.explanationHead.textContent = isCorrect
    ? "Correct! Awesome job."
    : isTimeout
    ? `Time's Up! Correct answer: ${LABELS[q.correctIndex]}.`
    : `Not quite. Correct answer: ${LABELS[q.correctIndex]}.`;
  el.explanationText.textContent = q.explanation;

  reviewItems.push({
    prompt: q.prompt,
    category: q.category,
    isCorrect,
    userAnswer: isTimeout ? "Timed out" : q.shuffledOptions[chosenIndex],
    correctAnswer: q.shuffledOptions[q.correctIndex],
    explanation: q.explanation,
  });

  el.btnNext.classList.remove("hidden");
  el.quizProgressFill.style.width = `${((currentIndex + 1) / quizQuestions.length) * 100}%`;
}

function advanceQuiz() {
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

el.btnNext.addEventListener("click", advanceQuiz);

el.btnQuitQuiz.addEventListener("click", () => {
  stopTimer();
  showScreen(el.screenSetup);
});

el.brandHome.addEventListener("click", (e) => {
  e.preventDefault();
  stopTimer();
  showScreen(el.screenSetup);
});

/* Finish & Results */
const RESULT_CIRC = 2 * Math.PI * 58;
el.resultRing.style.strokeDasharray = `${RESULT_CIRC}`;

function finishQuiz() {
  stopTimer();
  const total = quizQuestions.length;
  const percent = total ? Math.round((score / total) * 1000) / 10 : 0;
  const timeTaken = Math.round(((Date.now() - quizStartTime) / 1000) * 10) / 10;

  store.add({
    player: quizConfig.player,
    category: quizConfig.category,
    difficulty: quizConfig.difficulty,
    score,
    total,
    percent,
    timeTaken,
    date: new Date().toLocaleDateString("en-IN"),
  });
  updateHomeBest();

  let badge = "Getting Started";
  let title = "Keep building momentum!";
  if (percent >= 85) {
    badge = "Python Pro";
    title = "Outstanding performance!";
  } else if (percent >= 65) {
    badge = "Strong Coder";
    title = "Solid CS fundamentals!";
  } else if (percent >= 40) {
    badge = "Keep Practicing";
    title = "Good effort — review the explanations below!";
  }

  el.resultPercent.textContent = `${percent.toFixed(0)}%`;
  el.resultFraction.textContent = `${score} / ${total}`;
  el.resultBadge.textContent = badge;
  el.resultTitle.textContent = title;
  el.resultSubtitle.textContent = `${quizConfig.player} • ${quizConfig.category} • ${quizConfig.difficulty}`;
  el.resultTime.textContent = `${timeTaken.toFixed(1)}s`;
  el.resultStreak.textContent = bestStreak;
  el.resultCw.textContent = `${score} / ${total - score}`;

  el.resultRing.style.strokeDashoffset = `${RESULT_CIRC}`;
  showScreen(el.screenResults);
  requestAnimationFrame(() => {
    el.resultRing.style.strokeDashoffset = `${RESULT_CIRC * (1 - percent / 100)}`;
  });

  el.reviewCount.textContent = `${reviewItems.length} items`;
  el.reviewList.innerHTML = reviewItems
    .map(
      (item, idx) => `
        <div class="review-item ${item.isCorrect ? "" : "wrong"}">
          <div class="review-q">Q${idx + 1}. ${escapeHtml(item.prompt)}</div>
          <div class="review-ans">
            <span>Your answer: <strong>${escapeHtml(item.userAnswer)}</strong></span>
            ${
              item.isCorrect
                ? ""
                : `<span>Correct: <strong style="color: var(--emerald)">${escapeHtml(
                    item.correctAnswer
                  )}</strong></span>`
            }
          </div>
          <div class="review-exp">${escapeHtml(item.explanation)}</div>
        </div>
      `
    )
    .join("");
}

el.btnRetryQuiz.addEventListener("click", () => startQuiz(quizConfig));
el.btnNewSetup.addEventListener("click", () => showScreen(el.screenSetup));

/* Keyboard Shortcuts */
document.addEventListener("keydown", (e) => {
  if (el.screenQuiz.classList.contains("hidden")) return;
  if (!el.leaderboardModal.classList.contains("hidden")) return;

  const key = e.key.toUpperCase();
  if (!answeredCurrent) {
    const idxMap = { 1: 0, 2: 1, 3: 2, 4: 3, A: 0, B: 1, C: 2, D: 3 };
    if (idxMap[key] !== undefined) {
      handleAnswer(idxMap[key]);
    }
  } else if (e.key === "Enter") {
    advanceQuiz();
  }
});

/* Leaderboard Modal */
function renderLeaderboard() {
  if (!store.scores.length) {
    el.lbTable.classList.add("hidden");
    el.lbEmpty.classList.remove("hidden");
    return;
  }
  el.lbTable.classList.remove("hidden");
  el.lbEmpty.classList.add("hidden");
  el.lbTbody.innerHTML = store.scores
    .map(
      (row, idx) => `
        <tr>
          <td class="mono"><strong>#${idx + 1}</strong></td>
          <td>${escapeHtml(row.player)}</td>
          <td>${escapeHtml(row.category)}</td>
          <td class="mono">${row.score}/${row.total}</td>
          <td class="mono"><strong>${row.percent}%</strong></td>
          <td class="mono">${row.timeTaken}s</td>
        </tr>
      `
    )
    .join("");
}

function openLeaderboard() {
  renderLeaderboard();
  el.leaderboardModal.classList.remove("hidden");
}

el.btnOpenLeaderboard.addEventListener("click", openLeaderboard);
el.btnResultsLb.addEventListener("click", openLeaderboard);

document.querySelectorAll("[data-close-modal]").forEach((node) => {
  node.addEventListener("click", () => {
    document.getElementById(node.dataset.closeModal).classList.add("hidden");
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") el.leaderboardModal.classList.add("hidden");
});

el.btnClearScores.addEventListener("click", () => {
  store.clear();
  renderLeaderboard();
  updateHomeBest();
  showToast("Leaderboard cleared.", "info");
});

el.btnExportScores.addEventListener("click", () => {
  if (!store.scores.length) {
    showToast("No high scores to export yet.", "error");
    return;
  }
  const blob = new Blob([JSON.stringify(store.scores, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "highscores.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported highscores.json!", "success");
});
