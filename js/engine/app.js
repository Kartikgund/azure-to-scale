import { initContentProtection } from '../protection.js';
import { GLOSSARY } from '../data/glossary.js';
import { LESSONS } from '../data/curriculum.js';
import {
  buildWhatIsCloudSVG,
  buildBenefitsCloudSVG,
  buildResponsibilitySVG,
  buildCloudModelsSVG
} from '../visuals/diagramsPart1.js';
import {
  buildRegionsAzSVG,
  buildHierarchySVG,
  buildComputeSVG,
  buildNetworkingSVG,
  buildStorageServicesSVG,
  buildStorageSVG,
  buildDbIdentitySVG
} from '../visuals/diagramsPart2.js';
import {
  buildSecuritySVG,
  buildCostSlaSVG,
  buildGuardrailsSVG,
  buildManagementToolsSVG,
  buildFinalReviewSVG
} from '../visuals/diagramsPart3.js';
import { initSandboxListeners, updateSandboxMath } from './sandbox.js';
import { initExamListeners, renderQuizView } from './exam.js';

// Activate anti-copy / anti-scrape guards
initContentProtection();

let savedCompleted = [];
try {
  savedCompleted = JSON.parse(localStorage.getItem('az900_completed_15') || '[]');
} catch (e) {
  savedCompleted = [];
}

const state = {
  activeView: savedCompleted.length > 0 ? 'lesson' : 'welcome',
  lessonIndex: 0,
  stepIndex: 0,
  deckMode: 'azure',
  isPlaying: false,
  playTimer: null,
  completedLessons: savedCompleted,
  miniChecks: {},
  quizIndex: 0,
  quizAnswers: {},
  examDomainFilter: 'all',
  examTimerEnabled: false,
  examSecondsLeft: 25 * 60,
  examTimerInterval: null,
  sim: {
    m1Requested: false,
    m2Surge: false,
    m5Az1Down: false,
    m9Mode: null,
    m13Action: null
  }
};

const dom = {
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  sidebarNav: document.getElementById('sidebarNav'),
  progressText: document.getElementById('progressText'),
  progressBarFill: document.getElementById('progressBarFill'),
  mobileProgressBadge: document.getElementById('mobileProgressBadge'),
  welcomeView: document.getElementById('welcomeView'),
  welcomeRoadmapGrid: document.getElementById('welcomeRoadmapGrid'),
  lessonView: document.getElementById('lessonView'),
  sandboxView: document.getElementById('sandboxView'),
  quizView: document.getElementById('quizView'),
  lessonDomainBadge: document.getElementById('lessonDomainBadge'),
  lessonDifficultyBadge: document.getElementById('lessonDifficultyBadge'),
  lessonTimeBadge: document.getElementById('lessonTimeBadge'),
  lessonTitle: document.getElementById('lessonTitle'),
  markCompleteBtn: document.getElementById('markCompleteBtn'),
  markCompleteText: document.getElementById('markCompleteText'),
  canvasBlueprintLabel: document.getElementById('canvasBlueprintLabel'),
  canvasLiveMetric: document.getElementById('canvasLiveMetric'),
  diagramSimBar: document.getElementById('diagramSimBar'),
  diagramSimHint: document.getElementById('diagramSimHint'),
  diagramSimControls: document.getElementById('diagramSimControls'),
  svgContainer: document.getElementById('svgContainer'),
  svgStageWrapper: document.getElementById('svgStageWrapper'),
  svgTooltip: document.getElementById('svgTooltip'),
  tooltipTitle: document.getElementById('tooltipTitle'),
  tooltipBody: document.getElementById('tooltipBody'),
  stepPillsContainer: document.getElementById('stepPillsContainer'),
  prevStepBtn: document.getElementById('prevStepBtn'),
  nextStepBtn: document.getElementById('nextStepBtn'),
  playPauseBtn: document.getElementById('playPauseBtn'),
  playIcon: document.getElementById('playIcon'),
  pauseIcon: document.getElementById('pauseIcon'),
  playPauseLabel: document.getElementById('playPauseLabel'),
  replayBtn: document.getElementById('replayBtn'),
  stepCounterLabel: document.getElementById('stepCounterLabel'),
  stepBadge: document.getElementById('stepBadge'),
  stepTag: document.getElementById('stepTag'),
  stepHeading: document.getElementById('stepHeading'),
  stepAnalogy: document.getElementById('stepAnalogy'),
  stepPlainEnglish: document.getElementById('stepPlainEnglish'),
  stepJargonBox: document.getElementById('stepJargonBox'),
  stepJargonChips: document.getElementById('stepJargonChips'),
  inlineJargonMeaning: document.getElementById('inlineJargonMeaning'),
  stepDescription: document.getElementById('stepDescription'),
  stepBullets: document.getElementById('stepBullets'),
  deckModePill: document.getElementById('deckModePill'),
  deckStoryPanel: document.getElementById('deckStoryPanel'),
  deckAzurePanel: document.getElementById('deckAzurePanel'),
  deckCheckPanel: document.getElementById('deckCheckPanel'),
  miniCheckQuestion: document.getElementById('miniCheckQuestion'),
  miniCheckOptions: document.getElementById('miniCheckOptions'),
  miniCheckFeedback: document.getElementById('miniCheckFeedback'),
  examTipText: document.getElementById('examTipText'),
  prevLessonBtn: document.getElementById('prevLessonBtn'),
  nextLessonBtn: document.getElementById('nextLessonBtn'),
  prevLessonTitle: document.getElementById('prevLessonTitle'),
  nextLessonTitle: document.getElementById('nextLessonTitle'),
  glossaryModal: document.getElementById('glossaryModal'),
  glossarySearchInput: document.getElementById('glossarySearchInput'),
  glossaryList: document.getElementById('glossaryList')
};

