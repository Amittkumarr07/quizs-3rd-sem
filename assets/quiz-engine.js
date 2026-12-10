/* Shared quiz engine: practice, SBTE mock, marathon and study modes, filters, stats, palette and report.
   Each quiz page supplies: UNIT_TITLES, ALL_QUESTIONS (see below) and window.QUIZ_CONFIG.
   Question shape: { id, category, unit (number), type, question, options[], correct, explanation, tags?[], extraHtml? } */
const CFG = Object.assign({
    code: '', subject: '', marksPerQuestion: 2, mockMinutes: 15, mockPerUnit: 2, marathonMinutes: 60,
    sourceLabels: {}, typeLabels: {}
}, window.QUIZ_CONFIG || {});

let currentMode = 'practice'; // 'practice', 'mock10', 'marathon', 'study'
let sourceFilter = 'all';
let unitFilter = 'all';
let typeFilter = 'all';
let filteredQuestions = [...ALL_QUESTIONS];
let currentIndex = 0;
let userAnswers = {}; // { questionId: selectedOptionIndex }
let currentStreak = 0;
let examTimer = null;
let remainingSeconds = CFG.mockMinutes * 60;
let examSubmitted = false;
let showStudyAnswers = true;

const ACTIVE_PILL = "px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 whitespace-nowrap bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm";
const INACTIVE_PILL = "px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 whitespace-nowrap text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white";
const SRC_ON = "source-tab px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition bg-indigo-600 text-white shadow-sm shadow-indigo-500/30";
const SRC_OFF = "source-tab px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";
const SUB_ON = (c) => `${c}-tab px-3 py-1 rounded-lg text-xs font-bold transition bg-indigo-600 text-white`;
const SUB_OFF = (c) => `${c}-tab px-3 py-1 rounded-lg text-xs font-medium transition bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700`;
const CATEGORY_BADGES = [
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20",
    "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
    "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20",
    "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
];
const CATEGORIES = [...new Set(ALL_QUESTIONS.map(q => q.category))];
const TYPES = [...new Set(ALL_QUESTIONS.map(q => q.type))];
const UNIT_KEYS = Object.keys(UNIT_TITLES).map(Number);
const TOTAL = ALL_QUESTIONS.length;
const MARKS = CFG.marksPerQuestion;
const MOCK_SIZE = CFG.mockSize || UNIT_KEYS.length * CFG.mockPerUnit;
const labelOf = (map, key) => (map && map[key]) || key;

function isExamMode() {
    return currentMode === 'mock10' || currentMode === 'marathon';
}

// Custom Toast Helper
function showToast(message, iconClass = "fa-circle-info") {
    const box = document.getElementById('toast-box');
    const icon = document.getElementById('toast-icon');
    const msg = document.getElementById('toast-msg');
    icon.className = `fa-solid ${iconClass} text-indigo-400 dark:text-white text-lg`;
    msg.textContent = message;
    box.classList.remove('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        box.classList.add('hidden');
    }, 3200);
}

// Custom Modal Helper
function showConfirmModal(title, desc, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-desc').textContent = desc;
    modal.classList.remove('hidden');

    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');

    const cleanup = () => {
        modal.classList.add('hidden');
        cancelBtn.onclick = null;
        confirmBtn.onclick = null;
    };

    cancelBtn.onclick = cleanup;
    confirmBtn.onclick = () => {
        cleanup();
        onConfirm();
    };
}

// Theme Toggle

// Combined Filtering Logic
function applyAllFilters() {
    filteredQuestions = ALL_QUESTIONS.filter(q => {
        const matchSource = sourceFilter === 'all' || q.category === sourceFilter;
        const matchUnit = unitFilter === 'all' || q.unit === Number(unitFilter);
        const matchType = typeFilter === 'all' || q.type === typeFilter;
        return matchSource && matchUnit && matchType;
    });

    currentIndex = 0;
    document.getElementById('summary-view').classList.add('hidden');

    if (currentMode === 'study') {
        renderStudyView();
    } else {
        document.getElementById('quiz-view').classList.remove('hidden');
        renderQuestion();
        renderPalette();
        updateStats();
    }
}

