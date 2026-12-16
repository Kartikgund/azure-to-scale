import { EXAM_QUESTIONS } from '../data/examBank.js';

export function getFilteredExamIndices(state) {
  return EXAM_QUESTIONS.map((q, idx) => ({ q, idx }))
    .filter((item) => state.examDomainFilter === 'all' || item.q.part === state.examDomainFilter)
    .map((item) => item.idx);
}

export function renderQuizView(state) {
  const filteredIndices = getFilteredExamIndices(state);
  if (!filteredIndices.includes(state.quizIndex)) {
    state.quizIndex = filteredIndices[0] !== undefined ? filteredIndices[0] : 0;
  }

  const q = EXAM_QUESTIONS[state.quizIndex];
  const userChoice = state.quizAnswers[state.quizIndex];
  const answered = userChoice !== undefined;

  let totalCorrect = 0;
  let p1Correct = 0;
  let p2Correct = 0;
  let p3Correct = 0;

  EXAM_QUESTIONS.forEach((item, idx) => {
    if (state.quizAnswers[idx] === item.correctIndex) {
      totalCorrect++;
      if (item.part === 'Part 1') p1Correct++;
      if (item.part === 'Part 2') p2Correct++;
      if (item.part === 'Part 3') p3Correct++;
    }
  });

  const answeredCount = Object.keys(state.quizAnswers).length;
  const scaledScore = Math.round((totalCorrect / EXAM_QUESTIONS.length) * 1000);

  document.getElementById('scaledScoreVal').textContent = scaledScore;
  document.getElementById('part1ScoreText').textContent = p1Correct + ' / 6 Correct';
  document.getElementById('part2ScoreText').textContent = p2Correct + ' / 8 Correct';
  document.getElementById('part3ScoreText').textContent = p3Correct + ' / 6 Correct';
  document.getElementById('quizScoreBadge').textContent = 'Answered: ' + answeredCount + ' / ' + EXAM_QUESTIONS.length;

  const badgeEl = document.getElementById('passFailBadge');
  if (answeredCount === 0) {
    badgeEl.textContent = 'IN PROGRESS';
    badgeEl.className = 'ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-500';
  } else if (scaledScore >= 700) {
    badgeEl.textContent = 'PASSING (700+)';
    badgeEl.className = 'ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500';
  } else {
    badgeEl.textContent = 'BELOW 700';
    badgeEl.className = 'ml-auto text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-500';
  }

  document.querySelectorAll('.domain-filter-btn').forEach((btn) => {
    const active = btn.dataset.domain === state.examDomainFilter;
    btn.className =
      'domain-filter-btn px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ' +
      (active
        ? 'font-semibold bg-sky-500 text-white'
        : 'font-medium bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-slate-700');
  });

  const pillsContainer = document.getElementById('quizQuestionPills');
  pillsContainer.innerHTML = filteredIndices
    .map((globalIdx) => {
      const item = EXAM_QUESTIONS[globalIdx];
      const ans = state.quizAnswers[globalIdx];
      const isCurrent = globalIdx === state.quizIndex;
      let cls = 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
      if (ans !== undefined) {
        cls = ans === item.correctIndex ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white';
      }
      if (isCurrent) cls += ' ring-2 ring-sky-500 ring-offset-2 dark:ring-offset-slate-950';
      return '<button type="button" data-q-idx="' + globalIdx + '" class="quiz-pill-btn w-8 h-8 rounded-lg text-xs font-mono font-bold transition-all ' + cls + '">' + (globalIdx + 1) + '</button>';
    })
    .join('');

  pillsContainer.querySelectorAll('.quiz-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quizIndex = parseInt(btn.getAttribute('data-q-idx'), 10);
      renderQuizView(state);
    });
  });

  document.getElementById('quizLessonRef').textContent = q.moduleRef;
  document.getElementById('quizCounter').textContent = 'Question ' + (state.quizIndex + 1) + ' of ' + EXAM_QUESTIONS.length;
  document.getElementById('quizQuestionText').textContent = q.question;

  const optionsContainer = document.getElementById('quizOptionsContainer');
  optionsContainer.innerHTML = q.options
    .map((opt, oIdx) => {
      let style = 'border-slate-200 dark:border-slate-800 hover:border-sky-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60';
      let badge = String.fromCharCode(65 + oIdx);

      if (answered) {
        if (oIdx === q.correctIndex) {
          style = 'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-medium';
          badge = '✓';
        } else if (oIdx === userChoice) {
          style = 'border-red-500 bg-red-500/12 text-red-700 dark:text-red-300';
          badge = '✕';
        } else {
          style = 'border-slate-200 dark:border-slate-800 opacity-50';
        }
      }

      return (
        '<button type="button" data-opt-idx="' + oIdx + '" class="quiz-opt-btn w-full flex items-center gap-3 p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all ' + style + '">' +
          '<span class="w-6 h-6 rounded-lg bg-slate-200/80 dark:bg-slate-800 flex items-center justify-center font-mono text-xs font-bold shrink-0">' + badge + '</span>' +
          '<span>' + opt + '</span>' +
        '</button>'
      );
    })
    .join('');

  optionsContainer.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quizAnswers[state.quizIndex] = parseInt(btn.getAttribute('data-opt-idx'), 10);
      renderQuizView(state);
    });
  });

  const expBox = document.getElementById('quizExplanationBox');
  if (answered) {
    expBox.classList.remove('hidden');
    document.getElementById('quizExplanationText').textContent = q.explanation;
  } else {
    expBox.classList.add('hidden');
  }

  const posInFilter = filteredIndices.indexOf(state.quizIndex);
  document.getElementById('prevQuizBtn').disabled = posInFilter <= 0;
  document.getElementById('nextQuizBtn').disabled = posInFilter >= filteredIndices.length - 1;
}

export function initExamListeners(state) {
  document.querySelectorAll('.domain-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.examDomainFilter = btn.dataset.domain;
      renderQuizView(state);
    });
  });

  document.getElementById('prevQuizBtn').addEventListener('click', () => {
    const list = getFilteredExamIndices(state);
    const pos = list.indexOf(state.quizIndex);
    if (pos > 0) {
      state.quizIndex = list[pos - 1];
      renderQuizView(state);
    }
  });

  document.getElementById('nextQuizBtn').addEventListener('click', () => {
    const list = getFilteredExamIndices(state);
    const pos = list.indexOf(state.quizIndex);
    if (pos < list.length - 1) {
      state.quizIndex = list[pos + 1];
      renderQuizView(state);
    }
  });

  document.getElementById('resetExamBtn').addEventListener('click', () => {
    state.quizAnswers = {};
    state.quizIndex = 0;
    state.examDomainFilter = 'all';
    renderQuizView(state);
  });

  document.getElementById('toggleTimerBtn').addEventListener('click', () => {
    const display = document.getElementById('examTimerDisplay');
    if (state.examTimerEnabled) {
      state.examTimerEnabled = false;
      clearInterval(state.examTimerInterval);
      display.textContent = 'Timer: Off';
    } else {
      state.examTimerEnabled = true;
      state.examSecondsLeft = 25 * 60;
      const tick = () => {
        const m = Math.floor(state.examSecondsLeft / 60);
        const s = state.examSecondsLeft % 60;
        display.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        if (state.examSecondsLeft > 0) state.examSecondsLeft--;
      };
      tick();
      state.examTimerInterval = setInterval(tick, 1000);
    }
  });
}