const DIAGRAM_BUILDERS = {
  whatIsCloud: (s) => buildWhatIsCloudSVG(s, state.sim),
  benefits: (s) => buildBenefitsCloudSVG(s, state.sim),
  responsibility: (s) => buildResponsibilitySVG(s),
  cloudModels: (s) => buildCloudModelsSVG(s),
  regionsAz: (s) => buildRegionsAzSVG(s, state.sim),
  hierarchy: (s) => buildHierarchySVG(s),
  compute: (s) => buildComputeSVG(s),
  networking: (s) => buildNetworkingSVG(s),
  storageServices: (s) => buildStorageServicesSVG(s),
  storageRedundancy: (s) => buildStorageSVG(s, state.sim),
  dbIdentity: (s) => buildDbIdentitySVG(s),
  security: (s) => buildSecuritySVG(s),
  costSla: (s) => buildCostSlaSVG(s),
  guardrails: (s) => buildGuardrailsSVG(s, state.sim),
  mgmtTools: (s) => buildManagementToolsSVG(s),
  finalReview: (s) => buildFinalReviewSVG(s)
};

function renderWelcomeRoadmap() {
  const acts = [
    { name: 'Act I: Cloud Concepts', sub: 'Why cloud exists & the Pizza model', badge: '25–30%', color: 'sky' },
    { name: 'Act II: Architecture & Services', sub: 'Cities, buildings, servers & logins', badge: '35–40%', color: 'indigo' },
    { name: 'Act III: Mgmt, Security & Gov', sub: 'Locks, budgets, safety & monitoring', badge: '30–35%', color: 'emerald' }
  ];

  dom.welcomeRoadmapGrid.innerHTML = acts
    .map((act) => {
      const mods = LESSONS.map((l, idx) => ({ ...l, globalIdx: idx })).filter((l) => l.part === act.name);
      return (
        '<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 flex flex-col gap-3">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<div>' +
              '<div class="text-sm font-bold text-slate-900 dark:text-white">' + act.name + '</div>' +
              '<div class="text-[11px] text-slate-500">' + act.sub + '</div>' +
            '</div>' +
            '<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-500">' + act.badge + '</span>' +
          '</div>' +
          '<div class="space-y-1.5">' +
            mods
              .map((m) => {
                const done = state.completedLessons.includes(m.id);
                return (
                  '<button type="button" data-roadmap-idx="' + m.globalIdx + '" class="roadmap-mod-btn w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs border border-slate-200/70 dark:border-slate-800 hover:border-sky-500/40 hover:bg-sky-500/5 transition-all">' +
                    '<span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono shrink-0 ' + (done ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300') + '">' +
                      (done ? '✓' : m.num) +
                    '</span>' +
                    '<span class="truncate font-medium">' + m.title.replace(/^\d+\.\s*/, '') + '</span>' +
                  '</button>'
                );
              })
              .join('') +
          '</div>' +
        '</div>'
      );
    })
    .join('');

  dom.welcomeRoadmapGrid.querySelectorAll('.roadmap-mod-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLesson(parseInt(btn.getAttribute('data-roadmap-idx'), 10));
    });
  });
}