function setSourceFilter(sourceKey) {
    if (currentMode === 'mock10') {
        switchMode('practice');
    }
    sourceFilter = sourceKey;
    document.querySelectorAll('.source-tab').forEach(btn => {
        if (btn.getAttribute('data-source') === sourceKey) {
            btn.className = SRC_ON;
        } else {
            btn.className = SRC_OFF;
        }
    });
    applyAllFilters();
}

function setUnitFilter(unitKey) {
    if (currentMode === 'mock10') {
        switchMode('practice');
    }
    unitFilter = unitKey;
    document.querySelectorAll('.unit-tab').forEach(btn => {
        if (btn.getAttribute('data-unit') === String(unitKey)) {
            btn.className = SUB_ON("unit");
        } else {
            btn.className = SUB_OFF("unit");
        }
    });
    applyAllFilters();
}

function setTypeFilter(typeKey) {
    if (currentMode === 'mock10') {
        switchMode('practice');
    }
    typeFilter = typeKey;
    document.querySelectorAll('.type-tab').forEach(btn => {
        if (btn.getAttribute('data-type') === typeKey) {
            btn.className = SUB_ON("type");
        } else {
            btn.className = SUB_OFF("type");
        }
    });
    applyAllFilters();
}

// Jump to a random question
function jumpRandomQuestion() {
    if (filteredQuestions.length <= 1) return;
    let nextIdx = currentIndex;
    while (nextIdx === currentIndex) {
        nextIdx = Math.floor(Math.random() * filteredQuestions.length);
    }
    currentIndex = nextIdx;
    renderQuestion();
    renderPalette();
    showToast(`Jumped to random Question #${filteredQuestions[currentIndex].id}`, "fa-dice");
}

