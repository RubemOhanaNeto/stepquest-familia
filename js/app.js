(() => {
  "use strict";

  const STORAGE_KEY = "stepquest-familia-v1";
  const app = document.getElementById("app");
  const switchButton = document.getElementById("switchProfileButton");
  const brandButton = document.getElementById("brandButton");
  const extraMissionKeys = ["portugueseMission", "historyMission", "geographyMission"];
  let activeChildId = null;
  let session = null;
  const lastQuestionSets = {};

  function defaultProgress() {
    return Object.fromEntries(Object.keys(STEPQUEST_CONTENT.children).map(id => [id, {
      xp: 0,
      completed: false,
      bestScore: 0,
      attempts: 0,
      lastPlayed: null,
      cipCompleted: false,
      cipBestScore: 0,
      cipAttempts: 0,
      portugueseMission: { completed: false, bestScore: 0, attempts: 0 },
      historyMission: { completed: false, bestScore: 0, attempts: 0 },
      geographyMission: { completed: false, bestScore: 0, attempts: 0 }
    }]));
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const defaults = defaultProgress();
      Object.keys(defaults).forEach(id => {
        defaults[id] = { ...defaults[id], ...((saved || {})[id] || {}) };
      });
      return defaults;
    } catch (_) {
      return defaultProgress();
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function exportProgress() {
    const file = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "stepquest-progresso.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || typeof imported !== "object" || Array.isArray(imported)) throw new Error("Formato inválido");
        const defaults = defaultProgress();
        Object.keys(defaults).forEach(id => {
          defaults[id] = { ...defaults[id], ...(imported[id] || {}) };
        });
        progress = defaults;
        saveProgress();
        renderParents();
        window.alert("Progresso importado com sucesso.");
      } catch (_) {
        window.alert("Não foi possível importar esse arquivo de progresso.");
      }
    });
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!window.confirm("Zerar todo o progresso das crianças? Essa ação não pode ser desfeita.")) return;
    progress = defaultProgress();
    saveProgress();
    renderParents();
  }

  function ageFromBirthDate(dateString) {
    const birth = new Date(`${dateString}T12:00:00`);
    const today = new Date();
    let years = today.getFullYear() - birth.getFullYear();
    const beforeBirthday = today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
    if (beforeBirthday) years--;
    return Math.max(0, years);
  }

  function levelFromXp(xp) {
    return Math.min(STEPQUEST_CONTENT.maxLevel, Math.floor(xp / STEPQUEST_CONTENT.xpPerLevel) + 1);
  }

  function levelProgress(xp) {
    if (levelFromXp(xp) === STEPQUEST_CONTENT.maxLevel) return 100;
    return (xp % STEPQUEST_CONTENT.xpPerLevel) / STEPQUEST_CONTENT.xpPerLevel * 100;
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
  }

  function missionRecord(data, missionKey) {
    if (missionKey === "mission") return { completed: data.completed, bestScore: data.bestScore, attempts: data.attempts };
    if (missionKey === "englishMission") return { completed: data.cipCompleted, bestScore: data.cipBestScore, attempts: data.cipAttempts };
    return data[missionKey];
  }

  function setView(html, showSwitch = false) {
    app.innerHTML = html;
    switchButton.classList.toggle("hidden", !showSwitch);
    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function childCard(child) {
    const data = progress[child.id];
    const status = data.completed ? "Missão concluída ✓" : "Missão pronta";
    return `
      <button class="profile-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}" data-profile="${child.id}" type="button">
        <span class="avatar" aria-hidden="true">${child.avatar}</span>
        <span class="profile-copy">
          <strong>${escapeHtml(child.name)}</strong>
          <span>${ageFromBirthDate(child.birthDate)} anos · Nível ${levelFromXp(data.xp)}</span>
          <small>${status}</small>
        </span>
        <span class="card-arrow" aria-hidden="true">→</span>
      </button>`;
  }

  function renderProfiles() {
    activeChildId = null;
    session = null;
    const children = Object.values(STEPQUEST_CONTENT.children);
    const familyCompleted = children.filter(child => progress[child.id].completed).length;
    setView(`
      <section class="welcome">
        <div class="eyebrow">UMA AVENTURA PARA CADA UM</div>
        <h1>Quem vai explorar hoje?</h1>
        <p>Cada criança avança no seu ritmo. Juntos, todos ajudam a família a completar a missão da semana.</p>
      </section>
      <section class="profile-grid" aria-label="Perfis das crianças">
        ${children.map(childCard).join("")}
      </section>
      <section class="family-card">
        <div class="family-icon" aria-hidden="true">🏡</div>
        <div class="family-copy">
          <span class="eyebrow">MISSÃO DA FAMÍLIA</span>
          <h2>Três aventuras, uma conquista!</h2>
          <p>Cada missão pessoal concluída acende uma estrela da família.</p>
          <div class="family-stars" aria-label="${familyCompleted} de ${STEPQUEST_CONTENT.familyGoal} estrelas acesas">
            ${children.map((child, index) => `<span class="family-star ${index < familyCompleted ? "lit" : ""}">★</span>`).join("")}
          </div>
        </div>
      </section>
      <button id="parentsButton" class="parents-entry" type="button"><span>🔐</span><span><strong>Área dos pais</strong><small>Acompanhar o progresso individual</small></span><span>→</span></button>
      <p class="kind-note">Aqui, ninguém compete com o irmão. Cada um supera seus próprios desafios. 💛</p>
    `);

    document.querySelectorAll("[data-profile]").forEach(button => button.addEventListener("click", () => renderDashboard(button.dataset.profile)));
    document.getElementById("parentsButton").addEventListener("click", renderParents);
  }

  function renderDashboard(childId) {
    activeChildId = childId;
    const child = STEPQUEST_CONTENT.children[childId];
    const data = progress[childId];
    const level = levelFromXp(data.xp);
    setView(`
      <section class="hero-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
        <div class="hero-avatar" aria-hidden="true">${child.avatar}</div>
        <div class="hero-copy">
          <span class="eyebrow">OLÁ, ${escapeHtml(child.name).toUpperCase()}!</span>
          <h1>${escapeHtml(child.tagline)}</h1>
          <p>${ageFromBirthDate(child.birthDate)} anos · Sua aventura é só sua.</p>
        </div>
        <div class="level-badge"><span>NÍVEL</span><strong>${level}</strong></div>
      </section>
      <section class="stats-row">
        <article class="stat-card"><span>⚡</span><div><strong>${data.xp} XP</strong><small>Experiência individual</small></div></article>
        <article class="stat-card"><span>${data.completed ? "🏅" : "🎯"}</span><div><strong>${data.completed ? "Conquistada" : "Em andamento"}</strong><small>Missão inicial</small></div></article>
      </section>
      <section class="progress-card">
        <div class="progress-title"><strong>Rumo ao nível ${Math.min(level + 1, STEPQUEST_CONTENT.maxLevel)}</strong><span>${Math.round(levelProgress(data.xp))}%</span></div>
        <div class="progress-track"><span style="width:${levelProgress(data.xp)}%;--accent:${child.color}"></span></div>
        <small>${level === STEPQUEST_CONTENT.maxLevel ? "Nível máximo alcançado!" : `${STEPQUEST_CONTENT.xpPerLevel - (data.xp % STEPQUEST_CONTENT.xpPerLevel)} XP para o próximo nível`}</small>
      </section>
      <section class="mission-section">
        <div class="section-heading"><div><span class="eyebrow">MISSÃO DE HOJE</span><h2>${escapeHtml(child.mission.title)}</h2></div><span class="subject-chip">${escapeHtml(child.mission.subject)}</span></div>
        <article class="mission-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
          <div class="mission-icon" aria-hidden="true">${child.mission.icon}</div>
          <div class="mission-copy"><p>${escapeHtml(child.mission.description)}</p><div class="mission-meta"><span>10 desafios</span><span>+${child.mission.xp} XP</span></div></div>
          <button id="startMission" class="primary-button" type="button">${data.completed ? "Jogar novamente" : "Começar missão"} <span>→</span></button>
        </article>
      </section>
      ${data.completed ? `<div class="personal-best"><span>🌟</span><div><strong>Conquista pessoal</strong><p>Você já completou esta aventura! Seu melhor resultado foi ${data.bestScore} de 10.</p></div></div>` : ""}
      <section class="mission-section">
        <div class="section-heading"><div><span class="eyebrow">REFORÇO BASEADO NAS AULAS DO CIP ENGLISH</span><h2>${escapeHtml(child.englishMission.title)}</h2></div><span class="subject-chip">${escapeHtml(child.englishMission.subject)}</span></div>
        <article class="mission-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
          <div class="mission-icon" aria-hidden="true">${child.englishMission.icon}</div>
          <div class="mission-copy"><p>${escapeHtml(child.englishMission.description)}</p><div class="mission-meta"><span>10 desafios</span><span>+${child.englishMission.xp} XP</span></div></div>
          <button id="startEnglishMission" class="primary-button" type="button">${data.cipCompleted ? "Praticar novamente" : "Começar inglês"} <span>→</span></button>
        </article>
      </section>
      ${data.cipCompleted ? `<div class="personal-best"><span>🇬🇧</span><div><strong>Reforço do CIP concluído</strong><p>Melhor resultado pessoal: ${data.cipBestScore} de 10.</p></div></div>` : ""}
      ${extraMissionKeys.map(missionKey => {
        const schoolMission = child[missionKey];
        const schoolData = missionRecord(data, missionKey);
        return `<section class="mission-section"><div class="section-heading"><div><span class="eyebrow">ATIVIDADE DA ESCOLA</span><h2>${escapeHtml(schoolMission.title)}</h2></div><span class="subject-chip">${escapeHtml(schoolMission.subject)}</span></div><article class="mission-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}"><div class="mission-icon" aria-hidden="true">${schoolMission.icon}</div><div class="mission-copy"><p>${escapeHtml(schoolMission.description)}</p><div class="mission-meta"><span>10 desafios</span><span>+${schoolMission.xp} XP</span></div></div><button class="primary-button extra-mission-button" data-mission-key="${missionKey}" type="button">${schoolData.completed ? "Refazer atividade" : "Começar atividade"} <span>→</span></button></article>${schoolData.completed ? `<div class="personal-best"><span>📚</span><div><strong>Atividade concluída</strong><p>Melhor resultado: ${schoolData.bestScore} de 10.</p></div></div>` : ""}</section>`;
      }).join("")}
    `, true);
    document.getElementById("startMission").addEventListener("click", () => startMission("mission"));
    document.getElementById("startEnglishMission").addEventListener("click", () => startMission("englishMission"));
    document.querySelectorAll("[data-mission-key]").forEach(button => button.addEventListener("click", () => startMission(button.dataset.missionKey)));
  }

  function startMission(missionKey = "mission") {
    const mission = STEPQUEST_CONTENT.children[activeChildId][missionKey];
    let questions;
    let questionSignature;
    do {
      questions = shuffle(mission.questions).slice(0, 10);
      questionSignature = questions.map(question => question.prompt).sort().join("|");
    } while (questionSignature === lastQuestionSets[`${activeChildId}:${missionKey}`]);
    lastQuestionSets[`${activeChildId}:${missionKey}`] = questionSignature;
    session = {
      index: 0,
      score: 0,
      answered: false,
      missionKey,
      questions
    };
    renderQuestion();
  }

  function renderQuestion() {
    const child = STEPQUEST_CONTENT.children[activeChildId];
    const mission = child[session.missionKey];
    const question = session.questions[session.index];
    const options = shuffle(question.options.map((text, index) => ({ text, index })));
    setView(`
      <section class="quiz-wrap" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
        <div class="quiz-top"><div><span class="eyebrow">${escapeHtml(mission.title)}</span><h1>Desafio ${session.index + 1} de ${session.questions.length}</h1></div><span class="score-pill" aria-live="polite">${session.score} acerto${session.score === 1 ? "" : "s"}</span></div>
        <div class="step-track" aria-label="Progresso da missão"><span style="width:${((session.index + 1) / session.questions.length) * 100}%"></span></div>
        <article class="question-card">
          <span class="question-icon" aria-hidden="true">${child.avatar}</span>
          <h2>${escapeHtml(question.prompt)}</h2>
          <div class="answers">
            ${options.map((option, index) => `<button class="answer-button" data-answer="${option.index}" type="button"><span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(option.text)}</span></button>`).join("")}
          </div>
          <div id="feedback" class="feedback hidden" role="status" aria-live="polite"></div>
        </article>
        <p class="encouragement">Respire, pense com calma e escolha sua resposta. Você consegue!</p>
      </section>
    `, true);
    document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer))));
  }

  function answerQuestion(selected) {
    if (session.answered) return;
    session.answered = true;
    const child = STEPQUEST_CONTENT.children[activeChildId];
    const mission = child[session.missionKey];
    const question = session.questions[session.index];
    const correct = selected === question.answer;
    if (correct) session.score++;

    document.querySelectorAll("[data-answer]").forEach(button => {
      button.disabled = true;
      const value = Number(button.dataset.answer);
      if (value === question.answer) button.classList.add("correct");
      else if (value === selected) button.classList.add("wrong");
    });

    const feedback = document.getElementById("feedback");
    feedback.className = `feedback ${correct ? "success" : "try-again"}`;
    feedback.innerHTML = `<div><strong>${correct ? "Muito bem! ✨" : "Boa tentativa! 🌱"}</strong><p>${escapeHtml(question.explanation)}</p></div><button id="nextQuestion" class="primary-button" type="button">${session.index + 1 === session.questions.length ? "Ver conquista" : "Próximo desafio"} →</button>`;
    document.getElementById("nextQuestion").addEventListener("click", () => {
      session.index++;
      session.answered = false;
      if (session.index < session.questions.length) renderQuestion(); else finishMission();
    });
  }

  function finishMission() {
    const child = STEPQUEST_CONTENT.children[activeChildId];
    const mission = child[session.missionKey];
    const data = progress[activeChildId];
    const isCip = session.missionKey === "englishMission";
    const isMain = session.missionKey === "mission";
    const record = missionRecord(data, session.missionKey);
    const firstCompletion = !record.completed;
    const passingScore = 8;
    const passed = session.score >= passingScore;
    if (isCip) {
      data.cipAttempts++;
      data.cipBestScore = Math.max(data.cipBestScore, session.score);
      if (passed) data.cipCompleted = true;
    } else if (isMain) {
      data.attempts++;
      data.bestScore = Math.max(data.bestScore, session.score);
      if (passed) data.completed = true;
    } else {
      record.attempts++;
      record.bestScore = Math.max(record.bestScore, session.score);
      if (passed) record.completed = true;
    }
    data.lastPlayed = new Date().toISOString();
    if (firstCompletion && passed) {
      data.xp += mission.xp;
    }
    saveProgress();
    const familyCompleted = Object.values(progress).filter(item => item.completed).length;
    setView(`
      <section class="celebration" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
        <div class="confetti" aria-hidden="true">✦ ⭐ ✦</div>
        <div class="trophy" aria-hidden="true">${passed ? "🏆" : "🎖️"}</div>
        <span class="eyebrow">${passed ? "MISSÃO CONCLUÍDA" : "TENTE NOVAMENTE"}</span>
        <h1>${passed ? "Incrível, " : "Quase lá, "}${escapeHtml(child.name)}!</h1>
        <p>Você acertou <strong>${session.score} de ${session.questions.length}</strong> desafios.</p>
        <div class="reward-row">
          <div><span>⚡</span><strong>${firstCompletion && passed ? `+${mission.xp} XP` : "XP ainda não recebido"}</strong><small>${passed ? (firstCompletion ? "Nova recompensa" : "Treino concluído") : "Acerte pelo menos 8 para conquistar"}</small></div>
          <div><span>⭐</span><strong>${familyCompleted}/${STEPQUEST_CONTENT.familyGoal}</strong><small>Estrelas da família</small></div>
        </div>
        ${!passed ? `<div class="family-message">Para concluir, acerte pelo menos ${passingScore} dos ${session.questions.length} desafios. A próxima tentativa terá novas perguntas.</div>` : isCip ? `<div class="family-message">Reforço do CIP English concluído.</div>` : familyCompleted === STEPQUEST_CONTENT.familyGoal ? `<div class="family-unlocked">🏡 A família completou a missão conjunta!</div>` : `<div class="family-message">Sua conquista acendeu uma estrela para a família.</div>`}
        <div class="celebration-actions"><button id="backDashboard" class="primary-button" type="button">Ver meu progresso</button><button id="playAgain" class="secondary-button" type="button">${passed ? "Jogar de novo" : "Refazer com novas perguntas"}</button></div>
      </section>
    `, true);
    document.getElementById("backDashboard").addEventListener("click", () => renderDashboard(activeChildId));
    document.getElementById("playAgain").addEventListener("click", () => startMission(session.missionKey));
  }

  function renderParents() {
    activeChildId = null;
    const children = Object.values(STEPQUEST_CONTENT.children);
    setView(`
      <section class="parents-hero"><span class="eyebrow">ÁREA DOS PAIS</span><h1>Jornadas individuais</h1><p>Um olhar cuidadoso para o caminho de cada filho. Os resultados aparecem separadamente e não formam ranking.</p></section>
      <section class="parent-list">
        ${children.map(child => {
          const data = progress[child.id];
          const level = levelFromXp(data.xp);
          return `<article class="parent-child-card" style="--accent:${child.color};--accent-soft:${child.colorSoft}">
            <div class="parent-child-head"><span class="avatar small">${child.avatar}</span><div><h2>${escapeHtml(child.name)}</h2><p>${ageFromBirthDate(child.birthDate)} anos · ${escapeHtml(child.tagline)}</p></div><span class="level-chip">Nível ${level}</span></div>
            <div class="parent-metrics"><div><small>XP individual</small><strong>${data.xp}</strong></div><div><small>Missão inicial</small><strong>${data.completed ? "Concluída ✓" : "Ainda não iniciada"}</strong></div><div><small>Melhor resultado pessoal</small><strong>${data.attempts ? `${data.bestScore} de 10` : "Sem tentativas"}</strong></div></div>
            <div class="parent-progress"><span style="width:${levelProgress(data.xp)}%"></span></div>
            <p class="parent-note">${data.completed ? `${child.name} já viveu esta aventura e pode repeti-la para praticar.` : `${child.name} tem uma missão preparada, respeitando sua faixa etária.`}</p>
          </article>`;
        }).join("")}
      </section>
      <section class="principles"><h2>Como incentivamos</h2><div><span>🎯 Metas pessoais</span><span>🔥 Constância</span><span>🏡 Contribuição familiar</span></div><p>Sem comparar notas, velocidade, inteligência ou XP entre irmãos.</p></section>
      <section class="parent-tools" aria-label="Ferramentas de progresso"><h2>Dados da família</h2><p>Faça uma cópia do progresso ou recupere um arquivo salvo anteriormente.</p><div><button id="exportProgress" class="secondary-button" type="button">⬇ Exportar progresso</button><button id="importProgress" class="secondary-button" type="button">⬆ Importar progresso</button><input id="progressFile" type="file" accept="application/json" hidden><button id="resetProgress" class="secondary-button" type="button">Zerar progresso</button></div></section>
      <button id="backProfiles" class="secondary-button centered" type="button">← Voltar aos perfis</button>
    `, true);
    document.getElementById("backProfiles").addEventListener("click", renderProfiles);
    document.getElementById("exportProgress").addEventListener("click", exportProgress);
    document.getElementById("importProgress").addEventListener("click", () => document.getElementById("progressFile").click());
    document.getElementById("progressFile").addEventListener("change", event => {
      const [file] = event.target.files;
      if (file) importProgress(file);
    });
    document.getElementById("resetProgress").addEventListener("click", resetProgress);
  }

  switchButton.addEventListener("click", renderProfiles);
  brandButton.addEventListener("click", renderProfiles);
  renderProfiles();
})();