function renderSidebar() {
  const parts = [
    { name: 'Act I: Cloud Concepts', weight: '25–30%' },
    { name: 'Act II: Architecture & Services', weight: '35–40%' },
    { name: 'Act III: Mgmt, Security & Gov', weight: '30–35%' }
  ];

  let navHtml = '';
  parts.forEach((partObj) => {
    const partLessons = LESSONS.map((l, idx) => ({ ...l, globalIdx: idx })).filter((l) => l.part === partObj.name);
    navHtml +=
      '<div>' +
        '<div class="px-2.5 mb-1.5 flex items-center justify-between">' +
          '<span class="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">' + partObj.name + '</span>' +
          '<span class="text-[10px] font-mono text-slate-400">' + partObj.weight + '</span>' +
        '</div>' +
        '<div class="space-y-1">' +
          partLessons
            .map((lesson) => {
              const isActive = state.activeView === 'lesson' && state.lessonIndex === lesson.globalIdx;
              const isDone = state.completedLessons.includes(lesson.id);
              const cleanTitle = lesson.title.replace(/^\d+\.\s*/, '');
              const btnCls = isActive
                ? 'bg-sky-500/12 text-sky-600 dark:text-sky-400 font-semibold border border-sky-500/25 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-transparent';
              const badgeCls = isDone
                ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'
                : isActive
                ? 'bg-sky-500 text-white'
                : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400';

              return (
                '<button type="button" data-lesson-idx="' + lesson.globalIdx + '" class="sidebar-lesson-btn w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left text-xs transition-all ' + btnCls + '">' +
                  '<span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono shrink-0 ' + badgeCls + '">' +
                    (isDone ? '✓' : lesson.num) +
                  '</span>' +
                  '<span class="truncate leading-snug">' + cleanTitle + '</span>' +
                '</button>'
              );
            })
            .join('') +
        '</div>' +
      '</div>';
  });

  dom.sidebarNav.innerHTML = navHtml;
  dom.sidebarNav.querySelectorAll('.sidebar-lesson-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLesson(parseInt(btn.getAttribute('data-lesson-idx'), 10));
    });
  });

  const doneCount = state.completedLessons.length;
  const total = LESSONS.length;
  const pct = Math.round((doneCount / total) * 100);
  dom.progressText.textContent = doneCount + '/' + total + ' Completed';
  dom.progressBarFill.style.width = pct + '%';
  dom.mobileProgressBadge.textContent = doneCount + '/' + total;

  const wBtn = document.getElementById('navWelcomeBtn');
  wBtn.className =
    'px-2.5 py-2 rounded-xl text-left text-[11px] font-semibold border transition-all flex items-center gap-1.5 ' +
    (state.activeView === 'welcome'
      ? 'border-sky-500 bg-sky-500/12 text-sky-600 dark:text-sky-400'
      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800');

  const sbBtn = document.getElementById('navSandboxBtn');
  const qzBtn = document.getElementById('navQuizBtn');
  sbBtn.classList.toggle('bg-amber-500/10', state.activeView === 'sandbox');
  sbBtn.classList.toggle('border-amber-500/30', state.activeView === 'sandbox');
  qzBtn.classList.toggle('bg-emerald-500/10', state.activeView === 'quiz');
  qzBtn.classList.toggle('border-emerald-500/30', state.activeView === 'quiz');
}