// Generate 10-Question SBTE Group-A Balanced Mock Paper (2 questions per unit, mixed types)
function generateMock10Paper() {
    if (currentMode !== 'mock10') {
        switchMode('mock10');
        return;
    }
    const paper = [];
    if (UNIT_KEYS.length === 0) {
        paper.push(...[...ALL_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, MOCK_SIZE));
    } else {
        // Round-robin across units so every unit is represented, then top up from the whole bank
        const pools = UNIT_KEYS.map(u => ALL_QUESTIONS.filter(q => q.unit === u).sort(() => Math.random() - 0.5));
        for (let round = 0; paper.length < MOCK_SIZE && round < 50; round++) {
            pools.forEach(pool => { if (pool[round] && paper.length < MOCK_SIZE) paper.push(pool[round]); });
        }
    }
    filteredQuestions = paper.sort(() => Math.random() - 0.5);
    userAnswers = {};
    currentStreak = 0;
    currentIndex = 0;
    examSubmitted = false;
    remainingSeconds = CFG.mockMinutes * 60;
    document.getElementById('summary-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.remove('hidden');
    document.getElementById('timer-label').textContent = "SBTE Mock Timer";
    updateTimerDisplay();
    stopExamTimer();
    examTimer = setInterval(() => {
        remainingSeconds--;
        updateTimerDisplay();
        if (remainingSeconds <= 0) {
            stopExamTimer();
            examSubmitted = true;
            showToast(`Time's up! Submitting your ${filteredQuestions.length}-question SBTE Mock Exam.`, "fa-bell");
            showSummaryScreen();
        }
    }, 1000);
    showToast(`Generated a new ${paper.length}-Question (${paper.length * MARKS} Marks) SBTE Mock Paper!`, "fa-file-signature");
    renderQuestion();
    renderPalette();
    updateStats();
}

// Start 100-Question Marathon Timed Mode (60 Minutes)
function startMarathonSimulation() {
    sourceFilter = 'all';
    unitFilter = 'all';
    typeFilter = 'all';
    filteredQuestions = [...ALL_QUESTIONS];
    userAnswers = {};
    currentStreak = 0;
    currentIndex = 0;
    examSubmitted = false;
    remainingSeconds = CFG.marathonMinutes * 60;
    document.getElementById('timer-label').textContent = "Marathon Timer";
    updateTimerDisplay();
    stopExamTimer();
    examTimer = setInterval(() => {
        remainingSeconds--;
        updateTimerDisplay();
        if (remainingSeconds <= 0) {
            stopExamTimer();
            examSubmitted = true;
            showToast(`Time's up! Submitting your ${TOTAL}-Question Marathon.`, "fa-bell");
            showSummaryScreen();
        }
    }, 1000);
    showToast(`${TOTAL}-Question Marathon started! ${CFG.marathonMinutes}-minute timer active.`, "fa-stopwatch");
    renderQuestion();
    renderPalette();
    updateStats();
}

// Switch Modes: Practice, Mock10, Marathon, Study
function switchMode(mode) {
    hideExtraViews();
    currentMode = mode;
    const modes = ['practice', 'mock10', 'marathon', 'study'];
    modes.forEach(m => {
        const btn = document.getElementById(`mode-${m}-btn`);
        if (!btn) return;
        if (m === mode) {
            btn.className = ACTIVE_PILL;
        } else {
            btn.className = INACTIVE_PILL;
        }
    });

    const newMockBtn = document.getElementById('new-mock-btn');
    if (mode === 'mock10') {
        newMockBtn.classList.remove('hidden');
        newMockBtn.classList.add('flex');
    } else {
        newMockBtn.classList.add('hidden');
        newMockBtn.classList.remove('flex');
    }

    document.getElementById('summary-view').classList.add('hidden');

    if (mode === 'study') {
        stopExamTimer();
        document.getElementById('quiz-view').classList.add('hidden');
        document.getElementById('study-view').classList.remove('hidden');
        document.getElementById('study-view').classList.add('flex');
        document.getElementById('timer-label').textContent = "Mode Status";
        document.getElementById('stat-timer').textContent = "Study Bank";
        applyAllFilters();
    } else if (mode === 'mock10') {
        document.getElementById('study-view').classList.add('hidden');
        document.getElementById('study-view').classList.remove('flex');
        document.getElementById('quiz-view').classList.remove('hidden');
        generateMock10Paper();
    } else if (mode === 'marathon') {
        document.getElementById('study-view').classList.add('hidden');
        document.getElementById('study-view').classList.remove('flex');
        document.getElementById('quiz-view').classList.remove('hidden');
        startMarathonSimulation();
    } else {
        stopExamTimer();
        examSubmitted = false;
        document.getElementById('study-view').classList.add('hidden');
        document.getElementById('study-view').classList.remove('flex');
        document.getElementById('quiz-view').classList.remove('hidden');
        document.getElementById('timer-label').textContent = "Mode Status";
        document.getElementById('stat-timer').textContent = "Practice Mode";
        applyAllFilters();
    }
}

function stopExamTimer() {
    if (examTimer) {
        clearInterval(examTimer);
        examTimer = null;
    }
}

function updateTimerDisplay() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    const el = document.getElementById('stat-timer');
    el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (remainingSeconds < 120) {
        el.classList.add('text-rose-500');
    } else {
        el.classList.remove('text-rose-500');
    }
}

