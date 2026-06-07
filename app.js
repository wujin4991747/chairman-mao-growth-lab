const storageKey = "chairman-mao-growth-lab-study";

const phases = [
  {
    name: "第 1 月：打基础",
    start: 1,
    end: 30,
    goal: "建立学习方法和现实调查能力，完成一次企业增长现状诊断。",
    source: "《反对本本主义》《实践论》《矛盾论》",
    method: "先调查，再实践验证，最后抓主要矛盾。",
    mapping: "把客户、市场、渠道、销售、交付一线的事实整理成增长诊断，找出最关键瓶颈。",
    prompts: [
      "今天看到的事实，推翻了我们哪个原有判断？",
      "当前业务最可能的主要矛盾是什么？证据是什么？",
      "今天可以做哪个最小实践，验证这个判断？"
    ],
    action: "围绕客户、销售或交付做一次小调查，记录 3 条事实和 1 个待验证假设。",
    quiz: {
      question: "第 1 个月最重要的学习产物是什么？",
      options: ["一份基于事实的增长诊断", "读完更多篇目", "整理复杂知识库"],
      answer: 0,
      feedback: "正确。第 1 个月的核心是把现实摸清楚，形成主要矛盾的初步判断。"
    }
  },
  {
    name: "第 2 月：建战略",
    start: 31,
    end: 60,
    goal: "围绕主要矛盾建立根据地打法，设计可验证、可复制的增长战役。",
    source: "《星星之火，可以燎原》《中国的红色政权为什么能够存在？》《论持久战》",
    method: "弱者先找局部优势，建立根据地，再逐步扩大胜势。",
    mapping: "选择最容易赢的客户群、场景、区域或渠道，避免和强竞争对手正面消耗。",
    prompts: [
      "我们的根据地市场在哪里？为什么那里最容易先赢？",
      "当前增长战役的目标、指标、负责人和节奏是否清楚？",
      "哪些项目应该暂停，以便集中优势资源？"
    ],
    action: "明确一个根据地市场，并设计一个 7 天可验证的增长实验。",
    quiz: {
      question: "第 2 个月最重要的战略动作是什么？",
      options: ["建立根据地并集中资源验证", "同时进入更多市场", "先完善所有内部流程"],
      answer: 0,
      feedback: "正确。第 2 个月要把主要矛盾转化成具体战场和增长实验。"
    }
  },
  {
    name: "第 3 月：成体系",
    start: 61,
    end: 90,
    goal: "把学习、实践和复盘沉淀为企业 10 倍增长方法论和下一轮行动计划。",
    source: "《改造我们的学习》《整顿党的作风》《反对党八股》《集中优势兵力，各个歼灭敌人》",
    method: "统一组织认知，集中优势资源，形成可复用的增长机制。",
    mapping: "把前两个月的调查和实验沉淀为战略备忘录、周复盘机制和组织执行标准。",
    prompts: [
      "团队是否围绕同一个主要矛盾行动？",
      "前两个月哪个实践动作产生了真实结果？",
      "下一轮 90 天应该继续解决哪个主要矛盾？"
    ],
    action: "沉淀一条组织机制：周复盘、客户反馈、增长实验或战役管理。",
    quiz: {
      question: "第 3 个月最重要的最终输出是什么？",
      options: ["10 倍增长战略备忘录和执行机制", "更多读书摘抄", "一个长期待办清单"],
      answer: 0,
      feedback: "正确。第 3 个月要把读书转化为企业增长系统，而不是停留在个人感悟。"
    }
  }
];