function renderDiagramSimControls(lesson, step) {
  let hint = '';
  let buttons = [];

  if (lesson.num === 1) {
    hint = 'Try clicking Request Cloud VM:';
    buttons = [
      {
        label: state.sim.m1Requested ? '✓ VM Provisioned (Reset)' : '⚡ Request Cloud VM',
        active: state.sim.m1Requested,
        onClick: () => {
          state.sim.m1Requested = !state.sim.m1Requested;
          renderLessonStage();
        }
      }
    ];
  } else if (lesson.num === 2 && state.stepIndex === 1) {
    hint = 'Simulate traffic level:';
    buttons = [
      {
        label: 'Normal Traffic',
        active: !state.sim.m2Surge,
        onClick: () => {
          state.sim.m2Surge = false;
          renderLessonStage();
        }
      },
      {
        label: '🔥 Black Friday Surge',
        active: state.sim.m2Surge,
        onClick: () => {
          state.sim.m2Surge = true;
          renderLessonStage();
        }
      }
    ];
  } else if (lesson.num === 5 && (state.stepIndex === 1 || state.stepIndex === 2)) {
    hint = 'Test building failure:';
    buttons = [
      {
        label: 'All 3 AZs Healthy',
        active: !state.sim.m5Az1Down && state.stepIndex !== 2,
        onClick: () => {
          state.sim.m5Az1Down = false;
          state.stepIndex = 1;
          renderLessonStage();
        }
      },
      {
        label: '⚡ Break AZ 1 Power',
        active: state.sim.m5Az1Down || state.stepIndex === 2,
        onClick: () => {
          state.sim.m5Az1Down = true;
          state.stepIndex = 2;
          renderLessonStage();
        }
      }
    ];
  } else if (lesson.num === 9 && (state.stepIndex === 2 || state.stepIndex === 3)) {
    const current = state.sim.m9Mode || step.diagramStep;
    hint = 'Compare backup copies:';
    buttons = ['LRS', 'ZRS', 'GRS', 'RAGRS'].map((tier) => ({
      label: tier === 'RAGRS' ? 'RA-GRS' : tier,
      active: current === tier,
      onClick: () => {
        state.sim.m9Mode = tier;
        renderLessonStage();
      }
    }));
  } else if (lesson.num === 13) {
    const current = state.sim.m13Action || (state.stepIndex === 0 ? 'policyAllow' : state.stepIndex === 1 ? 'policyDeny' : state.stepIndex === 2 ? 'lockTest' : 'tagView');
    hint = 'Test guardrail live:';
    buttons = [
      { id: 'policyAllow', label: 'Deploy Central India ✓' },
      { id: 'policyDeny', label: 'Deploy West EU ✕' },
      { id: 'lockTest', label: 'Owner Deletes Locked VNet 🔒' }
    ].map((item) => ({
      label: item.label,
      active: current === item.id,
      onClick: () => {
        state.sim.m13Action = item.id;
        renderLessonStage();
      }
    }));
  }

  if (buttons.length === 0) {
    dom.diagramSimBar.classList.add('hidden');
    return;
  }

  dom.diagramSimBar.classList.remove('hidden');
  dom.diagramSimHint.textContent = hint;
  dom.diagramSimControls.innerHTML = buttons
    .map(
      (b, i) =>
        '<button type="button" data-sim-idx="' + i + '" class="sim-ctrl-btn px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all border ' +
        (b.active
          ? 'bg-sky-500 text-white border-sky-500 shadow-xs'
          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-sky-500/50') +
        '">' + b.label + '</button>'
    )
    .join('');

  dom.diagramSimControls.querySelectorAll('.sim-ctrl-btn').forEach((btn) => {
    const idx = parseInt(btn.getAttribute('data-sim-idx'), 10);
    btn.addEventListener('click', buttons[idx].onClick);
  });
}

function renderDeckTabs(lesson) {
  document.querySelectorAll('.deck-tab-btn').forEach((btn) => {
    const mode = btn.dataset.deckMode;
    const active = state.deckMode === mode;
    btn.className =
      'deck-tab-btn px-2.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ' +
      (active
        ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-700'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white');
  });

  dom.deckAzurePanel.classList.toggle('hidden', state.deckMode !== 'azure');
  dom.deckStoryPanel.classList.toggle('hidden', state.deckMode !== 'story');
  dom.deckCheckPanel.classList.toggle('hidden', state.deckMode !== 'check');
  dom.stepJargonBox.classList.toggle('hidden', state.deckMode === 'check');

  if (dom.deckModePill) {
    dom.deckModePill.textContent =
      state.deckMode === 'azure' ? 'Cloud Blueprint' : state.deckMode === 'story' ? 'Easy Story' : 'Self-Check';
  }

  if (state.deckMode === 'check') {
    renderMiniCheck(lesson);
  }
}

function renderMiniCheck(lesson) {
  const mc = lesson.miniCheck;
  const chosen = state.miniChecks[lesson.id];
  const answered = chosen !== undefined;

  dom.miniCheckQuestion.textContent = mc.question;
  dom.miniCheckOptions.innerHTML = mc.options
    .map((opt, idx) => {
      let cls = 'border-slate-200 dark:border-slate-800 hover:border-sky-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60';
      let badge = String.fromCharCode(65 + idx);
      if (answered) {
        if (idx === mc.correctIndex) {
          cls = 'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-medium';
          badge = '✓';
        } else if (idx === chosen) {
          cls = 'border-red-500 bg-red-500/12 text-red-700 dark:text-red-300';
          badge = '✕';
        } else {
          cls = 'border-slate-200 dark:border-slate-800 opacity-50';
        }
      }
      return (
        '<button type="button" data-mc-idx="' + idx + '" class="mc-opt-btn w-full flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs transition-all ' + cls + '">' +
          '<span class="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-mono font-bold shrink-0">' + badge + '</span>' +
          '<span>' + opt + '</span>' +
        '</button>'
      );
    })
    .join('');

  dom.miniCheckOptions.querySelectorAll('.mc-opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.miniChecks[lesson.id] = parseInt(btn.getAttribute('data-mc-idx'), 10);
      renderMiniCheck(lesson);
    });
  });

  if (answered) {
    const isRight = chosen === mc.correctIndex;
    dom.miniCheckFeedback.classList.remove('hidden');
    dom.miniCheckFeedback.className =
      'p-3 rounded-xl text-xs leading-relaxed border ' +
      (isRight
        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
        : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300');
    dom.miniCheckFeedback.textContent = (isRight ? 'Correct! ' : 'Not quite — ') + mc.explanation;
  } else {
    dom.miniCheckFeedback.classList.add('hidden');
  }
}