// Render Current Question Card
function renderQuestion() {
    if (filteredQuestions.length === 0) {
        document.getElementById('q-text').textContent = "No questions match the selected filter combination. Try resetting a filter above.";
        document.getElementById('options-container').innerHTML = '';
        document.getElementById('explanation-box').classList.add('hidden');
        return;
    }
    const qObj = filteredQuestions[currentIndex];
    const selected = userAnswers[qObj.id];
    const isAnswered = selected !== undefined;
    const unitName = UNIT_TITLES[qObj.unit] || '';

    document.getElementById('q-number-badge').textContent = `Q.${currentIndex + 1} / ${filteredQuestions.length} (#${qObj.id})`;
                            const unitBadge = document.getElementById('q-unit-badge');
    unitBadge.textContent = unitName || '';
    unitBadge.classList.toggle('hidden', !unitName);
    document.getElementById('q-text').textContent = qObj.question;

    // Category badge colour (palette follows the order categories appear in)
    const catBadge = document.getElementById('q-category-badge');
    catBadge.className = "px-2.5 py-1 rounded-lg text-xs font-bold " + CATEGORY_BADGES[CATEGORIES.indexOf(qObj.category) % CATEGORY_BADGES.length];
    catBadge.textContent = qObj.category;
    document.getElementById('q-type-badge').textContent = qObj.type;
    document.getElementById('q-tags').innerHTML = (qObj.tags || []).map(t =>
        `<span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(t)}</span>`).join('');
    document.getElementById('q-extra').innerHTML = qObj.extraHtml || '';

    // Build Option Buttons
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    qObj.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.onclick = () => selectOption(idx);

        let btnStyle = "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 text-slate-800 dark:text-slate-200";
        let badgeStyle = "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300";
        let statusIcon = "";

        if (isAnswered) {
            if (currentMode === 'practice' || examSubmitted) {
                if (idx === qObj.correct) {
                    btnStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-semibold";
                    badgeStyle = "bg-emerald-600 text-white";
                    statusIcon = `<i class="fa-solid fa-circle-check text-emerald-500 text-lg ml-auto"></i>`;
                } else if (idx === selected && selected !== qObj.correct) {
                    btnStyle = "border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200 font-semibold";
                    badgeStyle = "bg-rose-600 text-white";
                    statusIcon = `<i class="fa-solid fa-circle-xmark text-rose-500 text-lg ml-auto"></i>`;
                } else {
                    btnStyle = "border-slate-200 dark:border-slate-800 opacity-60";
                }
            } else {
                // Exam mode (before submission)
                if (idx === selected) {
                    btnStyle = "border-indigo-600 bg-indigo-600/10 text-indigo-900 dark:text-indigo-200 font-semibold ring-2 ring-indigo-500/30";
                    badgeStyle = "bg-indigo-600 text-white";
                    statusIcon = `<i class="fa-solid fa-check text-indigo-500 text-sm ml-auto"></i>`;
                }
            }
        }

        btn.className = `option-btn w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 flex items-center gap-3.5 ${btnStyle}`;
        btn.innerHTML = `
            <span class="w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${badgeStyle}">
                ${letters[idx]}
            </span>
            <span class="text-sm sm:text-base leading-snug pr-2">${escapeHtml(optText)}</span>
            ${statusIcon}
        `;
        optionsContainer.appendChild(btn);
    });

    // Explanation Box (Practice Mode or Post-Exam)
    const expBox = document.getElementById('explanation-box');
    if (isAnswered && (currentMode === 'practice' || examSubmitted)) {
        expBox.classList.remove('hidden');
        const isCorrect = selected === qObj.correct;
        const iconWrap = document.getElementById('exp-icon-wrap');
        const expTitle = document.getElementById('exp-title');
        const expIcon = document.getElementById('exp-icon');

        if (isCorrect) {
            expBox.className = "mt-6 p-4 rounded-2xl border bg-emerald-500/5 border-emerald-500/30";
            iconWrap.className = "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-emerald-500/20 text-emerald-500";
            expIcon.className = "fa-solid fa-check";
            expTitle.className = "text-xs font-extrabold uppercase tracking-wider mb-1 text-emerald-600 dark:text-emerald-400";
            expTitle.textContent = "Correct! (+2 Marks)";
        } else {
            expBox.className = "mt-6 p-4 rounded-2xl border bg-rose-500/5 border-rose-500/30";
            iconWrap.className = "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-rose-500/20 text-rose-500";
            expIcon.className = "fa-solid fa-xmark";
            expTitle.className = "text-xs font-extrabold uppercase tracking-wider mb-1 text-rose-600 dark:text-rose-400";
            expTitle.textContent = `Incorrect — Correct Option: (${letters[qObj.correct]}) ${qObj.options[qObj.correct]}`;
        }
        document.getElementById('exp-text').textContent = qObj.explanation;
    } else {
        expBox.classList.add('hidden');
    }

    // Prev / Next button states
    document.getElementById('prev-btn').disabled = currentIndex === 0;
    document.getElementById('next-btn').disabled = currentIndex === filteredQuestions.length - 1;
}