const readingTitles = [
  "先把事实找出来",
  "客户不是抽象概念",
  "从一线发现机会",
  "反对没有证据的判断",
  "区分事实与解释",
  "复盘一个失败订单",
  "整理增长假设清单",
  "识别客户利益结构",
  "找到真实购买动机",
  "调查竞争对手弱点",
  "看见渠道的限制",
  "重新定义目标客户",
  "从事实中提炼问题",
  "形成第一版调查报告",
  "认识来自实践",
  "让策略接受验证",
  "设计最小实验",
  "建立反馈指标",
  "用结果修正判断",
  "复盘一次实验",
  "避免经验主义",
  "避免空想主义",
  "从实践到理论",
  "再从理论到实践",
  "验证销售话术",
  "验证价格假设",
  "验证交付承诺",
  "沉淀实验机制",
  "列出所有矛盾",
  "判断主要矛盾",
  "分析矛盾双方",
  "识别阶段性重点",
  "找到增长瓶颈",
  "分清主次问题",
  "停止平均用力",
  "明确 90 天主攻点",
  "让团队对齐矛盾",
  "资源跟着矛盾走",
  "复盘矛盾变化",
  "调整行动中心",
  "确认关键指标",
  "写出主要矛盾判断",
  "小市场也能燎原",
  "定义根据地",
  "避开强敌正面",
  "选择局部优势",
  "识别竞争阶段",
  "保存实力",
  "建立客户样板",
  "扩大局部胜利",
  "判断相持阶段",
  "准备反攻条件",
  "复制根据地模型",
  "形成区域打法",
  "组织围绕根据地",
  "沉淀持久战节奏",
  "改造学习方式",
  "反对会议空转",
  "反对形式主义",
  "统一管理层语言",
  "让复盘回到事实",
  "发现执行变形",
  "校准目标和激励",
  "建立干部标准",
  "提升中层判断力",
  "压缩无效流程",
  "建立周复盘",
  "统一客户口径",
  "统一产品口径",
  "沉淀组织机制",
  "选择关键战役",
  "集中优势资源",
  "暂停低杠杆项目",
  "明确战役负责人",
  "配置管理注意力",
  "建立战役指标",
  "每周调整打法",
  "扩大胜利成果",
  "复制成功样板",
  "从局部到全局",
  "准备下一战场",
  "总结战役经验",
  "复盘 90 天认知",
  "整理核心笔记",
  "写战略备忘录",
  "明确下轮矛盾",
  "优化学习机制",
  "优化实践机制",
  "形成增长方法论",
  "启动下一轮 90 天"
];

const state = loadState();
let currentDay = Number(state.currentDay || 1);

const elements = {
  dayNumber: document.querySelector("#dayNumber"),
  progressText: document.querySelector("#progressText"),
  phaseName: document.querySelector("#phaseName"),
  daySlider: document.querySelector("#daySlider"),
  dayJump: document.querySelector("#dayJump"),
  readingTitle: document.querySelector("#readingTitle"),
  readingSource: document.querySelector("#readingSource"),
  cycleGoal: document.querySelector("#cycleGoal"),
  readingMethod: document.querySelector("#readingMethod"),
  businessMapping: document.querySelector("#businessMapping"),
  thinkingPrompts: document.querySelector("#thinkingPrompts"),
  thinkingNote: document.querySelector("#thinkingNote"),
  quizQuestion: document.querySelector("#quizQuestion"),
  quizOptions: document.querySelector("#quizOptions"),
  quizFeedback: document.querySelector("#quizFeedback"),
  dailyAction: document.querySelector("#dailyAction"),
  reviewCard: document.querySelector("#reviewCard"),
  actionNote: document.querySelector("#actionNote"),
  completeCheck: document.querySelector("#completeCheck"),
  exportNotes: document.querySelector("#exportNotes"),
  continueStudy: document.querySelector("#continueStudy")
};

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || { days: {} };
  } catch {
    return { days: {} };
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function getPhase(day) {
  return phases.find((phase) => day >= phase.start && day <= phase.end) || phases[0];
}

function getDayState(day) {
  if (!state.days[day]) {
    state.days[day] = {
      thinkingNote: "",
      actionNote: "",
      complete: false,
      quizAnswer: null
    };
  }
  return state.days[day];
}

function renderDayJump() {
  elements.dayJump.innerHTML = "";
  phases.forEach((phase, index) => {
    const button = document.createElement("button");
    button.className = "day-pill";
    button.type = "button";
    button.textContent = `第 ${index + 1} 月`;
    button.dataset.start = phase.start;
    button.dataset.end = phase.end;
    button.addEventListener("click", () => {
      setDay(phase.start);
    });
    elements.dayJump.append(button);
  });
}

function updateDayJump() {
  document.querySelectorAll(".day-pill").forEach((button) => {
    const start = Number(button.dataset.start);
    const end = Number(button.dataset.end);
    button.classList.toggle("active", currentDay >= start && currentDay <= end);
  });
}

function render() {
  const phase = getPhase(currentDay);
  const dayState = getDayState(currentDay);
  const completedCount = Object.values(state.days).filter((day) => day.complete).length;
  const progress = Math.round((completedCount / 90) * 100);

  elements.dayNumber.textContent = currentDay;
  elements.progressText.textContent = `${progress}%`;
  elements.phaseName.textContent = phase.name;
  elements.daySlider.value = currentDay;
  elements.readingTitle.textContent = readingTitles[currentDay - 1];
  elements.readingSource.textContent = phase.source;
  elements.cycleGoal.textContent = phase.goal;
  elements.readingMethod.textContent = phase.method;
  elements.businessMapping.textContent = phase.mapping;
  elements.dailyAction.textContent = phase.action;
  elements.thinkingNote.value = dayState.thinkingNote;
  elements.actionNote.value = dayState.actionNote;
  elements.completeCheck.checked = dayState.complete;

  renderThinking(phase);
  renderQuiz(phase, dayState);
  renderReview();
  updateDayJump();
  state.currentDay = currentDay;
  saveState();
}

function renderThinking(phase) {
  elements.thinkingPrompts.innerHTML = "";
  phase.prompts.forEach((prompt) => {
    const item = document.createElement("div");
    item.className = "prompt-item";
    item.textContent = prompt;
    elements.thinkingPrompts.append(item);
  });
}

function renderQuiz(phase, dayState) {
  elements.quizQuestion.textContent = phase.quiz.question;
  elements.quizOptions.innerHTML = "";
  elements.quizFeedback.textContent = "";

  phase.quiz.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option;
    if (dayState.quizAnswer !== null) {
      if (index === phase.quiz.answer) button.classList.add("correct");
      if (index === dayState.quizAnswer && index !== phase.quiz.answer) button.classList.add("wrong");
    }
    button.addEventListener("click", () => {
      dayState.quizAnswer = index;
      saveState();
      renderQuiz(phase, dayState);
      elements.quizFeedback.textContent =
        index === phase.quiz.answer ? phase.quiz.feedback : "再想一下：这个问题要回到当天的方法论，而不是停留在表面。";
    });
    elements.quizOptions.append(button);
  });

  if (dayState.quizAnswer !== null && dayState.quizAnswer === phase.quiz.answer) {
    elements.quizFeedback.textContent = phase.quiz.feedback;
  }
}