function renderLessonStage() {
  const lesson = LESSONS[state.lessonIndex];
  const step = lesson.steps[state.stepIndex];
  const isDone = state.completedLessons.includes(lesson.id);

  dom.lessonDomainBadge.textContent = lesson.part;
  dom.lessonDifficultyBadge.textContent = lesson.difficulty;
  dom.lessonTimeBadge.innerHTML =
    '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> ' +
    lesson.readTime;
  dom.lessonTitle.textContent = lesson.title;

  document.getElementById('openLessonQuizLabel').textContent =
    lesson.num === 15 ? 'Start 20-Question Exam' : 'Exam Question';

  if (isDone) {
    dom.markCompleteBtn.className =
      'px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30';
    dom.markCompleteText.textContent = 'Completed';
  } else {
    dom.markCompleteBtn.className =
      'px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 shadow-sm';
    dom.markCompleteText.textContent = 'Mark Completed';
  }

  dom.canvasBlueprintLabel.textContent = lesson.blueprintLabel;
  dom.canvasLiveMetric.textContent = step.metric;
  renderDiagramSimControls(lesson, step);

  const builder = DIAGRAM_BUILDERS[step.diagramKey];
  dom.svgContainer.innerHTML = builder ? builder(step.diagramStep) : '';
  attachSvgInteractions();

  dom.stepPillsContainer.innerHTML = lesson.steps
    .map((s, idx) => {
      const active = idx === state.stepIndex;
      const passed = idx < state.stepIndex;
      const pillCls = active
        ? 'bg-sky-500 ring-2 ring-sky-500/30'
        : passed
        ? 'bg-sky-500/50'
        : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700';
      return '<button type="button" data-step-idx="' + idx + '" title="Step ' + (idx + 1) + ': ' + s.tag + '" class="step-pill-btn h-2 flex-1 rounded-full transition-all duration-300 ' + pillCls + '"></button>';
    })
    .join('');

  dom.stepPillsContainer.querySelectorAll('.step-pill-btn').forEach((pill) => {
    pill.addEventListener('click', () => {
      stopAutoPlay();
      goToStep(parseInt(pill.getAttribute('data-step-idx'), 10));
    });
  });

  dom.prevStepBtn.disabled = state.stepIndex === 0;
  dom.nextStepBtn.disabled = state.stepIndex === lesson.steps.length - 1;
  dom.stepCounterLabel.textContent = 'Step ' + (state.stepIndex + 1) + ' of ' + lesson.steps.length;

  dom.stepBadge.textContent = 'STEP 0' + (state.stepIndex + 1);
  dom.stepTag.textContent = step.tag;
  dom.stepHeading.textContent = step.heading;

  // Story Panel
  dom.stepAnalogy.textContent = step.analogy;
  dom.stepPlainEnglish.textContent = step.plainEnglish;
  dom.inlineJargonMeaning.classList.add('hidden');
  const terms = step.jargon || [];
  dom.stepJargonChips.innerHTML = terms
    .map(
      (term) =>
        '<button type="button" data-jargon-term="' + term + '" class="jargon-chip-btn px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25 hover:bg-indigo-500/20 transition-colors">' +
          '📖 ' + term +
        '</button>'
    )
    .join('');

  dom.stepJargonChips.querySelectorAll('.jargon-chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const t = chip.getAttribute('data-jargon-term');
      const entry = GLOSSARY.find((g) => g.term === t);
      if (!entry) return;
      dom.inlineJargonMeaning.classList.remove('hidden');
      dom.inlineJargonMeaning.innerHTML =
        '<div class="font-bold text-indigo-500 mb-0.5">' + entry.term + '</div>' +
        '<div>' + entry.plain + '</div>' +
        '<div class="text-[11px] text-slate-500 dark:text-slate-400 mt-1"><strong>Analogy:</strong> ' + entry.analogy + '</div>';
    });
  });

  // Cloud Blueprint (How Azure Works) Panel
  dom.stepDescription.textContent = step.description;
  dom.stepBullets.innerHTML = step.bullets
    .map(
      (b, idx) =>
        '<li class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/80">' +
          '<span class="w-5 h-5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">' + (idx + 1) + '</span>' +
          '<span class="leading-relaxed">' + b + '</span>' +
        '</li>'
    )
    .join('');

  renderDeckTabs(lesson);
  dom.examTipText.textContent = lesson.examTip;

  const prevL = LESSONS[state.lessonIndex - 1];
  const nextL = LESSONS[state.lessonIndex + 1];
  dom.prevLessonBtn.disabled = !prevL;
  dom.prevLessonTitle.textContent = prevL ? prevL.title : 'Start of Course';
  dom.nextLessonBtn.disabled = !nextL;
  dom.nextLessonTitle.textContent = nextL ? nextL.title : 'All 15 Modules Done!';
}