// Option Selection Logic
function selectOption(optionIdx) {
    const qObj = filteredQuestions[currentIndex];
    if (!qObj) return;

    // In practice mode, lock answer once chosen unless reset
    if (currentMode === 'practice' && userAnswers[qObj.id] !== undefined) {
        return;
    }
    if (isExamMode() && examSubmitted) {
        return;
    }

    userAnswers[qObj.id] = optionIdx;

    if (currentMode === 'practice') {
        if (optionIdx === qObj.correct) {
            currentStreak++;
        } else {
            currentStreak = 0;
        }
    }

    renderQuestion();
    renderPalette();
    updateStats();
}

// Navigate Next/Previous
function navigateQuestion(delta) {
    const nextIdx = currentIndex + delta;
    if (nextIdx >= 0 && nextIdx < filteredQuestions.length) {
        currentIndex = nextIdx;
        renderQuestion();
        renderPalette();
    }
}

// Jump directly to Question from Palette
function jumpToQuestion(idx) {
    currentIndex = idx;
    renderQuestion();
    renderPalette();
}

// Render Question Palette Grid
function renderPalette() {
    const grid = document.getElementById('palette-grid');
    document.getElementById('palette-count').textContent = `${filteredQuestions.length} Questions`;
    grid.innerHTML = '';

    filteredQuestions.forEach((qObj, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.onclick = () => jumpToQuestion(idx);

        const selected = userAnswers[qObj.id];
        let colorClass = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";

        if (selected !== undefined) {
            if (currentMode === 'practice' || examSubmitted) {
                if (selected === qObj.correct) {
                    colorClass = "bg-emerald-600 text-white font-bold shadow-sm shadow-emerald-600/30";
                } else {
                    colorClass = "bg-rose-600 text-white font-bold shadow-sm shadow-rose-600/30";
                }
            } else {
                colorClass = "bg-indigo-600 text-white font-bold";
            }
        }

        const activeRing = idx === currentIndex ? "ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900" : "";
        btn.className = `h-9 rounded-xl text-xs font-semibold transition flex items-center justify-center ${colorClass} ${activeRing}`;
        btn.textContent = idx + 1;
        grid.appendChild(btn);
    });
}

// Update Top Live Stats & Progress Bar
function updateStats() {
    const totalQ = filteredQuestions.length;
    let answeredCount = 0;
    let correctCount = 0;

    filteredQuestions.forEach(qObj => {
        const sel = userAnswers[qObj.id];
        if (sel !== undefined) {
            answeredCount++;
            if (sel === qObj.correct) {
                correctCount++;
            }
        }
    });

    const maxMarks = totalQ * MARKS;
    const earnedMarks = correctCount * MARKS;
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const progressPct = totalQ > 0 ? Math.round((answeredCount / totalQ) * 100) : 0;

    if (isExamMode() && !examSubmitted) {
        document.getElementById('stat-score').textContent = `? / ${maxMarks}`;
        document.getElementById('stat-accuracy').textContent = `Hidden`;
    } else {
        document.getElementById('stat-score').textContent = `${earnedMarks} / ${maxMarks}`;
        document.getElementById('stat-accuracy').textContent = `${accuracy}%`;
    }

    document.getElementById('stat-answered').textContent = `${answeredCount} / ${totalQ}`;
    document.getElementById('stat-streak').textContent = `${currentStreak} 🔥`;
    document.getElementById('progress-bar-fill').style.width = `${progressPct}%`;
}

