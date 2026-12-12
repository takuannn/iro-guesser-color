(function () {
  "use strict";

  const TOTAL_ROUNDS = 5;
  const TIME_LIMIT_SEC = 30.0;
  const MAX_ROUND_SCORE = 5000;
  const MAX_TOTAL_SCORE = TOTAL_ROUNDS * MAX_ROUND_SCORE;
  const MAX_TOTAL_TIME_SEC = TOTAL_ROUNDS * TIME_LIMIT_SEC;
  const RANK_QUALIFY_SCORE = 21000;
  const MAX_HISTORY_ITEMS = 10;
  const RECENT_MAX_BY_DIFF = {
    beginner: 12,
    intermediate: 24,
    advanced: 20,
  };

  const HISTORY_STORAGE_KEY = "iro_guesser_colors_v3_history";
  const RECENT_COLORS_STORAGE_KEY = "iro_guesser_colors_v2_recent_diff";
  const PLAYER_NAME_STORAGE_KEY = "iro_guesser_colors_player_name";
  const PUBLIC_URL = "https://takuannn.github.io/iro-guesser-color/";

  const {
    COLORS,
    DIFFICULTY_ORDER,
    rgbToOklab,
    oklabDeltaE,
    getValidColorPool,
    createColorGameSession,
  } = window.IroGuesserColors;

  const Ranking = window.IroGuesserRanking;
  const VALID_POOL = getValidColorPool(COLORS);
  const COLOR_BY_ID = new Map(COLORS.map((c) => [c.id, c]));

  // DOM参照
  const appCard = document.getElementById("app-card");
  const hudProgressDots = document.getElementById("hud-progress-dots");
  const hudBestVal = document.getElementById("hud-best-val");

  const screenPlay = document.getElementById("screen-play");
  const screenFinal = document.getElementById("screen-final");

  const stageGuess = document.getElementById("stage-guess");
  const targetColorName = document.getElementById("target-color-name");
  const timerWrap = document.getElementById("timer-wrap");
  const timerBarFill = document.getElementById("timer-bar-fill");
  const timerText = document.getElementById("timer-text");

  const stageReveal = document.getElementById("stage-reveal");
  const revealSwatch = document.getElementById("reveal-swatch");
  const revealColorTitle = document.getElementById("reveal-color-title");
  const revealColorSub = document.getElementById("reveal-color-sub");
  const revealTimeoutNote = document.getElementById("reveal-timeout-note");

  const previewReveal = document.getElementById("preview-reveal");
  const roundScoreNum = document.getElementById("round-score-num");
  const badgePerfect = document.getElementById("badge-perfect");
  const badgeTimeup = document.getElementById("badge-timeup");
  const chipGuess = document.getElementById("chip-guess");
  const chipGuessVal = document.getElementById("chip-guess-val");
  const chipTarget = document.getElementById("chip-target");
  const chipTargetVal = document.getElementById("chip-target-val");

  const paletteGrid = document.getElementById("palette-grid");
  const btnAction = document.getElementById("btn-action");

  // 最終リザルトDOM
  const badgeNewRecord = document.getElementById("badge-new-record");
  const finalTotal = document.getElementById("final-total");
  const finalClearTime = document.getElementById("final-clear-time");
  const finalBarFill = document.getElementById("final-bar-fill");
  const finalRankTitle = document.getElementById("final-rank-title");
  const finalList = document.getElementById("final-list");

  const rankingFormWrap = document.getElementById("ranking-form-wrap");
  const rankingAutoWrap = document.getElementById("ranking-auto-wrap");
  const rankingAutoText = document.getElementById("ranking-auto-text");
  const rankingLockedWrap = document.getElementById("ranking-locked-wrap");
  const rankingLockedText = document.getElementById("ranking-locked-text");
  const rankingEncourageWrap = document.getElementById("ranking-encourage-wrap");
  const rankingEncourageText = document.getElementById("ranking-encourage-text");
  const inputPlayerName = document.getElementById("input-player-name");
  const nameWidthCounter = document.getElementById("name-width-counter");
  const btnSubmitRanking = document.getElementById("btn-submit-ranking");
  const rankingSubmitStatus = document.getElementById("ranking-submit-status");

  const btnPlayAgain = document.getElementById("btn-play-again");
  const btnShareX = document.getElementById("btn-share-x");
  const btnOpenHistory = document.getElementById("btn-open-history");
  const btnOpenRanking = document.getElementById("btn-open-ranking");

  // 履歴モーダルDOM
  const modalHistory = document.getElementById("modal-history");
  const btnCloseHistory = document.getElementById("btn-close-history");
  const historyList = document.getElementById("history-list");
  const historyDetailView = document.getElementById("history-detail-view");
  const btnHistoryBack = document.getElementById("btn-history-back");
  const historyDetailSwatch = document.getElementById("history-detail-swatch");
  const historyDetailTitle = document.getElementById("history-detail-title");
  const historyDetailSub = document.getElementById("history-detail-sub");
  const historyDetailTimeoutNote = document.getElementById("history-detail-timeout-note");
  const historyDetailScore = document.getElementById("history-detail-score");
  const historyDetailPerfect = document.getElementById("history-detail-perfect");
  const historyDetailTimeup = document.getElementById("history-detail-timeup");
  const historyChipGuess = document.getElementById("history-chip-guess");
  const historyChipGuessVal = document.getElementById("history-chip-guess-val");
  const historyChipTarget = document.getElementById("history-chip-target");
  const historyChipTargetVal = document.getElementById("history-chip-target-val");

  // ランキングモーダルDOM
  const modalRanking = document.getElementById("modal-ranking");
  const btnCloseRanking = document.getElementById("btn-close-ranking");
  const rankingCountdown = document.getElementById("ranking-countdown");
  const rankingLockedBanner = document.getElementById("ranking-locked-banner");
  const rankingModeNote = document.getElementById("ranking-mode-note");
  const rankingList = document.getElementById("ranking-list");

  let countdownTimer = null;

  const state = {
    phase: "guessing", // "guessing" | "revealed" | "final"
    roundsPlan: [],
    deck: [],
    roundIndex: 0,
    totalScore: 0,
    history: [],
    paletteItems: [],
    selectedPaletteIndex: null,
    currentTarget: null,
    roundStartTime: 0,
    timerRafId: null,
    latestRecord: null,
    rankingSubmittedThisRun: false,
    rankingFetchToken: 0,
  };

  // --- 0.1s単位タイム丸め・表記ヘルパー ---
  function normalizeClearTimeSec(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 0;
    return Math.min(MAX_TOTAL_TIME_SEC, Math.max(0, Math.round(num * 10) / 10));
  }

  function formatTimeLabel(val) {
    return `TIME：${normalizeClearTimeSec(val).toFixed(1)} s`;
  }

  // --- ルビ描画ヘルパー（答え合わせ・リザルト・履歴の漢字に<ruby><rt>を付与） ---
  function renderRuby(el, itemOrText, fallbackKana) {
    if (!el) return;
    el.innerHTML = "";
    if (Array.isArray(itemOrText)) {
      for (const seg of itemOrText) {
        if (Array.isArray(seg) && seg.length >= 2) {
          const ruby = document.createElement("ruby");
          ruby.appendChild(document.createTextNode(String(seg[0])));
          const rt = document.createElement("rt");
          rt.textContent = String(seg[1]);
          ruby.appendChild(rt);
          el.appendChild(ruby);
        } else {
          el.appendChild(document.createTextNode(String(seg || "")));
        }
      }
      return;
    }
    const text = String(itemOrText || "");
    const kana = String(fallbackKana || "");
    if (kana && /[一-龯々ヶ]/.test(text)) {
      const ruby = document.createElement("ruby");
      ruby.appendChild(document.createTextNode(text));
      const rt = document.createElement("rt");
      rt.textContent = kana;
      ruby.appendChild(rt);
      el.appendChild(ruby);
      return;
    }
    el.textContent = text;
  }

  function renderColorNameRuby(el, colorObj) {
    if (!el || !colorObj) return;
    if (Array.isArray(colorObj.ruby)) {
      renderRuby(el, colorObj.ruby);
    } else {
      renderRuby(el, colorObj.name, colorObj.kana);
    }
  }

  // --- 難易度別クールダウン ＆ 5問セッション生成 ---
  function emptyRecentMap() {
    return { beginner: [], intermediate: [], advanced: [] };
  }

  function loadRecentByDiff() {
    const out = emptyRecentMap();
    try {
      const raw = window.localStorage.getItem(RECENT_COLORS_STORAGE_KEY);
      if (!raw) return out;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return out;
      for (const diff of DIFFICULTY_ORDER) {
        const arr = Array.isArray(parsed[diff]) ? parsed[diff] : [];
        const maxLen = RECENT_MAX_BY_DIFF[diff] || 12;
        const seen = new Set();
        for (const item of arr) {
          const cid = String(item || "").trim();
          if (cid && !seen.has(cid)) {
            seen.add(cid);
            out[diff].push(cid);
            if (out[diff].length >= maxLen) break;
          }
        }
      }
      return out;
    } catch (_err) {
      return emptyRecentMap();
    }
  }

  function saveRecentByDiff(recentMap) {
    const out = emptyRecentMap();
    for (const diff of DIFFICULTY_ORDER) {
      const arr = Array.isArray(recentMap && recentMap[diff]) ? recentMap[diff] : [];
      const maxLen = RECENT_MAX_BY_DIFF[diff] || 12;
      const seen = new Set();
      for (const item of arr) {
        const cid = String(item || "").trim();
        if (cid && !seen.has(cid)) {
          seen.add(cid);
          out[diff].push(cid);
          if (out[diff].length >= maxLen) break;
        }
      }
    }
    try {
      window.localStorage.setItem(RECENT_COLORS_STORAGE_KEY, JSON.stringify(out));
    } catch (_err) {
      // ignore storage errors
    }
    return out;
  }

  function recordRecentColorId(id, difficulty) {
    const cid = String(id || "").trim();
    const diff = difficulty || (COLOR_BY_ID.get(cid) && COLOR_BY_ID.get(cid).difficulty);
    if (!cid || !DIFFICULTY_ORDER.includes(diff)) return loadRecentByDiff();
    const current = loadRecentByDiff();
    current[diff] = [cid, ...current[diff].filter((c) => c !== cid)];
    return saveRecentByDiff(current);
  }

  function createGameSession(options = {}) {
    const recentByDiff = options.recentByDiff || loadRecentByDiff();
    return createColorGameSession({
      rng: typeof options.rng === "function" ? options.rng : Math.random,
      pool: Array.isArray(options.pool) ? options.pool : VALID_POOL,
      recentByDiff,
    });
  }

  // --- 直近10ゲーム履歴・自己ベスト永続化 ---
  function loadHistoryStore() {
    const empty = { bestTotal: 0, history: [] };
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      return {
        bestTotal: Number(parsed && parsed.bestTotal) || 0,
        history: Array.isArray(parsed && parsed.history)
          ? parsed.history.slice(0, MAX_HISTORY_ITEMS)
          : [],
      };
    } catch (_err) {
      return empty;
    }
  }

  function saveHistoryStore(store) {
    try {
      window.localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify({
          bestTotal: store.bestTotal,
          history: store.history.slice(0, MAX_HISTORY_ITEMS),
        })
      );
    } catch (_err) {
      // ignore storage errors
    }
  }

  function recordCompletedGame(gameEntry) {
    const store = loadHistoryStore();
    const hasPrior = store.history.length > 0 || store.bestTotal > 0;
    const isNewRecord =
      (!hasPrior && gameEntry.totalScore > 0) ||
      (hasPrior && gameEntry.totalScore > store.bestTotal);
    if (gameEntry.totalScore > store.bestTotal) {
      store.bestTotal = gameEntry.totalScore;
    }
    store.history = [gameEntry, ...store.history].slice(0, MAX_HISTORY_ITEMS);
    saveHistoryStore(store);
    return { isNewRecord, bestTotal: store.bestTotal };
  }

  function loadSavedPlayerName() {
    try {
      return window.localStorage.getItem(PLAYER_NAME_STORAGE_KEY) || "";
    } catch (_err) {
      return "";
    }
  }

  function savePlayerName(name) {
    try {
      window.localStorage.setItem(PLAYER_NAME_STORAGE_KEY, name);
    } catch (_err) {
      // ignore
    }
  }

  // --- 色変換 ＆ 採点ロジック（色のみ5,000点満点） ---
  function rgbStr(rgb) {
    return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  }

  function getContrastTextColor(rgb) {
    const { L } = rgbToOklab(rgb.r, rgb.g, rgb.b);
    return L >= 0.68 ? "#0f172a" : "#ffffff";
  }

  function calculateColorRoundScore(targetColor, chosenColor, elapsedSec = 0) {
    const rawSec = Math.min(
      TIME_LIMIT_SEC,
      Math.max(0, Math.round((Number(elapsedSec) || 0) * 10) / 10)
    );
    if (!chosenColor) {
      return {
        score: 0,
        elapsedSec: TIME_LIMIT_SEC,
        rawElapsedSec: TIME_LIMIT_SEC,
        isExact: false,
        isPerfect: false,
        isUnselectedTimeout: true,
        deltaE: 1,
      };
    }

    const isExact = chosenColor.id === targetColor.id;
    const deltaE = isExact ? 0 : oklabDeltaE(targetColor.rgb, chosenColor.rgb);
    let score = MAX_ROUND_SCORE;
    if (!isExact) {
      const norm = Math.min(1, deltaE / 0.38);
      score = Math.round(500 + 3900 * Math.pow(1 - norm, 1.25));
    }

    return {
      score,
      elapsedSec: rawSec,
      rawElapsedSec: rawSec,
      isExact,
      isPerfect: isExact && score === MAX_ROUND_SCORE,
      isUnselectedTimeout: false,
      deltaE,
    };
  }

  // 25,000点満点基準のシリーズ共通6段階称号（3,000点刻み）
  function getRankInfo(totalScore) {
    if (totalScore >= 24000) {
      return { title: "伝説のIro-Master", next: null };
    }
    if (totalScore >= 21000) {
      return {
        title: "特級Iro-Guesser",
        next: { title: "伝説のIro-Master", min: 24000 },
      };
    }
    if (totalScore >= 18000) {
      return {
        title: "熟練の色探究者",
        next: { title: "特級Iro-Guesser", min: 21000 },
      };
    }
    if (totalScore >= 15000) {
      return {
        title: "エリート色戦士",
        next: { title: "熟練の色探究者", min: 18000 },
      };
    }
    if (totalScore >= 12000) {
      return {
        title: "駆け出し色マニア",
        next: { title: "エリート色戦士", min: 15000 },
      };
    }
    return {
      title: "期待のルーキー",
      next: { title: "駆け出し色マニア", min: 12000 },
    };
  }

  // --- 30秒カウントダウンタイマー ---
  function stopRoundTimer() {
    if (state.timerRafId !== null) {
      cancelAnimationFrame(state.timerRafId);
      state.timerRafId = null;
    }
  }

  function renderTimerUi(remainingSec) {
    const safeRem = Math.max(0, Math.min(TIME_LIMIT_SEC, remainingSec));
    const pct = Math.max(0, Math.min(100, (safeRem / TIME_LIMIT_SEC) * 100));
    timerBarFill.style.width = `${pct}%`;
    timerText.textContent = `${safeRem.toFixed(1)}s`;
    timerWrap.classList.toggle("is-warning", safeRem <= 5.0);
  }

  function startRoundTimer() {
    stopRoundTimer();
    state.roundStartTime = performance.now();
    renderTimerUi(TIME_LIMIT_SEC);

    const tick = () => {
      if (state.phase !== "guessing") return;
      const elapsedSec = Math.max(
        0,
        (performance.now() - state.roundStartTime) / 1000
      );
      if (elapsedSec >= TIME_LIMIT_SEC) {
        renderTimerUi(0);
        submitCurrentGuess({ elapsedSec: TIME_LIMIT_SEC, timedOut: true });
        return;
      }
      renderTimerUi(TIME_LIMIT_SEC - elapsedSec);
      state.timerRafId = requestAnimationFrame(tick);
    };

    state.timerRafId = requestAnimationFrame(tick);
  }

  // --- UI同期 ---
  function updateHeader() {
    const isFinal = state.phase === "final";
    if (isFinal) {
      hudProgressDots.classList.add("hidden");
    } else {
      hudProgressDots.classList.remove("hidden");
      const dots = hudProgressDots.querySelectorAll(".progress-dot");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-done", idx < state.roundIndex);
        dot.classList.toggle("is-active", idx === state.roundIndex);
      });
    }

    const store = loadHistoryStore();
    const hasPlayed = store.history.length > 0 || store.bestTotal > 0;
    hudBestVal.textContent = hasPlayed
      ? store.bestTotal.toLocaleString()
      : "---";
  }

  function renderPaletteButtons() {
    paletteGrid.innerHTML = "";
    paletteGrid.classList.remove("is-revealed");

    state.paletteItems.forEach((entry, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-btn";
      btn.style.backgroundColor = entry.hex;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.setAttribute("aria-label", `候補色 ${idx + 1}`);
      btn.addEventListener("click", () => {
        if (state.phase !== "guessing") return;
        selectPaletteColor(idx);
      });
      paletteGrid.appendChild(btn);
    });
  }

  function syncPaletteHighlight() {
    Array.from(paletteGrid.children).forEach((el, idx) => {
      const sel = state.selectedPaletteIndex === idx;
      el.classList.toggle("is-selected", sel);
      el.setAttribute("aria-checked", String(sel));
    });
  }

  function selectPaletteColor(idx) {
    const item = state.paletteItems[idx];
    if (!item) return;
    state.selectedPaletteIndex = idx;
    syncPaletteHighlight();
    btnAction.textContent = "決定";
    btnAction.disabled = false;
  }

  function startRound() {
    stopRoundTimer();
    const roundPlan = state.roundsPlan[state.roundIndex];
    if (!roundPlan || !roundPlan.target) return;

    const target = roundPlan.target;
    state.phase = "guessing";
    state.currentTarget = target;
    state.selectedPaletteIndex = null;
    state.paletteItems = roundPlan.paletteItems.slice();

    updateHeader();
    appCard.classList.remove("is-final");
    screenFinal.classList.add("hidden");
    screenPlay.classList.remove("hidden", "is-revealed");
    screenPlay.classList.add("is-guessing");

    stageReveal.classList.add("hidden");
    stageGuess.classList.remove("hidden");
    previewReveal.classList.add("hidden");
    revealTimeoutNote.classList.add("hidden");

    // 出題中（回答前）はふりがな非表示（漢字色名のみ）
    targetColorName.textContent = target.name;
    renderPaletteButtons();

    btnAction.textContent = "色を選択してください";
    btnAction.disabled = true;

    recordRecentColorId(target.id, target.difficulty);
    startRoundTimer();
  }

  function submitCurrentGuess(options = {}) {
    if (state.phase !== "guessing" || !state.currentTarget) {
      return;
    }

    const timedOut = Boolean(options.timedOut);
    const chosenIdx = state.selectedPaletteIndex;
    const chosenItem =
      chosenIdx !== null && state.paletteItems[chosenIdx]
        ? state.paletteItems[chosenIdx]
        : null;

    if (!chosenItem && !timedOut) {
      return;
    }

    stopRoundTimer();
    state.phase = "revealed";

    const target = state.currentTarget;
    const rawElapsed = timedOut
      ? TIME_LIMIT_SEC
      : typeof options.elapsedSec === "number" && Number.isFinite(options.elapsedSec)
        ? Math.min(TIME_LIMIT_SEC, Math.max(0, Math.round(options.elapsedSec * 10) / 10))
        : state.roundStartTime > 0
          ? Math.min(
              TIME_LIMIT_SEC,
              Math.max(0, Math.round(((performance.now() - state.roundStartTime) / 1000) * 10) / 10)
            )
          : 0;

    const calc = calculateColorRoundScore(target, chosenItem, rawElapsed);
    state.totalScore += calc.score;

    state.history.push({
      id: target.id,
      name: target.name,
      kana: target.kana,
      ruby: target.ruby,
      difficulty: target.difficulty,
      hex: target.hex,
      rgb: { ...target.rgb },
      guessId: chosenItem ? chosenItem.id : null,
      guessName: chosenItem ? chosenItem.name : null,
      guessHex: chosenItem ? chosenItem.hex : null,
      guessRgb: chosenItem ? { ...chosenItem.rgb } : null,
      score: calc.score,
      elapsedSec: calc.elapsedSec,
      rawElapsedSec: calc.rawElapsedSec,
      isExact: calc.isExact,
      isPerfect: calc.isPerfect,
      isUnselectedTimeout: calc.isUnselectedTimeout,
    });

    screenPlay.classList.remove("is-guessing");
    screenPlay.classList.add("is-revealed");
    stageGuess.classList.add("hidden");
    stageReveal.classList.remove("hidden");
    previewReveal.classList.remove("hidden");

    revealSwatch.style.backgroundColor = target.hex;
    renderColorNameRuby(revealColorTitle, target);
    revealColorSub.textContent = target.hex;
    revealTimeoutNote.classList.toggle("hidden", !calc.isUnselectedTimeout);

    roundScoreNum.textContent = calc.score.toLocaleString();
    badgePerfect.classList.toggle("hidden", !calc.isPerfect);
    badgeTimeup.classList.toggle("hidden", !calc.isUnselectedTimeout);

    if (chosenItem) {
      chipGuess.style.backgroundColor = rgbStr(chosenItem.rgb);
      chipGuess.style.color = getContrastTextColor(chosenItem.rgb);
      chipGuessVal.textContent = chosenItem.hex;
    } else {
      chipGuess.style.backgroundColor = "#e2e8f0";
      chipGuess.style.color = "#475569";
      chipGuessVal.textContent = "未選択";
    }

    chipTarget.style.backgroundColor = rgbStr(target.rgb);
    chipTarget.style.color = getContrastTextColor(target.rgb);
    chipTargetVal.textContent = target.hex;

    // 16色カルタの一斉めくり（全漢字ルビ表示 ＋ 正解・選択ハイライト）
    paletteGrid.classList.add("is-revealed");
    Array.from(paletteGrid.children).forEach((btn, idx) => {
      const item = state.paletteItems[idx];
      btn.disabled = true;
      btn.classList.remove("is-selected");
      btn.innerHTML = "";
      if (!item) return;

      const textColor = getContrastTextColor(item.rgb);
      btn.style.color = textColor;

      const labelWrap = document.createElement("span");
      labelWrap.className = "karuta-label";
      const nameEl = document.createElement("span");
      nameEl.className = "karuta-name";
      renderColorNameRuby(nameEl, item);
      labelWrap.appendChild(nameEl);
      btn.appendChild(labelWrap);

      if (item.id === target.id) {
        btn.classList.add("is-answer");
        const mark = document.createElement("span");
        mark.className = "karuta-corner-badge is-answer-mark";
        mark.textContent = "✓";
        btn.appendChild(mark);
      } else if (idx === chosenIdx) {
        btn.classList.add("is-wrong-choice");
        const mark = document.createElement("span");
        mark.className = "karuta-corner-badge is-picked-mark";
        mark.textContent = "選択";
        btn.appendChild(mark);
      }
    });

    btnAction.textContent =
      state.roundIndex + 1 < TOTAL_ROUNDS ? "次へ" : "最終結果";
    btnAction.disabled = false;
  }

  // --- SNSシェア ＆ URL ---
  function scoreToEmojiBlocks(score) {
    let greens = 0;
    if (score >= 4800) greens = 5;
    else if (score >= 4000) greens = 4;
    else if (score >= 3000) greens = 3;
    else if (score >= 2000) greens = 2;
    else if (score > 0) greens = 1;
    else greens = 0;
    return "🟩".repeat(greens) + "⬜".repeat(5 - greens);
  }

  function getSharePublicUrl() {
    if (
      typeof window !== "undefined" &&
      window.location &&
      /^https:/i.test(window.location.protocol)
    ) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return PUBLIC_URL;
  }

  function buildShareText(record) {
    const lines = [
      "Iro-Guesser",
      `🏆 ${record.totalScore.toLocaleString()} / ${MAX_TOTAL_SCORE.toLocaleString()} pt【${record.rankTitle}】`,
    ];

    for (const item of record.rounds) {
      const blocks = scoreToEmojiBlocks(item.score);
      const scoreLabel =
        item.score === MAX_ROUND_SCORE
          ? `${item.score.toLocaleString()} PERFECT!`
          : item.score.toLocaleString();
      lines.push(`${item.name} ${blocks} (${scoreLabel})`);
    }

    lines.push("#IroGuesser");
    lines.push(getSharePublicUrl());
    return lines.join("\n");
  }

  // --- 最終リザルト ＆ ウィークリー世界ランキング連動 ---
  function updateNameWidthCounter() {
    const raw = inputPlayerName.value;
    const clamped = Ranking.clampDisplayWidth(raw, Ranking.MAX_NAME_WIDTH);
    if (clamped !== raw) {
      inputPlayerName.value = clamped;
    }
    const w = Ranking.getDisplayWidth(clamped);
    nameWidthCounter.textContent = `${w}/${Ranking.MAX_NAME_WIDTH}`;
  }

  function hideAllFinalRankingWraps() {
    rankingFormWrap.classList.add("hidden");
    rankingAutoWrap.classList.add("hidden");
    rankingLockedWrap.classList.add("hidden");
    rankingEncourageWrap.classList.add("hidden");
  }

  function applyFinalRankingLockedState() {
    hideAllFinalRankingWraps();
    rankingLockedText.textContent = Ranking.LOCKED_MESSAGE;
    rankingLockedWrap.classList.remove("hidden");
  }

  async function renderFinalScreen(record, isNewRecord) {
    stopRoundTimer();
    state.phase = "final";
    state.latestRecord = record;
    state.rankingSubmittedThisRun = false;
    updateHeader();

    appCard.classList.add("is-final");
    screenPlay.classList.add("hidden");
    screenFinal.classList.remove("hidden");

    const clearTime = normalizeClearTimeSec(record.clearTime);

    badgeNewRecord.classList.toggle("hidden", !isNewRecord);
    finalTotal.textContent = record.totalScore.toLocaleString();
    if (finalClearTime) {
      finalClearTime.textContent = formatTimeLabel(clearTime);
    }
    const pct = Math.min(100, (record.totalScore / MAX_TOTAL_SCORE) * 100);
    finalBarFill.style.width = `${pct}%`;
    finalRankTitle.textContent = record.rankTitle;

    finalList.innerHTML = "";
    for (const item of record.rounds) {
      const cObj = COLOR_BY_ID.get(item.id) || item;
      const row = document.createElement("div");
      row.className = "final-row";

      const colorCol = document.createElement("div");
      colorCol.className = "final-row-color";
      const sw = document.createElement("div");
      sw.className = "final-color-swatch";
      sw.style.backgroundColor = item.hex;
      const nameEl = document.createElement("span");
      nameEl.className = "final-color-name";
      renderColorNameRuby(nameEl, cObj);
      colorCol.append(sw, nameEl);

      const joined = document.createElement("div");
      joined.className = "final-mini-joined";
      const gHalf = document.createElement("div");
      if (item.guessHex) {
        gHalf.style.backgroundColor = item.guessHex;
      } else {
        gHalf.className = "final-mini-unselected";
      }
      const tHalf = document.createElement("div");
      tHalf.style.backgroundColor = item.hex;
      joined.append(gHalf, tHalf);

      const scoreEl = document.createElement("span");
      scoreEl.className = "final-row-score";
      scoreEl.textContent = `${item.score.toLocaleString()} pt`;

      row.append(colorCol, joined, scoreEl);
      finalList.appendChild(row);
    }

    const shareText = buildShareText(record);
    btnShareX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    btnShareX.dataset.shareText = shareText;

    hideAllFinalRankingWraps();

    if (Ranking.getWeeklyLock()) {
      applyFinalRankingLockedState();
      return;
    }

    if (record.totalScore < RANK_QUALIFY_SCORE) {
      rankingEncourageWrap.classList.remove("hidden");
      const needed = Math.max(1, RANK_QUALIFY_SCORE - record.totalScore);
      rankingEncourageText.textContent = `あと ${needed.toLocaleString()} pt で昇格＆世界ランク挑戦権！`;
      return;
    }

    const weekReg = Ranking.getWeeklyRegistration();
    const myPlayerId = Ranking.getPlayerId();
    if (!weekReg || weekReg.playerId !== myPlayerId) {
      rankingFormWrap.classList.remove("hidden");
      rankingSubmitStatus.classList.add("hidden");
      btnSubmitRanking.disabled = false;
      btnSubmitRanking.textContent = "世界ランクに登録";
      inputPlayerName.disabled = false;
      inputPlayerName.value = Ranking.clampDisplayWidth(
        loadSavedPlayerName(),
        Ranking.MAX_NAME_WIDTH
      );
      updateNameWidthCounter();
      return;
    }

    rankingAutoWrap.classList.remove("hidden");
    const isBetter = Ranking.isBetterRecord(
      record.totalScore,
      clearTime,
      weekReg.score,
      weekReg.clearTime
    );
    if (isBetter) {
      rankingAutoText.textContent = "今週の世界ランキングを更新中...";
      const res = await Ranking.autoUpdateWeeklyRankingIfHigher({
        score: record.totalScore,
        clearTime,
        title: record.rankTitle,
      });
      if (res.locked || res.reason === "week_locked") {
        applyFinalRankingLockedState();
        return;
      }
      if (res.ok && !res.skipped) {
        rankingAutoText.textContent = `今週の世界ランキングを更新しました！（登録名：${res.name}）`;
      } else {
        rankingAutoText.textContent =
          "通信エラーのため記録更新を送信できませんでした。";
      }
    } else {
      const regTime =
        typeof weekReg.clearTime === "number"
          ? ` · ${formatTimeLabel(weekReg.clearTime)}`
          : "";
      rankingAutoText.textContent = `今週の世界ランキング登録済み（登録名：${
        weekReg.name
      } ／ 最高 ${Number(weekReg.score || 0).toLocaleString()} pt${regTime}）`;
    }
  }

  function finishGame() {
    const rank = getRankInfo(state.totalScore);
    const rounds = state.history.map((item) => ({ ...item }));
    const totalRawSec = rounds.reduce(
      (sum, r) => sum + normalizeClearTimeSec(r.rawElapsedSec ?? r.elapsedSec),
      0
    );
    const clearTime = normalizeClearTimeSec(totalRawSec);
    const gameEntry = {
      playedAt: Date.now(),
      totalScore: state.totalScore,
      clearTime,
      rankTitle: rank.title,
      rounds,
    };
    const { isNewRecord } = recordCompletedGame(gameEntry);
    renderFinalScreen(gameEntry, isNewRecord);
  }

  function startNewGame() {
    stopRoundTimer();
    state.roundIndex = 0;
    state.totalScore = 0;
    state.history = [];
    state.latestRecord = null;
    const session = createGameSession();
    state.roundsPlan = session.rounds;
    state.deck = session.rounds.map((r) => r.target);
    startRound();
  }

  // --- モーダル: 直近10ゲーム履歴 ＆ 詳細ビュー ---
  function formatPlayedAt(ts) {
    const d = new Date(ts);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    return `${mm}/${dd} ${hh}:${mi}`;
  }

  function resolveHistoryRound(rawRound) {
    const c = COLOR_BY_ID.get(rawRound.id);
    const name = rawRound.name || (c && c.name) || "---";
    const kana = rawRound.kana || (c && c.kana) || "---";
    const ruby = rawRound.ruby || (c && c.ruby) || null;
    const hex = rawRound.hex || (c && c.hex) || "#808080";
    const rgb = rawRound.rgb || (c && c.rgb) || { r: 128, g: 128, b: 128 };
    const guessHex = rawRound.guessHex || null;
    const guessRgb = rawRound.guessRgb || null;
    const score = Math.max(0, Math.round(Number(rawRound.score) || 0));
    const elapsedSec =
      typeof rawRound.elapsedSec === "number" &&
      Number.isFinite(rawRound.elapsedSec)
        ? normalizeClearTimeSec(rawRound.elapsedSec)
        : TIME_LIMIT_SEC;
    const isUnselectedTimeout = Boolean(rawRound.isUnselectedTimeout) || !guessHex;
    const isPerfect = Boolean(rawRound.isPerfect) || score === MAX_ROUND_SCORE;

    return {
      id: rawRound.id || "",
      name,
      kana,
      ruby,
      hex,
      rgb,
      guessHex,
      guessRgb,
      score,
      elapsedSec,
      isPerfect,
      isUnselectedTimeout,
    };
  }

  function showHistoryListView() {
    historyDetailView.classList.add("hidden");
    historyList.classList.remove("hidden");
  }

  function openHistoryRoundDetail(rawRound) {
    const detail = resolveHistoryRound(rawRound);

    historyList.classList.add("hidden");
    historyDetailView.classList.remove("hidden");

    historyDetailSwatch.style.backgroundColor = detail.hex;
    renderColorNameRuby(historyDetailTitle, detail);
    historyDetailSub.textContent = detail.hex;
    historyDetailTimeoutNote.classList.toggle(
      "hidden",
      !detail.isUnselectedTimeout
    );

    historyDetailScore.textContent = detail.score.toLocaleString();
    historyDetailPerfect.classList.toggle("hidden", !detail.isPerfect);
    historyDetailTimeup.classList.toggle("hidden", !detail.isUnselectedTimeout);

    if (detail.guessHex && detail.guessRgb) {
      historyChipGuess.style.backgroundColor = rgbStr(detail.guessRgb);
      historyChipGuess.style.color = getContrastTextColor(detail.guessRgb);
      historyChipGuessVal.textContent = detail.guessHex;
    } else {
      historyChipGuess.style.backgroundColor = "#e2e8f0";
      historyChipGuess.style.color = "#475569";
      historyChipGuessVal.textContent = "未選択";
    }

    historyChipTarget.style.backgroundColor = rgbStr(detail.rgb);
    historyChipTarget.style.color = getContrastTextColor(detail.rgb);
    historyChipTargetVal.textContent = detail.hex;
  }

  function renderHistoryList() {
    const { history } = loadHistoryStore();
    historyList.innerHTML = "";

    if (!history || history.length === 0) {
      const empty = document.createElement("div");
      empty.className = "ranking-empty";
      empty.textContent = "プレイ履歴がありません";
      historyList.appendChild(empty);
      return;
    }

    for (const game of history) {
      const card = document.createElement("div");
      card.className = "history-card";

      const head = document.createElement("div");
      head.className = "history-card-head";

      const dateEl = document.createElement("span");
      dateEl.className = "history-date";
      dateEl.textContent = formatPlayedAt(game.playedAt || Date.now());

      const right = document.createElement("div");
      right.className = "history-head-right";
      const rankPill = document.createElement("span");
      rankPill.className = "history-rank-pill";
      rankPill.textContent = game.rankTitle || "---";
      const timeSuffix =
        typeof game.clearTime === "number"
          ? ` · ${formatTimeLabel(game.clearTime)}`
          : "";
      const totalEl = document.createElement("span");
      totalEl.className = "history-total";
      totalEl.textContent = `${Number(game.totalScore || 0).toLocaleString()} pt${timeSuffix}`;
      right.append(rankPill, totalEl);
      head.append(dateEl, right);

      const roundsWrap = document.createElement("div");
      roundsWrap.className = "history-rounds";

      for (const r of game.rounds || []) {
        const resolved = resolveHistoryRound(r);
        const rBtn = document.createElement("button");
        rBtn.type = "button";
        rBtn.className = "history-round-row";
        rBtn.setAttribute(
          "aria-label",
          `${resolved.name} の答え合わせ詳細を見る`
        );

        const sw = document.createElement("div");
        sw.className = "history-color-swatch";
        sw.style.backgroundColor = resolved.hex;

        const nameEl = document.createElement("span");
        nameEl.className = "history-color-name";
        renderColorNameRuby(nameEl, resolved);

        const joined = document.createElement("div");
        joined.className = "history-mini-joined";
        const gHalf = document.createElement("div");
        if (resolved.guessHex) {
          gHalf.style.backgroundColor = resolved.guessHex;
        } else {
          gHalf.className = "final-mini-unselected";
        }
        const tHalf = document.createElement("div");
        tHalf.style.backgroundColor = resolved.hex;
        joined.append(gHalf, tHalf);

        const sEl = document.createElement("span");
        sEl.className = "history-round-score";
        sEl.textContent = `${resolved.score.toLocaleString()} pt`;

        const chevron = document.createElement("span");
        chevron.className = "history-round-chevron";
        chevron.textContent = "›";
        chevron.setAttribute("aria-hidden", "true");

        rBtn.append(sw, nameEl, joined, sEl, chevron);
        rBtn.addEventListener("click", () => {
          openHistoryRoundDetail(r);
        });
        roundsWrap.appendChild(rBtn);
      }

      card.append(head, roundsWrap);
      historyList.appendChild(card);
    }
  }

  function openHistoryModal() {
    showHistoryListView();
    renderHistoryList();
    modalHistory.classList.remove("hidden");
  }

  function closeHistoryModal() {
    modalHistory.classList.add("hidden");
    showHistoryListView();
  }

  // --- モーダル: ウィークリー世界ランク ---
  function renderRankingEntries(res) {
    const isLocked = Boolean(res && res.locked);
    if (isLocked) {
      rankingLockedBanner.textContent = Ranking.LOCKED_MESSAGE;
      rankingLockedBanner.classList.remove("hidden");
      if (state.phase === "final") {
        applyFinalRankingLockedState();
      }
    } else {
      rankingLockedBanner.classList.add("hidden");
    }

    if (!isLocked && res.mode === "local_demo") {
      rankingModeNote.textContent =
        "※Firebase未設定のためローカルプレビュー記録を表示中（firebase-config.js設定で世界共有に切替）";
      rankingModeNote.classList.remove("hidden");
    } else if (!isLocked && res.mode === "offline") {
      rankingModeNote.textContent =
        "※現在ランキングサーバーに接続できません（オフライン表示）";
      rankingModeNote.classList.remove("hidden");
    } else {
      rankingModeNote.classList.add("hidden");
    }

    rankingList.innerHTML = "";
    if (!res.entries || res.entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "ranking-empty";
      empty.textContent = "今週のチャレンジャー募集中！";
      rankingList.appendChild(empty);
      return;
    }

    const myId = Ranking.getPlayerId();
    res.entries.forEach((entry, idx) => {
      const pos = idx + 1;
      const isSelf = entry.playerId && entry.playerId === myId;
      const row = document.createElement("div");
      row.className = `ranking-row${pos <= 3 ? ` rank-${pos}` : ""}${
        isSelf ? " is-self" : ""
      }`;

      const posEl = document.createElement("span");
      posEl.className = "ranking-pos";
      posEl.textContent =
        pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : `${pos}`;

      const userCol = document.createElement("div");
      userCol.className = "ranking-user-col";
      const nameEl = document.createElement("span");
      nameEl.className = "ranking-user-name";
      nameEl.textContent = entry.name;
      userCol.appendChild(nameEl);
      if (isSelf) {
        const youEl = document.createElement("span");
        youEl.className = "ranking-you-pill";
        youEl.textContent = "YOU";
        userCol.appendChild(youEl);
      }
      if (entry.title) {
        const titleEl = document.createElement("span");
        titleEl.className = "ranking-user-title";
        titleEl.textContent = entry.title;
        userCol.appendChild(titleEl);
      }

      const timeStr =
        typeof entry.clearTime === "number" && Number.isFinite(entry.clearTime)
          ? ` · ${formatTimeLabel(entry.clearTime)}`
          : "";
      const scoreEl = document.createElement("span");
      scoreEl.className = "ranking-user-score";
      scoreEl.textContent = `${Math.round(
        Number(entry.score) || 0
      ).toLocaleString()} pt${timeStr}`;

      row.append(posEl, userCol, scoreEl);
      rankingList.appendChild(row);
    });
  }

  function updateCountdownDisplay() {
    rankingCountdown.textContent = Ranking.getJstWeeklyCountdown();
  }

  async function openRankingModal(prefetchedResult = null) {
    modalRanking.classList.remove("hidden");
    updateCountdownDisplay();
    if (countdownTimer) clearInterval(countdownTimer);
    countdownTimer = setInterval(updateCountdownDisplay, 1000);

    if (prefetchedResult) {
      renderRankingEntries(prefetchedResult);
      return;
    }

    const token = ++state.rankingFetchToken;
    rankingList.innerHTML = '<div class="ranking-empty">読み込み中...</div>';
    rankingLockedBanner.classList.add("hidden");
    rankingModeNote.classList.add("hidden");
    const res = await Ranking.fetchWeeklyRanking(false);
    if (token !== state.rankingFetchToken) return;
    renderRankingEntries(res);
  }

  function closeRankingModal() {
    modalRanking.classList.add("hidden");
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  // --- イベント登録 ---
  btnAction.addEventListener("click", () => {
    if (state.phase === "guessing") {
      submitCurrentGuess();
    } else if (state.phase === "revealed") {
      if (state.roundIndex + 1 < TOTAL_ROUNDS) {
        state.roundIndex += 1;
        startRound();
      } else {
        finishGame();
      }
    }
  });

  btnPlayAgain.addEventListener("click", startNewGame);

  btnOpenHistory.addEventListener("click", openHistoryModal);
  btnCloseHistory.addEventListener("click", closeHistoryModal);
  btnHistoryBack.addEventListener("click", showHistoryListView);
  modalHistory.addEventListener("click", (e) => {
    if (e.target === modalHistory) closeHistoryModal();
  });

  btnOpenRanking.addEventListener("click", () => openRankingModal(null));
  btnCloseRanking.addEventListener("click", closeRankingModal);
  modalRanking.addEventListener("click", (e) => {
    if (e.target === modalRanking) closeRankingModal();
  });

  inputPlayerName.addEventListener("input", updateNameWidthCounter);

  btnSubmitRanking.addEventListener("click", async () => {
    if (state.rankingSubmittedThisRun || !state.latestRecord) return;
    const rawName = inputPlayerName.value;
    const safeName = Ranking.sanitizePlayerName(rawName);
    savePlayerName(safeName === "名無し" && !rawName.trim() ? "" : safeName);

    btnSubmitRanking.disabled = true;
    btnSubmitRanking.textContent = "登録中...";

    const res = await Ranking.submitWeeklyRanking({
      name: safeName,
      score: state.latestRecord.totalScore,
      clearTime: normalizeClearTimeSec(state.latestRecord.clearTime),
      title: state.latestRecord.rankTitle || "特級Iro-Guesser",
    });

    if (res.locked || res.reason === "week_locked") {
      state.rankingSubmittedThisRun = true;
      applyFinalRankingLockedState();
      openRankingModal(res);
      return;
    }

    if (res.ok) {
      state.rankingSubmittedThisRun = true;
      inputPlayerName.disabled = true;
      btnSubmitRanking.textContent = "登録済み";
      rankingSubmitStatus.textContent = res.ranked
        ? `今週の世界 ${res.rank} 位にランクインしました！`
        : "送信完了（今週のTOP10圏外でした）";
      rankingSubmitStatus.classList.remove("hidden");
      openRankingModal(res);
    } else {
      btnSubmitRanking.disabled = false;
      btnSubmitRanking.textContent = "世界ランクに登録";
      rankingSubmitStatus.textContent =
        "通信エラーのため登録できませんでした。時間を置いて再試行してください。";
      rankingSubmitStatus.classList.remove("hidden");
    }
  });

  // テスト用ヘルパー公開
  window.IroGuesserColorApp = {
    TOTAL_ROUNDS,
    TIME_LIMIT_SEC,
    MAX_ROUND_SCORE,
    MAX_TOTAL_SCORE,
    MAX_TOTAL_TIME_SEC,
    RANK_QUALIFY_SCORE,
    RECENT_MAX_BY_DIFF,
    VALID_POOL,
    normalizeClearTimeSec,
    formatTimeLabel,
    createGameSession,
    calculateColorRoundScore,
    getRankInfo,
    buildShareText,
    loadHistoryStore,
    recordCompletedGame,
    loadRecentByDiff,
    saveRecentByDiff,
    recordRecentColorId,
    renderFinalScreen,
    finishGame,
    startNewGame,
    submitCurrentGuess,
    openHistoryModal,
    openHistoryRoundDetail,
    showHistoryListView,
    openRankingModal,
    renderTimerUi,
    renderRuby,
    getCurrentState: () => state,
  };

  // 初回起動：即座に1問目を開始
  startNewGame();
})();