function attachSvgInteractions() {
  const nodes = dom.svgContainer.querySelectorAll('.svg-tip-node');
  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => {
      dom.tooltipTitle.textContent = node.getAttribute('data-tip-title') || '';
      dom.tooltipBody.textContent = node.getAttribute('data-tip-body') || '';
      dom.svgTooltip.classList.remove('opacity-0');
    });
    node.addEventListener('mousemove', (e) => {
      const rect = dom.svgStageWrapper.getBoundingClientRect();
      const x = Math.min(e.clientX - rect.left + 12, rect.width - 240);
      const y = Math.max(e.clientY - rect.top - 58, 8);
      dom.svgTooltip.style.left = x + 'px';
      dom.svgTooltip.style.top = y + 'px';
    });
    node.addEventListener('mouseleave', () => {
      dom.svgTooltip.classList.add('opacity-0');
    });
  });

  const launchExamBtn = document.getElementById('launchExamSvgBtn');
  if (launchExamBtn) {
    launchExamBtn.addEventListener('click', () => switchView('quiz'));
  }
}

function switchView(viewName) {
  stopAutoPlay();
  state.activeView = viewName;
  dom.welcomeView.classList.toggle('hidden', viewName !== 'welcome');
  dom.lessonView.classList.toggle('hidden', viewName !== 'lesson');
  dom.sandboxView.classList.toggle('hidden', viewName !== 'sandbox');
  dom.quizView.classList.toggle('hidden', viewName !== 'quiz');
  closeMobileSidebar();
  renderSidebar();

  if (viewName === 'welcome') renderWelcomeRoadmap();
  if (viewName === 'lesson') renderLessonStage();
  if (viewName === 'sandbox') updateSandboxMath();
  if (viewName === 'quiz') renderQuizView(state);
}