// Finish & Show Summary Screen
function showSummaryScreen() {
    if (isExamMode() && !examSubmitted) {
        examSubmitted = true;
        stopExamTimer();
    }

    updateStats();
    document.getElementById('quiz-view').classList.add('hidden');
    document.getElementById('summary-view').classList.remove('hidden');

    const totalQ = filteredQuestions.length;
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    filteredQuestions.forEach(qObj => {
        const sel = userAnswers[qObj.id];
        if (sel !== undefined) {
            answeredCount++;
            if (sel === qObj.correct) correctCount++;
            else wrongCount++;
        }
    });

    const scorePct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

    document.getElementById('sum-marks').textContent = `${correctCount * MARKS} / ${totalQ * MARKS}`;
    document.getElementById('sum-correct').textContent = `${correctCount} / ${totalQ}`;
    document.getElementById('sum-wrong').textContent = `${wrongCount}`;
    document.getElementById('sum-accuracy').textContent = `${accuracy}%`;

    document.getElementById('summary-subtitle').textContent = `SBTE Bihar Sem-III ${CFG.subject} (${CFG.code})`;

    // Grade calculation
    const gradePill = document.getElementById('summary-grade-pill');
    if (scorePct >= 85) {
        gradePill.textContent = `Grade: O (Outstanding • ${scorePct}% Score)`;
        gradePill.className = "inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 mb-6";
    } else if (scorePct >= 70) {
        gradePill.textContent = `Grade: A+ (First Class Distinction • ${scorePct}% Score)`;
        gradePill.className = "inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 mb-6";
    } else if (scorePct >= 50) {
        gradePill.textContent = `Grade: B (Passed • ${scorePct}% Score)`;
        gradePill.className = "inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 mb-6";
    } else {
        gradePill.textContent = `Grade: Needs Revision (${scorePct}% Score — Keep Practicing!)`;
        gradePill.className = "inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30 mb-6";
    }

    // Populate Detailed Review Sheet
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    filteredQuestions.forEach((qObj, idx) => {
        const sel = userAnswers[qObj.id];
        const isCorrect = sel === qObj.correct;
        const isUnanswered = sel === undefined;
        const unitName = UNIT_TITLES[qObj.unit] || '';

        let statusBadge = '';
        if (isUnanswered) {
            statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Skipped</span>`;
        } else if (isCorrect) {
            statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"><i class="fa-solid fa-check mr-1"></i>Correct (+2M)</span>`;
        } else {
            statusBadge = `<span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30"><i class="fa-solid fa-xmark mr-1"></i>Incorrect (0M)</span>`;
        }

        const item = document.createElement('div');
        item.className = "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 flex flex-col gap-2";
        item.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">Q.${idx + 1} (#${qObj.id})</span>
                    <span class="text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-semibold">${qObj.category}</span>
                    <span class="text-[11px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold">${qObj.type}</span>
                    <span class="text-[11px] text-slate-500">${escapeHtml(unitName)}</span>
                </div>
                ${statusBadge}
            </div>
            <p class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(qObj.question)}</p>
            <div class="text-xs flex flex-wrap gap-4 mt-1">
                ${!isUnanswered ? `<span class="${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'} font-semibold">Your Answer: (${letters[sel]}) ${escapeHtml(qObj.options[sel])}</span>` : ''}
                <span class="text-emerald-600 dark:text-emerald-400 font-bold">Correct Answer: (${letters[qObj.correct]}) ${escapeHtml(qObj.options[qObj.correct])}</span>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800 mt-1">
                <i class="fa-solid fa-circle-info text-indigo-500 mr-1"></i> ${escapeHtml(qObj.explanation)}
            </p>
        `;
        reviewList.appendChild(item);
    });

    launchConfetti();
}

function returnToQuiz() {
    document.getElementById('summary-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.remove('hidden');
    renderQuestion();
    renderPalette();
}

// Reset Confirmation & Handler
function promptResetQuiz() {
    showConfirmModal(
        "Reset Quiz Progress?",
        "This will clear all your selected answers, reset your score and streak, and start fresh.",
        resetQuizNow
    );
}

function resetQuizNow() {
    userAnswers = {};
    currentStreak = 0;
    currentIndex = 0;
    examSubmitted = false;
    document.getElementById('summary-view').classList.add('hidden');
    if (currentMode === 'mock10') {
        generateMock10Paper();
    } else if (currentMode === 'marathon') {
        startMarathonSimulation();
    } else {
        if (currentMode !== 'study') {
            document.getElementById('quiz-view').classList.remove('hidden');
        }
        renderQuestion();
        renderPalette();
        updateStats();
        showToast("Quiz progress has been reset!", "fa-rotate-left");
    }
}

// Study All View Renderer
function renderStudyView() {
    const container = document.getElementById('study-list-container');
    const query = (document.getElementById('study-search').value || '').toLowerCase().trim();
    container.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    const list = filteredQuestions.filter(qObj => {
        if (!query) return true;
        const unitName = UNIT_TITLES[qObj.unit] || '';
        return (
            qObj.question.toLowerCase().includes(query) ||
            qObj.explanation.toLowerCase().includes(query) ||
            qObj.category.toLowerCase().includes(query) ||
            qObj.type.toLowerCase().includes(query) ||
            unitName.toLowerCase().includes(query) ||
            qObj.options.some(o => o.toLowerCase().includes(query))
        );
    });

    document.getElementById('study-count-badge').textContent = `${list.length} Questions`;

    if (list.length === 0) {
        container.innerHTML = `<div class="col-span-2 text-center py-12 text-slate-500">No matching questions found for "${escapeHtml(query)}".</div>`;
        return;
    }

    list.forEach(qObj => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3";

        const optsHtml = qObj.options.map((opt, i) => {
            const isAns = i === qObj.correct && showStudyAnswers;
            return `<div class="text-xs px-3 py-2 rounded-xl border ${isAns ? 'border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold' : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'} flex items-center justify-between">
                <span>(${letters[i]}) ${escapeHtml(opt)}</span>
                ${isAns ? '<i class="fa-solid fa-check text-emerald-500"></i>' : ''}
            </div>`;
        }).join('');

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-indigo-600 text-white">#${qObj.id}</span>
                    <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">${qObj.category}</span>
                        <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-sky-500/10 text-sky-600 dark:text-sky-400">${qObj.type}</span>
                        ${unitName ? `<span class="px-2 py-0.5 rounded text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-500">${escapeHtml(unitName)}</span>` : ''}
                    </div>
                </div>
                <h4 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-3">${escapeHtml(qObj.question)}</h4>
                <div class="flex flex-col gap-1.5 mb-3">
                    ${optsHtml}
                </div>
            </div>
            ${showStudyAnswers ? `
            <div class="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-200/70 dark:border-slate-700">
                <strong class="text-emerald-600 dark:text-emerald-400">Ans: (${letters[qObj.correct]}) ${escapeHtml(qObj.options[qObj.correct])}</strong> — ${escapeHtml(qObj.explanation)}
            </div>` : ''}
        `;
        container.appendChild(card);
    });
}