function renderReview() {
  const isWeeklyReview = currentDay % 7 === 0;
  const isMonthlyReview = currentDay % 30 === 0;
  const isFinalReview = currentDay === 90;
  elements.reviewCard.classList.toggle("active", isWeeklyReview || isMonthlyReview || isFinalReview);

  if (isFinalReview) {
    elements.reviewCard.innerHTML =
      "<strong>90 天总复盘</strong>输出一页增长备忘录：主要矛盾、根据地市场、关键战役、组织机制、下一轮 90 天主攻点。";
    return;
  }

  if (isMonthlyReview) {
    elements.reviewCard.innerHTML =
      "<strong>月度复盘</strong>本月只沉淀一个成果：第 1 月增长诊断，第 2 月根据地打法，第 3 月增长方法论。";
    return;
  }

  if (isWeeklyReview) {
    elements.reviewCard.innerHTML =
      "<strong>本周复盘</strong>只回答四个问题：学到了什么，验证了什么，哪个指标变化了，下周继续解决哪个主要矛盾。";
    return;
  }

  elements.reviewCard.innerHTML = "";
}

function exportNotes() {
  const lines = ["# Chairman Mao Growth Lab 学习与实践笔记", ""];
  for (let day = 1; day <= 90; day += 1) {
    const dayState = state.days[day];
    if (!dayState || (!dayState.thinkingNote && !dayState.actionNote && !dayState.complete)) {
      continue;
    }
    const phase = getPhase(day);
    lines.push(`## Day ${day} - ${phase.name}`);
    lines.push(`建议篇目：${phase.source}`);
    lines.push(`完成状态：${dayState.complete ? "已完成" : "未完成"}`);
    if (dayState.thinkingNote) {
      lines.push("", "### 深度思考", dayState.thinkingNote);
    }
    if (dayState.actionNote) {
      lines.push("", "### 实践动作", dayState.actionNote);
    }
    lines.push("");
  }

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "chairman-mao-growth-lab-notes.md";
  link.click();
  URL.revokeObjectURL(url);
}

function getNextStudyDay() {
  for (let day = 1; day <= 90; day += 1) {
    if (!getDayState(day).complete) return day;
  }
  return 90;
}

function setDay(day) {
  currentDay = Math.min(90, Math.max(1, Number(day)));
  render();
}

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.tab;
    document.querySelectorAll(".tab-button").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${tab}`).classList.add("active");
  });
});

elements.daySlider.addEventListener("input", (event) => setDay(event.target.value));
elements.thinkingNote.addEventListener("input", (event) => {
  getDayState(currentDay).thinkingNote = event.target.value;
  saveState();
});
elements.actionNote.addEventListener("input", (event) => {
  getDayState(currentDay).actionNote = event.target.value;
  saveState();
});
elements.completeCheck.addEventListener("change", (event) => {
  getDayState(currentDay).complete = event.target.checked;
  saveState();
  render();
});
elements.exportNotes.addEventListener("click", exportNotes);
elements.continueStudy.addEventListener("click", () => setDay(getNextStudyDay()));

renderDayJump();
render();

if (window.lucide) {
  window.lucide.createIcons();
}