function selectLesson(index) {
  stopAutoPlay();
  state.activeView = 'lesson';
  state.lessonIndex = index;
  state.stepIndex = 0;
  state.deckMode = 'azure';
  state.sim.m9Mode = null;
  state.sim.m13Action = null;
  switchView('lesson');
}

function goToStep(idx) {
  const lesson = LESSONS[state.lessonIndex];
  if (idx >= 0 && idx < lesson.steps.length) {
    state.stepIndex = idx;
    state.sim.m9Mode = null;
    state.sim.m13Action = null;
    renderLessonStage();
  }
}

function startAutoPlay() {
  if (state.isPlaying) return;
  state.isPlaying = true;
  dom.playIcon.classList.add('hidden');
  dom.pauseIcon.classList.remove('hidden');
  dom.playPauseLabel.textContent = 'Pause';

  state.playTimer = setInterval(() => {
    const lesson = LESSONS[state.lessonIndex];
    if (state.stepIndex < lesson.steps.length - 1) {
      state.stepIndex++;
      renderLessonStage();
    } else {
      stopAutoPlay();
    }
  }, 3200);
}

function stopAutoPlay() {
  state.isPlaying = false;
  clearInterval(state.playTimer);
  dom.playIcon.classList.remove('hidden');
  dom.pauseIcon.classList.add('hidden');
  dom.playPauseLabel.textContent = 'Auto-Play';
}

function renderGlossary(query = '') {
  const q = query.trim().toLowerCase();
  const filtered = GLOSSARY.filter(
    (item) =>
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.plain.toLowerCase().includes(q) ||
      item.analogy.toLowerCase().includes(q)
  );

  dom.glossaryList.innerHTML =
    filtered.length === 0
      ? '<div class="text-center text-sm text-slate-400 py-8">No matching cloud term found.</div>'
      : filtered
          .map(
            (item) =>
              '<div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-1">' +
                '<div class="font-bold text-sm text-sky-600 dark:text-sky-400">' + item.term + '</div>' +
                '<p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200">' + item.plain + '</p>' +
                '<p class="text-[11px] text-indigo-600 dark:text-indigo-400"><strong>Analogy:</strong> ' + item.analogy + '</p>' +
              '</div>'
          )
          .join('');
}

function openGlossary() {
  renderGlossary(dom.glossarySearchInput.value);
  dom.glossaryModal.classList.remove('hidden');
  dom.glossarySearchInput.focus();
}

function closeGlossary() {
  dom.glossaryModal.classList.add('hidden');
}

function closeMobileSidebar() {
  dom.sidebar.classList.add('-translate-x-full');
  dom.sidebarBackdrop.classList.add('hidden');
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  try {
    localStorage.setItem('az900_theme', isDark ? 'dark' : 'light');
  } catch (e) {}
}

// Event Wiring
document.querySelectorAll('.deck-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.deckMode = btn.dataset.deckMode;
    renderDeckTabs(LESSONS[state.lessonIndex]);
  });
});