function toggleAllFlashcards() {
    showStudyAnswers = !showStudyAnswers;
    renderStudyView();
}

// Keyboard Shortcuts (1-4 for options, Left/Right arrows for navigation, R for random)
window.addEventListener('keydown', (e) => {
    if (!document.getElementById('quiz-area') || document.getElementById('quiz-area').classList.contains('hidden') || currentMode === 'study' || !document.getElementById('summary-view').classList.contains('hidden')) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

    const qObj = filteredQuestions[currentIndex];
    if (!qObj) return;

    if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < qObj.options.length) {
            selectOption(idx);
        }
    } else if (e.key === 'ArrowRight') {
        navigateQuestion(1);
    } else if (e.key === 'ArrowLeft') {
        navigateQuestion(-1);
    } else if (e.key.toLowerCase() === 'r') {
        jumpRandomQuestion();
    }
});

// Lightweight Canvas Confetti Celebration
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 90 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        size: Math.random() * 8 + 4,
        speedY: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 3,
        color: ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#38bdf8'][Math.floor(Math.random() * 5)],
        angle: Math.random() * 360
    }));

    let frameCount = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.angle += 4;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.angle * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
        frameCount++;
        if (frameCount < 160) {
            requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    draw();
}

// ---------- Dynamic filter bar, labels and extra views ----------
function buildFilters() {
    const src = document.getElementById('source-tabs');
    const mk = (cls, text, on, handler, attr, val) => {
const b = document.createElement('button');
b.type = 'button'; b.className = on; b.textContent = text; b.setAttribute(attr, val); b.onclick = handler;
return b;
    };
    src.appendChild(mk('source-tab', `All ${TOTAL} Questions`, SRC_ON, () => setSourceFilter('all'), 'data-source', 'all'));
    CATEGORIES.forEach(c => {
const n = ALL_QUESTIONS.filter(q => q.category === c).length;
src.appendChild(mk('source-tab', `${c} (${n})`, SRC_OFF, () => setSourceFilter(c), 'data-source', c));
    });
    const units = document.getElementById('unit-tabs');
    if (UNIT_KEYS.length === 0) document.getElementById('unit-row').classList.add('hidden');
    units.appendChild(mk('unit-tab', `All Units (${TOTAL})`, SUB_ON('unit'), () => setUnitFilter('all'), 'data-unit', 'all'));
    UNIT_KEYS.forEach(u => {
const n = ALL_QUESTIONS.filter(q => q.unit === u).length;
units.appendChild(mk('unit-tab', `${UNIT_TITLES[u]} (${n})`, SUB_OFF('unit'), () => setUnitFilter(u), 'data-unit', String(u)));
    });
    const types = document.getElementById('type-tabs');
    if (TYPES.length < 2) {
document.getElementById('type-row').classList.add('hidden');
    } else {
types.appendChild(mk('type-tab', 'All Formats', SUB_ON('type'), () => setTypeFilter('all'), 'data-type', 'all'));
TYPES.forEach(t => types.appendChild(mk('type-tab', labelOf(CFG.typeLabels, t), SUB_OFF('type'), () => setTypeFilter(t), 'data-type', t)));
    }
}