dom.playPauseBtn.addEventListener('click', () => {
  if (state.isPlaying) {
    stopAutoPlay();
  } else {
    const lesson = LESSONS[state.lessonIndex];
    if (state.stepIndex === lesson.steps.length - 1) {
      state.stepIndex = 0;
      renderLessonStage();
    }
    startAutoPlay();
  }
});

dom.prevStepBtn.addEventListener('click', () => {
  stopAutoPlay();
  if (state.stepIndex > 0) goToStep(state.stepIndex - 1);
});

dom.nextStepBtn.addEventListener('click', () => {
  stopAutoPlay();
  const lesson = LESSONS[state.lessonIndex];
  if (state.stepIndex < lesson.steps.length - 1) goToStep(state.stepIndex + 1);
});

dom.replayBtn.addEventListener('click', () => {
  stopAutoPlay();
  state.stepIndex = 0;
  renderLessonStage();
  startAutoPlay();
});

dom.markCompleteBtn.addEventListener('click', () => {
  const id = LESSONS[state.lessonIndex].id;
  const idx = state.completedLessons.indexOf(id);
  if (idx === -1) state.completedLessons.push(id);
  else state.completedLessons.splice(idx, 1);

  try {
    localStorage.setItem('az900_completed_15', JSON.stringify(state.completedLessons));
  } catch (e) {}
  renderSidebar();
  renderLessonStage();
});

dom.prevLessonBtn.addEventListener('click', () => {
  if (state.lessonIndex > 0) selectLesson(state.lessonIndex - 1);
});

dom.nextLessonBtn.addEventListener('click', () => {
  if (state.lessonIndex < LESSONS.length - 1) selectLesson(state.lessonIndex + 1);
});

document.getElementById('openLessonQuizBtn').addEventListener('click', () => {
  state.examDomainFilter = 'all';
  state.quizIndex = LESSONS[state.lessonIndex].examQuestionIdx ?? 0;
  switchView('quiz');
});

document.getElementById('brandHomeBtn').addEventListener('click', () => switchView('welcome'));
document.getElementById('mobileHomeBtn').addEventListener('click', () => switchView('welcome'));
document.getElementById('navWelcomeBtn').addEventListener('click', () => switchView('welcome'));
document.getElementById('startFirstModuleBtn').addEventListener('click', () => selectLesson(0));
document.getElementById('navSandboxBtn').addEventListener('click', () => switchView('sandbox'));
document.getElementById('navQuizBtn').addEventListener('click', () => switchView('quiz'));
document.getElementById('backToLessonsFromSandbox').addEventListener('click', () => switchView('lesson'));
document.getElementById('backToLessonsFromQuiz').addEventListener('click', () => switchView('lesson'));

document.getElementById('openGlossaryDesktop').addEventListener('click', openGlossary);
document.getElementById('openGlossaryMobile').addEventListener('click', openGlossary);
document.getElementById('welcomeOpenGlossaryBtn').addEventListener('click', openGlossary);
document.getElementById('closeGlossaryBtn').addEventListener('click', closeGlossary);
dom.glossaryModal.addEventListener('click', (e) => {
  if (e.target === dom.glossaryModal) closeGlossary();
});
dom.glossarySearchInput.addEventListener('input', (e) => renderGlossary(e.target.value));

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  dom.sidebar.classList.remove('-translate-x-full');
  dom.sidebarBackdrop.classList.remove('hidden');
});
dom.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

document.getElementById('themeToggleDesktop').addEventListener('click', toggleTheme);
document.getElementById('themeToggleMobile').addEventListener('click', toggleTheme);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dom.glossaryModal.classList.contains('hidden')) {
    closeGlossary();
    return;
  }
  if (state.activeView !== 'lesson') return;
  if (e.key === 'ArrowRight') {
    stopAutoPlay();
    const lesson = LESSONS[state.lessonIndex];
    if (state.stepIndex < lesson.steps.length - 1) goToStep(state.stepIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    stopAutoPlay();
    if (state.stepIndex > 0) goToStep(state.stepIndex - 1);
  }
});

try {
  if (localStorage.getItem('az900_theme') === 'light') {
    document.documentElement.classList.remove('dark');
  }
} catch (e) {}

initSandboxListeners();
initExamListeners(state);
switchView(state.activeView);