function setLabels() {
    const set = (id, text) => { const el = document.querySelector(`#${id} .lbl`); if (el) el.textContent = text; };
    set('mode-practice-btn', `Practice (${TOTAL})`);
    set('mode-mock10-btn', `SBTE Mock (${MOCK_SIZE}Q / ${MOCK_SIZE * MARKS}M)`);
    set('mode-marathon-btn', `${TOTAL}Q Marathon`);
    set('mode-study-btn', 'Study Bank');
    document.getElementById('new-mock-label').textContent = `New ${MOCK_SIZE}Q Mock Paper`;
    document.getElementById('summary-mock-label').textContent = `Take New ${MOCK_SIZE}Q SBTE Mock`;
    document.getElementById('study-search').placeholder = `Search across all ${TOTAL} questions, answers or explanations...`;
}

// Extra (non-quiz) views, e.g. paper pattern pages: header pills with data-extra="<section id>"
function showExtraView(id) {
    stopExamTimer();
    document.getElementById('quiz-area').classList.add('hidden');
    document.querySelectorAll('.extra-view').forEach(v => v.classList.toggle('hidden', v.id !== id));
    ['practice', 'mock10', 'marathon', 'study'].forEach(m => {
const b = document.getElementById(`mode-${m}-btn`); if (b) b.className = INACTIVE_PILL;
    });
    document.querySelectorAll('[data-extra]').forEach(b => {
b.className = b.getAttribute('data-extra') === id ? ACTIVE_PILL : INACTIVE_PILL;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hideExtraViews() {
    document.querySelectorAll('.extra-view').forEach(v => v.classList.add('hidden'));
    document.querySelectorAll('[data-extra]').forEach(b => { b.className = INACTIVE_PILL; });
    const area = document.getElementById('quiz-area');
    if (area) area.classList.remove('hidden');
}

window.onload = function () {
    buildFilters();
    setLabels();
    document.getElementById('stat-timer').textContent = 'Practice Mode';
    renderQuestion();
    renderPalette();
    updateStats();
};
