// app.js
// 主程式邏輯：舞台雙層背景過場、立繪去背與嘴型動畫、對話打字機、彈幕詞典與多引擎 AI TTS

(() => {
  const LOCATIONS = Array.isArray(window.MISAKI_LOCATIONS) ? window.MISAKI_LOCATIONS : [];
  const VOCAB_DICT = window.MISAKI_VOCAB_DICT || {};
  const vnEpisodes = Array.isArray(window.MISAKI_EPISODES) ? window.MISAKI_EPISODES : [];
  const freeChatPool = Array.isArray(window.MISAKI_FREE_CHAT_POOL) ? window.MISAKI_FREE_CHAT_POOL : [];
  const openingTurn = window.MISAKI_OPENING_TURN || null;

  const bgImgA = document.getElementById('bgImgA');
  const bgImgB = document.getElementById('bgImgB');
  let activeBgEl = bgImgA;
  let currentDisplayedBgSrc = '';
  let bgTransitionToken = 0;
  const bgFallbackTriedSet = new Set();
  const charImg = document.getElementById('charImg');
  const sceneTag = document.getElementById('sceneTag');
  const timeTag = document.getElementById('timeTag');
  const stageTimeTint = document.getElementById('stageTimeTint');
  const stageBlackoutCurtain = document.getElementById('stageBlackoutCurtain');
  const charWrapper = document.getElementById('charWrapper');

  const GAME_TIME_STORAGE_KEY = 'misaki_game_time_hour_v1';
  const VALID_GAME_HOURS = [10, 12, 14, 16, 18, 20, 22];
  // 全室內無窗場景（居酒屋 6、藥妝店 8）不套用戶外黃昏光影
  const WINDOWLESS_INDOOR_SCENES = [6, 8];
  let isNextDayTransitionRunning = false;

  let currentGameHour = (() => {
    try {
      const saved = Number(localStorage.getItem(GAME_TIME_STORAGE_KEY));
      if (VALID_GAME_HOURS.includes(saved)) return saved;
    } catch (e) {}
    return 10;
  })();

  function formatGameHourStr(h = currentGameHour) {
    return `${String(h).padStart(2, '0')}:00`;
  }

  function getGameTimeIcon(h = currentGameHour) {
    if (h >= 20) return '🌙';
    if (h === 16 || h === 18) return '🌇';
    return '☀️';
  }

  // 白天時段：10:00–14:00；黃昏時段：16:00–18:00（池袋突發劇情與手作工坊限定於白天 10:00–14:00 觸發，或黃昏前白天營業時段）
  function isDaytimeHours(h = currentGameHour) {
    return h >= 10 && h <= 14;
  }

  window.getMisakiFormattedTime = function() {
    return `${getGameTimeIcon(currentGameHour)} ${formatGameHourStr(currentGameHour)}`;
  };

  function renderGameTimeUI() {
    if (timeTag) {
      timeTag.textContent = `${getGameTimeIcon(currentGameHour)} ${formatGameHourStr(currentGameHour)}`;
    }
    if (stageTimeTint) {
      stageTimeTint.classList.remove('dusk');
      const _sceneCtx = getCurrentSceneContext();
      const isWindowless = _sceneCtx.windowless;
      const scId = Number(_sceneCtx.sceneNum);
      const hasDedicatedDusk = [13, 14, 15, 16].includes(scId) && !missingDuskScenes.has(scId);
      if (!isWindowless && !hasDedicatedDusk && (currentGameHour === 16 || currentGameHour === 18)) {
        stageTimeTint.classList.add('dusk');
      }
    }
  }

  function isNightHours(h = currentGameHour) {
    return h >= 20;
  }

  function setGameHour(nextHour) {
    const valid = VALID_GAME_HOURS.includes(nextHour) ? nextHour : 10;
    currentGameHour = valid;
    try {
      localStorage.setItem(GAME_TIME_STORAGE_KEY, String(currentGameHour));
    } catch (e) {}
    if (typeof renderLayers === 'function') {
      renderLayers();
    } else {
      renderGameTimeUI();
    }
  }

  function advanceGameHourByTwo() {
    if (currentGameHour >= 22) {
      setGameHour(22);
    } else {
      setGameHour(Math.min(22, currentGameHour + 2));
    }
    if (!activeFreeSceneKey && Number(activeBgIndex) === 10 && isNightHours() && !isWorkshopNightRedirectRunning) {
      setTimeout(() => {
        if (!activeFreeSceneKey && Number(activeBgIndex) === 10 && isNightHours()) {
          triggerWorkshopNightClosedRedirect();
        }
      }, 0);
    }
  }
  const setupBanner = document.getElementById('setupBanner');
  const emotionBadge = document.getElementById('emotionBadge');

  // 精準貼住鍵盤正上方
  const bottomDock = document.getElementById('bottomDock');
  const textInputEl = document.getElementById('textInput');
  function updateDockPosition() {
    if (!window.visualViewport) {
      bottomDock.style.top = '';
      bottomDock.style.bottom = '0px';
      return;
    }
    const vv = window.visualViewport;
    const isKeyboardOpen = window.innerHeight - vv.height > 110;
    if (isKeyboardOpen) {
      const dockH = bottomDock.offsetHeight || 54;
      const targetTop = Math.max(0, vv.offsetTop + vv.height - dockH);
      bottomDock.style.bottom = 'auto';
      bottomDock.style.top = `${targetTop}px`;
    } else {
      bottomDock.style.top = '';
      bottomDock.style.bottom = '0px';
    }
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      updateDockPosition();
      if (document.activeElement === textInputEl) {
        window.scrollTo(0, 0);
      }
    });
    window.visualViewport.addEventListener('scroll', updateDockPosition);
  }
  textInputEl.addEventListener('focus', () => {
    window.scrollTo(0, 0);
    setTimeout(() => {
      window.scrollTo(0, 0);
      updateDockPosition();
    }, 60);
    setTimeout(updateDockPosition, 260);
  });
  textInputEl.addEventListener('blur', () => {
    setTimeout(() => {
      bottomDock.style.top = '';
      bottomDock.style.bottom = '0px';
    }, 80);
  });

  const SPRITE_STORAGE_KEYS = {
    closed: 'vn_char_closed',
    open: 'vn_char_open',
    happy: 'vn_char_happy',
    happy_open: 'vn_char_happy_open',
    sad: 'vn_char_sad',
    sad_open: 'vn_char_sad_open',
    angry: 'vn_char_angry',
    angry_open: 'vn_char_angry_open',
    expectant: 'vn_char_expectant',
    expectant_open: 'vn_char_expectant_open',
    surprised: 'vn_char_surprised',
    surprised_open: 'vn_char_surprised_open'
  };

  const EMOTION_LABELS = {
    neutral: '😊 微笑',
    closed: '😊 微笑',
    open: '🗣️ 說話',
    happy: '😄 開心',
    happy_open: '😄 開心（開口）',
    sad: '😢 唔開心',
    sad_open: '😢 唔開心（開口）',
    angry: '😠 憤怒',
    angry_open: '😠 憤怒（開口）',
    expectant: '✨ 期待',
    expectant_open: '✨ 期待（開口）',
    surprised: '😲 驚訝',
    surprised_open: '😲 驚訝（開口）'
  };

  function appendAlignedUnits(container, units, fallbackJp, fallbackRo) {
    container.innerHTML = '';
    if (Array.isArray(units) && units.length) {
      units.forEach(([jpPart, roPart]) => {
        const unit = document.createElement('span');
        const isPunct = !roPart || /^[、。！？・「」『』（）\s]+$/.test(jpPart);
        unit.className = isPunct ? 'kana-unit punct' : 'kana-unit';
        unit.innerHTML = `<span class="kana-char">${jpPart}</span><span class="kana-ro">${roPart || '&nbsp;'}</span>`;
        container.appendChild(unit);
      });
    } else {
      const unit = document.createElement('span');
      unit.className = 'kana-unit';
      unit.innerHTML = `<span class="kana-char">${fallbackJp}</span><span class="kana-ro">${fallbackRo || '&nbsp;'}</span>`;
      container.appendChild(unit);
    }
  }

  const VOCAB_KEYS_SORTED = Object.keys(VOCAB_DICT).sort((a, b) => b.length - a.length);
  const VOCAB_REGEX = VOCAB_KEYS_SORTED.length
    ? new RegExp(`(${VOCAB_KEYS_SORTED.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
    : null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const INLINE_JP_REGEX = /([\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF々ー・〜～]{2,}[。．！!？?]?)/g;

  function highlightInlineJapanese(plainSegment) {
    return plainSegment.replace(INLINE_JP_REGEX, (seg) => {
      if (!/[\u3040-\u309F\u30A0-\u30FF]/.test(seg)) return seg;
      return `<span class="jp-inline-term" data-jp="${seg}">${seg}</span>`;
    });
  }

  function formatInteractiveText(rawText) {
    if (!rawText) return '';
    const escaped = escapeHtml(rawText);
    if (!VOCAB_REGEX) return highlightInlineJapanese(escaped);

    let out = '';
    let lastIdx = 0;
    VOCAB_REGEX.lastIndex = 0;
    let m;
    while ((m = VOCAB_REGEX.exec(escaped)) !== null) {
      if (m.index > lastIdx) {
        out += highlightInlineJapanese(escaped.slice(lastIdx, m.index));
      }
      const term = m[0];
      out += `<span class="vocab-term" data-vocab="${term}">${term}</span>`;
      lastIdx = m.index + term.length;
    }
    if (lastIdx < escaped.length) {
      out += highlightInlineJapanese(escaped.slice(lastIdx));
    }
    return out;
  }

  const danmakuBackdrop = document.getElementById('danmakuBackdrop');
  const danmakuTag = document.getElementById('danmakuTag');
  const danmakuAlignedWrap = document.getElementById('danmakuAlignedWrap');
  const danmakuDesc = document.getElementById('danmakuDesc');
  const danmakuSpeakBtn = document.getElementById('danmakuSpeakBtn');
  let currentDanmakuJpSpeak = '';

  function openVocabDanmaku(termKey) {
    const entry = VOCAB_DICT[termKey];
    if (!entry) return;
    danmakuTag.textContent = `📌 「${termKey}」日文解說`;
    appendAlignedUnits(danmakuAlignedWrap, entry.units, entry.speakText, '');
    danmakuDesc.textContent = entry.desc;
    currentDanmakuJpSpeak = entry.speakText;
    danmakuBackdrop.classList.add('open');
  }

  function findChineseMeaningForJp(cleanJp) {
    const stripped = String(cleanJp || '').replace(/[。．！!？?、，\s]+$/g, '').trim();
    if (!stripped) return '';
    // 1. Check STORY_EPISODES steps
    if (typeof STORY_EPISODES === 'object' && STORY_EPISODES) {
      for (const ep of Object.values(STORY_EPISODES)) {
        if (!ep || !Array.isArray(ep.steps)) continue;
        for (const st of ep.steps) {
          if (!st || !st.jp || !st.meaning) continue;
          const stClean = String(st.jp).replace(/[。．！!？?、，\s]+$/g, '').trim();
          if (stClean === stripped || (stClean.length >= 4 && stripped.includes(stClean))) {
            return st.meaning;
          }
        }
      }
    }
    // 2. Check VOCAB_DICT
    for (const [cnKey, entry] of Object.entries(VOCAB_DICT)) {
      if (entry && entry.speakText && (entry.speakText === stripped || stripped.includes(entry.speakText))) {
        return `${cnKey}（${entry.desc.replace(/。$/, '')}）`;
      }
    }
    // 3. Check MISAKI_SCENE_360_VOCAB
    const db = window.MISAKI_SCENE_360_VOCAB || {};
    for (const list of Object.values(db)) {
      if (!Array.isArray(list)) continue;
      for (const [term, jp, ro, meaning] of list) {
        if (jp && (jp === stripped || stripped.includes(jp))) {
          return `${term} — ${meaning}`;
        }
      }
    }
    return '';
  }

  function lookupLocalJapaneseMeaning(cleanJp) {
    return findChineseMeaningForJp(cleanJp);
  }

  function openJpPhraseDanmaku(jpText) {
    const cleanJp = String(jpText || '').trim();
    if (!cleanJp) return;
    const aligned = buildLocalKanaUnits(cleanJp);
    const isPolite = /(です|ます|ください|ましょう|ございます)[。．！!？?]?$/.test(cleanJp);
    const registerLabel = isPolite ? '【對外丁寧語】適合對店員、職員或陌生人使用' : '【同行口語】適合對朋友或熟人輕鬆講';
    const localMeaning = lookupLocalJapaneseMeaning(cleanJp);
    const cnExplain = localMeaning
      ? `中文意思：${localMeaning}。`
      : '中文說明：此為新聞／自由對話日文片段，按下方按鈕可先聽標準發音。';
    const romajiGuide = aligned.romaji ? `羅馬音連讀：${aligned.romaji}。` : '';
    danmakuTag.textContent = '🔤 補充日文讀音教學';
    appendAlignedUnits(danmakuAlignedWrap, aligned.units, cleanJp, aligned.romaji);
    danmakuDesc.textContent = `${cnExplain}${registerLabel}。${romajiGuide}💡 開啟AI 引擎可獲取完整翻譯與解說。`;
    currentDanmakuJpSpeak = cleanJp;
    danmakuBackdrop.classList.add('open');
  }

  document.getElementById('closeDanmakuBtn').addEventListener('click', () => {
    danmakuBackdrop.classList.remove('open');
  });
  danmakuBackdrop.addEventListener('click', (e) => {
    if (e.target === danmakuBackdrop) {
      danmakuBackdrop.classList.remove('open');
    }
  });
  danmakuSpeakBtn.addEventListener('click', () => {
    if (currentDanmakuJpSpeak) {
      playJapaneseOnly(currentDanmakuJpSpeak, 0.85);
    }
  });

  function makeDefaultBg(title, c1, c2) {
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 540;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 960, 540);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 480, 120);
    return c.toDataURL('image/png');
  }

  function makeDefaultChar() {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 480;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(244, 114, 182, 0.16)';
    ctx.beginPath();
    ctx.roundRect(60, 90, 240, 360, 32);
    ctx.fill();
    ctx.fillStyle = '#fbcfe8';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('美咲立繪位置', 180, 255);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('請按「☰ → 管理素材／表情」載入', 180, 285);
    return c.toDataURL('image/png');
  }

  const defaultBgCache = {};
  LOCATIONS.forEach(loc => {
    const [c1, c2] = loc.defaultColors || ['#283655', '#1a2236'];
    defaultBgCache[loc.scene] = makeDefaultBg(loc.defaultCanvasTitle || loc.title, c1, c2);
  });
  const defaultChar = makeDefaultChar();

  // 儲存各場景背景（保持舊有 localStorage key: vn_bg_1, vn_bg_2, vn_bg_3...）
  const bgDataMap = {};
  let activeBgIndex = 1;
  let pendingBgSlotNum = 1;
  let sceneSwitchDelayPending = false;
  const FREE_SCENES = Array.isArray(window.MISAKI_FREE_SCENES) ? window.MISAKI_FREE_SCENES : [];
  const SHOP_DINING_MAIN_SCENE_NUMS = [2, 6, 7, 8];
  let activeFreeSceneKey = '';
  const VISITED_FREE_SCENES_KEY = 'misaki_visited_free_scenes_v1';
  let visitedFreeScenes = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(VISITED_FREE_SCENES_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  })();

  function getActiveFreeScene() {
    if (!activeFreeSceneKey) return null;
    return FREE_SCENES.find(s => s.key === activeFreeSceneKey) || null;
  }

  function getCurrentSceneContext() {
    const fs = getActiveFreeScene();
    if (fs) {
      return {
        kind: 'free',
        id: fs.key,
        key: fs.key,
        sceneNum: Number(activeBgIndex) || 1,
        title: fs.title || '東京街頭',
        tagText: fs.tagText || `📍 ${fs.title || '東京街頭'}`,
        bgSrc: fs.bg ? `${fs.bg}?${ASSET_VER_QUERY}` : getEffectiveSceneBg(activeBgIndex),
        openingTurn: fs.openingTurn || null,
        revisitTurn: fs.revisitTurn || null,
        defaultChoices: fs.defaultChoices || null,
        windowless: Boolean(fs.windowless),
        raw: fs
      };
    }
    const loc = getLocationByScene(activeBgIndex);
    const sc = Number(activeBgIndex) || (loc && loc.scene) || 1;
    return {
      kind: 'main',
      id: String(sc),
      key: '',
      sceneNum: sc,
      title: (loc && loc.title) || '東京街頭',
      tagText: (loc && loc.tagText) || '📍 東京街頭（目黑川）',
      bgSrc: getEffectiveSceneBg(sc),
      openingTurn: (loc && loc.openingTurn) || null,
      revisitTurn: (loc && loc.revisitTurn) || null,
      defaultChoices: (loc && loc.defaultChoices) || null,
      windowless: WINDOWLESS_INDOOR_SCENES.includes(sc),
      raw: loc
    };
  }

  function isFreeSceneOpenNow() {
    return true;
  }

  function enterFreeScene(sceneKey, opts = {}) {
    const fs = FREE_SCENES.find(s => s.key === sceneKey);
    if (!fs) return;

    const skipTimeAdvance = Boolean(opts && opts.skipTimeAdvance);
    const suppressOpeningTurn = Boolean(opts && opts.suppressOpeningTurn);
    // 切換到 8 個新場景一樣推進 +2 小時；22:00 時切換則走換日過場（保留目標自由切換場景）
    if (!skipTimeAdvance && activeFreeSceneKey !== fs.key) {
      if (currentGameHour >= 22) {
        triggerNextDayMorningArrival(activeBgIndex || 1, fs.key);
        return;
      }
      advanceGameHourByTwo();
    }

    if (!isFreeSceneOpenNow(fs)) {
      showToast(`「${fs.title}」而家未營業（營業時間：${fs.hoursLabel || '日間'}）`);
      presentVnTurn({
        emotion: 'sad',
        cantonese_chat: `「${fs.title}」而家 ${formatGameHourStr()} 未開門／休息中呀（營業時間：${fs.hoursLabel || '日間'}），我哋遲啲或者聽日再過嚟啦！`,
        japanese_demo: '今は準備中みたいです。また今度来ようね！',
        romaji: 'Ima wa junbichū mitai desu. Mata kondo koyō ne!',
        kana_units: [
          ['今', 'ima'], ['は', 'wa'], ['準備中', 'junbichū'], ['み', 'mi'], ['た', 'ta'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['。', ''],
          ['ま', 'ma'], ['た', 'ta'], ['今度', 'kondo'], ['来', 'ko'], ['よう', 'yō'], ['ね', 'ne'], ['！', '']
        ],
        cantonese_meaning: '【同行口語】「好似而家準備中未開門呢。我哋遲啲再嚟啦！」',
        cantonese_followup: '',
        _skipBacklog: true
      }, true);
      return;
    }

    const isRevisit = visitedFreeScenes.has(fs.key);
    visitedFreeScenes.add(fs.key);
    try {
      localStorage.setItem(VISITED_FREE_SCENES_KEY, JSON.stringify(Array.from(visitedFreeScenes)));
    } catch (e) {}

    activeFreeSceneKey = fs.key;
    const bgSrc = `${fs.bg}?${ASSET_VER_QUERY}`;
    crossfadeBackground(bgSrc);
    if (sceneTag) sceneTag.textContent = fs.tagText || `📍 ${fs.title}`;
    renderGameTimeUI();

    if (!suppressOpeningTurn) {
      if (Number(currentGameHour) === 10 && !cafeRainMorningAskedThisCycle && isCafeRainQuestEligibleForMorningAsk()) {
        cafeRainMorningAskedThisCycle = true;
        presentVnTurn(buildCafeRainMorningAskTurn(), true, false);
        return;
      }
      const turnToPlay = (isRevisit && fs.revisitTurn) ? fs.revisitTurn : fs.openingTurn;
      if (turnToPlay) {
        presentVnTurn(turnToPlay, true);
      }
    }
  }

  const sprites = {
    closed: '',
    open: '',
    happy: '',
    happy_open: '',
    sad: '',
    sad_open: '',
    angry: '',
    angry_open: '',
    expectant: '',
    expectant_open: '',
    surprised: '',
    surprised_open: ''
  };
  let currentEmotion = 'neutral';

  const APP_VERSION = '版本 2.4.0';
  const ASSET_VER_QUERY = 'v=2.2.5';

  const BUILTIN_BG_PATHS = {};
  const BUILTIN_DUSK_BG_PATHS = {};
  const BUILTIN_EVENING_BG_PATHS = {};
  const missingDuskScenes = new Set();
  const missingEveningScenes = new Set();
  LOCATIONS.forEach(loc => {
    BUILTIN_BG_PATHS[loc.scene] = `./bg_${loc.scene}.jpg?${ASSET_VER_QUERY}`;
    BUILTIN_DUSK_BG_PATHS[loc.scene] = `./bg_${loc.scene}_dusk.jpg?${ASSET_VER_QUERY}`;
    BUILTIN_EVENING_BG_PATHS[loc.scene] = `./bg_${loc.scene}_evening.jpg?${ASSET_VER_QUERY}`;
  });

  const BUILTIN_SPRITE_PATHS = {
    closed: `./char_closed.png?${ASSET_VER_QUERY}`,
    open: `./char_open.png?${ASSET_VER_QUERY}`,
    happy: `./char_happy.png?${ASSET_VER_QUERY}`,
    happy_open: `./char_happy_open.png?${ASSET_VER_QUERY}`,
    sad: `./char_sad.png?${ASSET_VER_QUERY}`,
    sad_open: `./char_sad_open.png?${ASSET_VER_QUERY}`,
    angry: `./char_angry.png?${ASSET_VER_QUERY}`,
    angry_open: `./char_angry_open.png?${ASSET_VER_QUERY}`,
    expectant: `./char_expectant.png?${ASSET_VER_QUERY}`,
    expectant_open: `./char_expectant_open.png?${ASSET_VER_QUERY}`,
    surprised: `./char_surprised.png?${ASSET_VER_QUERY}`,
    surprised_open: `./char_surprised_open.png?${ASSET_VER_QUERY}`
  };

  const validSceneNums = LOCATIONS.map(l => l.scene);
  const SPRITE_CACHE_VER = 'v15_original_outer_bg_only';
  try {
    LOCATIONS.forEach(loc => {
      bgDataMap[loc.scene] = localStorage.getItem(`vn_bg_${loc.scene}`) || '';
    });
    const savedBgIdx = Number(localStorage.getItem('vn_active_bg') || '1') || 1;
    activeBgIndex = validSceneNums.includes(savedBgIdx) ? savedBgIdx : (validSceneNums[0] || 1);

    const savedVer = localStorage.getItem('vn_sprite_cache_ver') || '';
    if (savedVer !== SPRITE_CACHE_VER) {
      Object.keys(SPRITE_STORAGE_KEYS).forEach(k => {
        localStorage.removeItem(SPRITE_STORAGE_KEYS[k]);
        sprites[k] = '';
      });
      localStorage.setItem('vn_sprite_cache_ver', SPRITE_CACHE_VER);
    } else {
      Object.keys(SPRITE_STORAGE_KEYS).forEach(k => {
        sprites[k] = localStorage.getItem(SPRITE_STORAGE_KEYS[k]) || '';
      });
    }
  } catch (e) {}

  // 若本機無自訂覆蓋圖，直接指向根目錄內置圖片（第 0 毫秒即時載入顯示）
  LOCATIONS.forEach(loc => {
    if (!bgDataMap[loc.scene]) {
      bgDataMap[loc.scene] = BUILTIN_BG_PATHS[loc.scene];
    }
  });
  Object.keys(BUILTIN_SPRITE_PATHS).forEach(k => {
    if (!sprites[k]) {
      sprites[k] = BUILTIN_SPRITE_PATHS[k];
    }
  });

  // 圖片載入失敗回退保護（若夜晚圖 _evening 尚未上傳，自動靜默回退至同場景日間原圖；若日間原圖亦不存在才回退佔位圖）
  [bgImgA, bgImgB].forEach(bgEl => {
    bgEl.addEventListener('error', () => {
      const curSrc = bgEl.getAttribute('src') || '';
      if (!curSrc || bgFallbackTriedSet.has(curSrc)) return;
      bgFallbackTriedSet.add(curSrc);

      const duskMatch = curSrc.match(/bg_(\d+)_dusk\.(jpg|png)/);
      if (duskMatch) {
        const scNum = Number(duskMatch[1]);
        missingDuskScenes.add(scNum);
        const fallbackDay = bgDataMap[scNum] || defaultBgCache[scNum];
        if (fallbackDay) crossfadeBackground(fallbackDay);
        renderGameTimeUI();
        return;
      }
      const eveningMatch = curSrc.match(/bg_(\d+)_evening\.(jpg|png)/);
      if (eveningMatch) {
        const scNum = Number(eveningMatch[1]);
        if (eveningMatch[2] === 'jpg') {
          crossfadeBackground(curSrc.replace('.jpg', '.png'));
          return;
        }
        missingEveningScenes.add(scNum);
        const fallbackDay = bgDataMap[scNum] || defaultBgCache[scNum];
        if (fallbackDay) crossfadeBackground(fallbackDay);
        return;
      }

      const _fsMatch = FREE_SCENES.find(s => curSrc.includes(s.bg.replace('./', '')));
      if (_fsMatch && _fsMatch.fallbackBg && !curSrc.includes(_fsMatch.fallbackBg.replace('./', ''))) {
        crossfadeBackground(`${_fsMatch.fallbackBg}?${ASSET_VER_QUERY}`);
        return;
      }

      if (curSrc.includes('.jpg')) {
        crossfadeBackground(curSrc.replace('.jpg', '.png'));
      } else if (!curSrc.startsWith('data:')) {
        bgDataMap[activeBgIndex] = '';
        const defBg = defaultBgCache[activeBgIndex];
        if (defBg) crossfadeBackground(defBg);
        setupBanner.style.display = 'inline-block';
      }
    });
  });

  charImg.addEventListener('error', () => {
    const curSrc = charImg.getAttribute('src') || '';
    if (!curSrc.startsWith('data:')) {
      Object.keys(BUILTIN_SPRITE_PATHS).forEach(k => {
        if (sprites[k] === curSrc) sprites[k] = '';
      });
      if (currentEmotion !== 'neutral' && sprites[currentEmotion] && curSrc !== sprites[currentEmotion]) {
        charImg.src = sprites[currentEmotion];
      } else if (sprites.open && curSrc !== sprites.open && curSrc.includes('_open')) {
        charImg.src = sprites.open;
      } else if (currentEmotion !== 'neutral' && sprites.closed && curSrc !== sprites.closed) {
        charImg.src = sprites.closed;
      } else {
        charImg.src = defaultChar;
        setupBanner.style.display = 'inline-block';
      }
    }
  });

  function didSwitchScene_opening(dest) {
    return Boolean(dest && dest.openingTurn && Number(dest.scene) >= 13);
  }

  function getLocationByScene(sceneNum) {
    return LOCATIONS.find(l => l.scene === sceneNum) || LOCATIONS[0];
  }

  function getBaseSprite() {
    if (currentEmotion !== 'neutral' && sprites[currentEmotion]) {
      return sprites[currentEmotion];
    }
    return sprites.closed || sprites.open || defaultChar;
  }

  function setEmotion(emotionKey) {
    currentEmotion = emotionKey || 'neutral';
    emotionBadge.textContent = EMOTION_LABELS[currentEmotion] || '😊 微笑';
    charImg.src = getBaseSprite();
  }

  function crossfadeBackground(targetBg) {
    if (!targetBg) return;
    if (!currentDisplayedBgSrc) {
      currentDisplayedBgSrc = targetBg;
      bgImgA.onload = null;
      bgImgA.src = targetBg;
      bgImgA.classList.add('active');
      bgImgB.classList.remove('active');
      activeBgEl = bgImgA;
      return;
    }
    if (currentDisplayedBgSrc === targetBg) return;

    const token = ++bgTransitionToken;
    const incomingEl = activeBgEl === bgImgA ? bgImgB : bgImgA;
    const outgoingEl = activeBgEl;

    // 取消上一次未完成過場嘅殘留回調，避免競態硬切
    incomingEl.onload = null;
    outgoingEl.onload = null;

    const applyCrossfade = () => {
      if (token !== bgTransitionToken) return;
      currentDisplayedBgSrc = targetBg;
      activeBgEl = incomingEl;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (token !== bgTransitionToken) return;
          incomingEl.classList.add('active');
          outgoingEl.classList.remove('active');
        });
      });
    };

    // 先用 Image() 預載並 decode，確保切去新圖（例如動漫玩具店 → 電器店）時完整走 0.85s 淡入淡出
    const loader = new Image();
    loader.onload = () => {
      if (token !== bgTransitionToken) return;
      incomingEl.src = targetBg;
      if (typeof incomingEl.decode === 'function') {
        incomingEl.decode().then(applyCrossfade).catch(applyCrossfade);
      } else {
        applyCrossfade();
      }
    };
    loader.onerror = () => {
      if (token !== bgTransitionToken) return;
      incomingEl.src = targetBg;
      applyCrossfade();
    };
    loader.src = targetBg;
  }

  // 動態建立素材庫內的背景格子
  const assetBgGrid = document.getElementById('assetBgGrid');
  const bgFileInput = document.getElementById('bgFileInput');

  function buildAssetSceneSlots() {
    assetBgGrid.innerHTML = '';

    LOCATIONS.forEach(loc => {
      const slot = document.createElement('div');
      slot.className = 'asset-slot' + (loc.scene === activeBgIndex ? ' selected-scene' : '');
      slot.id = `slotBg_${loc.scene}`;
      if (loc.fullWidthSlot) {
        slot.style.gridColumn = '1 / -1';
      }

      const img = document.createElement('img');
      img.id = `prevBg_${loc.scene}`;
      img.className = 'thumb-bg';
      img.alt = `背景${loc.scene}`;
      img.src = bgDataMap[loc.scene] || defaultBgCache[loc.scene];

      const titleDiv = document.createElement('div');
      titleDiv.className = 'slot-title';
      titleDiv.textContent = loc.slotTitle;

      const subDiv = document.createElement('div');
      subDiv.className = 'slot-sub';
      subDiv.textContent = loc.slotSub;

      slot.appendChild(img);
      slot.appendChild(titleDiv);
      slot.appendChild(subDiv);
      slot.addEventListener('click', () => {
        pendingBgSlotNum = loc.scene;
        bgFileInput.click();
      });
      assetBgGrid.appendChild(slot);
    });
  }

  buildAssetSceneSlots();

  function getEffectiveSceneBg(sceneNum) {
    const sc = Number(sceneNum);
    const daySrc = bgDataMap[sc] || defaultBgCache[sc];
    if (isNightHours() && !missingEveningScenes.has(sc) && BUILTIN_EVENING_BG_PATHS[sc]) {
      return BUILTIN_EVENING_BG_PATHS[sc];
    }
    if ((currentGameHour === 16 || currentGameHour === 18) && !missingDuskScenes.has(sc) && BUILTIN_DUSK_BG_PATHS[sc]) {
      return BUILTIN_DUSK_BG_PATHS[sc];
    }
    return daySrc;
  }

  function renderLayers() {
    const _sceneCtx = getCurrentSceneContext();
    crossfadeBackground(_sceneCtx.bgSrc);
    if (sceneTag) sceneTag.textContent = _sceneCtx.tagText;
    renderGameTimeUI();
    charImg.src = getBaseSprite();

    LOCATIONS.forEach(item => {
      const prevEl = document.getElementById(`prevBg_${item.scene}`);
      if (prevEl) {
        prevEl.src = bgDataMap[item.scene] || defaultBgCache[item.scene];
      }
      const slotEl = document.getElementById(`slotBg_${item.scene}`);
      if (slotEl) {
        slotEl.classList.toggle('selected-scene', activeBgIndex === item.scene);
      }
    });

    Object.keys(SPRITE_STORAGE_KEYS).forEach(k => {
      const el = document.getElementById('prev_' + k);
      if (el) el.src = sprites[k] || sprites.closed || defaultChar;
    });

    const hasAnyBg = Object.values(bgDataMap).some(Boolean);
    const loadedCount = Object.values(sprites).filter(Boolean).length;
    if (hasAnyBg && loadedCount >= 2) {
      setupBanner.style.display = 'none';
    } else {
      setupBanner.style.display = 'inline-block';
    }
  }

  renderLayers();

  function loadBgFile(file, slotNum) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        const url = c.toDataURL('image/jpeg', 0.84);

        bgDataMap[slotNum] = url;
        activeBgIndex = slotNum;
        try {
          localStorage.setItem(`vn_bg_${slotNum}`, url);
          localStorage.setItem('vn_active_bg', String(slotNum));
        } catch (e) {}

        renderLayers();
        showToast(`已載入場景 ${slotNum} 橫向背景！`);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  bgFileInput.addEventListener('change', (e) => {
    if (e.target.files[0]) loadBgFile(e.target.files[0], pendingBgSlotNum);
    e.target.value = '';
  });

  function loadSpriteFile(file, spriteKey) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxH = 560;
        const scale = img.height > maxH ? maxH / img.height : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);

        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const r0 = data[0], g0 = data[1], b0 = data[2], a0 = data[3];
        if (a0 > 200 && r0 > 220 && g0 > 220 && b0 > 220) {
          const visited = new Uint8Array(w * h);
          const queue = new Int32Array(w * h);
          let head = 0, tail = 0;

          function isBgWhite(idx) {
            const p = idx * 4;
            const r = data[p], g = data[p + 1], b = data[p + 2];
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            return r > 215 && g > 215 && b > 215 && (maxC - minC) < 35;
          }

          for (let x = 0; x < w; x++) {
            if (isBgWhite(x)) { visited[x] = 1; queue[tail++] = x; }
          }
          for (let y = 1; y < h - 2; y++) {
            const leftIdx = y * w;
            const rightIdx = y * w + (w - 1);
            if (!visited[leftIdx] && isBgWhite(leftIdx)) { visited[leftIdx] = 1; queue[tail++] = leftIdx; }
            if (!visited[rightIdx] && isBgWhite(rightIdx)) { visited[rightIdx] = 1; queue[tail++] = rightIdx; }
          }

          while (head < tail) {
            const curr = queue[head++];
            data[curr * 4 + 3] = 0;
            const cx = curr % w;
            const cy = (curr - cx) / w;

            if (cx > 0) {
              const n = curr - 1;
              if (!visited[n] && isBgWhite(n)) { visited[n] = 1; queue[tail++] = n; }
            }
            if (cx < w - 1) {
              const n = curr + 1;
              if (!visited[n] && isBgWhite(n)) { visited[n] = 1; queue[tail++] = n; }
            }
            if (cy > 0) {
              const n = curr - w;
              if (!visited[n] && isBgWhite(n)) { visited[n] = 1; queue[tail++] = n; }
            }
            if (cy < h - 1) {
              const n = curr + w;
              if (!visited[n] && isBgWhite(n)) { visited[n] = 1; queue[tail++] = n; }
            }
          }

          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const idx = y * w + x;
              if (!visited[idx]) {
                if (visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w]) {
                  data[idx * 4 + 3] = Math.min(data[idx * 4 + 3], 130);
                }
              }
            }
          }

          ctx.putImageData(imgData, 0, 0);
        }

        const pngUrl = c.toDataURL('image/png');
        sprites[spriteKey] = pngUrl;
        try {
          localStorage.setItem(SPRITE_STORAGE_KEYS[spriteKey], pngUrl);
        } catch (e) {
          showToast('圖片已載入（瀏覽器快取空間已滿，重新整理需再選取）');
        }
        setEmotion(spriteKey === 'closed' || spriteKey === 'open' ? 'neutral' : spriteKey);
        renderLayers();
        showToast(`已載入「${EMOTION_LABELS[spriteKey]}」並自動去背！`);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  const assetModal = document.getElementById('assetModal');
  const settingsModal = document.getElementById('settingsModal');
  const spriteFileInput = document.getElementById('spriteFileInput');
  let pendingSpriteKey = 'closed';

  setupBanner.addEventListener('click', () => assetModal.classList.add('open'));
  document.getElementById('closeAssetBtn').addEventListener('click', () => assetModal.classList.remove('open'));
  document.getElementById('doneAssetBtn').addEventListener('click', () => assetModal.classList.remove('open'));

  const settingsSwitchSceneBtn = document.getElementById('settingsSwitchSceneBtn');
  if (settingsSwitchSceneBtn) settingsSwitchSceneBtn.addEventListener('click', () => switchScene());
  const settingsOpenAssetBtn = document.getElementById('settingsOpenAssetBtn');
  if (settingsOpenAssetBtn) {
    settingsOpenAssetBtn.addEventListener('click', () => {
      settingsModal.classList.remove('open');
      assetModal.classList.add('open');
    });
  }

  document.querySelectorAll('[data-sprite-key]').forEach(slot => {
    slot.addEventListener('click', (e) => {
      if (e.target.closest('[data-preview-key]')) return;
      pendingSpriteKey = slot.getAttribute('data-sprite-key');
      spriteFileInput.click();
    });
  });

  document.querySelectorAll('[data-preview-key]').forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const k = chip.getAttribute('data-preview-key');
      if (!sprites[k]) {
        showToast('請先點擊格子載入呢款表情圖片～');
        return;
      }
      setEmotion(k === 'closed' || k === 'open' ? 'neutral' : k);
      charImg.src = sprites[k];
      showToast(`正在預覽：${EMOTION_LABELS[k]}`);
    });
  });

  spriteFileInput.addEventListener('change', (e) => {
    if (e.target.files[0]) loadSpriteFile(e.target.files[0], pendingSpriteKey);
    e.target.value = '';
  });

  function switchScene(targetNum) {
    activeFreeSceneKey = '';
    const prevBg = activeBgIndex;
    if (typeof targetNum === 'number' && validSceneNums.includes(targetNum)) {
      activeBgIndex = targetNum;
    } else {
      const curIdx = validSceneNums.indexOf(activeBgIndex);
      const nextIdx = (curIdx + 1) % validSceneNums.length;
      activeBgIndex = validSceneNums[nextIdx] || 1;
    }
    try { localStorage.setItem('vn_active_bg', String(activeBgIndex)); } catch (e) {}
    if (prevBg !== activeBgIndex) {
      sceneSwitchDelayPending = true;
    }
    renderLayers();
  }

  let lipTimer = null;
  let isSpeakingAnim = false;
  let mouthFlag = false;

  function getEmotionMouthPair(emotionKey) {
    const emo = emotionKey || 'neutral';
    if (emo !== 'neutral') {
      const closedSrc = sprites[emo] || sprites.closed || sprites.open || defaultChar;
      const openKey = `${emo}_open`;
      const openSrc = sprites[openKey] || sprites.open || closedSrc;
      return { closedSrc, openSrc };
    }
    const closedSrc = sprites.closed || sprites.open || defaultChar;
    const openSrc = sprites.open || closedSrc;
    return { closedSrc, openSrc };
  }

  let storyLipTimer = null;
  let isStorySpeakingAnim = false;
  let storyMouthFlag = false;

  function startStoryOverlaySpeak() {
    if (isStorySpeakingAnim) return;
    const ep = STORY_EPISODES[activeStoryEpKey];
    const step = ep && ep.steps[activeStoryEpStepIdx];
    if (!step || !step.customSpriteClosed || !step.customSpriteOpen || !storyEpSpriteOverlay) return;
    isStorySpeakingAnim = true;

    function stepOverlayMouth() {
      if (!isStorySpeakingAnim) return;
      storyMouthFlag = !storyMouthFlag;
      storyEpSpriteOverlay.src = storyMouthFlag ? step.customSpriteOpen : step.customSpriteClosed;
      storyEpSpriteOverlay.style.display = 'block';
      const nextDelay = storyMouthFlag
        ? 115 + Math.floor(Math.random() * 85)
        : 100 + Math.floor(Math.random() * 130);
      storyLipTimer = setTimeout(stepOverlayMouth, nextDelay);
    }

    stepOverlayMouth();
  }

  function stopStoryOverlaySpeak() {
    isStorySpeakingAnim = false;
    if (storyLipTimer) {
      clearTimeout(storyLipTimer);
      storyLipTimer = null;
    }
    storyMouthFlag = false;
    const ep = STORY_EPISODES[activeStoryEpKey];
    const step = ep && ep.steps[activeStoryEpStepIdx];
    if (step && step.customSpriteClosed && storyEpSpriteOverlay) {
      storyEpSpriteOverlay.src = step.customSpriteClosed;
    }
  }

  function startCharSpeak() {
    if (isSpeakingAnim) return;
    isSpeakingAnim = true;
    startStoryOverlaySpeak();

function stepMouth() {
      if (!isSpeakingAnim) return;
      const { closedSrc, openSrc } = getEmotionMouthPair(currentEmotion);
      if (!openSrc || openSrc === closedSrc) {
        if (closedSrc && charImg.src !== closedSrc) charImg.src = closedSrc;
        lipTimer = setTimeout(stepMouth, 220);
        return;
      }
      mouthFlag = !mouthFlag;
      charImg.src = mouthFlag ? openSrc : closedSrc;
      const nextDelay = mouthFlag
        ? 125 + Math.floor(Math.random() * 75)
        : 115 + Math.floor(Math.random() * 115);
      lipTimer = setTimeout(stepMouth, nextDelay);
    }

    stepMouth();
  }

  function stopCharSpeak() {
    isSpeakingAnim = false;
    stopStoryOverlaySpeak();
    if (lipTimer) {
      clearTimeout(lipTimer);
      lipTimer = null;
    }
    mouthFlag = false;
    charImg.src = getBaseSprite();
  }

  const chatLineText = document.getElementById('chatLineText');
  const jpAlignedContainer = document.getElementById('jpAlignedContainer');
  const jpMeaning = document.getElementById('jpMeaning');
  const followupLineText = document.getElementById('followupLineText');
  const storyChoicesContainer = document.getElementById('storyChoicesContainer');
  const AIRPORT_QUEST_STORAGE_KEY = 'misaki_airport_quest_v1';
  const AIRPORT_PREREQ_PROMPTS = [
    '機場問特急月台',
    '機場買交通卡',
    '機場問班次時間',
    '機場劃指定席',
    '機場問車廂行李',
    '機場問Wi-Fi櫃台'
  ];
  const AIRPORT_TARGET_PROMPT = '機場買車票';

  function loadAirportQuestState() {
    try {
      const raw = localStorage.getItem(AIRPORT_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        if (parsed.selectedTransport && !unlocked.includes(parsed.selectedTransport)) {
          unlocked.push(parsed.selectedTransport);
        }
        return {
          clickedPrompts: Array.isArray(parsed.clickedPrompts) ? parsed.clickedPrompts : [],
          completed: Boolean(parsed.completed),
          selectedTransport: parsed.selectedTransport || '',
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { clickedPrompts: [], completed: false, selectedTransport: '', unlockedEpisodes: [] };
  }

  let airportQuestState = loadAirportQuestState();

  function saveAirportQuestState() {
    try {
      localStorage.setItem(AIRPORT_QUEST_STORAGE_KEY, JSON.stringify(airportQuestState));
    } catch (e) {}
  }

  function isAirportPrereqDone() {
    return AIRPORT_PREREQ_PROMPTS.every(p => airportQuestState.clickedPrompts.includes(p));
  }

  function isAirportQuestCompleted() {
    return Boolean(airportQuestState.completed);
  }

  function recordAirportDialogueClick(promptKey) {
    if (AIRPORT_PREREQ_PROMPTS.includes(promptKey) && !airportQuestState.clickedPrompts.includes(promptKey)) {
      airportQuestState.clickedPrompts.push(promptKey);
      saveAirportQuestState();
    }
  }

  const IKEBUKURO_QUEST_STORAGE_KEY = 'misaki_ikebukuro_aquarium_quest_v1';
  const IKEBUKURO_TRIGGER_PROMPT = '池袋問地標方向';
  const IKEBUKURO_TARGET_PROMPT = '池袋去水族館';

  function loadIkebukuroQuestState() {
    try {
      const raw = localStorage.getItem(IKEBUKURO_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        return {
          triggered: Boolean(parsed.triggered),
          completed: Boolean(parsed.completed),
          chosenRoute: parsed.chosenRoute || '',
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { triggered: false, completed: false, chosenRoute: '', unlockedEpisodes: [] };
  }

  let ikebukuroQuestState = loadIkebukuroQuestState();

  function saveIkebukuroQuestState() {
    try {
      localStorage.setItem(IKEBUKURO_QUEST_STORAGE_KEY, JSON.stringify(ikebukuroQuestState));
    } catch (e) {}
  }

  function isIkebukuroAquariumTriggered() {
    return Boolean(ikebukuroQuestState.triggered);
  }

  function isIkebukuroAquariumCompleted() {
    return Boolean(ikebukuroQuestState.completed);
  }

  function recordIkebukuroDialogueClick(promptKey) {
    if (promptKey === IKEBUKURO_TRIGGER_PROMPT && !ikebukuroQuestState.triggered) {
      ikebukuroQuestState.triggered = true;
      saveIkebukuroQuestState();
    }
  }


  const DRUGSTORE_QUEST_STORAGE_KEY = 'misaki_drugstore_quest_v1';
  const DRUGSTORE_TARGET_PROMPT = '藥妝店問保濕精華液';
  const DRUGSTORE_MIN_WARMUP = 2;

  function loadDrugstoreQuestState() {
    try {
      const raw = localStorage.getItem(DRUGSTORE_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const clicked = Array.isArray(parsed.clickedPrompts) ? parsed.clickedPrompts : [];
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        return {
          clickedPrompts: clicked,
          completed: Boolean(parsed.completed),
          chosenRoute: parsed.chosenRoute || '',
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { clickedPrompts: [], completed: false, chosenRoute: '', unlockedEpisodes: [] };
  }

  let drugstoreQuestState = loadDrugstoreQuestState();

  function saveDrugstoreQuestState() {
    try {
      localStorage.setItem(DRUGSTORE_QUEST_STORAGE_KEY, JSON.stringify(drugstoreQuestState));
    } catch (e) {}
  }

  function isDrugstoreQuestTriggered() {
    return Array.isArray(drugstoreQuestState.clickedPrompts) && drugstoreQuestState.clickedPrompts.length >= DRUGSTORE_MIN_WARMUP;
  }

  function isDrugstoreQuestCompleted() {
    return Boolean(drugstoreQuestState.completed);
  }

  function recordDrugstoreDialogueClick(promptKey) {
    if (!promptKey || promptKey === DRUGSTORE_TARGET_PROMPT) return;
    if (!Array.isArray(drugstoreQuestState.clickedPrompts)) {
      drugstoreQuestState.clickedPrompts = [];
    }
    if (!drugstoreQuestState.clickedPrompts.includes(promptKey)) {
      drugstoreQuestState.clickedPrompts.push(promptKey);
      saveDrugstoreQuestState();
    }
  }



  const WORKSHOP_QUEST_STORAGE_KEY = 'misaki_workshop_quests_v1';
  const WORKSHOP_SHAPE_PROMPT = '手作整季節和菓子';
  const WORKSHOP_TEA_PROMPT = '手作茶席與手信抉擇';
  const WORKSHOP_MIN_WARMUP = 2;

  function loadWorkshopQuestState() {
    try {
      const raw = localStorage.getItem(WORKSHOP_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          clickedPrompts: Array.isArray(parsed.clickedPrompts) ? parsed.clickedPrompts : [],
          shapeCompleted: Boolean(parsed.shapeCompleted),
          shapeRoute: parsed.shapeRoute || '',
          teaCompleted: Boolean(parsed.teaCompleted),
          teaRoute: parsed.teaRoute || '',
          unlockedEpisodes: Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : []
        };
      }
    } catch (e) {}
    return {
      clickedPrompts: [],
      shapeCompleted: false,
      shapeRoute: '',
      teaCompleted: false,
      teaRoute: '',
      unlockedEpisodes: []
    };
  }

  let workshopQuestState = loadWorkshopQuestState();

  function saveWorkshopQuestState() {
    try {
      localStorage.setItem(WORKSHOP_QUEST_STORAGE_KEY, JSON.stringify(workshopQuestState));
    } catch (e) {}
  }

  function isWorkshopShapeTriggered() {
    return Array.isArray(workshopQuestState.clickedPrompts) && workshopQuestState.clickedPrompts.length >= WORKSHOP_MIN_WARMUP;
  }

  function isWorkshopShapeCompleted() {
    return Boolean(workshopQuestState.shapeCompleted);
  }

  function isWorkshopTeaTriggered() {
    return Boolean(workshopQuestState.shapeCompleted);
  }

  function isWorkshopTeaCompleted() {
    return Boolean(workshopQuestState.teaCompleted);
  }

  function recordWorkshopDialogueClick(promptKey) {
    if (!promptKey || promptKey === WORKSHOP_SHAPE_PROMPT || promptKey === WORKSHOP_TEA_PROMPT) return;
    if (!Array.isArray(workshopQuestState.clickedPrompts)) {
      workshopQuestState.clickedPrompts = [];
    }
    if (!workshopQuestState.clickedPrompts.includes(promptKey)) {
      workshopQuestState.clickedPrompts.push(promptKey);
      saveWorkshopQuestState();
    }
  }

  const KOBAN_QUEST_STORAGE_KEY = 'misaki_koban_phone_quest_v1';

  function loadKobanQuestState() {
    try {
      const raw = localStorage.getItem(KOBAN_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        return {
          completed: Boolean(parsed.completed),
          chosenRoute: parsed.chosenRoute || '',
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { completed: false, chosenRoute: '', unlockedEpisodes: [] };
  }

  let kobanQuestState = loadKobanQuestState();

  function saveKobanQuestState() {
    try {
      localStorage.setItem(KOBAN_QUEST_STORAGE_KEY, JSON.stringify(kobanQuestState));
    } catch (e) {}
  }

  function isKobanQuestCompleted() {
    return Boolean(kobanQuestState.completed);
  }

  function canTriggerKobanQuestOnIkebukuroEnter() {
    return isDaytimeHours() && isIkebukuroAquariumCompleted() && isDrugstoreQuestCompleted() && !isKobanQuestCompleted();
  }

  const IZAKAYA_QUEST_STORAGE_KEY = 'misaki_izakaya_sauce_quest_v1';

  function loadIzakayaQuestState() {
    try {
      const raw = localStorage.getItem(IZAKAYA_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        return {
          completed: Boolean(parsed.completed),
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { completed: false, unlockedEpisodes: [] };
  }

  let izakayaQuestState = loadIzakayaQuestState();

  function saveIzakayaQuestState() {
    try {
      localStorage.setItem(IZAKAYA_QUEST_STORAGE_KEY, JSON.stringify(izakayaQuestState));
    } catch (e) {}
  }

  function isIzakayaQuestCompleted() {
    return Boolean(izakayaQuestState.completed);
  }


  const CAFE_RAIN_QUEST_STORAGE_KEY = 'misaki_cafe_rain_quest_v1';

  function loadCafeRainQuestState() {
    try {
      const raw = localStorage.getItem(CAFE_RAIN_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : [];
        return {
          started: Boolean(parsed.started),
          completed: Boolean(parsed.completed),
          chosenRoute: parsed.chosenRoute || '',
          unlockedEpisodes: unlocked
        };
      }
    } catch (e) {}
    return { started: false, completed: false, chosenRoute: '', unlockedEpisodes: [] };
  }

  let cafeRainQuestState = loadCafeRainQuestState();

  function saveCafeRainQuestState() {
    try {
      localStorage.setItem(CAFE_RAIN_QUEST_STORAGE_KEY, JSON.stringify(cafeRainQuestState));
    } catch (e) {}
  }

  let cafeRainMorningAskedThisCycle = false;
  function isCafeRainQuestEligibleForMorningAsk() {
    return Boolean(izakayaQuestState && izakayaQuestState.completed) && !Boolean(cafeRainQuestState && cafeRainQuestState.completed);
  }

  const TWO_DAY_TRIP_QUEST_STORAGE_KEY = 'misaki_two_day_trip_quest_v1';
  const TWO_DAY_TRIP_LOCKED_SCENES = [13, 14, 15, 16];

  function loadTwoDayTripQuestState() {
    try {
      const raw = localStorage.getItem(TWO_DAY_TRIP_QUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          triggered: Boolean(parsed.triggered),
          completed: Boolean(parsed.completed),
          unlockedEpisodes: Array.isArray(parsed.unlockedEpisodes) ? parsed.unlockedEpisodes.slice() : []
        };
      }
    } catch (e) {}
    return { triggered: false, completed: false, unlockedEpisodes: [] };
  }

  let twoDayTripQuestState = loadTwoDayTripQuestState();

  function saveTwoDayTripQuestState() {
    try {
      localStorage.setItem(TWO_DAY_TRIP_QUEST_STORAGE_KEY, JSON.stringify(twoDayTripQuestState));
    } catch (e) {}
  }

  function isSceneUnlocked(sceneNum) {
    if (!TWO_DAY_TRIP_LOCKED_SCENES.includes(Number(sceneNum))) return true;
    return Boolean(twoDayTripQuestState && twoDayTripQuestState.completed);
  }

  function isAllFreeSceneChallengesPassed() {
    const keys = FREE_SCENES.map(s => s.key);
    if (keys.length < 8) return false;
    return keys.every(k => Boolean(freeSceneChallengeState[k] && freeSceneChallengeState[k].passed));
  }

  function canTriggerTwoDayTripQuest() {
    return Boolean(cafeRainQuestState && cafeRainQuestState.completed)
      && isAllFreeSceneChallengesPassed()
      && !Boolean(twoDayTripQuestState && twoDayTripQuestState.completed);
  }

  function maybeTriggerTwoDayTripInvitation() {
    if (!canTriggerTwoDayTripQuest()) return false;
    if (twoDayTripQuestState.triggered) return false;
    twoDayTripQuestState.triggered = true;
    saveTwoDayTripQuestState();
    presentVnTurn({
      emotion: 'expectant',
      cantonese_chat: '嘩，你連雨天任務同咁多間店舖單字挑戰都搞掂晒！我哋不如出發去「2 日遊」啦～完成後就會解鎖動物園、台場、淺草雷門同晴空塔自由進出！',
      japanese_demo: '二日間の旅に出かけようか！',
      romaji: 'Futsuka-kan no tabi ni dekakeyō ka!',
      kana_units: [['二日間', 'futsuka-kan'], ['の', 'no'], ['旅', 'tabi'], ['に', 'ni'], ['出', 'de'], ['か', 'ka'], ['け', 'ke'], ['よ', 'yo'], ['う', 'u'], ['か', 'ka'], ['！', '']],
      cantonese_meaning: '【同行口語】「一齊出發去兩日遊好唔好呀？」',
      cantonese_followup: '',
      storyChoices: [
        { label: '出發', value: 'two_day_trip_go' },
        { label: '遲啲先', value: 'two_day_trip_later' }
      ],
      _skipBacklog: true
    }, true, false);
    return true;
  }
  function buildCafeRainMorningAskTurn() {
    return {
      emotion: 'expectant',
      cantonese_chat: '木系咖啡店出咗個限定甜品呀，你想唔想試呀？',
      japanese_demo: 'カフェで限定デザートが出たよ、食べてみたい？',
      romaji: 'Kafe de gentei dezāto ga deta yo, tabete mitai?',
      kana_units: [
        ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
        ['限定', 'gentei'],
        ['デ', 'de'], ['ザー', 'zā'], ['ト', 'to'], ['が', 'ga'],
        ['出', 'de'], ['た', 'ta'], ['よ', 'yo'], ['、', ''],
        ['食', 'ta'], ['べ', 'be'], ['て', 'te'],
        ['み', 'mi'], ['た', 'ta'], ['い', 'i'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「木系咖啡店出咗限定甜品呀，你想唔想試下呀？」',
      cantonese_followup: '',
      storyChoices: [
        { label: '緊係好啦！', value: 'cafe_rain_yes' },
        { label: '今日唔得呀！要第二日先。', value: 'cafe_rain_later' }
      ],
      _skipBacklog: true
    };
  }

  function canTriggerIzakayaQuestOnEnter() {
    return isNightHours() && isKobanQuestCompleted() && !isIzakayaQuestCompleted();
  }


  const suddenStoryBackdrop = document.getElementById('suddenStoryBackdrop');
  const enterSuddenStoryBtn = document.getElementById('enterSuddenStoryBtn');
  let pendingSuddenEpKey = '';

  function openSuddenStoryPrompt(epKey) {
    stopAllAudio();
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
      isTyping = false;
    }
    if (!suddenStoryBackdrop) {
      startStoryEpisode(epKey, false);
      return;
    }
    pendingSuddenEpKey = epKey;
    if (bottomDock) bottomDock.style.setProperty('display', 'none', 'important');
    if (voiceConfirmBar) voiceConfirmBar.style.display = 'none';
    suddenStoryBackdrop.classList.add('open');
  }

  if (enterSuddenStoryBtn) {
    enterSuddenStoryBtn.addEventListener('click', () => {
      stopAllAudio();
      if (suddenStoryBackdrop) suddenStoryBackdrop.classList.remove('open');
      const targetKey = pendingSuddenEpKey || 'koban_a';
      pendingSuddenEpKey = '';
      startStoryEpisode(targetKey, false);
    });
  }

  const storyEpisodeBackdrop = document.getElementById('storyEpisodeBackdrop');
  const storyEpTitleTag = document.getElementById('storyEpTitleTag');
  const storyEpSubTag = document.getElementById('storyEpSubTag');
  const closeStoryEpBtn = document.getElementById('closeStoryEpBtn');
  const storyEpImgA = document.getElementById('storyEpImgA');
  const storyEpImgB = document.getElementById('storyEpImgB');
  const storyEpSpriteOverlay = document.getElementById('storyEpSpriteOverlay');
  const storyEpBodyScroll = document.getElementById('storyEpBodyScroll');
  const storyEpStepBadge = document.getElementById('storyEpStepBadge');
  const storyEpUserLine = document.getElementById('storyEpUserLine');
  const storyEpText = document.getElementById('storyEpText');
  const storyEpNarrator = document.getElementById('storyEpNarrator');
  const storyEpJpBox = document.getElementById('storyEpJpBox');
  const storyEpAlignedWrap = document.getElementById('storyEpAlignedWrap');
  const storyEpMeaning = document.getElementById('storyEpMeaning');
  const storyEpVoicePanel = document.getElementById('storyEpVoicePanel');
  const storyEpVoiceAttemptBadge = document.getElementById('storyEpVoiceAttemptBadge');
  const storyEpVoiceHeardText = document.getElementById('storyEpVoiceHeardText');
  const storyEpMicBtn = document.getElementById('storyEpMicBtn');
  const storyEpVoiceSendBtn = document.getElementById('storyEpVoiceSendBtn');
  const storyEpVoiceCancelBtn = document.getElementById('storyEpVoiceCancelBtn');
  const storyEpChoices = document.getElementById('storyEpChoices');
  const storyEpNextBtn = document.getElementById('storyEpNextBtn');
  const storyEpReplayNorm = document.getElementById('storyEpReplayNorm');
  const storyEpReplaySlow = document.getElementById('storyEpReplaySlow');
  const storyEpReplayUltra = document.getElementById('storyEpReplayUltra');

  let activeStoryImgEl = storyEpImgA;
  let currentStoryImgSrc = '';
  let storyImgFadeToken = 0;

  function crossfadeStoryEpisodeImage(targetSrc, instant = false) {
    if (!targetSrc || !storyEpImgA || !storyEpImgB) return;
    if (instant || !currentStoryImgSrc) {
      storyImgFadeToken++;
      currentStoryImgSrc = targetSrc;
      storyEpImgA.src = targetSrc;
      storyEpImgA.classList.add('active');
      storyEpImgB.classList.remove('active');
      activeStoryImgEl = storyEpImgA;
      return;
    }
    if (currentStoryImgSrc === targetSrc) return;

    const token = ++storyImgFadeToken;
    const incomingEl = activeStoryImgEl === storyEpImgA ? storyEpImgB : storyEpImgA;
    const outgoingEl = activeStoryImgEl;

    const runFade = () => {
      if (token !== storyImgFadeToken) return;
      currentStoryImgSrc = targetSrc;
      activeStoryImgEl = incomingEl;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (token !== storyImgFadeToken) return;
          incomingEl.classList.add('active');
          outgoingEl.classList.remove('active');
        });
      });
    };

    let triedPngFallback = false;
    let triedSceneFallback = false;
    incomingEl.onerror = () => {
      const cur = incomingEl.getAttribute('src') || '';
      incomingEl.onerror = null;
      if (!triedPngFallback && cur.includes('.jpg')) {
        triedPngFallback = true;
        crossfadeStoryEpisodeImage(cur.replace('.jpg', '.png'), false);
      } else if (!triedSceneFallback && !cur.includes('./bg_4.jpg')) {
        triedSceneFallback = true;
        crossfadeStoryEpisodeImage(`./bg_4.jpg?${ASSET_VER_QUERY}`, false);
      }
    };
    incomingEl.onload = () => {
      incomingEl.onload = null;
      incomingEl.onerror = null;
      runFade();
    };
    incomingEl.src = targetSrc;
    if (incomingEl.complete && incomingEl.naturalWidth > 0) {
      incomingEl.onload = null;
      incomingEl.onerror = null;
      runFade();
    }
  }

  const STORY_EPISODES = {
    nex: {
      key: 'nex',
      category: 'airport',
      shortName: "N'EX 成田特快",
      title: "🎬 劇情模式 · N'EX 成田特快",
      replayTitle: "N'EX 成田特快 · 晴空塔列車之旅",
      replayDesc: '乘搭成田特快前往市區，一邊欣賞沿途鐵道風景，一邊同 Misaki 遠眺東京晴空塔並學講「東京スカイツリー」。',
      thumb: `./story_nex_2.jpg?${ASSET_VER_QUERY}`,
      sub: '前往東京站轉乘至酒店',
      nextScene: 5,
      steps: [
        {
          img: `./story_nex_1.jpg?${ASSET_VER_QUERY}`,
          badge: '第 1 / 2 幕',
          text: "坐上寬敞舒適嘅 N'EX 成田特快，Misaki 一邊望住窗外飛馳而過嘅日本街景，一邊興奮咁同你講好多東京生活趣事！",
          jp: '車窓からの景色を見るのが大好きなんだ！',
          romaji: 'Shasō kara no keshiki o miru no ga daisuki nanda!',
          kana_units: [
            ['車窓', 'shasō'], ['か', 'ka'], ['ら', 'ra'], ['の', 'no'],
            ['景色', 'keshiki'], ['を', 'o'],
            ['見', 'mi'], ['る', 'ru'], ['の', 'no'], ['が', 'ga'],
            ['大好き', 'daisuki'], ['な', 'na'], ['ん', 'n'], ['だ', 'da'], ['！', '']
          ],
          meaning: '【同行口語】「我最鍾意望住車窗外面嘅風景㗎！」（車窓＝車窗）',
          btnLabel: '▶ 繼續望出窗外'
        },
        {
          img: `./story_nex_2.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 2 幕',
          text: '列車駛近市區時，Misaki 突然眼睛一亮指住窗外，好開心咁講：「呢座就係晴空塔，我期待同你一齊上去睇下東京嘅風景。」跟住佢仲即場教你「晴空塔」嘅日文：',
          jp: '東京スカイツリー',
          romaji: 'Tōkyō Sukaitsurī',
          kana_units: [
            ['東京', 'Tōkyō'],
            ['ス', 'su'], ['カ', 'ka'], ['イ', 'i'],
            ['ツ', 'tsu'], ['リー', 'rī']
          ],
          meaning: '【東京地標】「東京晴空塔（Tokyo Skytree）」（東京＝Tōkyō；スカイツリー＝Skytree）',
          btnLabel: '🏨 到達市區，前往酒店大堂前台 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    bus: {
      key: 'bus',
      category: 'airport',
      shortName: '利木津巴士',
      title: '🎬 劇情模式 · 利木津巴士',
      replayTitle: '利木津巴士 · 貼心蓋外套之旅',
      replayDesc: '乘搭利木津巴士前往市區途中，Misaki 少少暈車浪瞓著咗，你輕輕幫佢蓋上外套一路安穩到達酒店。',
      thumb: `./story_bus_2.jpg?${ASSET_VER_QUERY}`,
      sub: '前往東京市區酒店',
      nextScene: 5,
      steps: [
        {
          img: `./story_bus_1.jpg?${ASSET_VER_QUERY}`,
          badge: '第 1 / 2 幕',
          text: 'Misaki 上車坐低無耐，輕輕按住額頭表示感覺有啲唔舒服、少少暈車浪，靠喺椅背慢慢就訓著咗……',
          jp: 'ちょっと車酔いしたかも……少し寝るね。',
          romaji: 'Chotto kurumayoi shita kamo…… sukoshi neru ne.',
          kana_units: [
            ['ちょ', 'cho'], ['っと', 'tto'],
            ['車酔', 'kurumayo'], ['い', 'i'],
            ['し', 'shi'], ['た', 'ta'], ['か', 'ka'], ['も', 'mo'], ['……', ''],
            ['少', 'suko'], ['し', 'shi'],
            ['寝', 'ne'], ['る', 'ru'], ['ね', 'ne'], ['。', '']
          ],
          meaning: '【同行口語】「好似有少少暈車浪……我小睡一陣呀。」（車酔い＝暈車浪）',
          btnLabel: '🧥 輕輕幫佢蓋上外套 ▶'
        },
        {
          img: `./story_bus_2.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 2 幕',
          text: '你見車廂冷氣有啲凍，就輕輕咁幫佢蓋上外套。Misaki 蓋住外套安心咁一直熟睡到巴士埋站。',
          jp: '',
          btnLabel: '🏨 落車到達酒店大堂前台 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    aquarium_a: {
      key: 'aquarium_a',
      category: 'ikebukuro',
      shortName: '池袋水族館',
      title: '🎬 劇情模式 · 與 Misaki 去水族館',
      replayTitle: '池袋水族館 · 溫柔問路同行',
      replayDesc: '發現路痴 Misaki 喺池袋街頭蕩失路後，你主動用日文向路人問路化解佢嘅不安，一齊開開心心參觀水族館。',
      thumb: `./story_aquarium_2.jpg?${ASSET_VER_QUERY}`,
      sub: '東京街頭（池袋）',
      nextScene: 4,
      steps: [
        {
          id: 'aq_intro',
          img: `./story_aquarium_1.jpg?${ASSET_VER_QUERY}`,
          sprite: 'sad',
          badge: '第 1 / 3 幕',
          text: '池袋東口十字路口人來人往，高樓招牌林立。你留意到 Misaki 已經帶住你喺同一個街口轉咗兩個圈，佢停低腳步，眉頭微皺望住前方指示牌，雙手緊緊抓實手袋肩帶，眼神有啲閃躲咁望向你。\n\nMisaki 講：「唔好意思～應該差唔多到㗎啦……」',
          narrator: 'Misaki 原來係一個路痴，但因為應承咗由自己帶你去玩，所以一直唔敢講自己蕩失路。',
          choices: [
            { label: '想辦法化解 Misaki 的不安', targetEp: 'aquarium_a', targetStepIdx: 1 },
            { label: '拎部電話出嚟睇 GPS 地圖', targetEp: 'aquarium_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'aq_a_voice',
          img: `./story_aquarium_1.jpg?${ASSET_VER_QUERY}`,
          sprite: 'sad',
          badge: '第 2 / 3 幕 · 實戰練習',
          userLine: '你講：「頭先你教咗我少少問路嘅日文，不如等我試下練習下～」',
          text: '試下撳下方「🗣️ 講日文」向路人問去水族館嘅路（最多 3 次機會）：',
          jp: 'すみません、水族館への行き方を教えていただけますか？',
          romaji: 'Sumimasen, suizokukan e no ikikata o oshiete itadakemasu ka?',
          kana_units: [
            ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
            ['水族館', 'suizokukan'], ['へ', 'e'], ['の', 'no'],
            ['行', 'i'], ['き', 'ki'], ['方', 'kata'], ['を', 'o'],
            ['教', 'oshi'], ['え', 'e'], ['て', 'te'],
            ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「唔好意思，可唔可以話我知去水族館嘅方法？」（水族館＝suizokukan；行き方＝前往方法）',
          requireVoicePractice: true,
          maxAttempts: 3,
          successReply: '唔錯喎！講得幾好呀！',
          failReply: '唔緊要呀！遲啲等我再教你呀！',
          btnLabel: '🐠 問到路喇，一齊出發去水族館 ▶'
        },
        {
          id: 'aq_a_end',
          img: `./story_aquarium_2.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 水族館之旅',
          text: '穿過熱鬧嘅池袋街頭，你哋終於順利嚟到 Sunshine 水族館。幽藍柔和嘅燈光映照住成群輕盈漂浮嘅水母，彷彿置身海底夢境。頭先仲因為蕩失路而緊張到面紅耳熱嘅 Misaki，此刻雙眼閃閃發光，完全唔記得咗頭先嘅窘迫，轉過身露出燦爛笑容望住你。\n\nMisaki 講：「我真係好開心呀！多謝你！」',
          jp: '',
          btnLabel: '🏙️ 回到池袋場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    aquarium_b: {
      key: 'aquarium_b',
      category: 'ikebukuro',
      shortName: '池袋水族館',
      title: '🎬 劇情模式 · 與 Misaki 去水族館',
      replayTitle: '池袋水族館 · 電話導航同行',
      replayDesc: '直接拎部電話開 GPS 地圖帶路去水族館，Misaki 雖然順利到達但心裡有少少失落。',
      thumb: `./story_aquarium_3.jpg?${ASSET_VER_QUERY}`,
      sub: '東京街頭（池袋）',
      nextScene: 4,
      steps: [
        {
          id: 'aq_intro_b',
          img: `./story_aquarium_1.jpg?${ASSET_VER_QUERY}`,
          sprite: 'sad',
          badge: '第 1 / 3 幕',
          text: '池袋東口十字路口人來人往，高樓招牌林立。你留意到 Misaki 已經帶住你喺同一個街口轉咗兩個圈，佢停低腳步，眉頭微皺望住前方指示牌，雙手緊緊抓實手袋肩帶，眼神有啲閃躲咁望向你。\n\nMisaki 講：「唔好意思～應該差唔多到㗎啦……」',
          narrator: 'Misaki 原來係一個路痴，但因為應承咗由自己帶你去玩，所以一直唔敢講自己蕩失路。',
          choices: [
            { label: '想辦法化解 Misaki 的不安', targetEp: 'aquarium_a', targetStepIdx: 1 },
            { label: '拎部電話出嚟睇 GPS 地圖', targetEp: 'aquarium_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'aq_b_mid',
          img: `./story_aquarium_1.jpg?${ASSET_VER_QUERY}`,
          sprite: 'closed',
          badge: '第 2 / 3 幕',
          text: '你見佢企喺原地猶豫，就直接拎部電話打開地圖 App 定位，好快就搵到前往 Sunshine 水族館嘅正確方向。Misaki 望住螢幕上面清晰嘅藍色導航，輕輕吐咗一啖氣，勉強擠出一個禮貌又帶點拘謹嘅微笑，收起原本想開口問路嘅念頭。\n\nMisaki 微笑講：「果然都係用電話方便～」',
          jp: '',
          btnLabel: '🐠 跟住 GPS 行去水族館 ▶'
        },
        {
          id: 'aq_b_end',
          img: `./story_aquarium_3.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 水族館休息區',
          text: '跟住電話地圖嘅指示，你哋好快就抵達咗水族館。雖然順利入到場館，但因為無機會親口向路人問路，Misaki 坐喺休息區低頭望住手中嘅館內地圖單張，嘴角微微抿起，心入面仲有少少介意自己頭先帶錯路幫唔上忙。\n\nMisaki 輕輕講：「如果參觀完，我哋就返去池袋……」',
          jp: '',
          btnLabel: '🏙️ 回到池袋場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    drugstore_a: {
      key: 'drugstore_a',
      category: 'drugstore',
      shortName: '藥妝店掃貨',
      title: '🎬 劇情模式 · 與 Misaki 嘅藥妝店掃貨攻略',
      replayTitle: '藥妝店掃貨攻略 · 親自問店員庫存',
      replayDesc: '喺日文母語級嘅 Misaki 鼓勵下，你親自開口用日文向店員查詢展示空盒嘅保濕精華液庫存，大豐收拎住一袋二袋戰利品。',
      thumb: `./story_drugstore_a.jpg?${ASSET_VER_QUERY}`,
      sub: '藥妝店',
      nextScene: 8,
      steps: [
        {
          id: 'ds_intro',
          img: `./bg_8.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '藥妝店貨架琳瑯滿目，Misaki 熟練咁幫你揀好兩款日本女生最追捧嘅保濕精華液，但層架上只擺咗「展示空盒」。佢眨眨眼笑住將空盒遞俾你，鼓勵你親自開口用日文問店員拎真貨，自己就企喺隔離幫你打氣。\n\nMisaki 微笑講：「呢個係展示用嘅空盒嚟㗎。試下問店員有冇存貨啦！我喺隔離陪住你，唔使驚！」',
          narrator: 'Misaki 係日文母語級嘅美妝達人，今次特登將實戰開口問店員嘅機會讓俾你練習。',
          choices: [
            { label: '接受挑戰！親自向店員查詢庫存', targetEp: 'drugstore_a', targetStepIdx: 1 },
            { label: '怕醜退縮，請 Misaki 代勞問店員', targetEp: 'drugstore_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ds_a_voice',
          img: `./bg_8.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 2 / 3 幕 · 實戰練習',
          userLine: '你講：「好，等我試下用日文問店員呢款保濕精華液有冇貨！」',
          text: '試下撳下方「🎙️ 講日文」向店員查詢商品庫存（最多 3 次機會）：',
          jp: 'すみません、この商品の在庫はありますか？',
          romaji: 'Sumimasen, kono shōhin no zaiko wa arimasu ka?',
          kana_units: [
            ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
            ['こ', 'ko'], ['の', 'no'],
            ['商品', 'shōhin'], ['の', 'no'],
            ['在庫', 'zaiko'], ['は', 'wa'],
            ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「唔好意思，請問呢款商品仲有冇存貨呀？」（商品＝shōhin；在庫＝zaiko 庫存）',
          requireVoicePractice: true,
          voiceMatchType: 'drugstore',
          maxAttempts: 3,
          successReply: '好叻呀！發音好自然，店員完全聽得明！',
          failReply: '唔緊要！個關鍵字『在庫』已經講得好清楚，我幫你同店員確認好喇！',
          btnLabel: '🛍️ 順利拎到真貨，去結帳掃貨 ▶'
        },
        {
          id: 'ds_a_end',
          img: `./story_drugstore_a.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 戰利品大豐收',
          text: '店員聽完即刻去倉庫拎出最後兩盒真貨！辦理完免稅結帳後，Misaki 開心到雙眼發光，雙手拎住一袋二袋免稅戰利品，自豪咁讚你表現滿分，仲順手教你認清包裝上嘅「詰め替え用（補充裝）」字眼，以後掃貨絕對唔會買錯。\n\nMisaki：「大豐收呀！你頭先問得好自然，下次去邊間藥妝店都難唔倒你喇！」',
          jp: '',
          btnLabel: '回到藥妝店場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    drugstore_b: {
      key: 'drugstore_b',
      category: 'drugstore',
      shortName: '藥妝店掃貨',
      title: '🎬 劇情模式 · 與 Misaki 嘅藥妝店掃貨攻略',
      replayTitle: '藥妝店掃貨攻略 · Misaki 調皮代勞',
      replayDesc: '因為唔好意思喺人多嘅藥妝店開口，交由日文母語級嘅 Misaki 出馬三兩句搞掂店員，之後被佢掩嘴哈哈大笑笑你細膽。',
      thumb: `./story_drugstore_b.jpg?${ASSET_VER_QUERY}`,
      sub: '藥妝店',
      nextScene: 8,
      steps: [
        {
          id: 'ds_intro_b',
          img: `./bg_8.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '藥妝店貨架琳瑯滿目，Misaki 熟練咁幫你揀好兩款日本女生最追捧嘅保濕精華液，但層架上只擺咗「展示空盒」。佢眨眨眼笑住將空盒遞俾你，鼓勵你親自開口用日文問店員拎真貨，自己就企喺隔離幫你打氣。\n\nMisaki 微笑講：「呢個係展示用嘅空盒嚟㗎。試下問店員有冇存貨啦！我喺隔離陪住你，唔使驚！」',
          narrator: 'Misaki 係日文母語級嘅美妝達人，今次特登將實戰開口問店員嘅機會讓俾你練習。',
          choices: [
            { label: '接受挑戰！親自向店員查詢庫存', targetEp: 'drugstore_a', targetStepIdx: 1 },
            { label: '怕醜退縮，請 Misaki 代勞問店員', targetEp: 'drugstore_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ds_b_mid',
          img: `./bg_8.jpg?${ASSET_VER_QUERY}`,
          sprite: 'happy',
          badge: '第 2 / 3 幕',
          text: '你望住隔離忙緊補貨嘅店員有啲怕醜，細細聲請日文超勁嘅 Misaki 代勞。Misaki 爽快行前一步，用流利又自然嘅東京腔日文三兩句就同店員確認好倉底存貨同埋免稅櫃台位置，全程唔使三十秒就搞掂。\n\nMisaki 眨眨眼講：「交俾我啦，包喺我身上！」',
          jp: '',
          btnLabel: '🛍️ 拎齊貨品，睇下 Misaki 講咩 ▶'
        },
        {
          id: 'ds_b_end',
          img: `./story_drugstore_b.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 被笑細膽',
          text: '順利買到心水保濕精華液之後，Misaki 轉過頭望住你，忍唔住掩嘴哈哈大笑，眼神帶住幾分調皮笑你細膽：「哈哈！頭先仲見你咁淡定，點知喺藥妝店問句嘢都面紅耳熱咁細膽！好啦，今次我幫你搞掂，下次一定要輪到你親自開口講日文㗎！」',
          jp: '',
          btnLabel: '回到藥妝店場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    workshop_shape_a: {
      key: 'workshop_shape_a',
      category: 'workshop_shape',
      shortName: '季節和菓子·創意貓型',
      title: '🎬 劇情模式 · 同 Misaki 整季節和菓子',
      replayTitle: '手作工坊 · 創意小貓塑形與請教導師',
      replayDesc: '花瓣邊緣意外壓扁後，你同 Misaki 靈機一動改整小貓造型，並用日文向導師請教輕手按壓技巧，整出一對超吸睛和菓子。',
      thumb: `./story_workshop_cat.jpg?${ASSET_VER_QUERY}`,
      sub: '手作工坊',
      nextScene: 10,
      steps: [
        {
          id: 'ws_shape_intro',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '木桌上面擺好紅豆餡、白豆餡同天然色素麵團。Misaki 一臉認真幫你哋件和菓子設計花紋，點知搓到一半突然手滑壓扁咗花瓣邊緣，眉頭微皺望住件作品：\n\nMisaki 講：「死火……個花瓣扁咗少少，而家整成咩造型好呢？」',
          narrator: 'Misaki 係動畫插畫師，對色彩同造型好有要求，遇上小失誤時最鍾意臨場執生諗新點子。',
          choices: [
            { label: '發揮創意改整「小貓」造型，再向導師請教塑形日文', targetEp: 'workshop_shape_a', targetStepIdx: 1 },
            { label: '照原定花紋用工具補救，請導師睇下啱唔啱', targetEp: 'workshop_shape_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ws_shape_a_voice',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 2 / 3 幕 · 實戰練習',
          userLine: '你講：「不如順勢改整成得意小貓造型！等我用日文問下導師輕手按壓啱唔啱～」',
          text: '試下撳下方「🗣️ 講日文」向導師請教輕輕力按壓塑形（最多 3 次機會）：',
          jp: 'ここは優しく押さえたほうがいいですか？',
          romaji: 'Koko wa yasashiku osaeta hō ga ii desu ka?',
          kana_units: [
            ['こ', 'ko'], ['こ', 'ko'], ['は', 'wa'],
            ['優', 'yasa'], ['し', 'shi'], ['く', 'ku'],
            ['押', 'o'], ['さ', 'sa'], ['え', 'e'], ['た', 'ta'],
            ['ほ', 'hō'], ['う', 'u'], ['が', 'ga'],
            ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「請問呢個位係咪輕輕力按壓會好啲呀？」（優しく＝輕柔地；押さえたほうがいい＝按壓比較好）',
          requireVoicePractice: true,
          voiceMatchType: 'workshop_shape',
          maxAttempts: 3,
          successReply: '導師笑住點頭話輕輕力壓出貓耳輪廓就啱晒！Misaki 喺隔離拍手讚你發音好自然！',
          failReply: '唔緊要！導師已經明白你想問力度，即刻示範點樣用指腹輕手修出小貓耳仔！',
          btnLabel: '🐱 搞掂小貓造型，睇下成品 ▶'
        },
        {
          id: 'ws_shape_a_end',
          img: `./story_workshop_cat.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 創意和菓子完成',
          text: '經過一番細心塑形，一對圓碌碌、耳仔尖尖嘅小貓和菓子終於誕生！Misaki 雙眼發光咁舉起作品：\n\nMisaki 講：「嘩～改整做小貓反而仲得意呀！你頭先執生超快，呢對和菓子簡直係限定版藝術品！」',
          jp: '',
          btnLabel: '🍡 回到手作工坊場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    workshop_shape_b: {
      key: 'workshop_shape_b',
      category: 'workshop_shape',
      shortName: '季節和菓子·穩陣補救',
      title: '🎬 劇情模式 · 同 Misaki 整季節和菓子',
      replayTitle: '手作工坊 · 工具補救花紋',
      replayDesc: '花瓣壓扁後選擇照原定花紋用工具慢慢修整，成品工整穩陣，Misaki 笑住鼓勵下次可以大膽啲試新造型。',
      thumb: `./story_workshop_flower.jpg?${ASSET_VER_QUERY}`,
      sub: '手作工坊',
      nextScene: 10,
      steps: [
        {
          id: 'ws_shape_intro_b',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '木桌上面擺好紅豆餡、白豆餡同天然色素麵團。Misaki 一臉認真幫你哋件和菓子設計花紋，點知搓到一半突然手滑壓扁咗花瓣邊緣，眉頭微皺望住件作品：\n\nMisaki 講：「死火……個花瓣扁咗少少，而家整成咩造型好呢？」',
          narrator: 'Misaki 係動畫插畫師，對色彩同造型好有要求，遇上小失誤時最鍾意臨場執生諗新點子。',
          choices: [
            { label: '發揮創意改整「小貓」造型，再向導師請教塑形日文', targetEp: 'workshop_shape_a', targetStepIdx: 1 },
            { label: '照原定花紋用工具補救，請導師睇下啱唔啱', targetEp: 'workshop_shape_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ws_shape_b_mid',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'closed',
          badge: '第 2 / 3 幕 · 細心修補花紋',
          text: '你揀咗最穩陣嘅做法，拎起竹籤同木模慢慢將壓扁嘅花瓣邊緣推返勻稱，再請導師幫手確認線條。雖然花咗唔少心機，但花紋總算修得端正企理。\n\nMisaki 微笑講：「好穩陣呀，至少花紋仲認得出原本個款！」',
          jp: '',
          btnLabel: '🍡 睇下修補後嘅和菓子 ▶'
        },
        {
          id: 'ws_shape_b_end',
          img: `./story_workshop_flower.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 端正和菓子完成',
          text: '花紋修好之後，件和菓子睇起嚟斯文大方。Misaki 拎住件作品眨眨眼同你講：\n\nMisaki 講：「今次走穩陣都幾靚㗎！不過下次再遇到小突發，我哋可以大膽啲試新造型，一定更好玩！」',
          jp: '',
          btnLabel: '🍡 回到手作工坊場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    workshop_tea_a: {
      key: 'workshop_tea_a',
      category: 'workshop_tea',
      shortName: '茶席與手信·抹茶即場食',
      title: '🎬 劇情模式 · 抹茶茶席與外帶手信抉擇',
      replayTitle: '手作工坊 · 茶席配抹茶即場品嚐',
      replayDesc: '和菓子整好後，你同 Misaki 坐喺茶席配手打抹茶即場享用，並練習用日文問可唔可以一齊食同影相。',
      thumb: `./story_workshop_matcha.jpg?${ASSET_VER_QUERY}`,
      sub: '手作工坊 · 茶席區',
      nextScene: 10,
      steps: [
        {
          id: 'ws_tea_intro',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '和菓子終於整好喇！導師問你哋想即場坐喺茶席配手打抹茶食，定係打包做手信盒帶走。Misaki 望住件靚到唔捨得食嘅和菓子陷入兩難：\n\nMisaki 講：「好靚呀，真係唔捨得一啖食晒……你話我哋即場配抹茶食，定係打包帶走好呢？」',
          narrator: '和菓子配現打抹茶係最傳統嘅日式茶席體驗，亦可以揀外帶盒帶返酒店慢慢影相。',
          choices: [
            { label: '坐低配手打抹茶即場食，並練習問導師可唔可以一齊食', targetEp: 'workshop_tea_a', targetStepIdx: 1 },
            { label: '要求打包放入外帶盒帶返酒店慢慢影相', targetEp: 'workshop_tea_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ws_tea_a_voice',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 2 / 3 幕 · 茶席日文練習',
          userLine: '你講：「不如坐喺茶席配抹茶即場食！等我用日文問下導師可唔可以喺度食先～」',
          text: '試下撳下方「🗣️ 講日文」向導師確認可唔可以配抹茶即場食（最多 3 次機會）：',
          jp: '抹茶と一緒にここで食べてもいいですか？',
          romaji: 'Matcha to issho ni koko de tabete mo ii desu ka?',
          kana_units: [
            ['抹茶', 'matcha'], ['と', 'to'], ['一緒', 'issho'], ['に', 'ni'],
            ['こ', 'ko'], ['こ', 'ko'], ['で', 'de'],
            ['食', 'ta'], ['べ', 'be'], ['て', 'te'], ['も', 'mo'],
            ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「請問可唔可以配埋抹茶喺呢度即場食呀？」（抹茶＝抹茶；一緒に＝一齊）',
          requireVoicePractice: true,
          voiceMatchType: 'workshop_tea',
          maxAttempts: 3,
          successReply: '導師笑住歡迎你哋坐低嘆茶！抹茶香氣同甜味啱啱好，Misaki 已經準備好影相打卡。',
          failReply: '導師聽得明你哋想喺茶席即場食，已經幫你哋準備好茶碗同茶點！',
          btnLabel: '🍵 坐低嘆抹茶，睇下 Misaki 講咩 ▶'
        },
        {
          id: 'ws_tea_a_end',
          img: `./story_workshop_matcha.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 茶席悠閒時光',
          text: '茶碗入面嘅抹茶泛住翠綠泡沫，配埋清甜和菓子，成個下晝都好寫意。Misaki 細細啖食完之後滿足咁笑：\n\nMisaki 講：「微苦嘅抹茶配埋和菓子真係絕配！喺茶席坐陣抖下，成個人都叉滿電喇～」',
          jp: '',
          btnLabel: '🍡 回到手作工坊場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    workshop_tea_b: {
      key: 'workshop_tea_b',
      category: 'workshop_tea',
      shortName: '茶席與手信·外帶盒帶走',
      title: '🎬 劇情模式 · 抹茶茶席與外帶手信抉擇',
      replayTitle: '手作工坊 · 打包外帶盒帶走',
      replayDesc: '決定將親手整嘅和菓子放入外帶盒帶走，練習問外帶盒講法並留住完整造型。',
      thumb: `./story_workshop_takeout.jpg?${ASSET_VER_QUERY}`,
      sub: '手作工坊 · 外帶打包',
      nextScene: 10,
      steps: [
        {
          id: 'ws_tea_intro_b',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'expectant',
          badge: '第 1 / 3 幕',
          text: '和菓子終於整好喇！導師問你哋想即場坐喺茶席配手打抹茶食，定係打包做手信盒帶走。Misaki 望住件靚到唔捨得食嘅和菓子陷入兩難：\n\nMisaki 講：「好靚呀，真係唔捨得一啖食晒……你話我哋即場配抹茶食，定係打包帶走好呢？」',
          narrator: '和菓子配現打抹茶係最傳統嘅日式茶席體驗，亦可以揀外帶盒帶返酒店慢慢影相。',
          choices: [
            { label: '坐低配手打抹茶即場食，並練習問導師可唔可以一齊食', targetEp: 'workshop_tea_a', targetStepIdx: 1 },
            { label: '要求打包放入外帶盒帶返酒店慢慢影相', targetEp: 'workshop_tea_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'ws_tea_b_mid',
          img: `./bg_10.jpg?${ASSET_VER_QUERY}`,
          sprite: 'closed',
          badge: '第 2 / 3 幕 · 放入外帶手信盒',
          text: '你揀咗幫和菓子放入外帶盒帶走，方便返酒店慢慢影相留念。導師細心幫你哋將和菓子排好入盒，仲提醒要留意保存時間。\n\nMisaki 微笑講：「入咗盒之後好似精品禮盒咁靚喎！」',
          jp: '',
          btnLabel: '🎁 拎住和菓子禮盒，睇下 Misaki 講咩 ▶'
        },
        {
          id: 'ws_tea_b_end',
          img: `./story_workshop_takeout.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 3 幕 · 帶住手信出發',
          text: '雙手拎住裝好和菓子嘅小禮盒，你哋準備離開手作工坊。Misaki 開心咁同你講：\n\nMisaki 講：「拎住自己親手整嘅和菓子返去，今次手作體驗真係好有紀念價值！我哋去下一個行程啦～」',
          jp: '',
          btnLabel: '🍡 回到手作工坊場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },

    koban_a: {
      key: 'koban_a',
      category: 'koban',
      shortName: '交番尋回手機',
      title: '🎬 劇情模式 · Misaki 嘅畫稿危機與失蹤手機',
      replayTitle: '池袋交番報失 · 尋回舊手機感動重逢',
      replayDesc: 'Misaki 趕畫稿 Deadline 匆忙道別並唔見咗部電話，你獨自走入街頭警崗（交番）用日文成功報失尋回舊電話，晚上 8 點半喺池袋駅東口感動重逢。',
      thumb: `./story_koban_a.jpg?${ASSET_VER_QUERY}`,
      sub: '池袋 → 街頭警崗(交番)',
      nextScene: 4,
      steps: [
        {
          id: 'kb_intro',
          img: `./bg_4.jpg?${ASSET_VER_QUERY}`,
          sprite: 'surprised',
          badge: '第 1 / 4 幕',
          text: '又再嚟到熱鬧嘅池袋街頭，企喺隔離嘅 Misaki 突然拍一拍額頭，臉色一變：「死火！我啱啱醒起今日有份動畫插畫稿要交（Deadline），但仲差少少未畫完！」佢急急腳打開手袋想拎部電話打電話同編輯商量延期，點知翻遍成個袋同外套口袋都搵唔到部電話。Misaki 急到額頭冒汗，望住手錶再匆匆忙忙咁同你道別。\n\nMisaki 講：「對唔住呀！我一定要即刻趕返中目黑屋企開 iPad 趕稿先得，部電話遲啲先算，我走先喇，今晚 8 點喺池袋駅東口等，拜拜！」',
          narrator: '望住 Misaki 急匆匆跑向池袋站嘅背影，你知道佢部電話應該係啱啱喺池袋附近唔小心唔見咗。決定點樣幫佢？',
          choices: [
            { label: '幫 Misaki 去交番問！', targetEp: 'koban_a', targetStepIdx: 1 },
            { label: '去買一部新電話', targetEp: 'koban_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'kb_a_voice',
          img: `./bg_11.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 4 幕 · 單槍匹馬入交番',
          userLine: '心聲：「無咗 Misaki 喺身邊做翻譯，今次要靠我自己用日文同警察溝通！」',
          text: '你第一時間衝去附近嘅街頭警崗（交番）碰下運氣！值班嘅日本警察叔叔親切咁行過嚟點頭致意，試下撳下方「🗣️ 講日文」向警察報失（最多 3 次機會）：',
          jp: 'すみません、友達がスマホをなくしました。',
          romaji: 'Sumimasen, tomodachi ga sumaho o nakushimashita.',
          kana_units: [
            ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
            ['友達', 'tomodachi'], ['が', 'ga'],
            ['ス', 'su'], ['マ', 'ma'], ['ホ', 'ho'], ['を', 'o'],
            ['な', 'na'], ['く', 'ku'], ['し', 'shi'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
          ],
          meaning: '【對外丁寧語】「唔好意思，我朋友唔見咗部智能手機。」（友達＝朋友；スマホ＝智能手機；なくしました＝唔見咗）',
          requireVoicePractice: true,
          voiceMatchType: 'koban',
          maxAttempts: 3,
          successReply: '警察聽完即刻點頭明白，打開失物登記櫃幫你核對白色外殼電話嘅特徵！',
          failReply: '雖然講得有啲結巴，但關鍵字『スマホ（電話）』同『なくしました』警察依然聽得明，好細心咁幫你翻查失物！',
          btnLabel: '🌃 順利拎返部電話，前往晚上池袋駅東口 ▶'
        },
        {
          id: 'kb_a_wait',
          img: `./bg_4_night.jpg?${ASSET_VER_QUERY}`,
          sprite: 'sad',
          badge: '第 3 / 4 幕 · 晚上 8 點半池袋駅東口',
          text: '時間已經差唔多去到 8 點半……你一直都喺度等。\n\nMisaki 講：「Sorry～唔好意思呀！我遲咗，因為無電話所以打唔到俾你……好彩你仲有等我……」',
          jp: '',
          btnLabel: '📱 遞出幫佢搵返嘅白色外殼舊電話 ▶'
        },
        {
          id: 'kb_a_end',
          img: `./story_koban_a.jpg?${ASSET_VER_QUERY}`,
          badge: '第 4 / 4 幕 · 失而復得嘅感動',
          userLine: '你講：「同警察核對完資料後，好快就喺熱心路人交嚟嘅失物入面搵返你部白色外殼電話！」',
          text: '晚上 8 點燈火通明嘅池袋駅東口站前廣場，趕完畫稿嘅 Misaki 氣喘喘咁趕到嚟，你雙手遞出你幫佢搵返嘅白色外殼舊電話，佢即時露出超感動又開心到想喊嘅表情。\n\nMisaki 講：「真係搵得返呀？！好開心呀～！你一個人居然識去交番用日文幫我問返部電話？真係好勁呀！嚟緊我要請你食大餐。」',
          jp: '',
          btnLabel: '🏙️ 回到池袋場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },
    koban_b: {
      key: 'koban_b',
      category: 'koban',
      shortName: '購買新手機',
      title: '🎬 劇情模式 · Misaki 嘅畫稿危機與失蹤手機',
      replayTitle: '池袋電器舖 · 買新電話驚喜解圍',
      replayDesc: '擔心趕 Deadline 嘅 Misaki 聯絡唔方便，你直接衝去池袋電器舖買咗部全新電話，晚上 8 點半喺池袋駅東口送俾佢，Misaki 強顏大笑隱藏住想搵返舊電話嘅失落。',
      thumb: `./story_koban_b.jpg?${ASSET_VER_QUERY}`,
      sub: '池袋 → 電器舖 → 夜晚池袋東口',
      nextScene: 4,
      steps: [
        {
          id: 'kb_intro_b',
          img: `./bg_4.jpg?${ASSET_VER_QUERY}`,
          sprite: 'surprised',
          badge: '第 1 / 4 幕',
          text: '又再嚟到熱鬧嘅池袋街頭，企喺隔離嘅 Misaki 突然拍一拍額頭，臉色一變：「死火！我啱啱醒起今日有份動畫插畫稿要交（Deadline），但仲差少少未畫完！」佢急急腳打開手袋想拎部電話打電話同編輯商量延期，點知翻遍成個袋同外套口袋都搵唔到部電話。Misaki 急到額頭冒汗，望住手錶再匆匆忙忙咁同你道別。\n\nMisaki 講：「對唔住呀！我一定要即刻趕返中目黑屋企開 iPad 趕稿先得，部電話遲啲先算，我走先喇，今晚 8 點喺池袋駅東口等，拜拜！」',
          narrator: '望住 Misaki 急匆匆跑向池袋站嘅背影，你知道佢部電話應該係啱啱喺池袋附近唔小心唔見咗。決定點樣幫佢？',
          choices: [
            { label: '幫 Misaki 去交番問！', targetEp: 'koban_a', targetStepIdx: 1 },
            { label: '去買一部新電話', targetEp: 'koban_b', targetStepIdx: 1 }
          ]
        },
        {
          id: 'kb_b_shop',
          img: `./bg_4.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 4 幕 · 池袋電器舖買新機',
          userLine: '心聲：「Misaki 趕 Deadline 一定無時間慢慢等報失，不如直接買部新電話俾佢頂住先！」',
          text: '你即刻衝去池袋東口嘅大型電器舖（家電量販店），揀咗一部同佢原本同款嘅全新無鎖版電話：',
          jp: 'SIMフリーのスマホはありますか？',
          romaji: 'Shimu furī no sumaho wa arimasu ka?',
          kana_units: [
            ['SIM', 'shimu'], ['フ', 'fu'], ['リー', 'rī'], ['の', 'no'],
            ['ス', 'su'], ['マ', 'ma'], ['ホ', 'ho'], ['は', 'wa'],
            ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「請問有冇無網絡鎖版（SIM-Free）嘅智能手機呀？」（SIMフリー＝無鎖版手機）',
          btnLabel: '🌃 拎住全新電話盒，前往晚上池袋駅東口 ▶'
        },
        {
          id: 'kb_b_wait',
          img: `./bg_4_night.jpg?${ASSET_VER_QUERY}`,
          sprite: 'sad',
          badge: '第 3 / 4 幕 · 晚上 8 點半池袋駅東口',
          text: '時間已經差唔多去到 8 點半……你一直都喺度等。\n\nMisaki 講：「Sorry～唔好意思呀！我遲咗，因為無電話所以打唔到俾你……好彩你仲有等我……」',
          jp: '',
          btnLabel: '🎁 遞出剛買好嘅全新電話盒 ▶'
        },
        {
          id: 'kb_b_end',
          img: `./story_koban_b.jpg?${ASSET_VER_QUERY}`,
          badge: '第 4 / 4 幕 · 強顏大笑嘅心意',
          userLine: '你講：「怕你趕稿無電話唔方便，我頭先去電器舖幫你買咗部同款新電話！」',
          text: '晚上 8 點燈火通明嘅池袋駅東口站前廣場，你雙手遞出全新電話盒。Misaki 雙手捧住新電話盒，先係瞪大雙眼露出驚訝表情，隨後即刻爆出一陣爽朗大笑：「吓？！你竟然特登去買咗部新電話俾我？！哈哈……你真係太誇張啦！雖然好破費，但你咁緊張我真係好感動呀……嚟緊我一定要請你食大餐多謝你！」不過你隱約留意到，佢笑起上嚟眼角仲帶住一絲未散去嘅失落……',
          jp: '',
          btnLabel: '🏙️ 回到池袋場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },

    cafe_rain_a: {
      key: 'cafe_rain_a',
      category: 'cafe_rain',
      shortName: '木系咖啡店·雨中漫步',
      title: '🎬 劇情模式 · 限定甜品之約',
      replayTitle: '木系咖啡店 · 有限定甜品與雨中奔跑',
      replayDesc: '提早排隊成功盲聽留到限定甜品，Misaki 開心得滯撞到服務員淋咖啡。你陪佢返屋企中途落大雨，翌日再去藥妝店買藥。',
      thumb: `./assets/quests/cafe_rain_quest_v1/cg_03_rain_run_smile.jpg?${ASSET_VER_QUERY}`,
      sub: '木系咖啡店',
      nextScene: 5,
      steps: [
        {
          id: 'cr_queue',
          img: `./assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?${ASSET_VER_QUERY}`,
          badge: '第 1 / 4 幕（排隊）',
          text: '朝早十一點，你嚟到木系咖啡店附近。點知今日限定甜品太受歡迎，條隊由店內一路排到出街角！',
          jp: 'すごい行列だね！でも一緒に待とうよ。',
          romaji: 'Sugoi gyōretsu da ne! Demo issho ni matō yo.',
          kana_units: [
            ['す', 'su'], ['ご', 'go'], ['い', 'i'],
            ['行列', 'gyōretsu'], ['だ', 'da'], ['ね', 'ne'], ['！', ''],
            ['で', 'de'], ['も', 'mo'],
            ['一緒', 'issho'], ['に', 'ni'],
            ['待', 'ma'], ['と', 'to'], ['う', 'u'], ['よ', 'yo'], ['。', '']
          ],
          meaning: '【同行口語】「條隊排到好犀利呀！不過我哋一齊等啦。」（行列＝排隊人龍）',
          btnLabel: '☕ 大鑊……要快啲排隊先！ ▶'
        },
        {
          id: 'cr_blind_listen',
          img: `./assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?${ASSET_VER_QUERY}`,
          customSpriteClosed: `./assets/quests/cafe_rain_quest_v1/staff_closed.jpg?${ASSET_VER_QUERY}`,
          customSpriteOpen: `./assets/quests/cafe_rain_quest_v1/staff_open.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 4 幕（盲聽挑戰）',
          text: '突然間服務員行埋嚟望住你，微笑住用日文問咗你一句……',
          jp: '何名様ですか？限定デザートはご希望ですか？',
          romaji: 'Nanmei-sama desu ka? Gentei dezāto wa go-kibō desu ka?',
          kana_units: [
            ['何名様', 'nanmei-sama'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
            ['限定', 'gentei'],
            ['デ', 'de'], ['ザー', 'zā'], ['ト', 'to'], ['は', 'wa'],
            ['ご', 'go'], ['希望', 'kibō'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '',
          blindHideMeaning: true,
          blindListen: true,
          requireVoicePractice: true,
          voicePitch: 2.2,
          voiceMatchType: 'cafe_rain_blind',
          maxAttempts: 3,
          failNodeBtnLabel: '😅 服務員聽唔明，我好尷尬咁點點頭 ▶',
          replayBtnLabel: '好！等 Misaki 過嚟 ▶',
          choices: [
            { label: '即時回答', action: 'cafe_rain_voice', targetEp: 'cafe_rain_a', targetStepIdx: 2 },
            { label: '即時用手機翻譯……', targetEp: 'cafe_rain_b', targetStepIdx: 2 }
          ]
        },
        {
          id: 'cr_1a_spill',
          img: `./assets/quests/cafe_rain_quest_v1/cg_01_coffee_spill_hit.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 4 幕',
          text: '好彩成功留到最後兩份限定甜品！Misaki 到場聽到開心到跳起，點知開心得滯舉起隻手唔小心撞到路過嘅服務員，成杯咖啡「嘩」一聲淋咗落個身度！',
          jp: 'きゃっ！ごめんなさい、大丈夫ですか？',
          romaji: 'Kya! Gomen nasai, daijōbu desu ka?',
          kana_units: [
            ['きゃっ', 'kya'], ['！', ''],
            ['ご', 'go'], ['め', 'me'], ['ん', 'n'], ['な', 'na'], ['さ', 'sa'], ['い', 'i'], ['、', ''],
            ['大丈夫', 'daijōbu'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【對外丁寧語】「哎呀！唔好意思，你冇事嘛？」',
          btnLabel: '陪 Misaki 返屋企換衫 ▶'
        },
        {
          id: 'cr_1a_rain',
          img: `./assets/quests/cafe_rain_quest_v1/cg_03_rain_run_smile.jpg?${ASSET_VER_QUERY}`,
          badge: '第 4 / 4 幕',
          text: 'Misaki 要返屋企換衫，你主動陪佢一齊返去。點知中途突然落起傾盆大雨，兩個人都冇帶遮，Misaki 索性笑住帶你喺雨中一齊跑，最後成功送佢返到屋企！',
          jp: '雨に濡れちゃったけど、すごく楽しいね！',
          romaji: 'Ame ni nurechatta kedo, sugoku tanoshii ne!',
          kana_units: [
            ['雨', 'ame'], ['に', 'ni'],
            ['濡', 'nu'], ['れ', 're'], ['ちゃ', 'cha'], ['った', 'tta'], ['け', 'ke'], ['ど', 'do'], ['、', ''],
            ['す', 'su'], ['ご', 'go'], ['く', 'ku'],
            ['楽', 'tano'], ['し', 'shi'], ['い', 'i'], ['ね', 'ne'], ['！', '']
          ],
          meaning: '【同行口語】「雖然畀雨淋濕晒，但真係好開心呀！」',
          replayEndLabel: '轉眼到咗第二日……',
          choices: [
            { label: '轉眼到咗第二日……', targetEp: 'cafe_rain_ch2', targetStepIdx: 0 }
          ]
        }
      ]
    },
    cafe_rain_b: {
      key: 'cafe_rain_b',
      category: 'cafe_rain',
      shortName: '木系咖啡店·雨中背影',
      title: '🎬 劇情模式 · 限定甜品之約',
      replayTitle: '木系咖啡店 · 錯過限定甜品與雨中背影',
      replayDesc: '盲聽失敗用手機翻譯時，限定甜品已售罄。Misaki 失晒魂撞到服務員淋咖啡，獨自跑入大雨中離去。',
      thumb: `./assets/quests/cafe_rain_quest_v1/cg_04_rain_run_back.jpg?${ASSET_VER_QUERY}`,
      sub: '木系咖啡店',
      nextScene: 5,
      steps: [
        {
          id: 'cr_b_queue',
          img: `./assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?${ASSET_VER_QUERY}`,
          badge: '第 1 / 5 幕（排隊）',
          text: '朝早十一點，你嚟到木系咖啡店附近。點知今日限定甜品太受歡迎，條隊由店內一路排到出街角！',
          jp: 'すごい行列だね！でも一緒に待とうよ。',
          romaji: 'Sugoi gyōretsu da ne! Demo issho ni matō yo.',
          kana_units: [
            ['す', 'su'], ['ご', 'go'], ['い', 'i'],
            ['行列', 'gyōretsu'], ['だ', 'da'], ['ね', 'ne'], ['！', ''],
            ['で', 'de'], ['も', 'mo'],
            ['一緒', 'issho'], ['に', 'ni'],
            ['待', 'ma'], ['と', 'to'], ['う', 'u'], ['よ', 'yo'], ['。', '']
          ],
          meaning: '【同行口語】「條隊排到好犀利呀！不過我哋一齊等啦。」',
          btnLabel: '☕ 大鑊……要快啲排隊先！ ▶'
        },
        {
          id: 'cr_b_blind',
          img: `./assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?${ASSET_VER_QUERY}`,
          customSpriteClosed: `./assets/quests/cafe_rain_quest_v1/staff_closed.jpg?${ASSET_VER_QUERY}`,
          customSpriteOpen: `./assets/quests/cafe_rain_quest_v1/staff_open.jpg?${ASSET_VER_QUERY}`,
          badge: '第 2 / 5 幕（盲聽挑戰）',
          text: '突然間服務員行埋嚟問你：「何名様ですか？限定デザートはご希望ですか？」',
          jp: '何名様ですか？限定デザートはご希望ですか？',
          romaji: 'Nanmei-sama desu ka? Gentei dezāto wa go-kibō desu ka?',
          kana_units: [
            ['何名様', 'nanmei-sama'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
            ['限定', 'gentei'],
            ['デ', 'de'], ['ザー', 'zā'], ['ト', 'to'], ['は', 'wa'],
            ['ご', 'go'], ['希望', 'kibō'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          voicePitch: 2.2,
          meaning: '【對外丁寧語】「請問幾多位？係咪想點限定甜品呀？」',
          btnLabel: '📱 聽唔明，開手機翻譯…… ▶'
        },
        {
          id: 'cr_1b_soldout',
          img: `./assets/quests/cafe_rain_quest_v1/story_cafe_queue.jpg?${ASSET_VER_QUERY}`,
          customSpriteClosed: `./assets/quests/cafe_rain_quest_v1/staff_closed.jpg?${ASSET_VER_QUERY}`,
          customSpriteOpen: `./assets/quests/cafe_rain_quest_v1/staff_open.jpg?${ASSET_VER_QUERY}`,
          badge: '第 3 / 5 幕',
          text: '你一時聽唔明，服務員先走去問其他排隊嘅人，之後再返轉頭問你。你即刻拎出手機翻譯（載入中……），點知譯完之後服務員遺憾咁回覆：「限定甜品剛剛已經售罄喇！」',
          jp: '申し訳ございません、限定デザートは売り切れました。',
          romaji: 'Mōshiwake gozaimasen, gentei dezāto wa urikiremashita.',
          kana_units: [
            ['申し訳', 'mōshiwake'], ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
            ['限定', 'gentei'],
            ['デ', 'de'], ['ザー', 'zā'], ['ト', 'to'], ['は', 'wa'],
            ['売', 'u'], ['り', 'ri'], ['切', 'ki'], ['れ', 're'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
          ],
          voicePitch: 2.2,
          meaning: '【對外丁寧語】「非常抱歉，限定甜品已經賣晒喇。」（売り切れ＝售罄）',
          btnLabel: '😔 等 Misaki 嚟到…… ▶'
        },
        {
          id: 'cr_1b_spill',
          img: `./assets/quests/cafe_rain_quest_v1/cg_02_coffee_spill_sad.jpg?${ASSET_VER_QUERY}`,
          badge: '第 4 / 5 幕',
          text: 'Misaki 嚟到聽到冇限定甜品食，成個人好失落。失晒魂行過時唔小心撞到服務員，成杯咖啡淋咗落個身度！',
          jp: '大丈夫……今日はもう帰るね。',
          romaji: 'Daijōbu…… kyō wa mō kaeru ne.',
          kana_units: [
            ['大丈夫', 'daijōbu'], ['……', ''],
            ['今日', 'kyō'], ['は', 'wa'],
            ['も', 'mo'], ['う', 'u'],
            ['帰', 'kae'], ['る', 'ru'], ['ね', 'ne'], ['。', '']
          ],
          meaning: '【同行口語】「冇事……今日我先返去喇。」',
          btnLabel: 'Misaki 跑出咖啡店…… ▶'
        },
        {
          id: 'cr_1b_rain',
          img: `./assets/quests/cafe_rain_quest_v1/cg_04_rain_run_back.jpg?${ASSET_VER_QUERY}`,
          badge: '第 5 / 5 幕',
          text: 'Misaki 要返屋企換衫，自己一個跑走咗。原來出面落緊傾盆大雨，最後你淨係望住佢喺雨中跑返屋企嘅背影，自己留咗喺咖啡店……',
          jp: '待って、一人で帰らないで！',
          romaji: 'Matte, hitori de kaeranaide!',
          kana_units: [
            ['待', 'ma'], ['って', 'tte'], ['、', ''],
            ['一人', 'hitori'], ['で', 'de'],
            ['帰', 'kae'], ['ら', 'ra'], ['な', 'na'], ['い', 'i'], ['で', 'de'], ['！', '']
          ],
          meaning: '【同行口語】「等等呀，唔好自己一個人返去啦！」',
          replayEndLabel: '轉眼到咗第二日……',
          choices: [
            { label: '轉眼到咗第二日……', targetEp: 'cafe_rain_ch2', targetStepIdx: 0 }
          ]
        }
      ]
    },
    cafe_rain_ch2: {
      key: 'cafe_rain_ch2',
      category: 'cafe_rain',
      shortName: '第 2 章·藥妝店買藥與探病',
      title: '🎬 劇情模式 · 翌日買藥與探病',
      replayTitle: '翌日藥妝店買藥 · 探病餵藥 / 203 室摸門釘',
      replayDesc: '第二日 Misaki 淋雨病咗，你去超多人嘅藥妝店買指定感冒藥：選擇直接開口問抑或用手機搵圖。',
      thumb: `./assets/quests/cafe_rain_quest_v1/cg_05_sickbed_medicine.jpg?${ASSET_VER_QUERY}`,
      sub: '翌日 · 藥妝店',
      nextScene: 5,
      steps: [
        {
          id: 'cr_ch2_drugstore',
          img: `./bg_8.jpg?${ASSET_VER_QUERY}`,
          badge: '第 1 / 2 幕（藥妝店買藥）',
          text: '轉眼到咗第二日，Misaki 一直冇搵你。你打電話畀佢，原來佢因為琴日淋雨病咗，想你幫手去買佢指定食開嗰隻藥。你嚟到藥妝店，點知入面超多人！',
          narrator: '時間緊迫！你決定點樣搵嗰隻藥？',
          choices: [
            { label: '直接開口用日文問店員', targetEp: 'cafe_rain_ch2', targetStepIdx: 1 },
            { label: '用手機慢慢搵嗰隻藥嘅圖片', targetEp: 'cafe_rain_ch2', targetStepIdx: 2 }
          ]
        },
        {
          id: 'cr_ch2_2a_care',
          img: `./assets/quests/cafe_rain_quest_v1/cg_05_sickbed_medicine.jpg?${ASSET_VER_QUERY}`,
          badge: '結局（照顧食藥）',
          text: '你直接開口用日文問店員，好快就買到 Misaki 指定要嘅藥！之後你趕去佢屋企，細心照顧病咗嘅 Misaki 食藥。',
          jp: 'お薬、ちゃんと飲んで早く良くなってね。',
          romaji: 'Okusuri, chanto nonde hayaku yoku natte ne.',
          kana_units: [
            ['お', 'o'], ['薬', 'kusuri'], ['、', ''],
            ['ちゃ', 'cha'], ['ん', 'n'], ['と', 'to'],
            ['飲', 'no'], ['ん', 'n'], ['で', 'de'],
            ['早', 'haya'], ['く', 'ku'],
            ['良', 'yo'], ['く', 'ku'], ['な', 'na'], ['って', 'tte'], ['ね', 'ne'], ['。', '']
          ],
          meaning: '【同行口語】「乖乖食藥，快啲好返呀。」',
          btnLabel: '完結',
          replayEndLabel: '✅ 完成劇情回顧'
        },
        {
          id: 'cr_ch2_2b_door',
          img: `./assets/quests/cafe_rain_quest_v1/cg_06_door_203_pov.jpg?${ASSET_VER_QUERY}`,
          badge: '結局（203 室無人）',
          text: '你想用手機搵嗰隻藥嘅圖片，點知訊號唔好兼人又多，搵咗好耐先買到。去到 Misaki 屋企（203 室）按鐘時已經冇人應門，你唯有望住大門放低啲藥……',
          jp: 'お薬、ドアの前に置いておくね。お大事に。',
          romaji: 'Okusuri, doa no mae ni oite oku ne. Odaiji ni.',
          kana_units: [
            ['お', 'o'], ['薬', 'kusuri'], ['、', ''],
            ['ド', 'doa'], ['ア', ''], ['の', 'no'],
            ['前', 'mae'], ['に', 'ni'],
            ['置', 'o'], ['い', 'i'], ['て', 'te'],
            ['お', 'o'], ['く', 'ku'], ['ね', 'ne'], ['。', ''],
            ['お', 'o'], ['大事', 'daiji'], ['に', 'ni'], ['。', '']
          ],
          meaning: '【對外丁寧語／同行口語】「啲藥我放低咗喺門前喇，保重身體呀。」',
          btnLabel: '完結',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    },

    two_day_trip_d1_s1: {
      key: 'two_day_trip_d1_s1',
      category: 'two_day_trip',
      shortName: 'Day 1 · 第一站：木系咖啡店',
      title: '🎬 2 日遊 · Day 1 · 第一站：木系咖啡店',
      replayTitle: 'Day 1 · 第一站：木系咖啡店',
      replayDesc: '中目黑木系精品咖啡店',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '中目黑木系精品咖啡店',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d1_s1_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 1 / 5 站',
          text: '早晨呀！呢間舖頭嘅木系裝修係我私心推介，佢哋用嘅係北海道鮮奶，拉花好靚㗎！\n\n我幫你點咗份厚切牛油多士。對咗，如果喺日本落單想叫『走冰』，可以講『氷なし』（Kōri nashi）㗎！',
          jp: '氷なしでお願いします。',
          romaji: 'Kōri nashi de onegai shimasu.',
          kana_units: [],
          meaning: '【對外丁寧語】「唔該走冰。」',
          choices: [
            { label: 'A：好有文青 Feel 喎，你平時成日嚟搵靈感？', targetEp: 'two_day_trip_d1_s1', targetStepIdx: 1 },
            { label: 'B：即學即用！唔該店員『氷なし』！', targetEp: 'two_day_trip_d1_s1', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d1_s1_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 1 / 5 站 · 結局 A',
          text: '【CG 1A 黑色佔位圖】\n\nMisaki：「係呀，畫插畫畫到卡關嗰陣，我就會坐喺呢個窗邊發下呆。」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s2',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d1_s1_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 1 / 5 站 · 結局 B',
          text: '【CG 1B 黑色佔位圖】\n（舉起咖啡杯／拉花杯開心大笑）\n\nMisaki：「哇，發音好標準喎！有潛質做東京地膽！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s2',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d1_s2: {
      key: 'two_day_trip_d1_s2',
      category: 'two_day_trip',
      shortName: 'Day 1 · 第二站：動物園',
      title: '🎬 2 日遊 · Day 1 · 第二站：動物園',
      replayTitle: 'Day 1 · 第二站：動物園',
      replayDesc: '上野動物園 · 水豚區',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '上野動物園 · 水豚區',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d1_s2_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 2 / 5 站',
          text: '快啲過嚟睇！成班水豚呆呆滯滯咁浸喺水度，好得意呀！\n\n你睇下隻水豚個樣，係咪好似平時返工返到靈魂出竅嘅你？日文叫呢種呆萌做『癒し系』（治癒系）呀！',
          jp: '癒し系だね！',
          romaji: 'Iyashikei da ne!',
          kana_units: [],
          meaning: '【同行口語】「好治癒系呢！」',
          choices: [
            { label: 'A：喂！邊有咁似，我明明精神奕奕！', targetEp: 'two_day_trip_d1_s2', targetStepIdx: 1 },
            { label: 'B：幫我同隻水豚影張合照做頭像先！', targetEp: 'two_day_trip_d1_s2', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d1_s2_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 2 / 5 站 · 結局 A',
          text: '【CG 2A 黑色佔位圖】\n\nMisaki：「講笑啫～不過見到佢哋係咪即刻覺得好減壓呢？」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s3',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d1_s2_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 2 / 5 站 · 結局 B',
          text: '【CG 2B 黑色佔位圖】\n\nMisaki：「無問題！準備好未？一、二、三——『チーズ』（Cheese）！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s3',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d1_s3: {
      key: 'two_day_trip_d1_s3',
      category: 'two_day_trip',
      shortName: 'Day 1 · 第三站：壽司店',
      title: '🎬 2 日遊 · Day 1 · 第三站：壽司店',
      replayTitle: 'Day 1 · 第三站：壽司店',
      replayDesc: '檜木吧枱迴轉壽司店',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '檜木吧枱迴轉壽司店',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d1_s3_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 3 / 5 站',
          text: '我幫你喺平板點咗時令嘅油甘魚同拖羅！記得食壽司唔好成舊反轉點豉油，要用魚生嗰邊斜斜地掂少少就夠啦。\n\n嚟，快啲試下呢件『トロ』（拖羅），睇下係咪真係入口即溶！',
          jp: 'トロを一つください。',
          romaji: 'Toro o hitotsu kudasai.',
          kana_units: [],
          meaning: '【對外丁寧語】「唔該畀一件拖羅。」',
          choices: [
            { label: 'A：真係好鮮甜！唔怪得你特登推介！', targetEp: 'two_day_trip_d1_s3', targetStepIdx: 1 },
            { label: 'B：學到嘢！差啲成舊飯浸落豉油度。', targetEp: 'two_day_trip_d1_s3', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d1_s3_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 3 / 5 站 · 結局 A',
          text: '【CG 3A 黑色佔位圖】\n\nMisaki：「係咪呢！跟住我搵食實無死錯人！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s4',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d1_s3_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 3 / 5 站 · 結局 B',
          text: '【CG 3B 黑色佔位圖】\n\nMisaki：「唔緊要呀，第一次嚟好多人都會咁，慢慢習慣就得！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s4',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d1_s4: {
      key: 'two_day_trip_d1_s4',
      category: 'two_day_trip',
      shortName: 'Day 1 · 第四站：台場',
      title: '🎬 2 日遊 · Day 1 · 第四站：台場',
      replayTitle: 'Day 1 · 第四站：台場',
      replayDesc: '台場海濱公園 · 夕陽彩虹大橋',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '台場海濱公園 · 夕陽彩虹大橋',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d1_s4_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 4 / 5 站',
          text: '日落前吹下海風真係好舒服。我每次做插畫做到好大壓力，都會過嚟台場行下。\n\n香港嘅維港夜景好繁華，但呢度有種好開闊嘅感覺。你鍾意邊一種多啲呀？',
          jp: '海風が気持ちいいね。',
          romaji: 'Umikaze ga kimochi ii ne.',
          kana_units: [],
          meaning: '【同行口語】「海風吹得真係好舒服呢。」',
          choices: [
            { label: 'A：各有各靚，不過有你陪住行就最舒服。', targetEp: 'two_day_trip_d1_s4', targetStepIdx: 1 },
            { label: 'B：呢度好適合放空，成個人即刻輕鬆晒。', targetEp: 'two_day_trip_d1_s4', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d1_s4_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 4 / 5 站 · 結局 A',
          text: '【CG 4A 黑色佔位圖】\n\nMisaki：「突、突然間講啲咁嘅嘢……多謝你呀，我都好開心！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s5',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d1_s4_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 4 / 5 站 · 結局 B',
          text: '【CG 4B 黑色佔位圖】\n\nMisaki：「係咪呢！偶爾離開下市中心嘅煩囂真係好重要。」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d1_s5',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d1_s5: {
      key: 'two_day_trip_d1_s5',
      category: 'two_day_trip',
      shortName: 'Day 1 · 第五站：拉麵店',
      title: '🎬 2 日遊 · Day 1 · 第五站：拉麵店',
      replayTitle: 'Day 1 · 第五站：拉麵店',
      replayDesc: '東京地道拉麵店',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '東京地道拉麵店',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d1_s5_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 5 / 5 站',
          text: '吹完海風有啲涼，食碗熱辣辣嘅豚骨醬油拉麵就最啱！喺日本食拉麵，吸麵發出『索索』聲係代表好味，唔使唔好意思㗎！\n\n如果覺得湯底太濃，可以同店員講『スープ割り』（加清湯）呀！',
          jp: 'スープ割りをお願いします。',
          romaji: 'Sūpu wari o onegai shimasu.',
          kana_units: [],
          meaning: '【對外丁寧語】「唔該幫我加清湯。」',
          choices: [
            { label: 'A：湯底好濃郁，飲埋成個人暖晒！', targetEp: 'two_day_trip_d1_s5', targetStepIdx: 1 },
            { label: 'B：大聲吸麵真係幾過癮，感覺特別好食！', targetEp: 'two_day_trip_d1_s5', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d1_s5_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 5 / 5 站 · 結局 A',
          text: '【CG 5A 黑色佔位圖】\n\nMisaki：「係咪好幸福呢？食飽飽返去休息，聽日仲有好多地方要去！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s1',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d1_s5_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 1 · 第 5 / 5 站 · 結局 B',
          text: '【CG 5B 黑色佔位圖】\n\nMisaki：「哈哈，你已經完全融入日本文化啦！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s1',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d2_s1: {
      key: 'two_day_trip_d2_s1',
      category: 'two_day_trip',
      shortName: 'Day 2 · 第一站：淺草雷門',
      title: '🎬 2 日遊 · Day 2 · 第一站：淺草雷門',
      replayTitle: 'Day 2 · 第一站：淺草雷門',
      replayDesc: '淺草雷門 · 仲見世通',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '淺草雷門 · 仲見世通',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d2_s1_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 1 / 4 站',
          text: '早晨！歡迎嚟到充滿江戶風情嘅淺草。我帶你行小巷避開人潮，順便買新鮮出爐嘅人形燒！\n\n一陣間參拜記得用五円硬幣，因為日文『五円』（Go-en）同『ご縁』（緣分）同音，寓意結下好緣分嘛！',
          jp: 'ご縁がありますように！',
          romaji: 'Go-en ga arimasu yō ni!',
          kana_units: [],
          meaning: '【祈願語】「希望結下好緣分！」',
          choices: [
            { label: 'A：好有意思！一齊去求支籤睇下今日運程！', targetEp: 'two_day_trip_d2_s1', targetStepIdx: 1 },
            { label: 'B：呢度周圍都係着住和服嘅人，氣氛同尋日完全唔同！', targetEp: 'two_day_trip_d2_s1', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d2_s1_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 1 / 4 站 · 結局 A',
          text: '【CG 6A 黑色佔位圖】\n\nMisaki：「好呀！希望我哋兩個都抽到『大吉』啦！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s2',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d2_s1_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 1 / 4 站 · 結局 B',
          text: '【CG 6B 黑色佔位圖】\n\nMisaki：「係呀，東京就係有呢種現代同傳統交融嘅魅力！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s2',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d2_s2: {
      key: 'two_day_trip_d2_s2',
      category: 'two_day_trip',
      shortName: 'Day 2 · 第二站：鰻魚飯專門店',
      title: '🎬 2 日遊 · Day 2 · 第二站：鰻魚飯專門店',
      replayTitle: 'Day 2 · 第二站：鰻魚飯專門店',
      replayDesc: '淺草百年鰻魚飯專門店',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '淺草百年鰻魚飯專門店',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d2_s2_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 2 / 4 站',
          text: '嘩，你聞下陣炭燒香氣！淺草一帶出名食傳統關東風鰻魚，師傅會先蒸後烤，所以肉質特別鬆軟！\n\n試下撒少少『山椒』（山椒粉），香味會更加有層次㗎！',
          jp: '山椒をかけると美味しいよ！',
          romaji: 'Sanshō o kakeru to oishii yo!',
          kana_units: [],
          meaning: '【同行口語】「撒少少山椒粉會好好味呀！」',
          choices: [
            { label: 'A：鰻魚入口即化，連啲汁撈飯都一流！', targetEp: 'two_day_trip_d2_s2', targetStepIdx: 1 },
            { label: 'B：加咗山椒粉真係多咗陣清香，唔會膩！', targetEp: 'two_day_trip_d2_s2', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d2_s2_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 2 / 4 站 · 結局 A',
          text: '【CG 7A 黑色佔位圖】\n\nMisaki：「睇你食得咁開心，我專登一早訂位都值晒啦！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s3',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d2_s2_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 2 / 4 站 · 結局 B',
          text: '【CG 7B 黑色佔位圖】\n\nMisaki：「你真係識食！呢個係識食之人先知嘅食法嚟㗎。」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s3',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d2_s3: {
      key: 'two_day_trip_d2_s3',
      category: 'two_day_trip',
      shortName: 'Day 2 · 第三站：晴空塔',
      title: '🎬 2 日遊 · Day 2 · 第三站：晴空塔',
      replayTitle: 'Day 2 · 第三站：晴空塔',
      replayDesc: '東京晴空塔天望甲板',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '東京晴空塔天望甲板',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d2_s3_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 3 / 4 站',
          text: '我哋而家企喺 350 米高空呀！你睇嗰邊就係東京鐵塔，天氣好嘅時候仲可以遠眺到富士山㗎！\n\n企喺咁高望落去，係咪覺得平時啲煩惱都變得好渺小呢？',
          jp: '頑張ろう！',
          romaji: 'Ganbarō!',
          kana_units: [],
          meaning: '【同行口語】「一齊加油！」',
          choices: [
            { label: 'A：成個東京喺腳下，風景真係好震撼！', targetEp: 'two_day_trip_d2_s3', targetStepIdx: 1 },
            { label: 'B：係呀，感覺返去之後又有動力繼續努力！', targetEp: 'two_day_trip_d2_s3', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d2_s3_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 3 / 4 站 · 結局 A',
          text: '【CG 8A 黑色佔位圖】\n\nMisaki：「等陣再遲少少，睇埋黃昏同夜景交接嗰刻仲靚呀！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s4',
          btnLabel: '前往下一站 ▶'
        },
        {
          id: 'two_day_trip_d2_s3_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 3 / 4 站 · 結局 B',
          text: '【CG 8B 黑色佔位圖】\n\nMisaki：「我哋一齊加油！『頑張ろう！』」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: 'two_day_trip_d2_s4',
          btnLabel: '前往下一站 ▶'
        }
      ]
    },
    two_day_trip_d2_s4: {
      key: 'two_day_trip_d2_s4',
      category: 'two_day_trip',
      shortName: 'Day 2 · 第四站：居酒屋',
      title: '🎬 2 日遊 · Day 2 · 第四站：居酒屋',
      replayTitle: 'Day 2 · 第四站：居酒屋',
      replayDesc: '東京橫街地道居酒屋',
      thumb: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
      sub: '東京橫街地道居酒屋',
      nextScene: 5,
      steps: [
        {
          id: 'two_day_trip_d2_s4_intro',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 4 / 4 站',
          text: '『お疲れ様でした！』（辛苦晒！）多謝你呢兩日陪我周圍行，同你一齊用廣東話傾偈真係好開心！\n\n兩日咁快就過咗，你有冇邊一站最難忘呀？',
          jp: 'お疲れ様でした！',
          romaji: 'Otsukaresama deshita!',
          kana_units: [],
          meaning: '【對外丁寧語】「辛苦晒！」',
          choices: [
            { label: 'A：最難忘當然係有你做我專屬導遊！', targetEp: 'two_day_trip_d2_s4', targetStepIdx: 1 },
            { label: 'B：全部都好正，下次再嚟你要帶我去更多隱世好去處！', targetEp: 'two_day_trip_d2_s4', targetStepIdx: 2 }
          ]
        },
        {
          id: 'two_day_trip_d2_s4_cga',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 4 / 4 站 · 結局 A',
          text: '【CG 9A 黑色佔位圖】\n\nMisaki：「俾你讚到我咁好……咁你下次一定要再嚟東京搵我呀，一言為定！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: '',
          btnLabel: '完成 2 日遊旅程 ▶'
        },
        {
          id: 'two_day_trip_d2_s4_cgb',
          img: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'960\' height=\'540\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23000000\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%2364748b\' font-size=\'22\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ECG Placeholder%3C/text%3E%3C/svg%3E',
          badge: 'Day 2 · 第 4 / 4 站 · 結局 B',
          text: '【CG 9B 黑色佔位圖】\n\nMisaki：「無問題！我已經諗好下次帶你去邊度食好西啦，約定你！」',
          jp: '',
          isBranchEnding: true,
          nextEpisodeKey: '',
          btnLabel: '完成 2 日遊旅程 ▶'
        }
      ]
    },
    izakaya_sauce: {
      key: 'izakaya_sauce',
      category: 'izakaya',
      shortName: '居酒屋 · 神秘的最後一份',
      title: '🎬 劇情模式 · 神秘的最後一份',
      replayTitle: '居酒屋夜晚限定 · 神秘的最後一份秘製醬汁',
      replayDesc: '20:00 後喺居酒屋坐低時 Misaki 總編突然打嚟改稿，老闆娘用日文問你要唔要最後一份秘製醬汁，靠手機語音即時翻譯並成功給 Misaki 一個大驚喜。',
      thumb: `./story_izakaya_sauce.jpg?${ASSET_VER_QUERY}`,
      sub: '居酒屋（20:00 後限定）',
      nextScene: 6,
      steps: [
        {
          id: 'iz_intro',
          img: `./bg_6_evening.jpg?${ASSET_VER_QUERY}`,
          sprite: 'surprised',
          badge: '第 1 / 4 幕',
          text: '同 Misaki 喺居酒屋坐低睇緊餐牌，突然佢部電話響起。Misaki 望一望個芒，有啲緊張咁話：\n\nMisaki 講：「啊，唔好意思！係我個總編打嚟，應該係改稿嘅事……我行出去聽一聽先，你等我一陣！」',
          narrator: 'Misaki 暫時行開咗，得返你一個人喺張枱度。',
          jp: '',
          btnLabel: '🏮 喺位度等 Misaki 返嚟 ▶'
        },
        {
          id: 'iz_okami_blind',
          img: `./bg_6_evening.jpg?${ASSET_VER_QUERY}`,
          customSpriteClosed: `./okami_closed.png?${ASSET_VER_QUERY}`,
          customSpriteOpen: `./okami_open.png?${ASSET_VER_QUERY}`,
          badge: '第 2 / 4 幕 · 盲聽挑戰',
          text: '（居酒屋老闆娘突然行過嚟，望住你微笑，講咗一句日文……）',
          narrator: '死啦……Misaki 唔喺度！拿拿臨開手機翻譯，跟住老闆娘啱啱講嘅音讀一次，睇下究竟佢講咩先！',
          jp: '秘伝のタレ、あと一つだけあるけど、いりますか？',
          romaji: 'Hiden no tare, ato hitotsu dake aru kedo, irimasu ka?',
          kana_units: [
            ['秘伝', 'hiden'], ['の', 'no'], ['タ', 'ta'], ['レ', 're'], ['、', ''],
            ['あ', 'a'], ['と', 'to'], ['一', 'hito'], ['つ', 'tsu'], ['だ', 'da'], ['け', 'ke'],
            ['あ', 'a'], ['る', 'ru'], ['け', 'ke'], ['ど', 'do'], ['、', ''],
            ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
          ],
          meaning: '【老闆娘】「秘製醬料只剩返最後一份咋，你要唔要呀？」',
          round2Jp: '秘伝のタレ、いりますか？',
          round2PromptText: '（老闆娘再微笑問多次：「要秘制醬料嗎？」）',
          round2Meaning: '【老闆娘】「要秘制醬料嗎？」',
          blindListen: true,
          voicePitch: 0.78,
          requireVoicePractice: true,
          voiceMatchType: 'izakaya_blind',
          maxAttempts: 3,
          btnLabel: '🗣️ 聽明喇！回覆老闆娘 ▶',
          failNodeBtnLabel: '😅 尷尬微笑點一點頭 ▶'
        },
        {
          id: 'iz_reply',
          img: `./bg_6_evening.jpg?${ASSET_VER_QUERY}`,
          customSpriteClosed: `./okami_closed.png?${ASSET_VER_QUERY}`,
          customSpriteOpen: `./okami_open.png?${ASSET_VER_QUERY}`,
          badge: '第 3 / 4 幕 · 回覆老闆娘',
          userLine: '原來係秘製醬料！剩返最後一份，梗係要啦！',
          text: '試下睇住下面嘅日文同拉音，講日文覆返老闆娘：',
          jp: 'はい、ぜひお願いします！',
          romaji: 'Hai, zehi onegai shimasu!',
          kana_units: [
            ['は', 'ha'], ['い', 'i'], ['、', ''],
            ['ぜ', 'ze'], ['ひ', 'hi'],
            ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['！', '']
          ],
          meaning: '【對外丁寧語】「要呀，麻煩晒！（一定要俾我！）」',
          requireVoicePractice: true,
          voiceMatchType: 'izakaya_reply',
          maxAttempts: 3,
          successReply: '老闆娘笑住點頭，好快就端咗一小碟散發住香氣嘅秘製醬料擺上枱！',
          failReply: '老闆娘笑住點頭，都明白你要，好快就端咗一小碟秘製醬料擺上枱！',
          btnLabel: '✨ 等 Misaki 返到嚟睇驚喜 ▶'
        },
        {
          id: 'iz_end',
          img: `./story_izakaya_sauce.jpg?${ASSET_VER_QUERY}`,
          badge: '第 4 / 4 幕 · 傳說中嘅秘製醬汁',
          userLine: '你講：「啱啱老闆娘問我，我就順口答要啦！」',
          text: 'Misaki 返到嚟見到枱面有秘製醬汁，開心到不得了：\n\nMisaki 講：「咦？等等……呢個唔係傳說中嘅秘製醬汁咩？！餐牌上面根本唔會寫㗎！而且唔係時時都有，撞啱有都好快畀熟客掃晒架……點解我哋會有嘅？！」',
          jp: '',
          btnLabel: '🏮 回到居酒屋場景 ▶',
          replayEndLabel: '✅ 完成劇情回顧'
        }
      ]
    }
  };

  let activeStoryEpKey = '';
  let activeStoryEpStepIdx = 0;
  let activeStoryIsReplayMode = false;
  let storyVoiceAttemptsUsed = 0;
  let storyVoiceDone = false;
  let activeStoryRec = null;
  let keepStoryRecording = false;
  let storyCommittedTranscript = '';
  let storySegmentTranscript = '';
  let storyRestartTimerId = null;

  function getStoryRecordedJapanese() {
    return (storyCommittedTranscript + ' ' + storySegmentTranscript).replace(/\s+/g, ' ').trim();
  }

  function clearStoryRestartTimer() {
    if (storyRestartTimerId) {
      clearTimeout(storyRestartTimerId);
      storyRestartTimerId = null;
    }
  }

  function resetStoryVoiceControlsUI() {
    if (storyEpMicBtn) {
      storyEpMicBtn.textContent = '🎙️ 講日文';
      storyEpMicBtn.disabled = false;
    }
    if (storyEpVoiceSendBtn) {
      storyEpVoiceSendBtn.style.display = 'none';
    }
    if (storyEpVoiceCancelBtn) {
      storyEpVoiceCancelBtn.style.display = 'none';
    }
  }

  function stopStoryVoiceRec() {
    keepStoryRecording = false;
    clearStoryRestartTimer();
    storyCommittedTranscript = '';
    storySegmentTranscript = '';
    if (activeStoryRec) {
      try { activeStoryRec.abort(); } catch (e) {}
      activeStoryRec = null;
    }
    resetStoryVoiceControlsUI();
  }

  function updateStoryContinuousVoiceUI() {
    const fullTxt = getStoryRecordedJapanese();
    if (storyEpMicBtn) {
      storyEpMicBtn.textContent = '🔴 錄音中（唔會斷線）';
    }
    if (storyEpVoiceSendBtn) {
      storyEpVoiceSendBtn.style.display = 'inline-block';
    }
    if (storyEpVoiceCancelBtn) {
      storyEpVoiceCancelBtn.style.display = 'inline-block';
    }
    if (storyEpVoiceHeardText) {
      const ep = STORY_EPISODES[activeStoryEpKey];
      const step = ep && ep.steps[activeStoryEpStepIdx];
      const isIzakayaBlind = step && step.voiceMatchType === 'izakaya_blind';
      const displayTxt = isIzakayaBlind ? formatIzakayaBlindDisplayText(fullTxt) : fullTxt;
      storyEpVoiceHeardText.textContent = displayTxt ? `即時：「${displayTxt}」` : '請慢慢講日文…';
    }
  }

  function evaluateCafeRainBlindMatch(transcript) {
    const clean = katakanaToHiraSimple(String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase());
    if (!clean) return false;
    const twoKeywords = ['二人', 'ふたり', '2人', '二名', 'にめい', '2名', '二つ', 'ふたつ'];
    const wantKeywords = ['お願い', 'おねがい', 'ください', 'はい', '希望', 'きぼう', 'ほしい', '要ります', 'いります', 'デザート', 'でざーと'];
    const hasTwo = twoKeywords.some(kw => clean.includes(kw));
    const hasWant = wantKeywords.some(kw => clean.includes(kw));
    return hasTwo && hasWant;
  }

  function evaluateAquariumVoiceMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = [
      'すみません', 'すいません',
      '水族館', 'すいぞくかん',
      '行き方', 'いきかた',
      '教えて', 'おしえて',
      'いただけますか'
    ];
    let hitCount = 0;
    keywords.forEach(kw => {
      if (clean.includes(kw)) hitCount += 1;
    });
    return hitCount >= 2 || clean.includes('水族館') || clean.includes('すいぞくかん') || clean.includes('いきかた');
  }

  function evaluateDrugstoreVoiceMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = [
      'すみません', 'すいません',
      'この商品', 'しょうひん', '商品',
      '在庫', 'ざいこ',
      'ありますか'
    ];
    let hitCount = 0;
    keywords.forEach(kw => {
      if (clean.includes(kw)) hitCount += 1;
    });
    return hitCount >= 2 || clean.includes('在庫') || clean.includes('ざいこ');
  }

  let izakayaBlindRound = 1;
  let izakayaBlindFailedAll = false;
  let izakayaBlindReplaysLeft = 1;

  function katakanaToHiraSimple(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, ch =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  const IZAKAYA_BLIND_FUZZY_KEYWORDS = [
    '秘伝', 'ひでん', 'タレ', 'たれ', 'だれ', 'あと', '一つ', 'ひとつ',
    '筆の種', '筆', 'ふで', '種', 'たね', 'ため',
    '昼の谷', 'ひでの谷', '隠谷', '谷', 'たに',
    '義理', 'ぎり', 'カレー', 'かれー', '伊勢', 'いせ', '膝', 'ひざ', '歌', 'うた'
  ];

  function matchesIzakayaBlindKeyword(transcript) {
    const raw = String(transcript || '').trim();
    if (!raw) return false;
    const clean = raw.replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    const hira = katakanaToHiraSimple(clean);
    return IZAKAYA_BLIND_FUZZY_KEYWORDS.some(kw => {
      const k = kw.toLowerCase();
      return clean.includes(k) || hira.includes(katakanaToHiraSimple(k));
    });
  }

  function formatIzakayaBlindDisplayText(transcript) {
    const raw = String(transcript || '').trim();
    if (!raw) return '';
    if (matchesIzakayaBlindKeyword(raw)) {
      return `秘製醬汁（${raw}）`;
    }
    return raw;
  }

  function evaluateIzakayaBlindMatch(transcript) {
    const raw = String(transcript || '').trim();
    if (!raw) return false;
    const clean = raw.replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    const hira = katakanaToHiraSimple(clean);
    // 正確關鍵字 + 實測常見語音近音誤判字詞（命中即視為翻譯成功）
    const keywords = [
      '秘伝', 'ひでん', 'タレ', 'たれ', 'だれ', 'あと', '一つ', 'ひとつ',
      '筆の種', '筆', 'ふで', '種', 'たね', 'ため',
      '昼の谷', 'ひでの谷', '隠谷', '谷', 'たに',
      '義理', 'ぎり', 'カレー', 'かれー', '伊勢', 'いせ', '膝', 'ひざ', '歌', 'うた'
    ];
    let hitCount = 0;
    keywords.forEach(kw => {
      const k = kw.toLowerCase();
      if (clean.includes(k) || hira.includes(katakanaToHiraSimple(k))) hitCount += 1;
    });
    return hitCount >= 1;
  }
  function updateIzakayaReplayBtnUI() {
    if (!storyEpVoicePanel) return;
    let rb = document.getElementById('izakayaBlindReplayBtn');
    if (!rb) {
      rb = document.createElement('button');
      rb.type = 'button';
      rb.id = 'izakayaBlindReplayBtn';
      rb.style.cssText = 'height:32px;padding:0 12px;border-radius:9px;border:1px solid rgba(251,191,36,0.55);background:rgba(245,158,11,0.18);color:#fde68a;font-size:12px;font-weight:700;cursor:pointer;width:100%;margin-top:2px;';
      rb.addEventListener('click', () => {
        if (storyVoiceDone || izakayaBlindReplaysLeft <= 0) return;
        const ep = STORY_EPISODES[activeStoryEpKey];
        const step = ep && ep.steps[activeStoryEpStepIdx];
        if (!step || !step.blindListen) return;
        izakayaBlindReplaysLeft -= 1;
        updateIzakayaReplayBtnUI();
        const targetJp = izakayaBlindRound === 1 ? step.jp : step.round2Jp;
        const targetRate = izakayaBlindRound === 1 ? 0.82 : 0.80;
        playJapaneseOnly(targetJp, targetRate, step.voicePitch || 0.78);
      });
      storyEpVoicePanel.appendChild(rb);
    }
    rb.style.display = 'inline-block';
    if (izakayaBlindReplaysLeft > 0) {
      rb.disabled = false;
      rb.style.opacity = '1';
      rb.style.cursor = 'pointer';
      rb.textContent = `🔊 重聽${(STORY_EPISODES[activeStoryEpKey] && STORY_EPISODES[activeStoryEpKey].steps[activeStoryEpStepIdx] && STORY_EPISODES[activeStoryEpKey].steps[activeStoryEpStepIdx].voiceMatchType === 'cafe_rain_blind') ? '服務員' : '老闆娘'}（剩餘 ${izakayaBlindReplaysLeft} 次）`;
    } else {
      rb.disabled = true;
      rb.style.opacity = '0.45';
      rb.style.cursor = 'not-allowed';
      rb.textContent = '🔇 重聽次數已用完';
    }
  }


  function evaluateIzakayaReplyMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = ['はい', 'ぜひ', '是非', 'お願い', 'おねがい', 'します'];
    let hitCount = 0;
    keywords.forEach(kw => { if (clean.includes(kw)) hitCount += 1; });
    return hitCount >= 1;
  }

  function evaluateKobanVoiceMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = [
      'すみません', 'すいません',
      '友達', 'ともだち',
      'スマホ', 'スマートフォン', '携帯', 'けいたい',
      'なくし'
    ];
    let hitCount = 0;
    keywords.forEach(kw => {
      if (clean.includes(kw)) hitCount += 1;
    });
    return hitCount >= 2 || clean.includes('スマホ') || clean.includes('スマートフォン') || clean.includes('なくし');
  }

  function evaluateWorkshopShapeVoiceMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = ['ここ', '優しく', 'やさしく', '押さえ', 'おさえ', 'ほうがいい'];
    let hitCount = 0;
    keywords.forEach(kw => { if (clean.includes(kw)) hitCount += 1; });
    return hitCount >= 2 || clean.includes('優しく') || clean.includes('やさしく') || clean.includes('押さえ');
  }

  function evaluateWorkshopTeaVoiceMatch(transcript) {
    const clean = String(transcript || '').replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    if (!clean) return false;
    const keywords = ['抹茶', 'まっちゃ', '一緒', 'いっしょ', 'ここ', '食べ', 'たべ', 'いいですか'];
    let hitCount = 0;
    keywords.forEach(kw => { if (clean.includes(kw)) hitCount += 1; });
    return hitCount >= 2 || clean.includes('抹茶') || clean.includes('まっちゃ') || clean.includes('食べ');
  }

  function completeStoryVoiceAttempt(transcript) {
    const ep = STORY_EPISODES[activeStoryEpKey];
    const step = ep && ep.steps[activeStoryEpStepIdx];
    if (!step || !step.requireVoicePractice || storyVoiceDone) return;

    resetStoryVoiceControlsUI();
    const heard = String(transcript || '').trim();
    if (storyEpVoiceHeardText) {
      const displayHeard = step.voiceMatchType === 'izakaya_blind' ? formatIzakayaBlindDisplayText(heard) : heard;
      storyEpVoiceHeardText.textContent = displayHeard ? `聽到：「${displayHeard}」` : '未聽清楚發音';
    }

    const isKobanSolo = step.voiceMatchType === 'koban' || Boolean(step.hideCharacterInVoiceFeedback);
    const isIzakayaBlind = step.voiceMatchType === 'izakaya_blind';
    const isIzakayaReply = step.voiceMatchType === 'izakaya_reply';

    const passed = step.voiceMatchType === 'drugstore'
      ? evaluateDrugstoreVoiceMatch(heard)
      : step.voiceMatchType === 'koban'
        ? evaluateKobanVoiceMatch(heard)
        : step.voiceMatchType === 'workshop_shape'
          ? evaluateWorkshopShapeVoiceMatch(heard)
          : step.voiceMatchType === 'workshop_tea'
            ? evaluateWorkshopTeaVoiceMatch(heard)
            : isIzakayaBlind
              ? evaluateIzakayaBlindMatch(heard)
              : (step && step.voiceMatchType === 'cafe_rain_blind')
                ? evaluateCafeRainBlindMatch(heard)
                : isIzakayaReply
                  ? evaluateIzakayaReplyMatch(heard)
                  : evaluateAquariumVoiceMatch(heard);

    if (step && step.voiceMatchType === 'cafe_rain_blind') {
      if (passed) {
        storyVoiceDone = true;
        if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = '✅ 回答成功！成功留到限定甜品！';
        if (storyEpMicBtn) storyEpMicBtn.style.display = 'none';
        const rb = document.getElementById('izakayaBlindReplayBtn');
        if (rb) rb.style.display = 'none';
        if (storyEpNextBtn) {
          storyEpNextBtn.textContent = '好！等 Misaki 過嚟 ▶';
          storyEpNextBtn.style.display = 'flex';
        }
        return;
      }
      storyVoiceAttemptsUsed += 1;
      const maxTry = Number(step.maxAttempts) || 3;
      const left = Math.max(0, maxTry - storyVoiceAttemptsUsed);
      if (left <= 0) {
        storyVoiceDone = true;
        if (storyEpText) {
          storyEpText.innerHTML = '';
          storyEpText.style.display = 'none';
        }
        if (storyEpVoicePanel) storyEpVoicePanel.style.display = 'none';
        if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = '';
        if (storyEpMicBtn) storyEpMicBtn.style.display = 'none';
        const rb = document.getElementById('izakayaBlindReplayBtn');
        if (rb) rb.style.display = 'none';
        if (storyEpNextBtn) {
          storyEpNextBtn.textContent = step.failNodeBtnLabel || '😅 服務員聽唔明，我好尷尬咁點點頭 ▶';
          storyEpNextBtn.style.display = 'flex';
        }
      } else {
        if (storyEpVoiceAttemptBadge) {
          storyEpVoiceAttemptBadge.textContent = `未聽清楚「兩位」同「要」，請再試（剩餘 ${left} 次機會）`;
        }
      }
      return;
    }

    if (isIzakayaBlind) {
      if (passed) {
        storyVoiceDone = true;
        izakayaBlindFailedAll = false;
        if (storyEpJpBox) {
          storyEpJpBox.style.display = 'flex';
          const showJp = izakayaBlindRound === 1 ? step.jp : step.round2Jp;
          const showMean = izakayaBlindRound === 1 ? step.meaning : step.round2Meaning;
          appendAlignedUnits(storyEpAlignedWrap, izakayaBlindRound === 1 ? step.kana_units : null, showJp, izakayaBlindRound === 1 ? (step.romaji || '') : '');
          if (storyEpMeaning) storyEpMeaning.textContent = showMean || '';
        }
        if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = '✅ 翻譯成功！';
        if (storyEpMicBtn) storyEpMicBtn.style.display = 'none';
        const rb = document.getElementById('izakayaBlindReplayBtn');
        if (rb) rb.style.display = 'none';
        if (storyEpNextBtn) {
          storyEpNextBtn.textContent = step.btnLabel || '繼續 ▶';
          storyEpNextBtn.style.display = 'flex';
        }
        return;
      }

      storyVoiceAttemptsUsed += 1;
      const maxTry = Number(step.maxAttempts) || 3;
      const left = Math.max(0, maxTry - storyVoiceAttemptsUsed);
      if (left <= 0) {
        if (izakayaBlindRound === 1) {
          izakayaBlindRound = 2;
          storyVoiceAttemptsUsed = 0;
          izakayaBlindReplaysLeft = 3;
          if (storyEpText) storyEpText.innerHTML = formatInteractiveText(step.round2PromptText || '（老闆娘再微笑問多次：「要秘制醬料嗎？」）');
          if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = `🎙️ 第 2 輪再試（剩餘 ${maxTry} 次機會）`;
          updateIzakayaReplayBtnUI();
          if (autoReadEnabled) playJapaneseOnly(step.round2Jp, 0.80, step.voicePitch || 0.78);
          return;
        } else {
          // 第 2 輪 3 次都未過：唔會有任何提示，尷尬微笑點一點頭，之後老闆娘照俾秘製醬汁
          storyVoiceDone = true;
          izakayaBlindFailedAll = true;
          if (storyEpJpBox) storyEpJpBox.style.display = 'none';
          if (storyEpText) storyEpText.innerHTML = formatInteractiveText('（你因為聽唔明，於是尷尬微笑點一點頭……老闆娘竟然都照樣笑住將秘製醬汁擺咗上枱！）');
          if (storyEpVoicePanel) storyEpVoicePanel.style.display = 'none';
          if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = '';
          if (storyEpVoiceHeardText) storyEpVoiceHeardText.textContent = '';
          if (storyEpMicBtn) storyEpMicBtn.style.display = 'none';
          const rb = document.getElementById('izakayaBlindReplayBtn');
          if (rb) rb.style.display = 'none';
          if (storyEpNextBtn) {
            storyEpNextBtn.textContent = step.failNodeBtnLabel || '繼續 ▶';
            storyEpNextBtn.style.display = 'flex';
          }
          return;
        }
      } else {
        if (storyEpVoiceAttemptBadge) storyEpVoiceAttemptBadge.textContent = `🎙️ 未聽清楚，請再試一次（剩餘 ${left} 次機會）`;
        return;
      }
    }
    if (passed) {
      storyVoiceDone = true;
      if (isIzakayaReply) {
        if (storyEpText) {
          storyEpText.innerHTML = formatInteractiveText(step.successReply || '老闆娘笑住點頭，端上秘製醬汁！');
        }
      } else if (isKobanSolo) {
        if (storyEpSpriteOverlay) storyEpSpriteOverlay.style.display = 'none';
        if (storyEpText) {
          storyEpText.innerHTML = formatInteractiveText(step.successReply || '警察聽完即刻點頭明白，打開失物登記櫃幫你核對白色外殼手機嘅特徵！');
        }
      } else {
        if (storyEpSpriteOverlay && sprites.surprised) {
          storyEpSpriteOverlay.src = sprites.surprised;
          storyEpSpriteOverlay.style.display = 'block';
        }
        if (storyEpText) {
          storyEpText.innerHTML = formatInteractiveText(`Misaki 驚訝講：「${step.successReply || '唔錯喎！講得幾好呀！'}」`);
        }
      }
      if (storyEpVoiceAttemptBadge) {
        storyEpVoiceAttemptBadge.textContent = '✅ 練習成功！';
      }
      if (storyEpMicBtn) {
        storyEpMicBtn.style.display = 'none';
      }
      if (storyEpNextBtn) {
        storyEpNextBtn.textContent = step.btnLabel || '繼續 ▶';
        storyEpNextBtn.style.display = 'flex';
      }
      return;
    }

    storyVoiceAttemptsUsed += 1;
    const maxTry = Number(step.maxAttempts) || 3;
    const left = Math.max(0, maxTry - storyVoiceAttemptsUsed);

    if (left <= 0) {
      storyVoiceDone = true;
      if (isKobanSolo) {
        if (storyEpSpriteOverlay) storyEpSpriteOverlay.style.display = 'none';
        if (storyEpText) {
          storyEpText.innerHTML = formatInteractiveText(step.failReply || '雖然講得有啲結巴，但關鍵字『スマホ（手機）』同『なくしました』警察依然聽得明，好細心咁幫你翻查失物！');
        }
      } else {
        if (storyEpSpriteOverlay && sprites.surprised) {
          storyEpSpriteOverlay.src = sprites.surprised;
          storyEpSpriteOverlay.style.display = 'block';
        }
        if (storyEpText) {
          storyEpText.innerHTML = formatInteractiveText(`Misaki 驚訝講：「${step.failReply || '唔緊要呀！遲啲等我再教你呀！'}」`);
        }
      }
      if (storyEpVoiceAttemptBadge) {
        storyEpVoiceAttemptBadge.textContent = '💡 已完成 3 次練習';
      }
      if (storyEpMicBtn) {
        storyEpMicBtn.style.display = 'none';
      }
      if (storyEpNextBtn) {
        storyEpNextBtn.textContent = step.btnLabel || '繼續 ▶';
        storyEpNextBtn.style.display = 'flex';
      }
    } else {
      if (storyEpVoiceAttemptBadge) {
        storyEpVoiceAttemptBadge.textContent = `🎙️ 未聽清楚，請再試一次（剩餘 ${left} 次機會）`;
      }
    }
  }

  function startStorySpeechRecognitionSession() {
    if (!keepStoryRecording || !SpeechRec) return;
    clearStoryRestartTimer();

    try {
      const rec = new SpeechRec();
      activeStoryRec = rec;
      rec.lang = 'ja-JP';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      storySegmentTranscript = '';

      updateStoryContinuousVoiceUI();

      rec.onresult = (ev) => {
        if (!keepStoryRecording) return;
        let segFinal = '';
        let segInterim = '';
        for (let i = 0; i < ev.results.length; i++) {
          const piece = (ev.results[i][0] && ev.results[i][0].transcript) || '';
          if (ev.results[i].isFinal) {
            segFinal += piece;
          } else {
            segInterim += piece;
          }
        }
        storySegmentTranscript = (segFinal + segInterim).trim();
        updateStoryContinuousVoiceUI();
      };

      rec.onerror = (ev) => {
        const errCode = ev && ev.error;
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          stopStoryVoiceRec();
          showToast('請先允許瀏覽器使用咪高峰權限～');
        }
      };

      rec.onend = () => {
        activeStoryRec = null;
        if (storySegmentTranscript) {
          storyCommittedTranscript = (storyCommittedTranscript + ' ' + storySegmentTranscript).replace(/\s+/g, ' ').trim();
          storySegmentTranscript = '';
        }
        if (keepStoryRecording) {
          updateStoryContinuousVoiceUI();
          storyRestartTimerId = setTimeout(() => {
            if (keepStoryRecording) {
              startStorySpeechRecognitionSession();
            }
          }, 120);
        }
      };

      rec.start();
    } catch (e) {
      if (keepStoryRecording) {
        storyRestartTimerId = setTimeout(() => {
          if (keepStoryRecording) startStorySpeechRecognitionSession();
        }, 250);
      }
    }
  }

  async function finishAndSendStoryVoiceRecording() {
    keepStoryRecording = false;
    clearStoryRestartTimer();
    const toSend = getStoryRecordedJapanese();
    storyCommittedTranscript = '';
    storySegmentTranscript = '';
    if (activeStoryRec) {
      try { activeStoryRec.stop(); } catch (e) {}
      activeStoryRec = null;
    }
    completeStoryVoiceAttempt(toSend);
  }

  if (storyEpVoiceSendBtn) {
    storyEpVoiceSendBtn.addEventListener('click', () => {
      finishAndSendStoryVoiceRecording();
    });
  }

  if (storyEpVoiceCancelBtn) {
    storyEpVoiceCancelBtn.addEventListener('click', () => {
      stopStoryVoiceRec();
      if (storyEpVoiceHeardText) {
        storyEpVoiceHeardText.textContent = '已取消本次錄音';
      }
    });
  }

  if (storyEpMicBtn) {
    storyEpMicBtn.addEventListener('click', () => {
      if (storyVoiceDone) return;
      if (!SpeechRec || window.location.protocol === 'file:') {
        showToast('目前環境未能啟動咪高峰，自動計入一次練習嘗試');
        completeStoryVoiceAttempt('');
        return;
      }
      if (keepStoryRecording) {
        finishAndSendStoryVoiceRecording();
        return;
      }
      stopAllAudio();
      storyCommittedTranscript = '';
      storySegmentTranscript = '';
      keepStoryRecording = true;
      startStorySpeechRecognitionSession();
    });
  }

  function renderStoryEpisodeStep(instantImage = false) {
    stopStoryVoiceRec();
    const ep = STORY_EPISODES[activeStoryEpKey];
    if (!ep || !storyEpisodeBackdrop) return;
    const step = ep.steps[activeStoryEpStepIdx];
    if (!step) return;

    if (storyEpTitleTag) {
      storyEpTitleTag.textContent = activeStoryIsReplayMode
        ? ep.title.replace('🎬 劇情模式', '🎬 劇情回顧')
        : ep.title;
    }
    if (storyEpSubTag) storyEpSubTag.textContent = ep.sub || '';
  if (closeStoryEpBtn) {
      closeStoryEpBtn.style.display = activeStoryIsReplayMode ? 'inline-block' : 'none';
    }

    crossfadeStoryEpisodeImage(step.img, instantImage);

    if (storyEpSpriteOverlay) {
      if (step.customSpriteClosed) {
        storyEpSpriteOverlay.src = step.customSpriteClosed;
        storyEpSpriteOverlay.style.display = 'block';
      } else if (step.sprite && sprites[step.sprite]) {
        storyEpSpriteOverlay.src = sprites[step.sprite];
        storyEpSpriteOverlay.style.display = 'block';
      } else {
        storyEpSpriteOverlay.style.display = 'none';
      }
    }

    if (storyEpStepBadge) storyEpStepBadge.textContent = step.badge || '';

    if (storyEpUserLine) {
      if (step.userLine) {
        storyEpUserLine.innerHTML = formatInteractiveText(step.userLine);
        storyEpUserLine.style.display = 'block';
      } else {
        storyEpUserLine.style.display = 'none';
      }
    }

    if (storyEpText) { storyEpText.style.display = step.text ? '' : 'none'; storyEpText.innerHTML = formatInteractiveText(step.text || ''); }

    if (storyEpNarrator) {
      if (step.narrator) {
        storyEpNarrator.innerHTML = formatInteractiveText(step.narrator);
        storyEpNarrator.style.display = 'block';
      } else {
        storyEpNarrator.style.display = 'none';
      }
    }

    if (storyEpBodyScroll) storyEpBodyScroll.scrollTop = 0;

    // 語音練習步驟（ 第 2 幕）
    const needVoice = Boolean(step.requireVoicePractice) && !activeStoryIsReplayMode;
    const deferVoiceUntilChoice = Boolean(step.requireVoicePractice) && Array.isArray(step.choices) && step.choices.some(c => c.action === 'cafe_rain_voice');
    if (storyEpVoicePanel) {
      if (needVoice && !deferVoiceUntilChoice) {
        storyVoiceAttemptsUsed = 0;
        storyVoiceDone = false;
        storyEpVoicePanel.style.display = 'flex';
        if (storyEpVoiceAttemptBadge) {
          storyEpVoiceAttemptBadge.textContent = `🎙️ 語音練習（剩餘 ${step.maxAttempts || 3} 次機會）`;
        }
        if (storyEpVoiceHeardText) storyEpVoiceHeardText.textContent = '';
        if (storyEpMicBtn) {
          storyEpMicBtn.style.display = 'inline-block';
          storyEpMicBtn.textContent = '🎙️ 講日文';
          storyEpMicBtn.disabled = false;
        }
      } else {
        storyEpVoicePanel.style.display = 'none';
      }
    }

    // 分歧選項按鈕（例如水族館 / B）
    const hasChoices = Array.isArray(step.choices) && step.choices.length > 0 && !activeStoryIsReplayMode;
    if (storyEpChoices) {
      storyEpChoices.innerHTML = '';
      if (hasChoices) {
        storyEpChoices.style.display = 'flex';
        step.choices.forEach(ch => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'story-ep-choice-btn';
          btn.innerHTML = `<span>${ch.label}</span><span style="color:#fde68a;font-size:11.5px;">選擇 ▶</span>`;
          btn.addEventListener('click', () => {
            if (ch.action === 'cafe_rain_voice') {
              storyVoiceDone = false;
              storyVoiceAttemptsUsed = 0;
              izakayaBlindReplaysLeft = 1;
              if (storyEpChoices) storyEpChoices.style.display = 'none';
              if (storyEpVoicePanel) storyEpVoicePanel.style.display = 'flex';
              if (storyEpMicBtn) storyEpMicBtn.style.display = 'inline-block';
              if (typeof updateIzakayaReplayBtnUI === 'function') updateIzakayaReplayBtnUI();
              if (storyEpVoiceAttemptBadge) {
                storyEpVoiceAttemptBadge.textContent = '請用日文回答「兩位」同「要限定甜品」（剩餘 3 次機會）';
              }
              return;
            }
            if (activeStoryEpKey === 'cafe_rain_a' || activeStoryEpKey === 'cafe_rain_b') {
              cafeRainQuestState.chosenRoute = activeStoryEpKey;
              saveCafeRainQuestState();
            }
            if (activeStoryEpKey === 'cafe_rain_a' || activeStoryEpKey === 'cafe_rain_b') {
              cafeRainQuestState.chosenRoute = activeStoryEpKey;
              saveCafeRainQuestState();
            }
            activeStoryEpKey = ch.targetEp;
            activeStoryEpStepIdx = Number(ch.targetStepIdx) || 0;
            renderStoryEpisodeStep(false);
          });
          storyEpChoices.appendChild(btn);
        });
      } else {
        storyEpChoices.style.display = 'none';
      }
    }

    const isLastStep = activeStoryEpStepIdx + 1 >= ep.steps.length;
    if (storyEpNextBtn) {
      storyEpNextBtn.textContent = (activeStoryIsReplayMode && isLastStep)
        ? (step.replayEndLabel || '✅ 完成劇情回顧')
        : (activeStoryIsReplayMode && step.replayBtnLabel)
          ? step.replayBtnLabel
          : (step.btnLabel || '繼續 ▶');
      if (hasChoices || needVoice) {
        storyEpNextBtn.style.display = 'none';
      } else {
        storyEpNextBtn.style.display = 'flex';
      }
    }

    if (step.blindListen && !activeStoryIsReplayMode) {
      izakayaBlindRound = 1;
      izakayaBlindFailedAll = false;
      izakayaBlindReplaysLeft = 1;
      if (step.blindHideMeaning && storyEpJpBox) {
        storyEpJpBox.style.display = 'flex';
        appendAlignedUnits(storyEpAlignedWrap, step.kana_units, step.jp, step.romaji || '');
        if (storyEpMeaning) {
          storyEpMeaning.textContent = '';
          storyEpMeaning.style.display = 'none';
          if (storyEpMeaning.parentElement) storyEpMeaning.parentElement.style.display = 'none';
        }
      } else {
        if (storyEpJpBox) storyEpJpBox.style.display = 'none';
      }
      updateIzakayaReplayBtnUI();
      if (autoReadEnabled && step.jp) {
        playJapaneseOnly(step.jp, 0.82, step.voicePitch || 0.78);
      }
    } else if (step.jp && storyEpJpBox) {
      const rb = document.getElementById('izakayaBlindReplayBtn');
      if (rb) rb.style.display = 'none';
      storyEpJpBox.style.display = 'flex';
      appendAlignedUnits(storyEpAlignedWrap, step.kana_units, step.jp, step.romaji || '');
      if (storyEpMeaning) {
        storyEpMeaning.textContent = step.meaning || '';
        storyEpMeaning.style.display = '';
        if (storyEpMeaning.parentElement) storyEpMeaning.parentElement.style.display = '';
      }
      if (autoReadEnabled) {
        playJapaneseOnly(step.jp, 0.85, step.voicePitch || null);
      }
    } else {
      const rb = document.getElementById('izakayaBlindReplayBtn');
      if (rb) rb.style.display = 'none';
      if (storyEpJpBox) storyEpJpBox.style.display = 'none';
    }

    if (bottomDock) bottomDock.style.setProperty('display', 'none', 'important');
    if (voiceConfirmBar) voiceConfirmBar.style.display = 'none';
    storyEpisodeBackdrop.classList.add('open');
  }

  if (storyEpisodeBackdrop) {
    storyEpisodeBackdrop.addEventListener('click', (e) => {
      const vocabEl = e.target.closest('.vocab-term');
      if (vocabEl) {
        e.stopPropagation();
        openVocabDanmaku(vocabEl.getAttribute('data-vocab'));
        return;
      }
      const jpInlineEl = e.target.closest('.jp-inline-term');
      if (jpInlineEl) {
        e.stopPropagation();
        openJpPhraseDanmaku(jpInlineEl.getAttribute('data-jp'));
        return;
      }
    });
  }

  if (closeStoryEpBtn) {
    closeStoryEpBtn.addEventListener('click', () => {
      stopStoryVoiceRec();
      stopAllAudio();
      if (storyEpisodeBackdrop) storyEpisodeBackdrop.classList.remove('open');
      if (bottomDock) bottomDock.style.removeProperty('display');
    });
  }

  if (storyEpReplayNorm) {
    storyEpReplayNorm.addEventListener('click', () => {
      const ep = STORY_EPISODES[activeStoryEpKey];
      const step = ep && ep.steps[activeStoryEpStepIdx];
      if (step && step.jp) playJapaneseOnly(step.jp, 0.85);
    });
  }
  if (storyEpReplaySlow) {
    storyEpReplaySlow.addEventListener('click', () => {
      const ep = STORY_EPISODES[activeStoryEpKey];
      const step = ep && ep.steps[activeStoryEpStepIdx];
      if (step && step.jp) playJapaneseOnly(step.jp, 0.68);
    });
  }
  if (storyEpReplayUltra) {
    storyEpReplayUltra.addEventListener('click', () => {
      const ep = STORY_EPISODES[activeStoryEpKey];
      const step = ep && ep.steps[activeStoryEpStepIdx];
      if (step && step.jp) playJapaneseOnly(step.jp, 0.50);
    });
  }

  if (storyEpNextBtn) {
    storyEpNextBtn.addEventListener('click', () => {
      stopStoryVoiceRec();
      const ep = STORY_EPISODES[activeStoryEpKey];
      if (!ep) {
        if (storyEpisodeBackdrop) storyEpisodeBackdrop.classList.remove('open');
      if (bottomDock) bottomDock.style.removeProperty('display');
        return;
      }
      const _curStepObj = ep.steps[activeStoryEpStepIdx];
      const _isBranchEnding = Boolean(_curStepObj && (_curStepObj.id === 'cr_ch2_2a_care' || _curStepObj.id === 'cr_ch2_2b_door' || _curStepObj.isBranchEnding));
      if (ep.category === 'two_day_trip' && _isBranchEnding) {
        if (_curStepObj.nextEpisodeKey && STORY_EPISODES[_curStepObj.nextEpisodeKey]) {
          startStoryEpisode(_curStepObj.nextEpisodeKey, activeStoryIsReplayMode);
          return;
        }
        if (storyEpisodeBackdrop) storyEpisodeBackdrop.classList.remove('open');
        if (bottomDock) bottomDock.style.removeProperty('display');
        if (!activeStoryIsReplayMode) {
          twoDayTripQuestState.triggered = true;
          twoDayTripQuestState.completed = true;
          if (!Array.isArray(twoDayTripQuestState.unlockedEpisodes)) twoDayTripQuestState.unlockedEpisodes = [];
          if (!twoDayTripQuestState.unlockedEpisodes.includes('two_day_trip')) {
            twoDayTripQuestState.unlockedEpisodes.push('two_day_trip');
          }
          saveTwoDayTripQuestState();
          showToast('🎉 已完成「2 日遊」！已解鎖動物園、台場、淺草雷門、晴空塔自由進出！');
        }
        return;
      }
      if (!_isBranchEnding && activeStoryEpStepIdx + 1 < ep.steps.length) {
        if (ep.key === 'izakaya_sauce' && izakayaBlindFailedAll && ep.steps[activeStoryEpStepIdx].id === 'iz_okami_blind') {
          activeStoryEpStepIdx = ep.steps.length - 1;
          izakayaBlindFailedAll = false;
        } else {
          activeStoryEpStepIdx += 1;
        }
        renderStoryEpisodeStep(false);
      } else {
        if (storyEpisodeBackdrop) storyEpisodeBackdrop.classList.remove('open');
      if (bottomDock) bottomDock.style.removeProperty('display');
        if (activeStoryIsReplayMode) {
          stopAllAudio();
          showToast('已結束劇情回顧');
          return;
        }
        if (ep.category === 'workshop_shape') {
          workshopQuestState.shapeCompleted = true;
          workshopQuestState.shapeRoute = ep.key;
          if (!workshopQuestState.unlockedEpisodes.includes(ep.key)) {
            workshopQuestState.unlockedEpisodes.push(ep.key);
          }
          saveWorkshopQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '食物',
              tags: ['食物', '地點'],
              tagKey: 'story_workshop_shape_v2029',
              jpPhrase: 'ここは優しく押さえたほうがいいですか？',
              diaryText: ep.key === 'workshop_shape_a'
                ? '喺手作工坊整和菓子時花瓣壓扁，靈機一動改整小貓造型並向導師請教輕手按壓日文。'
                : '喺手作工坊整和菓子時花瓣壓扁，照原定花紋細心用工具修整補救。'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          const wsLoc = getLocationByScene(10);
          if (activeBgIndex !== 10) switchScene(10);
          if (wsLoc && wsLoc.openingTurn) {
            presentVnTurn(wsLoc.openingTurn, false, true);
          }
          showToast('🍡 已完成「同 Misaki 整季節和菓子」劇情！已解鎖茶席與手信抉擇');
          return;
        }
        if (ep.category === 'workshop_tea') {
          workshopQuestState.teaCompleted = true;
          workshopQuestState.teaRoute = ep.key;
          if (!workshopQuestState.unlockedEpisodes.includes(ep.key)) {
            workshopQuestState.unlockedEpisodes.push(ep.key);
          }
          saveWorkshopQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '食物',
              tags: ['食物', '地點'],
              tagKey: 'story_workshop_tea_v2029',
              jpPhrase: ep.key === 'workshop_tea_a' ? '抹茶と一緒にここで食べてもいいですか？' : '持ち帰り用の箱に入れていただけますか？',
              diaryText: ep.key === 'workshop_tea_a'
                ? '喺手作工坊完成和菓子後，坐喺茶席配抹茶即場品嚐並練習茶席日文。'
                : '喺手作工坊完成和菓子後，揀咗放入外帶盒帶返酒店留念。'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          const wsLoc = getLocationByScene(10);
          if (activeBgIndex !== 10) switchScene(10);
          if (wsLoc && wsLoc.openingTurn) {
            presentVnTurn(wsLoc.openingTurn, false, true);
          }
          showToast('🍵 已完成「抹茶茶席與外帶手信抉擇」劇情！');
          return;
        }

        if (ep.category === 'cafe_rain') {
          const routeFromState = (cafeRainQuestState.chosenRoute === 'cafe_rain_a' || cafeRainQuestState.chosenRoute === 'cafe_rain_b')
            ? cafeRainQuestState.chosenRoute
            : '';
          const unlockEpKey = (ep.key === 'cafe_rain_ch2')
            ? (routeFromState || 'cafe_rain_a')
            : ep.key;
          cafeRainQuestState.started = true;
          cafeRainQuestState.completed = true;
          cafeRainQuestState.chosenRoute = unlockEpKey;
          if (!Array.isArray(cafeRainQuestState.unlockedEpisodes)) {
            cafeRainQuestState.unlockedEpisodes = [];
          }
          if (!cafeRainQuestState.unlockedEpisodes.includes(unlockEpKey)) {
            cafeRainQuestState.unlockedEpisodes.push(unlockEpKey);
          }
          saveCafeRainQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '地點',
              tags: ['食物', '地點'],
              tagKey: ep.key === 'cafe_rain_a' ? 'story_cafe_rain_a_v1' : 'story_cafe_rain_b_v1',
              jpPhrase: ep.key === 'cafe_rain_a' ? '雨に濡れちゃったけど、すごく楽しいね！' : 'お薬、ドアの前に置いておくね。お大事に。',
              diaryText: ep.key === 'cafe_rain_a'
                ? '同 Misaki 去木系咖啡店食限定甜品時意外淋濕，之後喺雨中笑住跑返去，翌日再上門照顧佢食藥。'
                : '去木系咖啡店時意外令 Misaki 淋濕失落離去，翌日去到 203 室門口留低感冒藥同祝福紙條。'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          setGameHour(10);
          switchScene(5);
          const hotelLoc = getLocationByScene(5);
          if (hotelLoc && hotelLoc.openingTurn) {
            presentVnTurn(hotelLoc.openingTurn, true);
          }
          showToast('☕ 已完成木系咖啡店雨天任務！（已返回酒店大堂 10:00）');
          return;
        }

        if (ep.category === 'izakaya') {
          izakayaQuestState.completed = true;
          if (!Array.isArray(izakayaQuestState.unlockedEpisodes)) {
            izakayaQuestState.unlockedEpisodes = [];
          }
          if (!izakayaQuestState.unlockedEpisodes.includes(ep.key)) {
            izakayaQuestState.unlockedEpisodes.push(ep.key);
          }
          saveIzakayaQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '食物',
              tags: ['食物', '地點'],
              tagKey: 'story_izakaya_sauce_v217',
              jpPhrase: 'はい、ぜひお願いします！',
              diaryText: '夜晚喺居酒屋遇到神秘嘅最後一份秘製醬汁，Misaki 返到嚟超驚喜同開心！'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          const izLoc = getLocationByScene(6);
          if (activeBgIndex !== 6) switchScene(6);
          if (izLoc && izLoc.openingTurn) {
            presentVnTurn(izLoc.openingTurn, false, true);
          }
          showToast('🏮 已完成居酒屋夜晚限定任務「神秘的最後一份」！');
          return;
        }
        if (ep.category === 'koban') {
          kobanQuestState.completed = true;
          kobanQuestState.chosenRoute = ep.key;
          if (!Array.isArray(kobanQuestState.unlockedEpisodes)) {
            kobanQuestState.unlockedEpisodes = [];
          }
          if (!kobanQuestState.unlockedEpisodes.includes(ep.key)) {
            kobanQuestState.unlockedEpisodes.push(ep.key);
          }
          saveKobanQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '地點',
              tags: ['地點', '用品'],
              tagKey: 'story_koban_v2020',
              jpPhrase: ep.key === 'koban_a' ? 'すみません、友達がスマホをなくしました。' : 'SIMフリーのスマホはありますか？',
              diaryText: ep.key === 'koban_a'
                ? '同 Misaki 經歷池袋畫稿 Deadline 危機！獨自去交番用日文幫佢尋回舊手機，晚上喺池袋駅東口感動重逢。'
                : 'Misaki 趕畫稿 Deadline 唔見咗部電話，特登喺池袋電器舖買咗部新電話俾佢，晚上喺池袋駅東口會合。'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          setGameHour(22);
          const ikeLoc = getLocationByScene(4);
          if (activeBgIndex !== 4) switchScene(4);
          if (ikeLoc && ikeLoc.openingTurn) {
            presentVnTurn(ikeLoc.openingTurn, false, true);
          }
          showToast('📱 已完成「Misaki 嘅畫稿危機與失蹤手機」劇情！（時間已來到 22:00）');
          return;
        }
        if (ep.category === 'drugstore') {
          drugstoreQuestState.completed = true;
          drugstoreQuestState.chosenRoute = ep.key;
          if (!Array.isArray(drugstoreQuestState.unlockedEpisodes)) {
            drugstoreQuestState.unlockedEpisodes = [];
          }
          if (!drugstoreQuestState.unlockedEpisodes.includes(ep.key)) {
            drugstoreQuestState.unlockedEpisodes.push(ep.key);
          }
          saveDrugstoreQuestState();
          if (typeof window.upsertMisakiDiaryEntry === 'function') {
            window.upsertMisakiDiaryEntry({
              category: '美妝',
              tags: ['美妝', '地點'],
              tagKey: 'story_drugstore_v2019',
              jpPhrase: 'すみません、この商品の在庫はありますか？',
              diaryText: '同 Misaki 喺藥妝店完成掃貨攻略！學識用「在庫はありますか？」問店員庫存，仲認得「詰め替え用（補充裝）」。'
            });
            if (typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
          }
          const dsLoc = getLocationByScene(8);
          if (activeBgIndex !== 8) switchScene(8);
          if (dsLoc && dsLoc.openingTurn) {
            presentVnTurn(dsLoc.openingTurn, false, true);
          }
          showToast('💄 已完成「與 Misaki 嘅藥妝店掃貨攻略」劇情！');
          return;
        }
        if (ep.category === 'ikebukuro') {
          ikebukuroQuestState.completed = true;
          ikebukuroQuestState.chosenRoute = ep.key;
          if (!Array.isArray(ikebukuroQuestState.unlockedEpisodes)) {
            ikebukuroQuestState.unlockedEpisodes = [];
          }
          if (!ikebukuroQuestState.unlockedEpisodes.includes(ep.key)) {
            ikebukuroQuestState.unlockedEpisodes.push(ep.key);
          }
          saveIkebukuroQuestState();
          const ikeLoc = getLocationByScene(4);
          if (activeBgIndex !== 4) switchScene(4);
          if (ikeLoc && ikeLoc.openingTurn) {
            presentVnTurn(ikeLoc.openingTurn, false, true);
          }
          showToast('🐠 已完成「與 Misaki 去水族館」劇情！');
          return;
        }
        const targetSceneNum = Number(ep.nextScene) || 5;
        switchScene(targetSceneNum);
        const destLoc = getLocationByScene(targetSceneNum);
        if (destLoc && destLoc.openingTurn) {
          presentVnTurn(destLoc.openingTurn, true);
        }
      }
    });
  }

  function startStoryEpisode(epKey, isReplay = false) {
    if (!STORY_EPISODES[epKey]) return;
    activeStoryEpKey = epKey;
    activeStoryEpStepIdx = 0;
    activeStoryIsReplayMode = Boolean(isReplay);
    renderStoryEpisodeStep(true);
  }

  function handleStoryChoiceSelect(choiceObj) {
    if (!choiceObj) return;
    if (choiceObj.value === 'two_day_trip_go') {
      startStoryEpisode('two_day_trip_d1_s1', false);
      return;
    }
    if (choiceObj.value === 'two_day_trip_later') {
      presentVnTurn({
        emotion: 'neutral',
        cantonese_chat: '好呀！咁等你準備好再隨時出發啦～',
        japanese_demo: 'うん、準備ができたらまた出発しようね！',
        romaji: 'Un, junbi ga dekitara mata shuppatsu shiyō ne!',
        kana_units: [['う', 'u'], ['ん', 'n'], ['、', ''], ['準備', 'junbi'], ['が', 'ga'], ['で', 'de'], ['き', 'ki'], ['た', 'ta'], ['ら', 'ra'], ['ま', 'ma'], ['た', 'ta'], ['出発', 'shuppatsu'], ['し', 'shi'], ['よ', 'yo'], ['う', 'u'], ['ね', 'ne'], ['！', '']],
        cantonese_meaning: '【同行口語】「好呀，等你準備好再一齊出發啦！」',
        cantonese_followup: '',
        _skipBacklog: true
      }, true, false);
      return;
    }
    if (choiceObj.value === 'cafe_rain_yes') {
      cafeRainQuestState.started = true;
      saveCafeRainQuestState();
      const goTurn = {
        emotion: 'happy',
        cantonese_chat: '我要返一返屋企先，轉頭係咖啡店等~',
        japanese_demo: '一度お家に帰るね、あとでカフェで待っててね！',
        romaji: 'Ichido ouchi ni kaeru ne, ato de kafe de mattete ne!',
        kana_units: [
          ['一度', 'ichido'], ['お', 'o'], ['家', 'uchi'], ['に', 'ni'],
          ['帰', 'kae'], ['る', 'ru'], ['ね', 'ne'], ['、', ''],
          ['あ', 'a'], ['と', 'to'], ['で', 'de'],
          ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
          ['待', 'ma'], ['って', 'tte'], ['て', 'te'], ['ね', 'ne'], ['！', '']
        ],
        cantonese_meaning: '【同行口語】「我返一返屋企先，轉頭喺咖啡店等我呀！」',
        cantonese_followup: '',
        _skipBacklog: true
      };
      presentVnTurn(goTurn, true, true);
      (() => {
        let _opened = false;
        const _findSprites = () => {
          const selectors = ['#charSprite', '#charImg', '#vnCharImg', '#characterImg', '.char-sprite', '.vn-char', '.character-sprite', '.character-layer img'];
          const found = [];
          selectors.forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
              if (el && !found.includes(el)) found.push(el);
            });
          });
          return found;
        };
        const _fadeAndOpen = () => {
          if (_opened) return;
          _opened = true;
          const sprites = _findSprites();
          sprites.forEach(el => {
            el.style.transition = 'opacity 0.9s ease';
            el.style.opacity = '0';
          });
          setTimeout(() => {
            startStoryEpisode('cafe_rain_a', false);
            sprites.forEach(el => {
              el.style.opacity = '1';
              el.style.transition = '';
            });
          }, 950);
        };
        const _fallbackTimer = setTimeout(_fadeAndOpen, 4200);
        try {
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            let _sawSpeaking = false;
            const _poll = setInterval(() => {
              if (window.speechSynthesis.speaking) {
                _sawSpeaking = true;
              } else if (_sawSpeaking) {
                clearInterval(_poll);
                clearTimeout(_fallbackTimer);
                setTimeout(_fadeAndOpen, 350);
              }
            }, 120);
            setTimeout(() => clearInterval(_poll), 4200);
          }
        } catch (e) {}
      })();
      return;
    }
    if (choiceObj.value === 'cafe_rain_later') {
      const laterTurn = {
        emotion: 'neutral',
        cantonese_chat: '好呀！咁下次先再約啦~',
        japanese_demo: 'うん！じゃあまた今度約束しようね！',
        romaji: 'Un! Jā mata kondo yakusoku shiyō ne!',
        kana_units: [
          ['う', 'u'], ['ん', 'n'], ['！', ''],
          ['じゃ', 'jā'], ['あ', ''], ['ま', 'ma'], ['た', 'ta'],
          ['今度', 'kondo'],
          ['約束', 'yakusoku'], ['し', 'shi'], ['よ', 'yo'], ['う', 'u'], ['ね', 'ne'], ['！', '']
        ],
        cantonese_meaning: '【同行口語】「好呀！咁下次再約啦！」',
        cantonese_followup: '',
        _skipBacklog: true
      };
      presentVnTurn(laterTurn, true, true);
      (async () => {
        try {
          if (autoReadEnabled) {
            await playJapaneseOnly(laterTurn.japanese_demo, 0.85);
            await waitMs(450);
          } else {
            await waitMs(1800);
          }
          if (activeFreeSceneKey) {
            const _fsCur = FREE_SCENES.find(s => s.key === activeFreeSceneKey);
            if (_fsCur) {
              const _fsTurn = (visitedFreeScenes.has(_fsCur.key) && _fsCur.revisitTurn) ? _fsCur.revisitTurn : _fsCur.openingTurn;
              if (_fsTurn) presentVnTurn(_fsTurn, true);
            }
          } else {
            const _curLoc = getLocationByScene(activeBgIndex);
            if (_curLoc && _curLoc.openingTurn) {
              presentVnTurn(_curLoc.openingTurn, true);
            }
          }
        } catch (e) {}
      })();
      return;
    }
    const chosenVal = choiceObj.value === 'bus' ? 'bus' : 'nex';
    airportQuestState.selectedTransport = chosenVal;
    airportQuestState.completed = true;
    if (!Array.isArray(airportQuestState.unlockedEpisodes)) {
      airportQuestState.unlockedEpisodes = [];
    }
    if (!airportQuestState.unlockedEpisodes.includes(chosenVal)) {
      airportQuestState.unlockedEpisodes.push(chosenVal);
    }
    saveAirportQuestState();

    // 更新主畫面按鈕解鎖狀態
    if (currentTurnData) {
      presentVnTurn({ ...currentTurnData, storyChoices: [] }, false, true);
    }

    startStoryEpisode(chosenVal, false);
  }

  // 劇情回顧彈窗邏輯
  const openStoryReplayBtn = document.getElementById('openStoryReplayBtn');
  const storyReplayModal = document.getElementById('storyReplayModal');
  const closeStoryReplayModalBtn = document.getElementById('closeStoryReplayModalBtn');
  const storyReplayList = document.getElementById('storyReplayList');

  function renderStoryReplayList() {
    if (!storyReplayList) return;
    cafeRainQuestState = loadCafeRainQuestState();
    storyReplayList.innerHTML = '';
    const airportUnlocked = Array.isArray(airportQuestState.unlockedEpisodes) ? airportQuestState.unlockedEpisodes : [];
    const ikeUnlocked = Array.isArray(ikebukuroQuestState.unlockedEpisodes) ? ikebukuroQuestState.unlockedEpisodes : [];
    const dsUnlocked = Array.isArray(drugstoreQuestState.unlockedEpisodes) ? drugstoreQuestState.unlockedEpisodes : [];
    const kbUnlocked = Array.isArray(kobanQuestState.unlockedEpisodes) ? kobanQuestState.unlockedEpisodes : [];
    const izUnlocked = Array.isArray(izakayaQuestState.unlockedEpisodes) ? izakayaQuestState.unlockedEpisodes : [];
    const crUnlocked = Array.isArray(cafeRainQuestState.unlockedEpisodes) ? cafeRainQuestState.unlockedEpisodes : [];
    const wsUnlocked = Array.isArray(workshopQuestState.unlockedEpisodes) ? workshopQuestState.unlockedEpisodes : [];
    const episodeOrder = ['nex', 'bus', 'aquarium_a', 'aquarium_b', 'drugstore_a', 'drugstore_b', 'workshop_shape_a', 'workshop_shape_b', 'workshop_tea_a', 'workshop_tea_b', 'koban_a', 'koban_b', 'izakaya_sauce', 'cafe_rain_a', 'cafe_rain_b'];

    episodeOrder.forEach(epKey => {
      const ep = STORY_EPISODES[epKey];
      if (!ep) return;
      const isUnlocked = ep.category === 'ikebukuro'
        ? (ikeUnlocked.includes(epKey) || ikebukuroQuestState.chosenRoute === epKey)
        : ep.category === 'drugstore'
          ? (dsUnlocked.includes(epKey) || drugstoreQuestState.chosenRoute === epKey)
          : ep.category === 'koban'
            ? (kbUnlocked.includes(epKey) || kobanQuestState.chosenRoute === epKey)
            : ep.category === 'izakaya'
              ? (izUnlocked.includes(epKey) || Boolean(izakayaQuestState.completed))
              : ep.category === 'cafe_rain'
                ? (crUnlocked.includes(epKey) || cafeRainQuestState.chosenRoute === epKey)
                : ep.category === 'workshop_shape'
                  ? (wsUnlocked.includes(epKey) || workshopQuestState.shapeRoute === epKey)
                  : ep.category === 'workshop_tea'
                    ? (wsUnlocked.includes(epKey) || workshopQuestState.teaRoute === epKey)
                    : (airportUnlocked.includes(epKey) || airportQuestState.selectedTransport === epKey);

      const card = document.createElement('div');
      card.className = 'fav-item-card';
      card.style.opacity = isUnlocked ? '1' : '0.62';
      card.style.borderColor = isUnlocked ? 'rgba(244, 114, 182, 0.48)' : 'rgba(148, 163, 184, 0.28)';

      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:10px;';

      if (isUnlocked) {
        const thumb = document.createElement('img');
        thumb.src = ep.thumb;
        thumb.alt = ep.replayTitle;
        thumb.style.cssText = 'width:92px;height:52px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.16);flex-shrink:0;';
        row.appendChild(thumb);
      } else {
        const mysteryBox = document.createElement('div');
        mysteryBox.style.cssText = 'width:92px;height:52px;background:#000000;border-radius:8px;border:1px solid rgba(148,163,184,0.32);flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:20px;font-weight:800;user-select:none;';
        mysteryBox.textContent = '？';
        row.appendChild(mysteryBox);
      }

      const meta = document.createElement('div');
      meta.style.cssText = 'flex:1;min-width:0;';

      const titleEl = document.createElement('div');
      titleEl.style.cssText = 'font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:2px;';
      titleEl.textContent = isUnlocked ? ep.replayTitle : '???';
      meta.appendChild(titleEl);

      if (isUnlocked) {
        const descEl = document.createElement('div');
        descEl.style.cssText = 'font-size:11.5px;color:#cbd5e1;line-height:1.38;';
        descEl.textContent = ep.replayDesc;
        meta.appendChild(descEl);
      }

      row.appendChild(meta);
      card.appendChild(row);

      const actionWrap = document.createElement('div');
      actionWrap.style.cssText = 'display:flex;justify-content:flex-end;margin-top:2px;';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'log-play-btn';
      if (isUnlocked) {
        playBtn.style.cssText = 'background:linear-gradient(135deg,rgba(236,72,153,0.32),rgba(147,51,234,0.36));border-color:rgba(251,207,232,0.55);color:#ffffff;padding:5px 12px;';
        playBtn.textContent = '▶ 開始回顧劇情';
        playBtn.addEventListener('click', () => {
          if (storyReplayModal) storyReplayModal.classList.remove('open');
          startStoryEpisode(epKey, true);
        });
      } else {
        playBtn.disabled = true;
        playBtn.style.cssText = 'background:rgba(148,163,184,0.15);border-color:rgba(148,163,184,0.3);color:#94a3b8;cursor:not-allowed;';
        playBtn.textContent = '🔒 未解鎖';
      }
      actionWrap.appendChild(playBtn);
      card.appendChild(actionWrap);

      storyReplayList.appendChild(card);
    });
  }

  if (openStoryReplayBtn && storyReplayModal) {
    openStoryReplayBtn.addEventListener('click', () => {
      settingsModal.classList.remove('open');
      renderStoryReplayList();
      storyReplayModal.classList.add('open');
    });
  }
  if (closeStoryReplayModalBtn && storyReplayModal) {
    closeStoryReplayModalBtn.addEventListener('click', () => {
      storyReplayModal.classList.remove('open');
    });
  }
  if (storyReplayModal) {
    storyReplayModal.addEventListener('click', (e) => {
      if (e.target === storyReplayModal) {
        storyReplayModal.classList.remove('open');
      }
    });
  }

  const resetAirportQuestBtn = document.getElementById('resetAirportQuestBtn');
  if (resetAirportQuestBtn) {
    resetAirportQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(airportQuestState.unlockedEpisodes) ? airportQuestState.unlockedEpisodes.slice() : [];
      airportQuestState = { clickedPrompts: [], completed: false, selectedTransport: '', unlockedEpisodes: keptUnlocked };
      saveAirportQuestState();
      switchScene(3);
      const airportLoc = getLocationByScene(3);
      if (airportLoc && airportLoc.openingTurn) {
        presentVnTurn(airportLoc.openingTurn, false);
      }
      showToast('🔄 已重設機場交通櫃台任務進度');
    });
  }

  const resetIkebukuroQuestBtn = document.getElementById('resetIkebukuroQuestBtn');
  if (resetIkebukuroQuestBtn) {
    resetIkebukuroQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(ikebukuroQuestState.unlockedEpisodes) ? ikebukuroQuestState.unlockedEpisodes.slice() : [];
      ikebukuroQuestState = { triggered: false, completed: false, chosenRoute: '', unlockedEpisodes: keptUnlocked };
      saveIkebukuroQuestState();
      if (!activeFreeSceneKey && activeBgIndex === 4) {
        const ikeLoc = getLocationByScene(4);
        if (ikeLoc && ikeLoc.openingTurn) {
          presentVnTurn(ikeLoc.openingTurn, false);
        }
      }
      showToast('🔄 已重設池袋水族館任務進度');
    });
  }


  const resetDrugstoreQuestBtn = document.getElementById('resetDrugstoreQuestBtn');
  if (resetDrugstoreQuestBtn) {
    resetDrugstoreQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(drugstoreQuestState.unlockedEpisodes) ? drugstoreQuestState.unlockedEpisodes.slice() : [];
      drugstoreQuestState = { clickedPrompts: [], completed: false, chosenRoute: '', unlockedEpisodes: keptUnlocked };
      saveDrugstoreQuestState();
      if (!activeFreeSceneKey && activeBgIndex === 8) {
        const dsLoc = getLocationByScene(8);
        if (dsLoc && dsLoc.openingTurn) {
          presentVnTurn(dsLoc.openingTurn, false);
        }
      }
      showToast('🔄 已重設藥妝店任務進度');
    });
  }


  const resetKobanQuestBtn = document.getElementById('resetKobanQuestBtn');
  if (resetKobanQuestBtn) {
    resetKobanQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(kobanQuestState.unlockedEpisodes) ? kobanQuestState.unlockedEpisodes.slice() : [];
      kobanQuestState = { completed: false, chosenRoute: '', unlockedEpisodes: keptUnlocked };
      saveKobanQuestState();
      if (!activeFreeSceneKey && activeBgIndex === 4 && canTriggerKobanQuestOnIkebukuroEnter()) {
        openSuddenStoryPrompt('koban_a');
      }
      showToast('🔄 已重設手機失蹤任務進度');
    });
  }


  const resetCafeRainQuestBtn = document.getElementById('resetCafeRainQuestBtn');
  if (resetCafeRainQuestBtn) {
    resetCafeRainQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(cafeRainQuestState.unlockedEpisodes) ? cafeRainQuestState.unlockedEpisodes.slice() : [];
      cafeRainMorningAskedThisCycle = false;
      cafeRainQuestState = { started: false, completed: false, chosenRoute: '', unlockedEpisodes: keptUnlocked };
      saveCafeRainQuestState();
      showToast('🔄 已重設木系咖啡店雨天任務進度（下個 10:00 將再次詢問）');
    });
  }

  const resetIzakayaQuestBtn = document.getElementById('resetIzakayaQuestBtn');
  if (resetIzakayaQuestBtn) {
    resetIzakayaQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(izakayaQuestState.unlockedEpisodes) ? izakayaQuestState.unlockedEpisodes.slice() : [];
      izakayaQuestState = { completed: false, unlockedEpisodes: keptUnlocked };
      saveIzakayaQuestState();
      if (!activeFreeSceneKey && activeBgIndex === 6 && canTriggerIzakayaQuestOnEnter()) {
        openSuddenStoryPrompt('izakaya_sauce');
      }
      showToast('🔄 已重設居酒屋任務進度');
    });
  }

  const resetWorkshopQuestBtn = document.getElementById('resetWorkshopQuestBtn');
  if (resetWorkshopQuestBtn) {
    resetWorkshopQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(workshopQuestState.unlockedEpisodes) ? workshopQuestState.unlockedEpisodes.slice() : [];
      workshopQuestState = {
        clickedPrompts: [],
        shapeCompleted: false,
        shapeRoute: '',
        teaCompleted: false,
        teaRoute: '',
        unlockedEpisodes: keptUnlocked
      };
      saveWorkshopQuestState();
      if (!activeFreeSceneKey && activeBgIndex === 10) {
        const wsLoc = getLocationByScene(10);
        if (wsLoc && wsLoc.openingTurn) {
          presentVnTurn(wsLoc.openingTurn, false);
        }
      }
      showToast('🔄 已重設手作工坊任務進度');
    });
  }

  const resetTwoDayTripQuestBtn = document.getElementById('resetTwoDayTripQuestBtn');
  if (resetTwoDayTripQuestBtn) {
    resetTwoDayTripQuestBtn.addEventListener('click', () => {
      const keptUnlocked = Array.isArray(twoDayTripQuestState.unlockedEpisodes) ? twoDayTripQuestState.unlockedEpisodes.slice() : [];
      twoDayTripQuestState = { triggered: false, completed: false, unlockedEpisodes: keptUnlocked };
      saveTwoDayTripQuestState();
      if (scenePickerBackdrop && scenePickerBackdrop.classList.contains('open')) {
        renderScenePickerTab(scenePickerActiveTab);
      }
      showToast('🔄 已重設 2 日遊任務進度（13–16 號場景已重新上鎖）');
    });
  }

  const resetGameTimeBtn = document.getElementById('resetGameTimeBtn');
  if (resetGameTimeBtn) {
    resetGameTimeBtn.addEventListener('click', () => {
      setGameHour(10);
      showToast('🕙 已將時間重設為 10:00（白天）');
    });
  }

  const choicesContainer = document.getElementById('choicesContainer');

  let currentTurnData = null;
  let typingTimer = null;
  let isTyping = false;
  const backlogHistory = [];

  function finishTypingImmediately() {
    if (!isTyping || !currentTurnData) return;
    clearInterval(typingTimer);
    typingTimer = null;
    isTyping = false;
    chatLineText.innerHTML = formatInteractiveText(currentTurnData.cantonese_chat);
    followupLineText.innerHTML = formatInteractiveText(currentTurnData.cantonese_followup);
    if (storyChoicesContainer && Array.isArray(currentTurnData.storyChoices) && currentTurnData.storyChoices.length) {
      storyChoicesContainer.style.display = 'flex';
    }
  }

  document.getElementById('dialogueBox').addEventListener('click', (e) => {
    const vocabEl = e.target.closest('.vocab-term');
    if (vocabEl) {
      e.stopPropagation();
      finishTypingImmediately();
      openVocabDanmaku(vocabEl.getAttribute('data-vocab'));
      return;
    }
    const jpInlineEl = e.target.closest('.jp-inline-term');
    if (jpInlineEl) {
      e.stopPropagation();
      finishTypingImmediately();
      openJpPhraseDanmaku(jpInlineEl.getAttribute('data-jp'));
      return;
    }
    if (e.target.closest('button')) return;
    finishTypingImmediately();
  });

  const dialogueHintBtn = document.getElementById('dialogueHintBtn');
  const hintDanmakuBackdrop = document.getElementById('hintDanmakuBackdrop');
  const closeHintDanmakuBtn = document.getElementById('closeHintDanmakuBtn');

  if (dialogueHintBtn && hintDanmakuBackdrop) {
    dialogueHintBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finishTypingImmediately();
      hintDanmakuBackdrop.classList.add('open');
    });
  }
  if (closeHintDanmakuBtn && hintDanmakuBackdrop) {
    closeHintDanmakuBtn.addEventListener('click', () => {
      hintDanmakuBackdrop.classList.remove('open');
    });
  }
  if (hintDanmakuBackdrop) {
    hintDanmakuBackdrop.addEventListener('click', (e) => {
      if (e.target === hintDanmakuBackdrop) {
        hintDanmakuBackdrop.classList.remove('open');
      }
    });
  }

  const FAVORITES_STORAGE_KEY = 'misaki_saved_favorites_v1';
  const dialogueFavBtn = document.getElementById('dialogueFavBtn');
  const openFavoritesBtn = document.getElementById('openFavoritesBtn');
  const favoritesModal = document.getElementById('favoritesModal');
  const closeFavoritesBtn = document.getElementById('closeFavoritesBtn');
  const favoritesCountLabel = document.getElementById('favoritesCountLabel');
  const favoritesList = document.getElementById('favoritesList');
  const clearAllFavoritesBtn = document.getElementById('clearAllFavoritesBtn');

  function getSavedFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavoritesList(list) {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list.slice(0, 100)));
    } catch (e) {
      showToast('儲存空間已滿，未能寫入收藏');
    }
    syncFavoritesCountUI();
  }

  function buildTurnFingerprint(turn) {
    if (!turn) return '';
    return `${String(turn.cantonese_chat || '').trim()}|${String(turn.japanese_demo || '').trim()}|${String(turn.cantonese_followup || '').trim()}`;
  }

  function isTurnFavorited(turn) {
    const fp = buildTurnFingerprint(turn);
    if (!fp) return false;
    return getSavedFavorites().some(item => item.fingerprint === fp);
  }

  function syncFavoritesCountUI() {
    const count = getSavedFavorites().length;
    if (openFavoritesBtn) {
      openFavoritesBtn.textContent = `⭐ 已收藏（${count} 則）`;
    }
    if (favoritesCountLabel) {
      favoritesCountLabel.textContent = `共 ${count} 則收藏（儲存於本機瀏覽器）`;
    }
    if (dialogueFavBtn) {
      const saved = isTurnFavorited(currentTurnData);
      dialogueFavBtn.classList.toggle('saved', saved);
      dialogueFavBtn.textContent = saved ? '★ 已收藏' : '☆ 收藏';
    }
  }

  function formatFavTimestamp() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  function toggleCurrentTurnFavorite() {
    if (!currentTurnData) return;
    const fp = buildTurnFingerprint(currentTurnData);
    if (!fp) return;
    const list = getSavedFavorites();
    const existingIdx = list.findIndex(item => item.fingerprint === fp);
    if (existingIdx !== -1) {
      list.splice(existingIdx, 1);
      saveFavoritesList(list);
      showToast('已取消收藏此則內容');
      return;
    }
    const _sceneCtxFav = getCurrentSceneContext();
    const emoKey = currentTurnData.emotion || 'neutral';
    const emoLabel = currentTurnData._isNewsDiscussion
      ? `📰 新聞討論 · ${EMOTION_LABELS[emoKey] || '✨ 期待'}`
      : (EMOTION_LABELS[emoKey] || '😊 微笑');

    const favRecord = {
      id: 'fav_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      fingerprint: fp,
      savedAt: formatFavTimestamp(),
      scene: _sceneCtxFav.kind === 'free' ? _sceneCtxFav.key : _sceneCtxFav.sceneNum,
      sceneTag: _sceneCtxFav.tagText || (sceneTag ? sceneTag.textContent : '📍 東京街頭（目黑川）'),
      emotion: emoKey,
      emotionLabel: emoLabel,
      isNewsDiscussion: Boolean(currentTurnData._isNewsDiscussion),
      cantonese_chat: String(currentTurnData.cantonese_chat || ''),
      japanese_demo: String(currentTurnData.japanese_demo || ''),
      romaji: String(currentTurnData.romaji || ''),
      kana_units: Array.isArray(currentTurnData.kana_units) ? currentTurnData.kana_units : [],
      cantonese_meaning: String(currentTurnData.cantonese_meaning || ''),
      cantonese_followup: String(currentTurnData.cantonese_followup || '')
    };
    list.unshift(favRecord);
    saveFavoritesList(list);
    showToast('⭐ 已完整收藏目前對話內容！');
  }

  function renderFavoritesList() {
    if (!favoritesList) return;
    const list = getSavedFavorites();
    syncFavoritesCountUI();
    favoritesList.innerHTML = '';

    if (!list.length) {
      const emptyDiv = document.createElement('div');
      emptyDiv.style.cssText = 'padding:18px 12px;text-align:center;color:#94a3b8;font-size:12.5px;border-radius:10px;background:rgba(15,23,42,0.6);';
      emptyDiv.textContent = '暫時未有已收藏內容。喺對話框右下角按「☆ 收藏」，即可完整保存該畫面嘅廣東話對白、五十音、羅馬音、意思同追問！';
      favoritesList.appendChild(emptyDiv);
      return;
    }

    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'fav-item-card';

      // Top meta row: scene + emotion + timestamp
      const topRow = document.createElement('div');
      topRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:11px;';
      const leftBadges = document.createElement('div');
      leftBadges.style.cssText = 'display:flex;align-items:center;gap:5px;flex-wrap:wrap;';
      const scBadge = document.createElement('span');
      scBadge.style.cssText = 'padding:2px 7px;border-radius:999px;background:rgba(251,191,36,0.16);border:1px solid rgba(251,191,36,0.35);color:#fde68a;font-weight:600;';
      scBadge.textContent = item.sceneTag || '📍 東京街頭';
      const emoSpan = document.createElement('span');
      emoSpan.style.cssText = 'padding:2px 7px;border-radius:999px;background:rgba(244,114,182,0.16);border:1px solid rgba(244,114,182,0.35);color:#fbcfe8;font-weight:600;';
      emoSpan.textContent = item.emotionLabel || '😊 微笑';
      leftBadges.appendChild(scBadge);
      leftBadges.appendChild(emoSpan);

      const timeSpan = document.createElement('span');
      timeSpan.style.cssText = 'color:#94a3b8;font-size:10.5px;';
      timeSpan.textContent = item.savedAt || '';
      topRow.appendChild(leftBadges);
      topRow.appendChild(timeSpan);
      card.appendChild(topRow);

      // 1. Cantonese chat
      const chatDiv = document.createElement('div');
      chatDiv.style.cssText = 'font-size:13px;line-height:1.45;color:#f8fafc;word-break:break-word;';
      chatDiv.textContent = item.cantonese_chat;
      card.appendChild(chatDiv);

      // 2. Japanese aligned units + Meaning box (same visual structure as Fig 1)
      const jpBox = document.createElement('div');
      jpBox.className = 'jp-card';
      jpBox.style.marginTop = '2px';

      const jpLine = document.createElement('div');
      jpLine.className = 'jp-line';
      const bJp = document.createElement('span');
      bJp.className = 'badge b-jp';
      bJp.textContent = '五十音';
      const alignedWrap = document.createElement('div');
      alignedWrap.className = 'jp-aligned-wrap';
      appendAlignedUnits(alignedWrap, item.kana_units, item.japanese_demo, item.romaji);
      jpLine.appendChild(bJp);
      jpLine.appendChild(alignedWrap);

      const cnLine = document.createElement('div');
      cnLine.className = 'jp-line';
      const bCn = document.createElement('span');
      bCn.className = 'badge b-cn';
      bCn.textContent = '意思';
      const cnText = document.createElement('span');
      cnText.className = 'jp-cn';
      cnText.textContent = item.cantonese_meaning;
      cnLine.appendChild(bCn);
      cnLine.appendChild(cnText);

      const voiceRow = document.createElement('div');
      voiceRow.className = 'voice-row';

      const btnNorm = document.createElement('button');
      btnNorm.type = 'button';
      btnNorm.className = 'v-btn v-norm';
      btnNorm.textContent = '🔊 重播';
      btnNorm.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.85));

      const btnSlow = document.createElement('button');
      btnSlow.type = 'button';
      btnSlow.className = 'v-btn v-slow';
      btnSlow.textContent = '🐢 慢速';
      btnSlow.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.68));

      const btnUltra = document.createElement('button');
      btnUltra.type = 'button';
      btnUltra.className = 'v-btn v-ultra';
      btnUltra.textContent = '🐌 超慢速';
      btnUltra.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.50));

      voiceRow.appendChild(btnNorm);
      voiceRow.appendChild(btnSlow);
      voiceRow.appendChild(btnUltra);

      jpBox.appendChild(jpLine);
      jpBox.appendChild(cnLine);
      jpBox.appendChild(voiceRow);
      card.appendChild(jpBox);

      // 3. Cantonese followup
      if (item.cantonese_followup) {
        const fuDiv = document.createElement('div');
        fuDiv.style.cssText = 'font-size:12.5px;line-height:1.42;color:#e2e8f0;word-break:break-word;';
        fuDiv.textContent = item.cantonese_followup;
        card.appendChild(fuDiv);
      }

      // 4. Footer actions: restore to stage + delete
      const footerActions = document.createElement('div');
      footerActions.style.cssText = 'display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:2px;';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'log-play-btn';
      loadBtn.style.cssText = 'background:rgba(52,211,153,0.16);border-color:rgba(52,211,153,0.45);color:#6ee7b7;';
      loadBtn.textContent = '↩️ 載入到對話框';
      loadBtn.addEventListener('click', () => {
        if (favoritesModal) favoritesModal.classList.remove('open');
        if (typeof item.scene === 'number' && validSceneNums.includes(item.scene) && (activeFreeSceneKey || item.scene !== activeBgIndex)) {
          switchScene(item.scene);
        }
        presentVnTurn({
          emotion: item.emotion || 'neutral',
          cantonese_chat: item.cantonese_chat,
          japanese_demo: item.japanese_demo,
          romaji: item.romaji,
          kana_units: item.kana_units,
          cantonese_meaning: item.cantonese_meaning,
          cantonese_followup: item.cantonese_followup,
          _isNewsDiscussion: Boolean(item.isNewsDiscussion)
        }, false, true);
        showToast('已載入收藏內容到對話框');
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'log-play-btn';
      delBtn.style.cssText = 'background:rgba(239,68,68,0.16);border-color:rgba(248,113,113,0.45);color:#fca5a5;';
      delBtn.textContent = '🗑️ 刪除';
      delBtn.addEventListener('click', () => {
        const nextList = getSavedFavorites().filter(f => f.id !== item.id);
        saveFavoritesList(nextList);
        renderFavoritesList();
        showToast('已刪除此則收藏');
      });

      footerActions.appendChild(loadBtn);
      footerActions.appendChild(delBtn);
      card.appendChild(footerActions);

      favoritesList.appendChild(card);
    });
  }

  if (dialogueFavBtn) {
    dialogueFavBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finishTypingImmediately();
      toggleCurrentTurnFavorite();
    });
  }

  if (openFavoritesBtn && favoritesModal) {
    openFavoritesBtn.addEventListener('click', () => {
      settingsModal.classList.remove('open');
      renderFavoritesList();
      favoritesModal.classList.add('open');
    });
  }

  if (closeFavoritesBtn && favoritesModal) {
    closeFavoritesBtn.addEventListener('click', () => {
      favoritesModal.classList.remove('open');
    });
  }

  if (favoritesModal) {
    favoritesModal.addEventListener('click', (e) => {
      if (e.target === favoritesModal) {
        favoritesModal.classList.remove('open');
      }
    });
  }

  if (clearAllFavoritesBtn) {
    clearAllFavoritesBtn.addEventListener('click', () => {
      saveFavoritesList([]);
      renderFavoritesList();
      showToast('已清空所有已收藏內容');
    });
  }

  function presentVnTurn(data, shouldAutoPlay = true, skipTypingAnimation = false) {
    if (!data) return;
    currentTurnData = data;
    syncFavoritesCountUI();
    if (data.cantonese_followup) {
      window._misakiLastFollowup = String(data.cantonese_followup);
    }
    if (!data._skipBacklog) backlogHistory.push(data);
    setEmotion(data.emotion || 'neutral');
    if (data._isNewsDiscussion && emotionBadge) {
      emotionBadge.textContent = `📰 新聞討論 · ${EMOTION_LABELS[data.emotion || 'neutral'] || '✨ 期待'}`;
    }

    appendAlignedUnits(jpAlignedContainer, data.kana_units, data.japanese_demo, data.romaji);
    jpMeaning.textContent = data.cantonese_meaning;

    choicesContainer.innerHTML = '';

    const hubUnlocked = isAirportQuestCompleted();
    const hubBtn = document.createElement('button');
    hubBtn.type = 'button';
    hubBtn.className = hubUnlocked ? 'choice-item scene-hub-btn' : 'choice-item scene-hub-btn locked-hub-btn';
    hubBtn.innerHTML = hubUnlocked
      ? `<span>▶ 🗺️ 去其他地方吧！</span><span class="choice-arrow">地點清單</span>`
      : `<span>🔒 🗺️ 去其他地方吧！</span><span class="choice-arrow">完成任務解鎖</span>`;
    hubBtn.addEventListener('click', () => {
      if (!isAirportQuestCompleted()) {
        showToast('請先喺「我想說...」完成機場交通櫃台全部對白任務，即可解鎖前往其他地點！');
        return;
      }
      openScenePickerDanmaku();
    });
    choicesContainer.appendChild(hubBtn);

    const _sceneCtxChoices = getCurrentSceneContext();
    const fallbackThree = _sceneCtxChoices.defaultChoices || (LOCATIONS[0] && LOCATIONS[0].defaultChoices) || [];
    const candidateOpts = (data.choices && data.choices.length)
      ? data.choices.filter(o => !o.scene)
      : [];
    const seenKeys = new Set();
    const finalThreeOpts = [];
    candidateOpts.concat(fallbackThree).forEach(opt => {
      const key = `${opt.label}|${opt.prompt}`;
      if (!seenKeys.has(key) && finalThreeOpts.length < 12) {
        seenKeys.add(key);
        finalThreeOpts.push(opt);
      }
    });

    currentDialogueOptions = finalThreeOpts;

    const sayBtn = document.createElement('button');
    sayBtn.type = 'button';
    sayBtn.className = 'choice-item';
    sayBtn.innerHTML = `<span>▶ 💬 我想說...</span><span class="choice-arrow">對白清單</span>`;
    sayBtn.addEventListener('click', () => openDialoguePickerDanmaku());
    choicesContainer.appendChild(sayBtn);

    if (getCurrentSceneContext().kind === 'main' && isTrendingTopicsScene(activeBgIndex)) {
      const hotBtn = document.createElement('button');
      hotBtn.type = 'button';
      hotBtn.className = 'choice-item';
      hotBtn.style.borderColor = 'rgba(251, 146, 60, 0.55)';
      hotBtn.style.background = 'rgba(124, 45, 18, 0.36)';
      hotBtn.innerHTML = `<span>▶ 🔥 熱門話題</span><span class="choice-arrow">時事彈幕</span>`;
      hotBtn.addEventListener('click', () => openTrendingTopicsDanmaku());
      choicesContainer.appendChild(hotBtn);
    }

    clearInterval(typingTimer);
    typingTimer = null;
    const fullChat = data.cantonese_chat;

    const activeStoryChoices = Array.isArray(data.storyChoices) ? data.storyChoices : [];

    if (storyChoicesContainer) {
      storyChoicesContainer.innerHTML = '';
      storyChoicesContainer.style.display = 'none';
      if (activeStoryChoices.length) {
        activeStoryChoices.forEach(scOpt => {
          const scBtn = document.createElement('button');
          scBtn.type = 'button';
          scBtn.className = 'story-choice-btn';
          scBtn.textContent = scOpt.label;
          scBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            handleStoryChoiceSelect(scOpt);
          });
          storyChoicesContainer.appendChild(scBtn);
        });
      }
    }

    if (skipTypingAnimation) {
      isTyping = false;
      chatLineText.innerHTML = formatInteractiveText(fullChat);
      followupLineText.innerHTML = formatInteractiveText(data.cantonese_followup);
      if (storyChoicesContainer && activeStoryChoices.length) {
        storyChoicesContainer.style.display = 'flex';
      }
    } else {
      isTyping = true;
      chatLineText.textContent = '';
      followupLineText.textContent = '';

      let idx = 0;
      typingTimer = setInterval(() => {
        idx++;
        chatLineText.textContent = fullChat.slice(0, idx);
        if (idx >= fullChat.length) {
          clearInterval(typingTimer);
          typingTimer = null;
          isTyping = false;
          chatLineText.innerHTML = formatInteractiveText(fullChat);
          followupLineText.innerHTML = formatInteractiveText(data.cantonese_followup);
          if (storyChoicesContainer && activeStoryChoices.length) {
            storyChoicesContainer.style.display = 'flex';
          }
        }
      }, 28);
    }

    if (shouldAutoPlay && autoReadEnabled) {
      playFullTurn(data);
    }
  }

  let currentDialogueOptions = [];
  const dialoguePickerBackdrop = document.getElementById('dialoguePickerBackdrop');
  const dialoguePickerList = document.getElementById('dialoguePickerList');

  function openDialoguePickerDanmaku() {
    dialoguePickerList.innerHTML = '';

    if (activeFreeSceneKey) {
      const _fsCur = FREE_SCENES.find(s => s.key === activeFreeSceneKey);
      const _fsChoices = (_fsCur && Array.isArray(_fsCur.dialogueChoices) && _fsCur.dialogueChoices.length) ? _fsCur.dialogueChoices : ((window.MISAKI_FREE_SCENE_CHOICES && (window.MISAKI_FREE_SCENE_CHOICES[activeFreeSceneKey] || window.MISAKI_FREE_SCENE_CHOICES[activeFreeSceneKey.replace('_shop', '')])) || []);
      if (!_fsChoices.length) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.cssText = 'font-size:12px;color:#94a3b8;padding:14px 8px;text-align:center;';
        emptyMsg.textContent = '呢個場景暫時未有預設對白選項。';
        dialoguePickerList.appendChild(emptyMsg);
        dialoguePickerBackdrop.classList.add('open');
        return;
      }
      const _curChEntry = getFreeSceneChallengeEntry(activeFreeSceneKey);
      const _curFreeScene = FREE_SCENES.find(s => s.key === activeFreeSceneKey);
      if (_curFreeScene && _curFreeScene.wordChallenge && Number(_curChEntry.pickedCount || 0) >= 2) {
        const chBtn = document.createElement('button');
        chBtn.type = 'button';
        chBtn.className = 'scene-option-btn';
        chBtn.style.borderColor = _curChEntry.passed ? 'rgba(52, 211, 153, 0.92)' : 'rgba(251, 191, 36, 0.85)';
        chBtn.style.background = _curChEntry.passed ? 'rgba(16, 185, 129, 0.22)' : 'rgba(245, 158, 11, 0.2)';
        chBtn.innerHTML = `
          <div>
            <div>🎯 單字挑戰（${_curFreeScene.wordChallenge.word}）</div>
          </div>
          <span class="scene-option-badge" style="${_curChEntry.passed ? 'background:rgba(16,185,129,0.32);color:#6ee7b7;border:1px solid rgba(52,211,153,0.8);' : 'background:rgba(251,191,36,0.25);color:#fde68a;'}">${_curChEntry.passed ? '挑戰成功' : '開始 ▶'}</span>
        `;
        chBtn.addEventListener('click', () => {
          dialoguePickerBackdrop.classList.remove('open');
          presentVnTurn({
            emotion: 'expectant',
            cantonese_chat: '好啦！睇下你講唔講到先~',
            japanese_demo: _curFreeScene.wordChallenge.jp,
            romaji: _curFreeScene.wordChallenge.romaji,
            kana_units: _curFreeScene.wordChallenge.kana_units,
            cantonese_meaning: `【單字挑戰】${_curFreeScene.wordChallenge.word}（${_curFreeScene.wordChallenge.enPinyin}）`,
            cantonese_followup: '',
            _skipBacklog: true
          }, true, false);
          openFreeSceneWordChallenge(activeFreeSceneKey);
        });
        dialoguePickerList.appendChild(chBtn);
      }
      _fsChoices.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'scene-option-btn';
        btn.innerHTML = `
          <div>
            <div>${opt.icon || '💬'} ${opt.label}</div>
          </div>
          <span class="scene-option-badge">選擇 ▶</span>
        `;
        btn.addEventListener('click', () => {
          dialoguePickerBackdrop.classList.remove('open');
          const _chEntry = getFreeSceneChallengeEntry(activeFreeSceneKey);
          _chEntry.pickedCount = Number(_chEntry.pickedCount || 0) + 1;
          saveFreeSceneChallengeState();
          if (opt.replyTurn) {
            presentVnTurn(opt.replyTurn, true, false);
          } else {
            handlePlayerAction(opt.prompt, getCurrentSceneContext().kind === 'main' ? getCurrentSceneContext().sceneNum : 0, false);
          }
        });
        dialoguePickerList.appendChild(btn);
      });
      dialoguePickerBackdrop.classList.add('open');
      return;
    }
    const _dpCtx = getCurrentSceneContext();
    const isAirportScene = _dpCtx.kind === 'main' && _dpCtx.sceneNum === 3;
    const isIkebukuroScene = _dpCtx.kind === 'main' && _dpCtx.sceneNum === 4;
    const isDrugstoreScene = _dpCtx.kind === 'main' && _dpCtx.sceneNum === 8;
    const isWorkshopScene = _dpCtx.kind === 'main' && _dpCtx.sceneNum === 10;
    const prereqReady = isAirportPrereqDone();
    const questCompleted = isAirportQuestCompleted();
    const ikeTriggered = isIkebukuroAquariumTriggered();
    const ikeCompleted = isIkebukuroAquariumCompleted();
    const dsTriggered = isDrugstoreQuestTriggered();
    const dsCompleted = isDrugstoreQuestCompleted();
    const wsShapeTriggered = isWorkshopShapeTriggered();
    const wsShapeCompleted = isWorkshopShapeCompleted();
    const wsTeaTriggered = isWorkshopTeaTriggered();
    const wsTeaCompleted = isWorkshopTeaCompleted();

    let orderedOpts = currentDialogueOptions.slice();
    if (isIkebukuroScene) {
      if (!ikeTriggered && !ikeCompleted) {
        orderedOpts = orderedOpts.filter(o => o.prompt !== IKEBUKURO_TARGET_PROMPT);
      } else {
        const aqOpt = orderedOpts.find(o => o.prompt === IKEBUKURO_TARGET_PROMPT);
        const others = orderedOpts.filter(o => o.prompt !== IKEBUKURO_TARGET_PROMPT);
        if (aqOpt) orderedOpts = [aqOpt, ...others];
      }
    }
    if (isDrugstoreScene) {
      if (!dsTriggered && !dsCompleted) {
        orderedOpts = orderedOpts.filter(o => o.prompt !== DRUGSTORE_TARGET_PROMPT);
      } else {
        const dsOpt = orderedOpts.find(o => o.prompt === DRUGSTORE_TARGET_PROMPT);
        const others = orderedOpts.filter(o => o.prompt !== DRUGSTORE_TARGET_PROMPT);
        if (dsOpt) orderedOpts = [dsOpt, ...others];
      }
    }
    if (isWorkshopScene) {
      orderedOpts = orderedOpts.filter(o => {
        if (o.prompt === WORKSHOP_SHAPE_PROMPT) return wsShapeTriggered || wsShapeCompleted;
        if (o.prompt === WORKSHOP_TEA_PROMPT) return wsTeaTriggered || wsTeaCompleted;
        return true;
      });
      const teaOpt = orderedOpts.find(o => o.prompt === WORKSHOP_TEA_PROMPT);
      const shapeOpt = orderedOpts.find(o => o.prompt === WORKSHOP_SHAPE_PROMPT);
      const others = orderedOpts.filter(o => o.prompt !== WORKSHOP_SHAPE_PROMPT && o.prompt !== WORKSHOP_TEA_PROMPT);
      const pinned = [];
      if (teaOpt && (wsTeaTriggered || wsTeaCompleted)) pinned.push(teaOpt);
      if (shapeOpt && (wsShapeTriggered || wsShapeCompleted)) pinned.push(shapeOpt);
      orderedOpts = [...pinned, ...others];
    }

    const isWorkshopNightClosed = isWorkshopScene && isNightHours();

    orderedOpts.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-option-btn';

      if (isWorkshopNightClosed) {
        btn.disabled = true;
        btn.style.opacity = '0.48';
        btn.style.cursor = 'not-allowed';
        btn.style.borderColor = 'rgba(148, 163, 184, 0.32)';
        btn.innerHTML = `
          <div style="padding-right:8px;">${opt.label}</div>
          <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已打烊</span>
        `;
        dialoguePickerList.appendChild(btn);
        return;
      }

      if (isWorkshopScene && opt.prompt === WORKSHOP_SHAPE_PROMPT) {
        if (wsShapeCompleted) {
          btn.disabled = true;
          btn.style.opacity = '0.52';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(148, 163, 184, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已完成</span>
          `;
        } else {
          btn.style.borderColor = 'rgba(251, 191, 36, 0.85)';
          btn.style.background = 'rgba(245, 158, 11, 0.18)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(251,191,36,0.28);color:#fde68a;">可觸發 ▶</span>
          `;
          btn.addEventListener('click', () => {
            dialoguePickerBackdrop.classList.remove('open');
            if (!isDaytimeHours()) {
              presentVnTurn({
                emotion: 'neutral',
                cantonese_chat: `而家已經 ${formatGameHourStr()} 喇，日本嘅手作工坊只有白天（10:00–14:00）先有開門營業呀！我哋聽朝早啲再過嚟整季節和菓子啦～`,
                japanese_demo: '体験の受付はもう終わりました。また明日来ようね！',
                romaji: 'Taiken no uketsuke wa mō owarimashita. Mata ashita koyō ne!',
                kana_units: [
                  ['体験', 'taiken'], ['の', 'no'], ['受付', 'uketsuke'], ['は', 'wa'],
                  ['もう', 'mō'], ['終', 'o'], ['わ', 'wa'], ['り', 'ri'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', ''],
                  ['また', 'mata'], ['明日', 'ashita'], ['来', 'ko'], ['よう', 'yō'], ['ね', 'ne'], ['！', '']
                ],
                cantonese_meaning: '【同行口語】「體驗報名已經結束（打烊）喇。我哋聽日再嚟啦！」',
                cantonese_followup: ''
              }, true);
              return;
            }
            startStoryEpisode('workshop_shape_a', false);
          });
        }
      } else if (isWorkshopScene && opt.prompt === WORKSHOP_TEA_PROMPT) {
        if (wsTeaCompleted) {
          btn.disabled = true;
          btn.style.opacity = '0.52';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(148, 163, 184, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已完成</span>
          `;
        } else {
          btn.style.borderColor = 'rgba(52, 211, 153, 0.85)';
          btn.style.background = 'rgba(16, 185, 129, 0.18)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(52,211,153,0.28);color:#6ee7b7;">可觸發 ▶</span>
          `;
          btn.addEventListener('click', () => {
            dialoguePickerBackdrop.classList.remove('open');
            if (!isDaytimeHours()) {
              presentVnTurn({
                emotion: 'neutral',
                cantonese_chat: `而家已經 ${formatGameHourStr()} 喇，手作工坊同茶席體驗夜晚已經打烊休息啦！我哋聽朝白天時段再嚟慢慢嘆抹茶啦～`,
                japanese_demo: 'お茶席の時間はもう終了しました。また明日の昼に来ようね！',
                romaji: 'Ochaseki no jikan wa mō shūryō shimashita. Mata ashita no hiru ni koyō ne!',
                kana_units: [
                  ['お', 'o'], ['茶席', 'chaseki'], ['の', 'no'], ['時間', 'jikan'], ['は', 'wa'],
                  ['もう', 'mō'], ['終了', 'shūryō'], ['し', 'shi'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', ''],
                  ['また', 'mata'], ['明日', 'ashita'], ['の', 'no'], ['昼', 'hiru'], ['に', 'ni'],
                  ['来', 'ko'], ['よう', 'yō'], ['ね', 'ne'], ['！', '']
                ],
                cantonese_meaning: '【同行口語】「茶席時間已經結束喇。我哋聽日下晝再嚟啦！」',
                cantonese_followup: ''
              }, true);
              return;
            }
            startStoryEpisode('workshop_tea_a', false);
          });
        }
      } else if (isIkebukuroScene && opt.prompt === IKEBUKURO_TARGET_PROMPT) {
        if (ikeCompleted) {
          btn.disabled = true;
          btn.style.opacity = '0.52';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(148, 163, 184, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已完成</span>
          `;
        } else {
          btn.style.borderColor = 'rgba(56, 189, 248, 0.78)';
          btn.style.background = 'rgba(14, 165, 233, 0.18)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(56,189,248,0.28);color:#bae6fd;">可觸發 ▶</span>
          `;
          btn.addEventListener('click', () => {
            dialoguePickerBackdrop.classList.remove('open');
            startStoryEpisode('aquarium_a', false);
          });
        }
      } else if (isDrugstoreScene && opt.prompt === DRUGSTORE_TARGET_PROMPT) {
        if (dsCompleted) {
          btn.disabled = true;
          btn.style.opacity = '0.52';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(148, 163, 184, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已完成</span>
          `;
        } else {
          btn.style.borderColor = 'rgba(244, 114, 182, 0.85)';
          btn.style.background = 'rgba(236, 72, 153, 0.2)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(244,114,182,0.3);color:#fbcfe8;">可觸發 ▶</span>
          `;
          btn.addEventListener('click', () => {
            dialoguePickerBackdrop.classList.remove('open');
            startStoryEpisode('drugstore_a', false);
          });
        }
      } else if (isAirportScene && opt.prompt === AIRPORT_TARGET_PROMPT) {
        if (questCompleted) {
          btn.disabled = true;
          btn.style.opacity = '0.52';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(148, 163, 184, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">已完成</span>
          `;
        } else if (!prereqReady) {
          btn.disabled = true;
          btn.style.opacity = '0.62';
          btn.style.cursor = 'not-allowed';
          btn.style.borderColor = 'rgba(251, 191, 36, 0.35)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(251,191,36,0.18);color:#fde68a;">待觸發</span>
          `;
        } else {
          btn.style.borderColor = 'rgba(52, 211, 153, 0.72)';
          btn.style.background = 'rgba(16, 185, 129, 0.16)';
          btn.innerHTML = `
            <div style="padding-right:8px;">${opt.label}</div>
            <span class="scene-option-badge" style="background:rgba(52,211,153,0.26);color:#6ee7b7;">可觸發</span>
          `;
          btn.addEventListener('click', () => {
            dialoguePickerBackdrop.classList.remove('open');
            handlePlayerAction(opt.prompt);
          });
        }
      } else {
        const alreadyClicked = (isAirportScene && airportQuestState.clickedPrompts.includes(opt.prompt)) || (isDrugstoreScene && drugstoreQuestState.clickedPrompts.includes(opt.prompt));
        btn.style.borderColor = alreadyClicked ? 'rgba(52, 211, 153, 0.38)' : 'rgba(244, 114, 182, 0.42)';
        btn.innerHTML = `
          <div style="padding-right:8px;">${opt.label}</div>
          <span class="scene-option-badge" style="${alreadyClicked ? 'background:rgba(52,211,153,0.2);color:#6ee7b7;' : 'background:rgba(244,114,182,0.2);color:#fbcfe8;'}">${alreadyClicked ? '已練 ✓' : '選擇 ▶'}</span>
        `;
        btn.addEventListener('click', () => {
          if (isAirportScene) {
            recordAirportDialogueClick(opt.prompt);
          }
          if (isIkebukuroScene) {
            recordIkebukuroDialogueClick(opt.prompt);
          }
          if (isDrugstoreScene) {
            recordDrugstoreDialogueClick(opt.prompt);
          }
          if (isWorkshopScene) {
            recordWorkshopDialogueClick(opt.prompt);
          }
          dialoguePickerBackdrop.classList.remove('open');
          handlePlayerAction(opt.prompt);
        });
      }

      dialoguePickerList.appendChild(btn);
    });
    dialoguePickerBackdrop.classList.add('open');
  }

  document.getElementById('closeDialoguePickerBtn').addEventListener('click', () => {
    dialoguePickerBackdrop.classList.remove('open');
  });
  const FREE_SCENE_CHALLENGE_KEY = 'misaki_free_scene_challenge_v1';
  let freeSceneChallengeState = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(FREE_SCENE_CHALLENGE_KEY) || '{}');
      return (raw && typeof raw === 'object') ? raw : {};
    } catch (e) {
      return {};
    }
  })();

  function saveFreeSceneChallengeState() {
    try {
      localStorage.setItem(FREE_SCENE_CHALLENGE_KEY, JSON.stringify(freeSceneChallengeState));
    } catch (e) {}
  }

  function getFreeSceneChallengeEntry(sceneKey) {
    if (!freeSceneChallengeState[sceneKey]) {
      freeSceneChallengeState[sceneKey] = { pickedCount: 0, passed: false };
    }
    return freeSceneChallengeState[sceneKey];
  }

  let wordChallengeBackdrop = document.getElementById('wordChallengeBackdrop');
  if (!wordChallengeBackdrop) {
    wordChallengeBackdrop = document.createElement('div');
    wordChallengeBackdrop.id = 'wordChallengeBackdrop';
    wordChallengeBackdrop.className = 'danmaku-backdrop';
    wordChallengeBackdrop.style.zIndex = '135';
    wordChallengeBackdrop.innerHTML = `
      <div class="danmaku-card" style="border-color:rgba(52,211,153,0.75);">
        <div class="danmaku-header">
          <span class="danmaku-tag" id="wcTitleTag">🎯 單字挑戰</span>
          <button type="button" class="danmaku-close" id="closeWordChallengeBtn">✕</button>
        </div>
        <div id="wcWordBox" style="background:rgba(15,23,42,0.85);border:1px solid rgba(251,191,36,0.4);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;">
          <div id="wcCnWord" style="font-size:15px;font-weight:800;color:#fde68a;"></div>
          <div id="wcEnPinyin" style="font-size:12px;color:#93c5fd;font-weight:600;"></div>
          <div id="wcJpRomaji" style="font-size:13px;color:#fbcfe8;font-weight:700;"></div>
        </div>
        <div class="danmaku-aligned-box">
          <div class="jp-aligned-wrap" id="wcAlignedWrap"></div>
        </div>
        <div id="wcStatusText" style="font-size:12.5px;color:#6ee7b7;font-weight:700;">剩餘 3 次機會（命中 1 個音節即過關）</div>
        <div id="wcHeardText" style="font-size:12px;color:#cbd5e1;min-height:18px;"></div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="mic-btn" id="wcMicBtn" style="flex:1;height:36px;border-radius:10px;">🎙️ 錄音挑戰</button>
          <button type="button" class="danmaku-speak-btn" id="wcListenBtn" style="flex:0 0 auto;padding:0 12px;height:36px;">🔊 聽示範</button>
        </div>
      </div>
    `;
    document.body.appendChild(wordChallengeBackdrop);
  }

  let wcActiveSceneKey = '';
  let wcAttemptsLeft = 3;
  let wcRec = null;
  let isWcRecording = false;
  let wcTranscriptBuf = '';

  function openFreeSceneWordChallenge(sceneKey) {
    const fs = FREE_SCENES.find(s => s.key === sceneKey);
    if (!fs || !fs.wordChallenge) return;
    const ch = fs.wordChallenge;
    const entry = getFreeSceneChallengeEntry(sceneKey);
    wcActiveSceneKey = sceneKey;
    wcAttemptsLeft = 3;

    const titleTag = document.getElementById('wcTitleTag');
    const cnWord = document.getElementById('wcCnWord');
    const enPinyin = document.getElementById('wcEnPinyin');
    const jpRomaji = document.getElementById('wcJpRomaji');
    const alignedWrap = document.getElementById('wcAlignedWrap');
    const statusText = document.getElementById('wcStatusText');
    const heardText = document.getElementById('wcHeardText');

    if (titleTag) titleTag.textContent = `🎯 ${fs.title} · 單字挑戰${entry.passed ? '（已挑戰成功）' : ''}`;
    if (cnWord) cnWord.textContent = `單字：${ch.word}`;
    if (enPinyin) enPinyin.textContent = `英文拼音：${ch.enPinyin}`;
    if (jpRomaji) jpRomaji.textContent = `日文／羅馬音：${ch.jp}（${ch.romaji}）`;
    if (alignedWrap) appendAlignedUnits(alignedWrap, ch.kana_units, ch.jp, ch.romaji);
    if (statusText) {
      statusText.style.color = entry.passed ? '#6ee7b7' : '#fde68a';
      statusText.textContent = entry.passed
        ? '🏆 已達成「挑戰成功」！仍可再次挑戰（剩餘 3 次機會）'
        : '剩餘 3 次機會（命中 1 個音節即過關）';
    }
    if (heardText) heardText.textContent = ch.hint || '';
    wordChallengeBackdrop.classList.add('open');
  }

  function finishWordChallengeAttempt(transcript) {
    const fs = FREE_SCENES.find(s => s.key === wcActiveSceneKey);
    if (!fs || !fs.wordChallenge) return;
    const ch = fs.wordChallenge;
    const entry = getFreeSceneChallengeEntry(wcActiveSceneKey);
    const heard = String(transcript || '').trim();
    const heardEl = document.getElementById('wcHeardText');
    const statusEl = document.getElementById('wcStatusText');

    const passed = (typeof window.evaluateFreeSceneVoiceMatch === 'function')
      ? window.evaluateFreeSceneVoiceMatch(wcActiveSceneKey, heard, ch.romaji)
      : Boolean(heard);

    if (heardEl) heardEl.textContent = heard ? `辨識到：「${heard}」` : '未聽清楚發音';

    if (passed) {
      entry.passed = true;
      saveFreeSceneChallengeState();
      if (statusEl) {
        statusEl.style.color = '#6ee7b7';
        statusEl.textContent = '🎉 挑戰成功！已鎖定「挑戰成功」徽章，可隨時關閉或再玩。';
      }
      showToast(`🎉 「${ch.word}」單字挑戰成功！`);
      maybeTriggerTwoDayTripInvitation();
      return;
    }

    wcAttemptsLeft = Math.max(0, wcAttemptsLeft - 1);
    if (wcAttemptsLeft > 0) {
      if (statusEl) {
        statusEl.style.color = '#fde68a';
        statusEl.textContent = `未命中音節，請再試（剩餘 ${wcAttemptsLeft} 次機會）`;
      }
    } else {
      if (statusEl) {
        statusEl.style.color = '#fca5a5';
        statusEl.textContent = '3 次機會已用完！可關閉後喺「我想說」再次點擊「單字挑戰」重新挑戰。';
      }
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'closeWordChallengeBtn') {
      isWcRecording = false;
      wcTranscriptBuf = '';
      if (wcRec) { try { wcRec.abort(); } catch (err) {} wcRec = null; }
      const micBtnEl = document.getElementById('wcMicBtn');
      if (micBtnEl) micBtnEl.textContent = '🎙️ 錄音挑戰';
      wordChallengeBackdrop.classList.remove('open');
    } else if (e.target && e.target.id === 'wcListenBtn') {
      const fs = FREE_SCENES.find(s => s.key === wcActiveSceneKey);
      if (fs && fs.wordChallenge) playJapaneseOnly(fs.wordChallenge.jp, 0.82);
    } else if (e.target && e.target.id === 'wcMicBtn') {
      const fs = FREE_SCENES.find(s => s.key === wcActiveSceneKey);
      if (!fs || !fs.wordChallenge) return;
      if (!SpeechRec || window.location.protocol === 'file:') {
        finishWordChallengeAttempt(fs.wordChallenge.jp);
        return;
      }
      const micBtnEl = document.getElementById('wcMicBtn');
      if (isWcRecording) {
        isWcRecording = false;
        const finalTxt = wcTranscriptBuf.trim();
        wcTranscriptBuf = '';
        if (wcRec) { try { wcRec.stop(); } catch (err) {} wcRec = null; }
        if (micBtnEl) micBtnEl.textContent = '🎙️ 錄音挑戰';
        finishWordChallengeAttempt(finalTxt);
        return;
      }
      stopAllAudio();
      wcTranscriptBuf = '';
      isWcRecording = true;
      try {
        const rec = new SpeechRec();
        wcRec = rec;
        rec.lang = 'ja-JP';
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        if (micBtnEl) micBtnEl.textContent = '🔴 聆聽中（再按完成）';
        rec.onresult = (ev) => {
          let txt = '';
          for (let i = 0; i < ev.results.length; i++) {
            txt += (ev.results[i][0] && ev.results[i][0].transcript) || '';
          }
          wcTranscriptBuf = txt.trim();
          const heardEl = document.getElementById('wcHeardText');
          if (heardEl && wcTranscriptBuf) heardEl.textContent = `即時：「${wcTranscriptBuf}」`;
        };
        rec.onerror = (ev) => {
          const code = ev && ev.error;
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            isWcRecording = false;
            if (micBtnEl) micBtnEl.textContent = '🎙️ 錄音挑戰';
            showToast('請先允許瀏覽器使用咪高峰權限～');
          }
        };
        rec.onend = () => {
          wcRec = null;
          if (!isWcRecording) return;
          isWcRecording = false;
          if (micBtnEl) micBtnEl.textContent = '🎙️ 錄音挑戰';
          finishWordChallengeAttempt(wcTranscriptBuf);
          wcTranscriptBuf = '';
        };
        rec.start();
      } catch (err) {
        isWcRecording = false;
        if (micBtnEl) micBtnEl.textContent = '🎙️ 錄音挑戰';
        showToast('未能啟動咪高峰，請再試一次');
      }
    }
  });


  dialoguePickerBackdrop.addEventListener('click', (e) => {
    if (e.target === dialoguePickerBackdrop) {
      dialoguePickerBackdrop.classList.remove('open');
    }
  });

  const TRENDING_TOPICS_BY_SCENE = {
    6: [
      {
        id: 'izakaya_boj_yen',
        label: '🍶 日銀利率動向與日圓走勢，去日本食飯買嘢點算？',
        prompt: '我想同你傾下近期熱門話題：日本央行加息預期同日圓走勢，去居酒屋食飯同旅遊消費有咩影響？',
        localTurn: {
          emotion: 'expectant',
          cantonese_chat: '呢排好多香港人去日本前都會 mon 實日銀利率同日圓匯率！就算匯率上落，居酒屋依然係感受日本地道氣氛最抵玩嘅地方～',
          japanese_demo: '円安のうちに美味しいものをたくさん食べよう！',
          romaji: 'Enyasu no uchi ni oishii mono o takusan tabeyō!',
          kana_units: [
            ['円安', 'enyasu'], ['の', 'no'], ['うち', 'uchi'], ['に', 'ni'],
            ['美味', 'oi'], ['しい', 'shii'], ['もの', 'mono'], ['を', 'o'],
            ['たくさん', 'takusan'], ['食', 'ta'], ['べよう', 'beyō'], ['！', '']
          ],
          cantonese_meaning: '「趁住日圓平嘅時候食多啲好嘢啦！」（円安＝日圓貶值／平水）',
          cantonese_followup: ''
        }
      },
      {
        id: 'izakaya_energy_prices',
        label: '⛽ 能源與油價波動下，日本交通與物價調整話題',
        prompt: '我想同你傾下近期熱門話題：能源與油價補助調整對日本交通同生活物價嘅影響。',
        localTurn: {
          emotion: 'surprised',
          cantonese_chat: '日本最近大家傾開物價同電費、油價補助調整，連居酒屋老闆都話食材同運輸成本升咗唔少，不過午市定食同 happy hour 依然好抵食！',
          japanese_demo: '最近物価が上がったけど、ここはまだお得だね。',
          romaji: 'Saikin bukka ga agatta kedo, koko wa mada otoku da ne.',
          kana_units: [
            ['最近', 'saikin'], ['物価', 'bukka'], ['が', 'ga'],
            ['上', 'a'], ['がった', 'gatta'], ['けど', 'kedo'], ['、', ''],
            ['ここ', 'koko'], ['は', 'wa'], ['まだ', 'mada'],
            ['お得', 'otoku'], ['だ', 'da'], ['ね', 'ne'], ['。', '']
          ],
          cantonese_meaning: '「雖然最近物價升咗，但呢度依然好抵食呢。」（物価＝物價；お得＝划算／抵）',
          cantonese_followup: ''
        }
      },
      {
        id: 'izakaya_buzzwords',
        label: '🏆 日本年度流行語與熱搜話題（AI、運動熱話）',
        prompt: '我想同你傾下近期熱門話題：日本年度流行語同熱搜話題，居酒屋同朋友傾計通常會點講？',
        localTurn: {
          emotion: 'happy',
          cantonese_chat: '日本打工仔放工嚟居酒屋最鍾意一邊飲生啤、一邊傾年度流行語同熱搜新聞，氣氛即刻熟絡好多！',
          japanese_demo: '今年の流行語、もうチェックした？',
          romaji: 'Kotoshi no ryūkōgo, mō chekku shita?',
          kana_units: [
            ['今年', 'kotoshi'], ['の', 'no'], ['流行語', 'ryūkōgo'], ['、', ''],
            ['もう', 'mō'], ['チェック', 'chekku'], ['した', 'shita'], ['？', '']
          ],
          cantonese_meaning: '「今年嘅流行語，你睇咗未呀？」（流行語＝流行語）',
          cantonese_followup: ''
        }
      },
      {
        id: 'paste_news_prompt',
        isPasteHelper: true,
        label: '📰 貼上新聞內容開始新聞討論（點此展開輸入框）',
        prompt: '我想同你傾時事新聞，我陣間直接貼段新聞或者標題入嚟，你用廣東話幫我拆解同教句日文！',
        localTurn: {
          emotion: 'expectant',
          cantonese_chat: '好呀！你直接將新聞標題或者報道段落貼落下面輸入框送出就得（開啟設定入面嘅 AI 自由對話引擎仲可以即時逐段同你深度點評）！',
          japanese_demo: '今日のニュースについて一緒に話そう！',
          romaji: 'Kyō no nyūsu ni tsuite issho ni hanasō!',
          kana_units: [
            ['今日', 'kyō'], ['の', 'no'], ['ニュース', 'nyūsu'],
            ['について', 'ni tsuite'], ['一緒', 'issho'], ['に', 'ni'],
            ['話', 'hana'], ['そう', 'sō'], ['！', '']
          ],
          cantonese_meaning: '「一齊傾下今日嘅新聞啦！」（〜について＝關於……）',
          cantonese_followup: '請喺下面輸入框貼上你想傾嘅新聞內容再按「送出」～'
        }
      }
    ],
    2: [
      {
        id: 'cafe_ai_trend',
        label: '🤖 AI 發展與日常工作生活轉變，大家點睇？',
        prompt: '坐喺咖啡店慢慢傾下近期熱門話題：AI 技術發展對日常工作同學習方式嘅影響。',
        localTurn: {
          emotion: 'happy',
          cantonese_chat: '坐喺木系咖啡店嘆杯咖啡傾 AI 發展最寫意！而家無論寫程式、學日文定整理資料，識善用 AI 工具真係慳返好多時間～',
          japanese_demo: 'AIのおかげで勉強がすごく楽しくなったよ！',
          romaji: 'Ē-ai no okage de benkyō ga sugoku tanoshiku natta yo!',
          kana_units: [
            ['AI', 'ē-ai'], ['の', 'no'], ['おかげ', 'okage'], ['で', 'de'],
            ['勉強', 'benkyō'], ['が', 'ga'], ['すごく', 'sugoku'],
            ['楽', 'tano'], ['しく', 'shiku'], ['なった', 'natta'], ['よ', 'yo'], ['！', '']
          ],
          cantonese_meaning: '「多得有 AI，學習變得超級有趣呀！」（〜のおかげで＝多虧了……）',
          cantonese_followup: ''
        }
      },
      {
        id: 'cafe_aviation_travel',
        label: '✈️ 航空與旅遊市場新動向，冬天去日本有咩留意？',
        prompt: '坐喺咖啡店傾下近期熱門話題：近期航空訂單同旅遊市場動向，去日本旅行有咩新話題？',
        localTurn: {
          emotion: 'expectant',
          cantonese_chat: '近期航空業同日本航線依然好旺，冬天去日本除咗睇雪同浸溫泉，好多熱門餐廳同景點都要提早網上預約先唔使摸門釘！',
          japanese_demo: '冬の日本旅行は事前予約が安心だね。',
          romaji: 'Fuyu no Nihon ryokō wa jizen yoyaku ga anshin da ne.',
          kana_units: [
            ['冬', 'fuyu'], ['の', 'no'], ['日本旅行', 'Nihon ryokō'], ['は', 'wa'],
            ['事前予約', 'jizen yoyaku'], ['が', 'ga'], ['安心', 'anshin'],
            ['だ', 'da'], ['ね', 'ne'], ['。', '']
          ],
          cantonese_meaning: '「冬天去日本旅行預先預約會安心啲呢。」（事前予約＝預先預約）',
          cantonese_followup: ''
        }
      },
      {
        id: 'cafe_december_weather',
        label: '🌤️ 12 月天氣反常與季節轉換，香港同日本點著衫？',
        prompt: '坐喺咖啡店傾下近期熱門話題：12 月天氣冷暖反常，香港同日本冬天出門點配搭？',
        localTurn: {
          emotion: 'happy',
          cantonese_chat: '12 月天氣真係好唔定！香港日夜溫差大，而日本室內暖氣又好足，最聰明係「洋蔥式」著法，入到咖啡店除件外套就啱啱好～',
          japanese_demo: '寒暖差が大きいから、重ね着がおすすめだよ。',
          romaji: 'Kandansa ga ōkii kara, kasanegi ga osusume da yo.',
          kana_units: [
            ['寒暖差', 'kandansa'], ['が', 'ga'], ['大', 'ō'], ['きい', 'kii'], ['から', 'kara'], ['、', ''],
            ['重', 'kasa'], ['ね', 'ne'], ['着', 'gi'], ['が', 'ga'],
            ['おすすめ', 'osusume'], ['だ', 'da'], ['よ', 'yo'], ['。', '']
          ],
          cantonese_meaning: '「因為日夜溫差好大，建議用洋蔥式疊穿法呀。」（重ね着＝疊穿／洋蔥式穿法）',
          cantonese_followup: ''
        }
      },
      {
        id: 'paste_news_prompt',
        isPasteHelper: true,
        label: '📰 貼上新聞內容開始新聞討論（點此展開輸入框）',
        prompt: '我想喺咖啡店同你傾時事新聞，我陣間直接貼段新聞或者標題入嚟，你用廣東話幫我傾下！',
        localTurn: {
          emotion: 'expectant',
          cantonese_chat: '無問題！你直接將新聞標題或者報道內容貼落下面輸入框按「送出」就得（如果喺右上角設定開啟埋 AI 自由對話引擎，美咲仲可以針對任何最新時事同你深入討論）！',
          japanese_demo: '気になる記事があったら、ぜひ教えてね！',
          romaji: 'Ki ni naru kiji ga attara, zehi oshiete ne!',
          kana_units: [
            ['気', 'ki'], ['になる', 'ni naru'], ['記事', 'kiji'], ['が', 'ga'],
            ['あったら', 'attara'], ['、', ''], ['ぜひ', 'zehi'],
            ['教', 'oshi'], ['えて', 'ete'], ['ね', 'ne'], ['！', '']
          ],
          cantonese_meaning: '「如果有令你在意嘅新聞報道，一定要話我知呀！」（気になる記事＝感興趣的報道）',
          cantonese_followup: '請喺下面輸入框貼上你想傾嘅新聞段落再送出～'
        }
      }
    ]
  };

  function isTrendingTopicsScene(sceneNum) {
    if (activeFreeSceneKey) return false;
    const loc = getLocationByScene(sceneNum);
    const locId = loc && loc.id;
    return Number(sceneNum) === 6 || Number(sceneNum) === 2 || locId === 'izakaya_ordering' || locId === 'cafe_indoor';
  }

  const trendingTopicsBackdrop = document.getElementById('trendingTopicsBackdrop');
  const trendingTopicsList = document.getElementById('trendingTopicsList');
  let remoteTrendingCache = null;

  async function loadRemoteTrendingNews() {
    if (remoteTrendingCache) return remoteTrendingCache;
    try {
      const res = await fetch(`./news.json?t=${Math.floor(Date.now() / 600000)}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object' && data.scenes) {
          remoteTrendingCache = data;
          return remoteTrendingCache;
        }
      }
    } catch (e) {}
    return null;
  }

  function renderTrendingTopicsList(topics, updatedLabel = '') {
    if (!trendingTopicsList) return;
    trendingTopicsList.innerHTML = '';
    if (updatedLabel) {
      const metaBadge = document.createElement('div');
      metaBadge.style.cssText = 'font-size:11px;color:#fbbf24;padding:2px 4px 4px;';
      metaBadge.textContent = `🕒 自動更新時間：${updatedLabel}（每日 18:00 更新）`;
      trendingTopicsList.appendChild(metaBadge);
    }
    topics.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-option-btn';
      btn.style.borderColor = 'rgba(251, 146, 60, 0.5)';
      btn.innerHTML = `
        <div style="padding-right:8px;">${item.label}</div>
        <span class="scene-option-badge" style="background:rgba(251,146,60,0.22);color:#fed7aa;">傾呢單 ▶</span>
      `;
      if (item.isPasteHelper) {
        const aiReady = Boolean(useLlmChat && hasValidLlmCredentials(llmProvider));
        if (!aiReady) {
          btn.style.opacity = '0.62';
          btn.innerHTML = `
            <div style="padding-right:8px;">📰 貼上新聞內容開始新聞討論（需先開啟 AI 引擎）</div>
            <span class="scene-option-badge" style="background:rgba(148,163,184,0.22);color:#cbd5e1;">需開 AI</span>
          `;
        }
      }
      btn.addEventListener('click', () => {
        if (item.isPasteHelper) {
          const aiReady = Boolean(useLlmChat && hasValidLlmCredentials(llmProvider));
          if (!aiReady) {
            showToast('請先去右上角「☰」開啟 AI 自由對話引擎，先可使用新聞討論專區～');
            return;
          }
          const pastePanel = document.getElementById('newsPastePanel');
          const pasteArea = document.getElementById('newsPasteTextarea');
          if (pastePanel) {
            pastePanel.style.display = 'flex';
            if (pasteArea) {
              pasteArea.value = '';
              setTimeout(() => pasteArea.focus(), 60);
            }
          }
          return;
        }
        trendingTopicsBackdrop.classList.remove('open');
        submitFreeUserText(item.prompt, item.localTurn || null, { isNewsDiscussion: true });
      });
      trendingTopicsList.appendChild(btn);
    });
  }

  const newsPastePanel = document.getElementById('newsPastePanel');
  const newsPasteTextarea = document.getElementById('newsPasteTextarea');
  const submitNewsPasteBtn = document.getElementById('submitNewsPasteBtn');
  const closeNewsPasteBtn = document.getElementById('closeNewsPasteBtn');

  if (closeNewsPasteBtn && newsPastePanel) {
    closeNewsPasteBtn.addEventListener('click', () => {
      newsPastePanel.style.display = 'none';
    });
  }
  if (submitNewsPasteBtn && newsPasteTextarea) {
    submitNewsPasteBtn.addEventListener('click', () => {
      const aiReady = Boolean(useLlmChat && hasValidLlmCredentials(llmProvider));
      if (!aiReady) {
        showToast('新聞討論專區只限開啟 AI 後使用，請先去右上角「☰」開啟 AI 引擎～');
        return;
      }
      const newsRaw = (newsPasteTextarea.value || '').trim();
      if (!newsRaw) {
        showToast('請先貼上或輸入新聞內容～');
        newsPasteTextarea.focus();
        return;
      }
      newsPasteTextarea.value = '';
      if (newsPastePanel) newsPastePanel.style.display = 'none';
      if (trendingTopicsBackdrop) trendingTopicsBackdrop.classList.remove('open');
      submitFreeUserText(newsRaw, null, { isNewsDiscussion: true });
    });
  }

  async function openTrendingTopicsDanmaku() {
    if (!trendingTopicsBackdrop || !trendingTopicsList) return;
    if (newsPastePanel) newsPastePanel.style.display = 'none';
    const _ttCtx = getCurrentSceneContext();
    const fallbackTopics = (_ttCtx.kind === 'main' && TRENDING_TOPICS_BY_SCENE[_ttCtx.sceneNum]) || TRENDING_TOPICS_BY_SCENE[6] || [];
    renderTrendingTopicsList(fallbackTopics);
    trendingTopicsBackdrop.classList.add('open');

    const remoteData = await loadRemoteTrendingNews();
    if (remoteData && remoteData.scenes) {
      const sceneKey = String(activeBgIndex);
      const dynamicItems = Array.isArray(remoteData.scenes[sceneKey]) ? remoteData.scenes[sceneKey] : [];
      if (dynamicItems.length) {
        const pasteHelper = fallbackTopics.find(t => t.isPasteHelper);
        const merged = pasteHelper ? [...dynamicItems, pasteHelper] : dynamicItems;
        renderTrendingTopicsList(merged, remoteData.updated_hkt || '');
      }
    }
  }

  const closeTrendingBtn = document.getElementById('closeTrendingTopicsBtn');
  if (closeTrendingBtn) {
    closeTrendingBtn.addEventListener('click', () => {
      trendingTopicsBackdrop.classList.remove('open');
    });
  }
  if (trendingTopicsBackdrop) {
    trendingTopicsBackdrop.addEventListener('click', (e) => {
      if (e.target === trendingTopicsBackdrop) {
        trendingTopicsBackdrop.classList.remove('open');
      }
    });
  }

  const scenePickerBackdrop = document.getElementById('scenePickerBackdrop');
  const scenePickerList = document.getElementById('scenePickerList');

  let scenePickerActiveTab = 'main';

  function openScenePickerDanmaku() {
    renderScenePickerTab(scenePickerActiveTab);
    scenePickerBackdrop.classList.add('open');
  }

  function renderScenePickerTab(tab) {
    scenePickerActiveTab = tab || 'main';
    scenePickerList.innerHTML = '';

    const mainLocationsOnly = LOCATIONS.filter(d => !SHOP_DINING_MAIN_SCENE_NUMS.includes(Number(d.scene)));
    const movedDiningLocs = LOCATIONS.filter(d => [2, 6].includes(Number(d.scene)));
    const movedShoppingLocs = LOCATIONS.filter(d => [7, 8].includes(Number(d.scene)));
    const totalShopDiningCount = movedDiningLocs.length + movedShoppingLocs.length + FREE_SCENES.length;

    // Tab bar
    const tabBar = document.createElement('div');
    tabBar.style.cssText = 'display:flex;gap:6px;margin-bottom:6px;flex-shrink:0;';
    const makeTabBtn = (id, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      const active = scenePickerActiveTab === id;
      b.style.cssText = active
        ? 'flex:1;padding:6px 8px;border-radius:9px;border:1px solid rgba(244,114,182,0.85);background:rgba(236,72,153,0.28);color:#fbcfe8;font-size:12px;font-weight:700;cursor:pointer;'
        : 'flex:1;padding:6px 8px;border-radius:9px;border:1px solid rgba(148,163,184,0.3);background:rgba(30,41,59,0.7);color:#cbd5e1;font-size:12px;font-weight:600;cursor:pointer;';
      b.textContent = label;
      b.addEventListener('click', () => renderScenePickerTab(id));
      return b;
    };
    tabBar.appendChild(makeTabBtn('main', `🗺️ 景點及其它 (${mainLocationsOnly.length})`));
    tabBar.appendChild(makeTabBtn('free', `🏪 購物及餐廳 (${totalShopDiningCount})`));
    const _spTabBarHost = document.getElementById('scenePickerTabBar');
    if (_spTabBarHost) {
      _spTabBarHost.innerHTML = '';
      _spTabBarHost.appendChild(tabBar);
      tabBar.style.marginBottom = '0';
      tabBar.style.width = '100%';
    } else {
      scenePickerList.appendChild(tabBar);
    }

    const buildMainLocButton = (dest) => {
      const isCurrent = !activeFreeSceneKey && activeBgIndex === dest.scene;
      const unlocked = isSceneUnlocked(dest.scene);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isCurrent ? 'scene-option-btn current-loc' : 'scene-option-btn';
      if (isCurrent || !unlocked) {
        btn.disabled = true;
        btn.setAttribute('aria-disabled', 'true');
        btn.style.opacity = unlocked ? '0.68' : '0.52';
        btn.style.cursor = 'not-allowed';
        if (!unlocked) {
          btn.style.borderColor = 'rgba(148, 163, 184, 0.32)';
          btn.style.background = 'rgba(15, 23, 42, 0.72)';
        }
      }
      const badgeText = isCurrent ? '身處此地' : (unlocked ? '前往 ▶' : '完成「2日遊」解鎖');
      const titlePrefix = unlocked ? `${dest.icon} ` : '🔒 ';
      btn.innerHTML = `
        <div>
          <div>${titlePrefix}${dest.title}</div>
          <div style="font-size:11px;color:#94a3b8;font-weight:400;margin-top:2px;">${dest.pickerSub}</div>
        </div>
        <span class="scene-option-badge" style="${!unlocked ? 'background:rgba(148,163,184,0.2);color:#cbd5e1;' : ''}">${badgeText}</span>
      `;
      if (!isCurrent && unlocked) {
        btn.addEventListener('click', () => {
          scenePickerBackdrop.classList.remove('open');
          if (currentGameHour >= 22) {
            triggerNextDayMorningArrival(dest.scene);
            return;
          }
          advanceGameHourByTwo();
          if (Number(dest.scene) === 3 && isAirportQuestCompleted()) {
            if (activeBgIndex !== 3 || activeFreeSceneKey) switchScene(3);
            if (dest.openingTurn) {
              presentVnTurn({ ...dest.openingTurn, storyChoices: [] }, true);
            }
            return;
          }
          if (Number(dest.scene) === 4 && canTriggerKobanQuestOnIkebukuroEnter()) {
            switchScene(4);
            stopAllAudio();
            openSuddenStoryPrompt('koban_a');
          } else if (Number(dest.scene) === 6 && canTriggerIzakayaQuestOnEnter()) {
            switchScene(6);
            stopAllAudio();
            openSuddenStoryPrompt('izakaya_sauce');
          } else if (didSwitchScene_opening(dest)) {
            switchScene(dest.scene);
            presentVnTurn(dest.openingTurn, true);
          } else {
            handlePlayerAction(dest.prompt, dest.scene, true);
          }
        });
      }
      return btn;
    };

    if (scenePickerActiveTab === 'free') {
      const groups = [
        { key: 'dining', title: '🍽️ 餐飲專門店', moved: movedDiningLocs },
        { key: 'shopping', title: '🛍️ 購物實用區', moved: movedShoppingLocs }
      ];
      groups.forEach(g => {
        const items = FREE_SCENES.filter(s => s.category === g.key);
        if (!g.moved.length && !items.length) return;
        const header = document.createElement('div');
        header.style.cssText = 'font-size:11px;color:#fbbf24;font-weight:700;margin:6px 2px 2px;';
        header.textContent = g.title;
        scenePickerList.appendChild(header);

        g.moved.forEach(dest => {
          scenePickerList.appendChild(buildMainLocButton(dest));
        });

        items.forEach(fs => {
          const isCurrent = activeFreeSceneKey === fs.key;
          const nextHourPreview = currentGameHour >= 22 ? 10 : Math.min(22, currentGameHour + 2);
          const isOpenNext = isFreeSceneOpenNow(fs, nextHourPreview);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = isCurrent ? 'scene-option-btn current-loc' : 'scene-option-btn';
          if (isCurrent) {
            btn.disabled = true;
            btn.style.opacity = '0.68';
          } else if (!isOpenNext) {
            btn.style.opacity = '0.68';
          }
          btn.innerHTML = `
            <div>
              <div>${fs.icon} ${fs.title}</div>
              <div style="font-size:11px;color:#94a3b8;font-weight:400;margin-top:2px;">${fs.pickerSub}</div>
            </div>
            <span class="scene-option-badge">${isCurrent ? '身處此地' : (isOpenNext ? '前往 ▶' : '休息中')}</span>
          `;
          if (!isCurrent) {
            btn.addEventListener('click', () => {
              scenePickerBackdrop.classList.remove('open');
              enterFreeScene(fs.key);
            });
          }
          scenePickerList.appendChild(btn);
        });
      });
      return;
    }

    mainLocationsOnly.forEach(dest => {
      scenePickerList.appendChild(buildMainLocButton(dest));
    });
  }

  document.getElementById('closeScenePickerBtn').addEventListener('click', () => {
    scenePickerBackdrop.classList.remove('open');
  });
  scenePickerBackdrop.addEventListener('click', (e) => {
    if (e.target === scenePickerBackdrop) {
      scenePickerBackdrop.classList.remove('open');
    }
  });

  let freeIdx = 0;

  function waitMs(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  const MORNING_GREETING_POOL = [
    '早晨！又係新嘅一日，希望你今日少啲煩事，多啲開心嘢！',
    '早晨，新一日又開始啦，今日都要順順利利呀！',
    '早晨呀！又係美好嘅一日，希望你今日由朝開心到晚！',
    '早晨呀！我哋又嚟迎接開心嘅一日啦！'
  ];

  let isWorkshopNightRedirectRunning = false;

  function setTransitionInputLock(locked) {
    const sendBtnEl = document.getElementById('sendBtn');
    const micBtnEl = document.getElementById('micBtn');
    if (locked) {
      if (keepVoiceRecording) {
        keepVoiceRecording = false;
        clearVoiceRestartTimer();
        if (activeSpeechRec) {
          try { activeSpeechRec.abort(); } catch (e) {}
          activeSpeechRec = null;
        }
        hideVoiceConfirmBar();
      }
      if (textInputEl) {
        textInputEl.blur();
        textInputEl.disabled = true;
      }
      if (sendBtnEl) sendBtnEl.disabled = true;
      if (micBtnEl) micBtnEl.disabled = true;
      if (bottomDock) {
        bottomDock.style.opacity = '0.45';
        bottomDock.style.pointerEvents = 'none';
      }
      if (choicesContainer) {
        choicesContainer.style.opacity = '0.5';
        choicesContainer.style.pointerEvents = 'none';
      }
    } else {
      if (textInputEl) textInputEl.disabled = false;
      if (sendBtnEl) sendBtnEl.disabled = false;
      if (micBtnEl) {
        micBtnEl.disabled = false;
        micBtnEl.textContent = '🎙️ 講日文';
      }
      if (bottomDock) {
        bottomDock.style.opacity = '';
        bottomDock.style.pointerEvents = '';
      }
      if (choicesContainer) {
        choicesContainer.style.opacity = '';
        choicesContainer.style.pointerEvents = '';
      }
    }
  }

  function setNextDayInputLock(locked) {
    setTransitionInputLock(locked);
  }

  async function triggerWorkshopNightClosedRedirect() {
    if (isWorkshopNightRedirectRunning) return;
    isWorkshopNightRedirectRunning = true;
    setTransitionInputLock(true);

    try {
      if (Number(activeBgIndex) !== 10) {
        switchScene(10);
      }

      const closedTurn = {
        emotion: 'sad',
        cantonese_chat: '手作工坊夜晚已經閂咗啦！我哋去其他地方逛下啦～想整和菓子或者手作嘅話，要日頭早啲再嚟先得！',
        japanese_demo: 'もう閉店時間だね。昼間のうちにまた来よう！',
        romaji: 'Mō heiten jikan da ne. Hiruma no uchi ni mata koyō!',
        kana_units: [
          ['も', 'mo'], ['う', 'u'],
          ['閉店', 'heiten'], ['時間', 'jikan'], ['だ', 'da'], ['ね', 'ne'], ['。', ''],
          ['昼間', 'hiruma'], ['の', 'no'], ['う', 'u'], ['ち', 'chi'], ['に', 'ni'],
          ['ま', 'ma'], ['た', 'ta'],
          ['来', 'ko'], ['よ', 'yo'], ['う', 'u'], ['！', '']
        ],
        cantonese_meaning: '【同行口語】「已經過咗營業時間（打烊）呢。趁日頭時段再嚟啦！」（閉店時間＝打烊時間；昼間＝白天）',
        cantonese_followup: '',
        _skipBacklog: true
      };

      presentVnTurn(closedTurn, false, false);
      setTransitionInputLock(true);

      if (autoReadEnabled) {
        await playJapaneseOnly(closedTurn.japanese_demo, 0.85);
        await waitMs(550);
      } else {
        await waitMs(2400);
      }

      // 講完之後直接帶路去東京街頭（池袋，Scene 4），保留當前夜晚鐘數
      switchScene(4);
      const ikeLoc = getLocationByScene(4);
      if (ikeLoc && ikeLoc.openingTurn) {
        presentVnTurn(ikeLoc.openingTurn, true);
      } else if (ikeLoc && ikeLoc.prompt) {
        handlePlayerAction(ikeLoc.prompt, 4, true);
      }
    } finally {
      isWorkshopNightRedirectRunning = false;
      setTransitionInputLock(false);
    }
  }

  async function triggerNextDayMorningArrival(destSceneNum, destFreeSceneKey = null) {
    if (isNextDayTransitionRunning || isWorkshopNightRedirectRunning) return;
    isNextDayTransitionRunning = true;
    setNextDayInputLock(true);

    try {
      const destFreeScene = destFreeSceneKey ? FREE_SCENES.find(s => s.key === destFreeSceneKey) : null;
      const destLoc = getLocationByScene(destSceneNum);
      const destTitle = (destFreeScene && destFreeScene.title) || (destLoc && destLoc.title) || '東京街頭';

      // 第 1 步：切換純黑色背景（保持 🌙 22:00），美咲在黑幕前講道別對白
      if (stageTimeTint) stageTimeTint.classList.remove('dusk');
      if (stageBlackoutCurtain) {
        stageBlackoutCurtain.style.display = 'block';
        stageBlackoutCurtain.style.opacity = '1';
        void stageBlackoutCurtain.offsetWidth;
        stageBlackoutCurtain.classList.add('active');
      }
      if (charWrapper) charWrapper.classList.remove('faded-out');

      const farewellTurn = {
        emotion: 'happy',
        cantonese_chat: `已經好夜啦，我哋聽日「${destTitle}」10:00 見啦，拜拜～`,
        japanese_demo: 'もう遅いから、また明日十時に会おうね、バイバイ！',
        romaji: 'Mō osoi kara, mata ashita jūji ni aō ne, baibai!',
        kana_units: [
          ['も', 'mo'], ['う', 'u'],
          ['遅', 'oso'], ['い', 'i'], ['か', 'ka'], ['ら', 'ra'], ['、', ''],
          ['ま', 'ma'], ['た', 'ta'],
          ['明日', 'ashita'],
          ['十時', 'jūji'], ['に', 'ni'],
          ['会', 'a'], ['お', 'o'], ['う', 'u'], ['ね', 'ne'], ['、', ''],
          ['バ', 'ba'], ['イ', 'i'], ['バ', 'ba'], ['イ', 'i'], ['！', '']
        ],
        cantonese_meaning: '【同行口語】「已經好夜喇，我哋聽日十點見啦，拜拜！」（遅い＝夜了／晚了；十時＝10點）',
        cantonese_followup: '',
        _skipBacklog: true
      };

      // 顯示道別對白並等待語音／打字完成
      presentVnTurn(farewellTurn, false, false);
      if (autoReadEnabled) {
        await playJapaneseOnly(farewellTurn.japanese_demo, 0.85);
        await waitMs(450);
      } else {
        await waitMs(2200);
      }

      // 第 2 步：美咲立繪淡出消失
      if (charWrapper) charWrapper.classList.add('faded-out');
      await waitMs(750);

      // 第 3 步：切換至新場景並重設為 ☀️ 10:00，黑幕淡出先出現場景
      setGameHour(10);
      if (destFreeScene) {
        enterFreeScene(destFreeScene.key, { skipTimeAdvance: true, suppressOpeningTurn: true });
      } else {
        switchScene(destSceneNum);
      }
      if (stageBlackoutCurtain) {
        stageBlackoutCurtain.classList.remove('active');
        stageBlackoutCurtain.style.opacity = '';
      }
      await waitMs(850);

      // 第 4 步：美咲立繪淡入，先講隨機指定「早晨打招呼語句」
      if (charWrapper) charWrapper.classList.remove('faded-out');
      await waitMs(450);

      const randomGreeting = MORNING_GREETING_POOL[Math.floor(Math.random() * MORNING_GREETING_POOL.length)];
      const morningTurn = {
        emotion: 'happy',
        cantonese_chat: randomGreeting,
        japanese_demo: 'おはようございます！今日も一緒に楽しもうね！',
        romaji: 'Ohayō gozaimasu! Kyō mo issho ni tanoshimō ne!',
        kana_units: [
          ['お', 'o'], ['は', 'ha'], ['よ', 'yo'], ['う', 'u'],
          ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['！', ''],
          ['今日', 'kyō'], ['も', 'mo'],
          ['一緒', 'issho'], ['に', 'ni'],
          ['楽', 'tano'], ['し', 'shi'], ['も', 'mo'], ['う', 'u'], ['ね', 'ne'], ['！', '']
        ],
        cantonese_meaning: '【對外丁寧語／同行口語】「早晨！今日都要一齊開開心心咁玩呀！」',
        cantonese_followup: '',
        _skipBacklog: true
      };

      presentVnTurn(morningTurn, false, false);
      if (autoReadEnabled) {
        await playJapaneseOnly(morningTurn.japanese_demo, 0.85);
        await waitMs(550);
      } else {
        await waitMs(2300);
      }

      // 若已完成居酒屋任務且未觸發／未完成木系咖啡店雨天任務，於 10:00 主動詢問
      if (isCafeRainQuestEligibleForMorningAsk()) {
        cafeRainMorningAskedThisCycle = true;
        presentVnTurn(buildCafeRainMorningAskTurn(), true, false);
        return;
      }
      if (maybeTriggerTwoDayTripInvitation()) {
        return;
      }

      // 第 5 步：自動切換成新場景原本嘅開場對白，並解除輸入鎖定
      if (destFreeScene) {
        const isRevisitMorning = visitedFreeScenes.has(destFreeScene.key);
        const fsTurn = (isRevisitMorning && destFreeScene.revisitTurn) ? destFreeScene.revisitTurn : destFreeScene.openingTurn;
        if (fsTurn) {
          presentVnTurn(fsTurn, true, false);
        }
        return;
      }

      if (Number(destSceneNum) === 4 && canTriggerKobanQuestOnIkebukuroEnter()) {
        stopAllAudio();
        openSuddenStoryPrompt('koban_a');
        return;
      }

      if (Number(destSceneNum) === 3 && isAirportQuestCompleted() && destLoc && destLoc.openingTurn) {
        presentVnTurn({ ...destLoc.openingTurn, storyChoices: [] }, true);
        return;
      }

      if (destLoc && destLoc.openingTurn) {
        presentVnTurn(destLoc.openingTurn, true);
      } else if (destLoc && destLoc.prompt) {
        handlePlayerAction(destLoc.prompt, destSceneNum, true);
      }
    } finally {
      isNextDayTransitionRunning = false;
      setNextDayInputLock(false);
    }
  }

  function handlePlayerAction(rawText, forcedScene, timeAlreadyHandled = false) {
    if ((isNextDayTransitionRunning || isWorkshopNightRedirectRunning) && !timeAlreadyHandled) return;
    const text = rawText.trim();
    if (!text) return;

    sceneSwitchDelayPending = false;
    // 優先精準比對完整 prompt / key（同場景最優先），其次先比對較長嘅關鍵字
    const exactMatches = vnEpisodes.filter(ep => ep.keys.some(k => text === k));
    const _paCtx = getCurrentSceneContext();
    let matched = (_paCtx.kind === 'main' && exactMatches.find(ep => ep.scene === _paCtx.sceneNum)) || exactMatches[0];
    if (!matched) {
      const candidates = [];
      vnEpisodes.forEach(ep => {
        let bestScore = 0;
        ep.keys.forEach(k => {
          if (text.includes(k)) {
            bestScore = Math.max(bestScore, 100 + k.length * 4);
          } else if (text.length >= 2 && k.includes(text)) {
            bestScore = Math.max(bestScore, 50 + text.length * 3);
          }
        });
        if (bestScore > 0) {
          const isSameScene = (_paCtx.kind === 'main' && ep.scene === _paCtx.sceneNum) ? 1 : 0;
          candidates.push({ ep, score: bestScore, isSameScene });
        }
      });
      candidates.sort((a, b) => {
        if (b.isSameScene !== a.isSameScene) return b.isSameScene - a.isSameScene;
        return b.score - a.score;
      });
      if (candidates.length) {
        matched = candidates[0].ep;
      }
    }
    // 只容許透過「地點清單」明確傳入 forcedScene 轉場，停用輸入框／自由對話觸發轉場
    const targetScene = forcedScene ? Number(forcedScene) : null;
    const didSwitchScene = Boolean(targetScene && (activeFreeSceneKey || targetScene !== activeBgIndex));
    if (didSwitchScene) {
      if (!isAirportQuestCompleted()) {
        showToast('請先喺機場交通櫃台完成全部對白任務，先可以前往其他地點！');
        return;
      }
      if (!isSceneUnlocked(targetScene)) {
        showToast('呢個景點需要先完成「2 日遊」任務先可以自由進出！');
        return;
      }
      if (!timeAlreadyHandled) {
        if (currentGameHour >= 22) {
          triggerNextDayMorningArrival(targetScene);
          return;
        }
        advanceGameHourByTwo();
      }
      switchScene(targetScene);
      if (Number(targetScene) === 10 && isNightHours()) {
        triggerWorkshopNightClosedRedirect();
        return;
      }
      if (Number(targetScene) === 4 && canTriggerKobanQuestOnIkebukuroEnter()) {
        stopAllAudio();
        openSuddenStoryPrompt('koban_a');
        return;
      }
      if (Number(targetScene) === 6 && canTriggerIzakayaQuestOnEnter()) {
        stopAllAudio();
        openSuddenStoryPrompt('izakaya_sauce');
        return;
      }
    }

    let nextData;
    if (matched) {
      nextData = matched.data;
    } else if (freeChatPool.length) {
      const lowerText = text.toLowerCase();
      const tagHit = freeChatPool.find(item => Array.isArray(item.tags) && item.tags.some(t => lowerText.includes(t.toLowerCase())));
      if (tagHit) {
        nextData = tagHit;
      } else {
        const generalPool = freeChatPool.filter(item => !item.strictTagOnly);
        const poolToUse = generalPool.length ? generalPool : freeChatPool;
        nextData = poolToUse[freeIdx % poolToUse.length];
        freeIdx++;
      }
    }
    if (!nextData && didSwitchScene && targetScene >= 13) {
      const destLoc = getLocationByScene(targetScene);
      if (destLoc && destLoc.openingTurn) nextData = destLoc.openingTurn;
    }
    if (nextData) {
      let turnToPresent = nextData;
      if (getCurrentSceneContext().kind === 'main' && didSwitchScene && typeof window.getCrossSceneDiaryBridge === 'function') {
        const bridge = window.getCrossSceneDiaryBridge(activeBgIndex, text, true);
        if (bridge && bridge.bridgeChatSuffix && nextData.cantonese_chat) {
          turnToPresent = {
            ...nextData,
            cantonese_chat: `${nextData.cantonese_chat}${bridge.bridgeChatSuffix}`
          };
        }
      }
      presentVnTurn(turnToPresent, true);
    }
  }

  function handleSpokenJapaneseInput(spokenJp) {
    const raw = (spokenJp || '').trim();
    if (typeof window.evaluateMisakiSpokenJapanese === 'function') {
      const gradedRaw = window.evaluateMisakiSpokenJapanese(raw, getCurrentSceneContext().kind === 'main' ? getCurrentSceneContext().sceneNum : 0);
      if (typeof window.recordMisakiSpokenProgress === 'function') {
        const diarySaved = window.recordMisakiSpokenProgress(raw, gradedRaw);
        if (diarySaved && typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
      }
      const gradedTurn = normalizeLlmTurn(gradedRaw) || gradedRaw;
      if (gradedTurn) {
        presentVnTurn(gradedTurn, true);
        return;
      }
    }
  }

  const statusPill = document.getElementById('statusPill');
  const statusText = document.getElementById('statusText');
  const autoReadBtn = document.getElementById('autoReadBtn');
  const pitchLevelSelect = document.getElementById('pitchLevelSelect');

  let autoReadEnabled = true;
  let nativePitch = 1.24;
  let speechSessionId = 0;

  const VALID_PITCHES = ['1.00', '1.08', '1.16', '1.24', '1.32'];

  try {
    const savedPitch = localStorage.getItem('misaki_native_pitch') || '1.24';
    nativePitch = VALID_PITCHES.includes(savedPitch) ? Number(savedPitch) : 1.24;
  } catch (e) {}

  if (pitchLevelSelect) {
    pitchLevelSelect.value = nativePitch.toFixed(2);
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  function stopAllAudio() {
    speechSessionId++;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingUI('idle', '待機中');
  }

  function setSpeakingUI(state, label = '待機中') {
    statusText.textContent = label;
    statusPill.classList.remove('speaking', 'loading');
    if (state === 'speaking') {
      statusPill.classList.add('speaking');
      startCharSpeak();
    } else if (state === 'loading') {
      statusPill.classList.add('loading');
      stopCharSpeak();
    } else {
      stopCharSpeak();
    }
  }

  function speakSegmentNative(text, rate, sessionId, pitchOverride = null) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text || sessionId !== speechSessionId) {
        resolve();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.pitch = (typeof pitchOverride === 'number' && !isNaN(pitchOverride)) ? pitchOverride : nativePitch;
      utter.lang = 'ja-JP';
      let finished = false;
      const done = () => { if (!finished) { finished = true; resolve(); } };
      utter.onend = done;
      utter.onerror = done;
      setTimeout(done, Math.max(2500, text.length * 420));
      window.speechSynthesis.speak(utter);
    });
  }

  async function playJapaneseOnly(jpText, rate = 0.85, pitchOverride = null) {
    stopAllAudio();
    const sid = speechSessionId;
    if (!jpText || sid !== speechSessionId) return;
    setSpeakingUI('speaking', '朗讀日文中...');
    await speakSegmentNative(jpText, rate, sid, pitchOverride);
    if (sid === speechSessionId) setSpeakingUI('idle', '待機中');
  }

  async function playFullTurn(data) {
    stopAllAudio();
    const sid = speechSessionId;

    if (sceneSwitchDelayPending) {
      sceneSwitchDelayPending = false;
      setSpeakingUI('loading', '場景轉換中...');
      await new Promise(resolve => setTimeout(resolve, 1600));
      if (sid !== speechSessionId || !autoReadEnabled) return;
    }

    if (!data || !data.japanese_demo) return;
    setSpeakingUI('speaking', '朗讀日文中...');
    await speakSegmentNative(data.japanese_demo, 0.85, sid);
    if (sid === speechSessionId) setSpeakingUI('idle', '待機中');
  }

  document.getElementById('btnReplayNorm').addEventListener('click', () => {
    if (currentTurnData) playJapaneseOnly(currentTurnData.japanese_demo, 0.85);
  });
  document.getElementById('btnReplaySlow').addEventListener('click', () => {
    if (currentTurnData) playJapaneseOnly(currentTurnData.japanese_demo, 0.68);
  });
  document.getElementById('btnReplayUltra').addEventListener('click', () => {
    if (currentTurnData) playJapaneseOnly(currentTurnData.japanese_demo, 0.50);
  });

  autoReadBtn.addEventListener('click', () => {
    autoReadEnabled = !autoReadEnabled;
    autoReadBtn.style.borderColor = autoReadEnabled ? 'rgba(52,211,153,0.55)' : 'rgba(255,255,255,0.16)';
    autoReadBtn.style.color = autoReadEnabled ? '#a7f3d0' : '#94a3b8';
    autoReadBtn.textContent = autoReadEnabled ? '🔊 自動讀：開' : '🔇 自動讀：關';
    if (!autoReadEnabled) {
      stopAllAudio();
    }
  });

  document.getElementById('sendBtn').addEventListener('click', () => {
    const val = textInputEl.value;
    textInputEl.value = '';
    submitFreeUserText(val);
  });
  textInputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = textInputEl.value;
      textInputEl.value = '';
      submitFreeUserText(val);
    }
  });

  const micBtn = document.getElementById('micBtn');
  const voiceConfirmBar = document.getElementById('voiceConfirmBar');
  const voiceStateBadge = document.getElementById('voiceStateBadge');
  const voiceToggleJpBtn = document.getElementById('voiceToggleJpBtn');
  const voicePreviewRow = document.getElementById('voicePreviewRow');
  const voicePreviewLabel = document.getElementById('voicePreviewLabel');
  const voiceConfirmText = document.getElementById('voiceConfirmText');
  const voiceSendBtn = document.getElementById('voiceSendBtn');
  const voiceCancelBtn = document.getElementById('voiceCancelBtn');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  const VOICE_SHOW_JP_KEY = 'misaki_voice_show_jp_v1';
  let showVoiceJpPreview = localStorage.getItem(VOICE_SHOW_JP_KEY) !== '0'; // 預設為「顯示日文」，用戶可一鍵切換「🙈 盲聽（唔顯示日文）」

  let activeSpeechRec = null;
  let committedVoiceTranscript = ''; // 累積已確認段落文字，慢速停頓亦完整保留
  let currentSegmentTranscript = ''; // 目前段落即時辨識文字
  let keepVoiceRecording = false;    // 只要用戶未按「✅ 發出」或「✖ 取消」，一直錄音並自動續接
  let restartTimerId = null;

  function getFullRecordedJapanese() {
    return (committedVoiceTranscript + ' ' + currentSegmentTranscript).replace(/\s+/g, ' ').trim();
  }

  function clearVoiceRestartTimer() {
    if (restartTimerId) {
      clearTimeout(restartTimerId);
      restartTimerId = null;
    }
  }

  function syncVoiceJpToggleUI() {
    if (!voiceToggleJpBtn) return;
    if (showVoiceJpPreview) {
      voiceToggleJpBtn.textContent = '👁️ 顯示日文';
      voiceToggleJpBtn.style.background = 'rgba(139,92,246,0.28)';
      voiceToggleJpBtn.style.color = '#ddd6fe';
      voiceToggleJpBtn.style.borderColor = 'rgba(196,181,253,0.5)';
    } else {
      voiceToggleJpBtn.textContent = '🙈 盲聽（唔顯示日文）';
      voiceToggleJpBtn.style.background = 'rgba(245,158,11,0.24)';
      voiceToggleJpBtn.style.color = '#fde68a';
      voiceToggleJpBtn.style.borderColor = 'rgba(252,211,77,0.45)';
    }
  }

  function hideVoiceConfirmBar() {
    clearVoiceRestartTimer();
    if (voiceConfirmBar) voiceConfirmBar.style.display = 'none';
    committedVoiceTranscript = '';
    currentSegmentTranscript = '';
  }

  function updateContinuousVoiceUI(statusText) {
    if (!voiceConfirmBar) return;
    voiceConfirmBar.style.display = 'flex';
    syncVoiceJpToggleUI();

    const fullTxt = getFullRecordedJapanese();
    if (voiceStateBadge) {
      voiceStateBadge.textContent = statusText || '🔴 錄音中（講完按「✅ 發出」）';
    }

    if (!showVoiceJpPreview) {
      // 模式一：完全唔顯示日文字（盲聽／純聽覺挑戰模式）
      if (voicePreviewLabel) voicePreviewLabel.textContent = '盲聽模式：';
      if (voiceConfirmText) {
        voiceConfirmText.textContent = '已隱藏日文字，專注發音並講完按「✅ 發出」…';
      }
    } else {
      // 模式二：即時顯示用戶講出嚟嘅日文字
      if (voicePreviewLabel) voicePreviewLabel.textContent = '即時日文：';
      if (voiceConfirmText) {
        voiceConfirmText.textContent = fullTxt
          ? fullTxt
          : '請講日文（停頓唔會斷線，講完按「✅ 發出」）…';
      }
    }
  }

  if (voiceToggleJpBtn) {
    voiceToggleJpBtn.addEventListener('click', () => {
      showVoiceJpPreview = !showVoiceJpPreview;
      try {
        localStorage.setItem(VOICE_SHOW_JP_KEY, showVoiceJpPreview ? '1' : '0');
      } catch (e) {}
      updateContinuousVoiceUI(voiceStateBadge ? voiceStateBadge.textContent : '');
    });
  }

  async function processConfirmedSpokenJapanese(rawTranscript) {
    const transcript = String(rawTranscript || '').trim();
    if (transcript && typeof window.recordMisakiUserMemory === 'function') {
      const savedVoiceMem = window.recordMisakiUserMemory(transcript, 'voice_jp');
      if (savedVoiceMem && typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
    }
    hideVoiceConfirmBar();
    micBtn.textContent = '🎙️ 講日文';

    if (transcript && typeof window.evaluateMisakiSpokenJapanese === 'function') {
      const brainSpokenRaw = window.evaluateMisakiSpokenJapanese(transcript, getCurrentSceneContext().kind === 'main' ? getCurrentSceneContext().sceneNum : 0);
      if (brainSpokenRaw) {
        const brainSpokenTurn = normalizeLlmTurn(brainSpokenRaw) || brainSpokenRaw;
        llmChatHistory.push({ role: 'user', text: `[語音日文] ${transcript}` });
        llmChatHistory.push({
          role: 'assistant',
          text: `${brainSpokenTurn.cantonese_chat} / ${brainSpokenTurn.japanese_demo}`,
          jp: brainSpokenTurn.japanese_demo
        });
        presentVnTurn(brainSpokenTurn, true);
        return;
      }
    }

    if (transcript && useLlmChat && hasValidLlmCredentials()) {
      const pLabel = getLlmProviderLabel();
      setEmotion('surprised');
      if (chatLineText) {
        chatLineText.textContent = '咦？等我諗諗同了解一下先……';
      }
      try {
        const aiTurn = await requestLlmMisakiTurn(transcript, 'voice_jp', false, `上網Check緊 (${pLabel})`);
        if (aiTurn) {
          presentVnTurn(aiTurn, true, Boolean(aiTurn._fromStream));
          return;
        }
      } catch (err) {
        setSpeakingUI('idle', '待機中');
        if (err && err.name === 'AbortError') {
          showToast(`⏹ 已手動停止 ${pLabel} 回應`);
          return;
        }
        showToast(formatLlmErrorMessage(pLabel, err));
      }
    }

    handleSpokenJapaneseInput(transcript);
  }

  function startSpeechRecognitionSession() {
    if (!keepVoiceRecording || !SpeechRec) return;
    clearVoiceRestartTimer();

    try {
      const recognition = new SpeechRec();
      activeSpeechRec = recognition;
      recognition.lang = 'ja-JP';
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      currentSegmentTranscript = '';

      micBtn.textContent = '✅ 完成發出';
      updateContinuousVoiceUI('🔴 錄音中（講完按「✅ 發出」）');

      recognition.onresult = (e) => {
        if (!keepVoiceRecording) return;
        let segFinal = '';
        let segInterim = '';
        for (let i = 0; i < e.results.length; i++) {
          const piece = (e.results[i][0] && e.results[i][0].transcript) || '';
          if (e.results[i].isFinal) {
            segFinal += piece;
          } else {
            segInterim += piece;
          }
        }
        currentSegmentTranscript = (segFinal + segInterim).trim();
        updateContinuousVoiceUI('🔴 錄音中（講完按「✅ 發出」）');
      };

      recognition.onerror = (ev) => {
        const errCode = ev && ev.error;
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          keepVoiceRecording = false;
          activeSpeechRec = null;
          hideVoiceConfirmBar();
          micBtn.textContent = '🎙️ 講日文';
          showToast('請先允許瀏覽器使用咪高峰權限～');
        }
      };

      recognition.onend = () => {
        activeSpeechRec = null;
        if (currentSegmentTranscript) {
          committedVoiceTranscript = (committedVoiceTranscript + ' ' + currentSegmentTranscript).replace(/\s+/g, ' ').trim();
          currentSegmentTranscript = '';
        }

        if (keepVoiceRecording) {
          updateContinuousVoiceUI('🔴 錄音中（自動續接，講完按「✅ 發出」）');
          restartTimerId = setTimeout(() => {
            if (keepVoiceRecording) {
              startSpeechRecognitionSession();
            }
          }, 120);
        }
      };

      recognition.start();
    } catch (err) {
      if (keepVoiceRecording) {
        restartTimerId = setTimeout(() => {
          if (keepVoiceRecording) startSpeechRecognitionSession();
        }, 250);
      }
    }
  }

  async function finishAndSendVoiceRecording() {
    keepVoiceRecording = false;
    clearVoiceRestartTimer();
    const toSend = getFullRecordedJapanese();
    if (activeSpeechRec) {
      try { activeSpeechRec.stop(); } catch (e) {}
      activeSpeechRec = null;
    }
    await processConfirmedSpokenJapanese(toSend);
  }

  if (voiceSendBtn) {
    voiceSendBtn.addEventListener('click', async () => {
      await finishAndSendVoiceRecording();
    });
  }

  if (voiceCancelBtn) {
    voiceCancelBtn.addEventListener('click', () => {
      keepVoiceRecording = false;
      clearVoiceRestartTimer();
      if (activeSpeechRec) {
        try { activeSpeechRec.abort(); } catch (e) {}
        activeSpeechRec = null;
      }
      hideVoiceConfirmBar();
      micBtn.textContent = '🎙️ 講日文';
      setSpeakingUI('idle', '待機中');
    });
  }

  micBtn.addEventListener('click', async () => {
    if (isNextDayTransitionRunning || isWorkshopNightRedirectRunning) return;
    if (!SpeechRec || window.location.protocol === 'file:') {
      showToast('目前環境未能直接啟動日文咪高峰，請直接輸入中文自由對話～');
      textInputEl.focus();
      return;
    }

    if (keepVoiceRecording) {
      await finishAndSendVoiceRecording();
      return;
    }

    // 開始錄音前先停止美咲朗讀播音，避免手機喇叭聲與咪高峰互搶音訊通道
    if (typeof stopAllAudio === 'function') {
      stopAllAudio();
    }

    committedVoiceTranscript = '';
    currentSegmentTranscript = '';
    keepVoiceRecording = true;
    startSpeechRecognitionSession();
  });

  const logModal = document.getElementById('logModal');
  const logList = document.getElementById('logList');
  document.getElementById('logBtn').addEventListener('click', () => {
    settingsModal.classList.remove('open');
    logList.innerHTML = '';
    backlogHistory.slice().reverse().forEach((item) => {
      const div = document.createElement('div');
      div.className = 'log-item';

      const chatDiv = document.createElement('div');
      chatDiv.style.color = '#f1f5f9';
      chatDiv.textContent = item.cantonese_chat;

      const jpDiv = document.createElement('div');
      jpDiv.style.color = '#f9a8d4';
      jpDiv.style.fontWeight = '700';
      jpDiv.textContent = item.japanese_demo;

      const roDiv = document.createElement('div');
      roDiv.style.color = '#fde68a';
      roDiv.style.fontSize = '11.5px';
      roDiv.textContent = item.romaji;

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'log-actions';

      const normBtn = document.createElement('button');
      normBtn.type = 'button';
      normBtn.className = 'log-play-btn';
      normBtn.textContent = '🔊 重播';
      normBtn.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.85));

      const slowBtn = document.createElement('button');
      slowBtn.type = 'button';
      slowBtn.className = 'log-play-btn slow';
      slowBtn.textContent = '🐢 慢速';
      slowBtn.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.68));

      const ultraBtn = document.createElement('button');
      ultraBtn.type = 'button';
      ultraBtn.className = 'log-play-btn slow';
      ultraBtn.textContent = '🐌 超慢速';
      ultraBtn.addEventListener('click', () => playJapaneseOnly(item.japanese_demo, 0.50));

      actionsDiv.appendChild(normBtn);
      actionsDiv.appendChild(slowBtn);
      actionsDiv.appendChild(ultraBtn);

      div.appendChild(chatDiv);
      div.appendChild(jpDiv);
      div.appendChild(roDiv);
      div.appendChild(actionsDiv);
      logList.appendChild(div);
    });
    logModal.classList.add('open');
  });
  document.getElementById('closeLogBtn').addEventListener('click', () => logModal.classList.remove('open'));

  document.getElementById('settingsBtn').addEventListener('click', () => {
    updateLlmSwitchUI();
    syncFavoritesCountUI();
    settingsModal.classList.add('open');
  });
  document.getElementById('closeSettingsBtn').addEventListener('click', () => settingsModal.classList.remove('open'));

  function applySettingsFromInputs() {
    const chosenPitch = pitchLevelSelect ? pitchLevelSelect.value : '1.24';
    nativePitch = VALID_PITCHES.includes(chosenPitch) ? Number(chosenPitch) : 1.24;
    try {
      localStorage.setItem('misaki_native_pitch', nativePitch.toFixed(2));
    } catch (e) {}
  }

  document.getElementById('saveVoiceBtn').addEventListener('click', () => {
    applySettingsFromInputs();
    syncLlmInputsToState();
    if (useLlmChat && !hasValidLlmCredentials(llmProvider)) {
      useLlmChat = false;
    }
    saveLlmStateToStorage();
    updateLlmSwitchUI();
    settingsModal.classList.remove('open');
    showToast('已儲存設定！');
  });

  document.getElementById('testVoiceBtn').addEventListener('click', async () => {
    applySettingsFromInputs();
    await playJapaneseOnly('今日も一緒に頑張ろうね！', 0.85);
  });


  const BRAIN_DIRECT_KEY = 'misaki_brain_direct_v163';
  let useBrainDirect = localStorage.getItem(BRAIN_DIRECT_KEY) !== 'false'; // v1.6.3 恢復預設開啟大腦直答
  const modalBrainSwitchBtn = document.getElementById('modalBrainSwitchBtn');
  function updateBrainSwitchUI() {
    if (!modalBrainSwitchBtn) return;
    modalBrainSwitchBtn.textContent = useBrainDirect ? '已開啟' : '已關閉';
    modalBrainSwitchBtn.classList.toggle('active', useBrainDirect);
  }
  if (modalBrainSwitchBtn) {
    modalBrainSwitchBtn.addEventListener('click', () => {
      useBrainDirect = !useBrainDirect;
      try { localStorage.setItem(BRAIN_DIRECT_KEY, useBrainDirect ? 'true' : 'false'); } catch (e) {}
      updateBrainSwitchUI();
      showToast(useBrainDirect ? '已開啟美咲大腦直答' : '已暫時關閉大腦直答（純 AI 對話模式）');
    });
  }
  updateBrainSwitchUI();

  // 美咲嘅小日記（本機記憶庫 · 預設關閉 Opt-in · 支援分類篩選／聽發音／重練／單篇刪除／一鍵清空）
  const modalLtmSwitchBtn = document.getElementById('modalLtmSwitchBtn');
  const openMemoryModalBtn = document.getElementById('openMemoryModalBtn');
  const memoryModal = document.getElementById('memoryModal');
  const closeMemoryModalBtn = document.getElementById('closeMemoryModalBtn');
  const memoryModalStatusText = document.getElementById('memoryModalStatusText');
  const memoryRecordList = document.getElementById('memoryRecordList');
  const clearAllMemoryBtn = document.getElementById('clearAllMemoryBtn');
  const diaryFilterBar = document.getElementById('diaryFilterBar');
  let activeDiaryFilter = 'all';

  if (diaryFilterBar) {
    diaryFilterBar.addEventListener('click', (e) => {
      const tab = e.target.closest('.diary-tab');
      if (!tab) return;
      activeDiaryFilter = tab.getAttribute('data-filter') || 'all';
      diaryFilterBar.querySelectorAll('.diary-tab').forEach(btn => {
        btn.classList.toggle('active', btn === tab);
      });
      renderMemoryRecordList();
    });
  }

  function updateLtmSwitchUI() {
    const enabled = typeof window.isMisakiMemoryEnabled === 'function' && window.isMisakiMemoryEnabled();
    const count = typeof window.getMisakiMemoryRecords === 'function' ? window.getMisakiMemoryRecords().length : 0;
    if (modalLtmSwitchBtn) {
      modalLtmSwitchBtn.textContent = enabled ? '已開啟' : '已關閉';
      modalLtmSwitchBtn.classList.toggle('active', enabled);
    }
    if (openMemoryModalBtn) {
      openMemoryModalBtn.textContent = `📔 翻開美咲嘅小日記（${count} 篇）`;
    }
    if (memoryModalStatusText) {
      memoryModalStatusText.textContent = enabled
        ? `目前狀態：已開啟（共 ${count} 篇本機日記）`
        : `目前狀態：已關閉（保留 ${count} 篇舊日記，暫停新增與讀取）`;
    }
  }

  function renderMemoryRecordList() {
    if (!memoryRecordList || typeof window.getMisakiMemoryRecords !== 'function') return;
    const allRecords = window.getMisakiMemoryRecords();
    const records = activeDiaryFilter === 'all'
      ? allRecords
      : allRecords.filter(r => Array.isArray(r.tags) ? r.tags.includes(activeDiaryFilter) : r.category === activeDiaryFilter);
    updateLtmSwitchUI();
    memoryRecordList.innerHTML = '';

    if (!records.length) {
      const emptyEl = document.createElement('div');
      emptyEl.style.cssText = 'padding:14px;text-align:center;color:#94a3b8;font-size:12.5px;border-radius:10px;background:rgba(15,23,42,0.5);';
      emptyEl.textContent = activeDiaryFilter === 'all'
        ? '美咲嘅小日記暫時仲係空白頁。開啟後傾偈、問日文或者練發音，就會自動寫入呢度。'
        : `「${activeDiaryFilter}」標籤暫時未有日記紀錄。`;
      memoryRecordList.appendChild(emptyEl);
      return;
    }

    const TAG_COLORS = {
      '話題': '#60a5fa',
      '食物': '#fbbf24',
      '地點': '#34d399',
      '語音': '#a78bfa',
      '美妝': '#f472b6',
      '藥品': '#f87171',
      '用品': '#38bdf8',
      '時裝': '#fb923c'
    };

    records.forEach(item => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:10px 11px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid rgba(148,163,184,0.22);';

      const info = document.createElement('div');
      info.style.cssText = 'flex:1;min-width:0;';

      const itemTags = Array.isArray(item.tags) && item.tags.length ? item.tags : [item.category || '話題'];
      const primaryTag = itemTags[0];
      const catColor = TAG_COLORS[primaryTag] || '#60a5fa';
      const tagsLabel = itemTags.map(t => `【${t}】`).join('');

      const meta = document.createElement('div');
      meta.style.cssText = `font-size:11px;color:${catColor};font-weight:700;margin-bottom:3px;`;
      meta.textContent = `${tagsLabel} · ${item.time || ''}`;

      const body = document.createElement('div');
      body.style.cssText = 'font-size:12.5px;color:#f1f5f9;line-height:1.45;word-break:break-word;';
      body.textContent = item.summary;

      info.appendChild(meta);
      info.appendChild(body);

      if (item.jpPhrase) {
        const actionRow = document.createElement('div');
        actionRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:7px;';

        const listenBtn = document.createElement('button');
        listenBtn.type = 'button';
        listenBtn.className = 'm-btn m-sec';
        listenBtn.style.cssText = 'padding:4px 9px;font-size:11px;border:1px solid rgba(96,165,250,0.45);color:#93c5fd;';
        listenBtn.textContent = '🔊 聽發音';
        listenBtn.addEventListener('click', () => {
          playJapaneseOnly(item.jpPhrase, 0.85);
        });
        actionRow.appendChild(listenBtn);

        const practiceBtn = document.createElement('button');
        practiceBtn.type = 'button';
        practiceBtn.className = 'm-btn m-sec';
        practiceBtn.style.cssText = 'padding:4px 9px;font-size:11px;border:1px solid rgba(52,211,153,0.45);color:#6ee7b7;';
        practiceBtn.textContent = '🎙️ 再練一次';
        practiceBtn.addEventListener('click', () => {
          if (memoryModal) memoryModal.classList.remove('open');
          if (settingsModal) settingsModal.classList.remove('open');
          const practiceTurn = normalizeLlmTurn({
            emotion: 'expectant',
            cantonese_chat: `好呀！我哋一齊再練多次「${item.jpPhrase}」，對照五十音同羅馬音慢慢講就得！`,
            japanese_demo: item.jpPhrase,
            cantonese_meaning: findChineseMeaningForJp(item.jpPhrase) || `【複習練習】${item.jpPhrase}`,
            cantonese_followup: '撳下面「講日文」試下讀一次畀我聽！'
          });
          if (practiceTurn) presentVnTurn(practiceTurn, true);
        });
        actionRow.appendChild(practiceBtn);

        info.appendChild(actionRow);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.textContent = '🗑️ 刪除';
      delBtn.style.cssText = 'flex-shrink:0;padding:4px 8px;border-radius:7px;border:1px solid rgba(248,113,113,0.45);background:rgba(239,68,68,0.16);color:#fca5a5;font-size:11.5px;cursor:pointer;';
      delBtn.addEventListener('click', () => {
        if (typeof window.deleteMisakiMemoryRecord === 'function') {
          window.deleteMisakiMemoryRecord(item.id);
          renderMemoryRecordList();
          showToast('已刪除此篇日記');
        }
      });

      row.appendChild(info);
      row.appendChild(delBtn);
      memoryRecordList.appendChild(row);
    });
  }

  if (modalLtmSwitchBtn) {
    modalLtmSwitchBtn.addEventListener('click', () => {
      const nextState = !(typeof window.isMisakiMemoryEnabled === 'function' && window.isMisakiMemoryEnabled());
      if (typeof window.setMisakiMemoryEnabled === 'function') {
        window.setMisakiMemoryEnabled(nextState);
      }
      updateLtmSwitchUI();
      showToast(nextState ? '已開啟本機長期記憶庫（僅存於本機瀏覽器）' : '已關閉長期記憶庫');
    });
  }

  if (openMemoryModalBtn && memoryModal) {
    openMemoryModalBtn.addEventListener('click', () => {
      settingsModal.classList.remove('open');
      renderMemoryRecordList();
      memoryModal.classList.add('open');
    });
  }

  if (closeMemoryModalBtn && memoryModal) {
    closeMemoryModalBtn.addEventListener('click', () => {
      memoryModal.classList.remove('open');
    });
  }

  if (memoryModal) {
    memoryModal.addEventListener('click', (e) => {
      if (e.target === memoryModal) memoryModal.classList.remove('open');
    });
  }

  if (clearAllMemoryBtn) {
    clearAllMemoryBtn.addEventListener('click', () => {
      if (typeof window.clearAllMisakiMemoryRecords === 'function') {
        window.clearAllMisakiMemoryRecords();
        renderMemoryRecordList();
        showToast('已清空所有本機記憶紀錄');
      }
    });
  }

  updateLtmSwitchUI();

  const modalLlmSwitchBtn = document.getElementById('modalLlmSwitchBtn');
  const llmProviderSelect = document.getElementById('llmProviderSelect');
  const nvidiaLlmFields = document.getElementById('nvidiaLlmFields');
  const openrouterLlmFields = document.getElementById('openrouterLlmFields');
  const deepseekLlmFields = document.getElementById('deepseekLlmFields');
  const cfWorkersAiLlmFields = document.getElementById('cfWorkersAiLlmFields');
  const geminiLlmFields = document.getElementById('geminiLlmFields');

  const nvidiaApiKeyInput = document.getElementById('nvidiaApiKeyInput');
  const nvidiaModelInput = document.getElementById('nvidiaModelInput');
  const nvidiaProxyUrlInput = document.getElementById('nvidiaProxyUrlInput');
  const openrouterApiKeyInput = document.getElementById('openrouterApiKeyInput');
  const openrouterModelInput = document.getElementById('openrouterModelInput');
  const deepseekApiKeyInput = document.getElementById('deepseekApiKeyInput');
  const deepseekModelInput = document.getElementById('deepseekModelInput');
  const cfAccountIdInput = document.getElementById('cfAccountIdInput');
  const cfApiTokenInput = document.getElementById('cfApiTokenInput');
  const cfModelInput = document.getElementById('cfModelInput');
  const cfProxyUrlInput = document.getElementById('cfProxyUrlInput');
  const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');
  const geminiModelInput = document.getElementById('geminiModelInput');
  const testLlmConnBtn = document.getElementById('testLlmConnBtn');
  const llmDiagStatus = document.getElementById('llmDiagStatus');

  let useLlmChat = false;
  let llmProvider = 'nvidia';
  let nvidiaApiKey = '';
  let nvidiaModel = 'z-ai/glm-5.3-flash';
  let nvidiaProxyUrl = '';
  let openrouterApiKey = '';
  let openrouterModel = 'google/gemma-4-26b-a4b-it:free';
  let deepseekApiKey = '';
  let deepseekModel = 'deepseek-flash';
  let cfAccountId = '';
  let cfApiToken = '';
  let cfModel = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
  let cfProxyUrl = '';
  let geminiApiKey = '';
  let geminiModel = 'gemini-4-neon';
  const llmChatHistory = [];

  try {
    useLlmChat = localStorage.getItem('misaki_use_llm_chat') === 'true';
    const savedLlmProv = localStorage.getItem('misaki_llm_provider') || 'nvidia';
    llmProvider = ['nvidia', 'openrouter', 'cf_workers_ai', 'deepseek', 'gemini'].includes(savedLlmProv) ? savedLlmProv : 'nvidia';

    nvidiaApiKey = localStorage.getItem('misaki_nvidia_api_key') || '';
    nvidiaModel = localStorage.getItem('misaki_nvidia_model') || 'z-ai/glm-5.3-flash';
    nvidiaProxyUrl = localStorage.getItem('misaki_nvidia_proxy_url') || '';
    openrouterApiKey = localStorage.getItem('misaki_openrouter_api_key') || '';
    openrouterModel = localStorage.getItem('misaki_openrouter_model') || 'google/gemma-4-26b-a4b-it:free';
    deepseekApiKey = localStorage.getItem('misaki_deepseek_api_key') || localStorage.getItem('misaki_groq_api_key') || '';
    deepseekModel = localStorage.getItem('misaki_deepseek_model') || 'deepseek-flash';
    cfAccountId = localStorage.getItem('misaki_cf_account_id') || '';
    cfApiToken = localStorage.getItem('misaki_cf_api_token') || '';
    cfModel = localStorage.getItem('misaki_cf_model') || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
    cfProxyUrl = localStorage.getItem('misaki_cf_proxy_url') || nvidiaProxyUrl || '';
    geminiApiKey = localStorage.getItem('misaki_gemini_api_key') || '';
    geminiModel = localStorage.getItem('misaki_gemini_model') || 'gemini-4-neon';
  } catch (e) {}

  if (llmProviderSelect) llmProviderSelect.value = llmProvider;
  if (nvidiaApiKeyInput) nvidiaApiKeyInput.value = nvidiaApiKey;
  if (nvidiaModelInput) nvidiaModelInput.value = nvidiaModel;
  if (nvidiaProxyUrlInput) nvidiaProxyUrlInput.value = nvidiaProxyUrl;
  if (openrouterApiKeyInput) openrouterApiKeyInput.value = openrouterApiKey;
  if (openrouterModelInput) openrouterModelInput.value = openrouterModel;
  if (deepseekApiKeyInput) deepseekApiKeyInput.value = deepseekApiKey;
  if (deepseekModelInput) deepseekModelInput.value = deepseekModel;
  if (cfAccountIdInput) cfAccountIdInput.value = cfAccountId;
  if (cfApiTokenInput) cfApiTokenInput.value = cfApiToken;
  if (cfModelInput) cfModelInput.value = cfModel;
  if (cfProxyUrlInput) cfProxyUrlInput.value = cfProxyUrl;
  if (geminiApiKeyInput) geminiApiKeyInput.value = geminiApiKey;
  if (geminiModelInput) geminiModelInput.value = geminiModel;

  function getLlmProviderLabel(prov = llmProvider) {
    if (prov === 'nvidia') return 'NVIDIA NIM';
    if (prov === 'cf_workers_ai') return 'Cloudflare Workers AI';
    if (prov === 'deepseek') return 'DeepSeek';
    if (prov === 'gemini') return 'Gemini';
    return 'OpenRouter';
  }

  function hasValidLlmCredentials(prov = llmProvider) {
    if (prov === 'nvidia') return Boolean(nvidiaApiKey.trim());
    if (prov === 'openrouter') return Boolean(openrouterApiKey.trim());
    if (prov === 'cf_workers_ai') return Boolean(cfAccountId.trim() && cfApiToken.trim());
    if (prov === 'deepseek') return Boolean(deepseekApiKey.trim());
    if (prov === 'gemini') return Boolean(geminiApiKey.trim());
    return false;
  }

  function renderLlmProviderFields(prov = (llmProviderSelect ? llmProviderSelect.value : llmProvider)) {
    if (nvidiaLlmFields) nvidiaLlmFields.style.display = prov === 'nvidia' ? 'flex' : 'none';
    if (openrouterLlmFields) openrouterLlmFields.style.display = prov === 'openrouter' ? 'flex' : 'none';
    if (cfWorkersAiLlmFields) cfWorkersAiLlmFields.style.display = prov === 'cf_workers_ai' ? 'flex' : 'none';
    if (deepseekLlmFields) deepseekLlmFields.style.display = prov === 'deepseek' ? 'flex' : 'none';
    if (geminiLlmFields) geminiLlmFields.style.display = prov === 'gemini' ? 'flex' : 'none';
  }

  function syncLlmInputsToState() {
    if (llmProviderSelect) llmProvider = llmProviderSelect.value;
    nvidiaApiKey = (nvidiaApiKeyInput && nvidiaApiKeyInput.value.trim()) || '';
    nvidiaModel = (nvidiaModelInput && nvidiaModelInput.value.trim()) || 'z-ai/glm-5.3-flash';
    nvidiaProxyUrl = (nvidiaProxyUrlInput && nvidiaProxyUrlInput.value.trim()) || '';
    openrouterApiKey = (openrouterApiKeyInput && openrouterApiKeyInput.value.trim()) || '';
    openrouterModel = (openrouterModelInput && openrouterModelInput.value.trim()) || 'google/gemma-4-26b-a4b-it:free';
    deepseekApiKey = (deepseekApiKeyInput && deepseekApiKeyInput.value.trim()) || '';
    deepseekModel = (deepseekModelInput && deepseekModelInput.value.trim()) || 'deepseek-flash';
    cfAccountId = (cfAccountIdInput && cfAccountIdInput.value.trim()) || '';
    cfApiToken = (cfApiTokenInput && cfApiTokenInput.value.trim()) || '';
    cfModel = (cfModelInput && cfModelInput.value.trim()) || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
    cfProxyUrl = (cfProxyUrlInput && cfProxyUrlInput.value.trim()) || '';
    geminiApiKey = (geminiApiKeyInput && geminiApiKeyInput.value.trim()) || '';
    geminiModel = (geminiModelInput && geminiModelInput.value.trim()) || 'gemini-4-neon';
  }

  function saveLlmStateToStorage() {
    try {
      localStorage.setItem('misaki_use_llm_chat', String(useLlmChat));
      localStorage.setItem('misaki_llm_provider', llmProvider);
      localStorage.setItem('misaki_nvidia_api_key', nvidiaApiKey);
      localStorage.setItem('misaki_nvidia_model', nvidiaModel);
      localStorage.setItem('misaki_nvidia_proxy_url', nvidiaProxyUrl);
      localStorage.setItem('misaki_openrouter_api_key', openrouterApiKey);
      localStorage.setItem('misaki_openrouter_model', openrouterModel);
      localStorage.setItem('misaki_deepseek_api_key', deepseekApiKey);
      localStorage.setItem('misaki_deepseek_model', deepseekModel);
      localStorage.setItem('misaki_cf_account_id', cfAccountId);
      localStorage.setItem('misaki_cf_api_token', cfApiToken);
      localStorage.setItem('misaki_cf_model', cfModel);
      localStorage.setItem('misaki_cf_proxy_url', cfProxyUrl);
      localStorage.setItem('misaki_gemini_api_key', geminiApiKey);
      localStorage.setItem('misaki_gemini_model', geminiModel);
    } catch (e) {}
  }

  function updateLlmSwitchUI() {
    renderLlmProviderFields(llmProviderSelect ? llmProviderSelect.value : llmProvider);
    if (!modalLlmSwitchBtn) return;
    if (useLlmChat && hasValidLlmCredentials(llmProvider)) {
      modalLlmSwitchBtn.classList.add('enabled');
      modalLlmSwitchBtn.textContent = `已開啟（${getLlmProviderLabel(llmProvider)}）`;
    } else {
      modalLlmSwitchBtn.classList.remove('enabled');
      modalLlmSwitchBtn.textContent = '已關閉';
    }
  }
  updateLlmSwitchUI();

  if (llmProviderSelect) {
    llmProviderSelect.addEventListener('change', () => {
      renderLlmProviderFields(llmProviderSelect.value);
    });
  }

  if (modalLlmSwitchBtn) {
    modalLlmSwitchBtn.addEventListener('click', () => {
      syncLlmInputsToState();
      const pLabel = getLlmProviderLabel(llmProvider);
      if (!useLlmChat && !hasValidLlmCredentials(llmProvider)) {
        const advDetails = document.getElementById('advAiSettingsDetails');
        if (advDetails) advDetails.open = true;
        showToast(`請先展開下方進階設定並填妥 ${pLabel} API Key 再開啟～`);
        return;
      }
      useLlmChat = !useLlmChat;
      saveLlmStateToStorage();
      updateLlmSwitchUI();
      showToast(useLlmChat ? `已開啟 ${pLabel} 自由對話 ✨` : '已關閉 AI 自由對話');
    });
  }


  const stopLlmHudBtn = document.getElementById('stopLlmHudBtn');
  const stopLlmModalBtn = document.getElementById('stopLlmModalBtn');
  let activeLlmAbortCtrl = null;
  let llmElapsedTimer = null;
  let llmStartTimeMs = 0;

  function setLlmStopButtonsVisible(visible) {
    if (stopLlmHudBtn) stopLlmHudBtn.style.display = visible ? 'inline-flex' : 'none';
    if (stopLlmModalBtn) stopLlmModalBtn.style.display = visible ? 'inline-flex' : 'none';
  }

  function startLlmWaitTracker(baseLabel, isDryTest = false) {
    stopLlmWaitTracker();
    llmStartTimeMs = Date.now();
    setLlmStopButtonsVisible(true);
    const updateTick = () => {
      const sec = ((Date.now() - llmStartTimeMs) / 1000).toFixed(1);
      if (isDryTest) {
        if (llmDiagStatus) {
          llmDiagStatus.style.color = '#fde68a';
          llmDiagStatus.textContent = `${baseLabel} (${sec}s)`;
        }
      } else {
        setSpeakingUI('loading', `${baseLabel} (${sec}s)`);
      }
    };
    updateTick();
    llmElapsedTimer = setInterval(updateTick, 100);
  }

  function stopLlmWaitTracker() {
    if (llmElapsedTimer) {
      clearInterval(llmElapsedTimer);
      llmElapsedTimer = null;
    }
    setLlmStopButtonsVisible(false);
  }

  function cancelActiveLlmRequest() {
    if (activeLlmAbortCtrl) {
      try { activeLlmAbortCtrl.abort(); } catch (e) {}
      activeLlmAbortCtrl = null;
    }
    stopLlmWaitTracker();
  }

  if (stopLlmHudBtn) {
    stopLlmHudBtn.addEventListener('click', () => {
      cancelActiveLlmRequest();
      setSpeakingUI('idle', '待機中');
      showToast('⏹ 已手動停止 AI 回應');
    });
  }
  if (stopLlmModalBtn) {
    stopLlmModalBtn.addEventListener('click', () => {
      cancelActiveLlmRequest();
      if (llmDiagStatus) {
        llmDiagStatus.style.color = '#fca5a5';
        llmDiagStatus.textContent = '⏹ 已手動停止';
      }
      showToast('⏹ 已手動停止測試連線');
    });
  }

  function formatLlmErrorMessage(pLabel, err) {
    if (!err) return `${pLabel} 未知錯誤，已改用本地劇本`;
    if (err.name === 'AbortError') {
      return `⏹ 已手動停止 ${pLabel} 回應`;
    }
    const rawMsg = String(err.message || err);
    const shortMsg = rawMsg.length > 75 ? rawMsg.slice(0, 75) + '...' : rawMsg;
    return `⚠️ ${pLabel} 失敗：${shortMsg}`;
  }

  if (testLlmConnBtn) {
    testLlmConnBtn.addEventListener('click', async () => {
      syncLlmInputsToState();
      saveLlmStateToStorage();
      updateLlmSwitchUI();
      const pLabel = getLlmProviderLabel(llmProvider);
      if (!hasValidLlmCredentials(llmProvider)) {
        showToast(`請先填寫 ${pLabel} API Key`);
        if (llmDiagStatus) {
          llmDiagStatus.style.color = '#fca5a5';
          llmDiagStatus.textContent = '未填寫 API Key';
        }
        return;
      }
      const startTick = Date.now();
      try {
        const resTurn = await requestLlmMisakiTurn('你好，測試連線！', 'text', true, `測試 ${pLabel}`);
        const totalSec = ((Date.now() - startTick) / 1000).toFixed(1);
        if (resTurn) {
          if (llmDiagStatus) {
            llmDiagStatus.style.color = '#6ee7b7';
            llmDiagStatus.textContent = `✅ 成功 (${totalSec}s)`;
          }
          showToast(`✅ ${pLabel} 測試成功 (${totalSec}s)：${resTurn.japanese_demo}`);
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        const errText = formatLlmErrorMessage(pLabel, err);
        if (llmDiagStatus) {
          llmDiagStatus.style.color = '#fca5a5';
          llmDiagStatus.textContent = String(err.message || '連線失敗');
        }
        showToast(errText);
      }
    });
  }

  // 內置本地五十音／片假名／漢字詞彙庫對齊引擎（0ms 即時切分，無需依賴 AI 輸出雙層陣列）
  const LOCAL_KANA_MAP = {
    'きゃ':'kya','きゅ':'kyu','きょ':'kyo','しゃ':'sha','しゅ':'shu','しょ':'sho',
    'ちゃ':'cha','ちゅ':'chu','ちょ':'cho','にゃ':'nya','にゅ':'nyu','にょ':'nyo',
    'ひゃ':'hya','ひゅ':'hyu','ひょ':'hyo','みゃ':'mya','みゅ':'myu','みょ':'myo',
    'りゃ':'rya','りゅ':'ryu','りょ':'ryo','ぎゃ':'gya','ぎゅ':'gyu','ぎょ':'gyo',
    'じゃ':'ja','じゅ':'ju','じょ':'jo','びゃ':'bya','びゅ':'byu','びょ':'byo',
    'ぴゃ':'pya','ぴゅ':'pyu','ぴょ':'pyo',
    'キャ':'kya','キュ':'kyu','キョ':'kyo','シャ':'sha','シュ':'shu','ショ':'sho',
    'チャ':'cha','チュ':'chu','チョ':'cho','ニャ':'nya','ニュ':'nyu','ニョ':'nyo',
    'ヒャ':'hya','ヒュ':'hyu','ヒョ':'hyo','ミャ':'mya','ミュ':'myu','ミョ':'myo',
    'リャ':'rya','リュ':'ryu','リョ':'ryo','ギャ':'gya','ギュ':'gyu','ギョ':'gyo',
    'ジャ':'ja','ジュ':'ju','ジョ':'jo','ビャ':'bya','ビュ':'byu','ビョ':'byo',
    'ピャ':'pya','ピュ':'pyu','ピョ':'pyo',
    'ファ':'fa','フィ':'fi','フェ':'fe','フォ':'fo','ティ':'ti','ディ':'di',
    'ウェ':'we','ウォ':'wo','ヴァ':'va','ヴィ':'vi','ヴ':'vu','ヴェ':'ve','ヴォ':'vo',
    'あ':'a','い':'i','う':'u','え':'e','お':'o',
    'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
    'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
    'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
    'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
    'は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
    'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
    'や':'ya','ゆ':'yu','よ':'yo',
    'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
    'わ':'wa','を':'o','ん':'n',
    'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
    'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
    'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
    'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
    'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
    'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o','ゃ':'ya','ゅ':'yu','ょ':'yo',
    'ア':'a','イ':'i','ウ':'u','エ':'e','オ':'o',
    'カ':'ka','キ':'ki','ク':'ku','ケ':'ke','コ':'ko',
    'サ':'sa','シ':'shi','ス':'su','セ':'se','ソ':'so',
    'タ':'ta','チ':'chi','ツ':'tsu','テ':'te','ト':'to',
    'ナ':'na','ニ':'ni','ヌ':'nu','ネ':'ne','ノ':'no',
    'ハ':'ha','ヒ':'hi','フ':'fu','ヘ':'he','ホ':'ho',
    'マ':'ma','ミ':'mi','ム':'mu','メ':'me','モ':'mo',
    'ヤ':'ya','ユ':'yu','ヨ':'yo',
    'ラ':'ra','リ':'ri','ル':'ru','レ':'re','ロ':'ro',
    'ワ':'wa','ヲ':'o','ン':'n',
    'ガ':'ga','ギ':'gi','グ':'gu','ゲ':'ge','ゴ':'go',
    'ザ':'za','ジ':'ji','ズ':'zu','ゼ':'ze','ゾ':'zo',
    'ダ':'da','ヂ':'ji','ヅ':'zu','デ':'de','ド':'do',
    'バ':'ba','ビ':'bi','ブ':'bu','ベ':'be','ボ':'bo',
    'パ':'pa','ピ':'pi','プ':'pu','ペ':'pe','ポ':'po',
    'ァ':'a','ィ':'i','ゥ':'u','ェ':'e','ォ':'o','ャ':'ya','ュ':'yu','ョ':'yo'
  };

  // 整合 VOCAB_DICT 內的日文詞條與 MISAKI_KANJI_ROMAJI_LEXICON，建立最長優先匹配表
  const COMBINED_JP_LEXICON = (() => {
    const map = {};
    const extra = Object.assign(
      {},
      window.MISAKI_KANJI_ROMAJI_LEXICON || {},
      window.MISAKI_EXTRA_KANJI_LEXICON || {},
      window.MISAKI_EXTRA_KANJI_LEXICON_V195 || {}
    );
    Object.values(VOCAB_DICT).forEach(entry => {
      if (entry && entry.speakText && Array.isArray(entry.units)) {
        const cleanUnits = entry.units.filter(u => u && u[0] && u[0] !== '（' && u[0] !== '）');
        // 僅取括號前嘅漢字／片假名主詞（避免把注音假名重複算入）
        const parenIdx = entry.units.findIndex(u => u && u[0] === '（');
        const headUnits = parenIdx > 0 ? entry.units.slice(0, parenIdx) : cleanUnits;
        if (headUnits.length) {
          map[entry.speakText] = headUnits;
        }
      }
    });
    // 優先採用細粒度逐字漢字羅馬音對照表，避免整詞合併或漏字
    Object.keys(extra).forEach(k => { map[k] = extra[k]; });
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    return { map, keys };
  })();

  function kanaToRomajiString(kanaStr) {
    const s = String(kanaStr || '').trim();
    if (!s) return '';
    let out = '';
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if ((ch === 'っ' || ch === 'ッ') && i + 1 < s.length) {
        const nextTwo = s.slice(i + 1, i + 3);
        const nextOne = s[i + 1];
        const nextRo = LOCAL_KANA_MAP[nextTwo] || LOCAL_KANA_MAP[nextOne] || '';
        if (nextRo && /^[bcdfghjklmnpqrstvwxyz]/i.test(nextRo)) {
          out += nextRo[0].toLowerCase();
        }
        i += 1;
        continue;
      }
      if (ch === 'ー') {
        const lastVowel = out ? out[out.length - 1] : '';
        if (/[aeiou]/i.test(lastVowel)) out += lastVowel;
        i += 1;
        continue;
      }
      if (i + 1 < s.length) {
        const pair = s.slice(i, i + 2);
        if (LOCAL_KANA_MAP[pair]) {
          out += LOCAL_KANA_MAP[pair];
          i += 2;
          continue;
        }
      }
      if (LOCAL_KANA_MAP[ch]) {
        out += LOCAL_KANA_MAP[ch];
        i += 1;
        continue;
      }
      if (/^[A-Za-z0-9]+$/.test(ch)) {
        out += ch;
      }
      i += 1;
    }
    return out;
  }

  function katakanaToHiragana(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, ch =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  function buildAlignedUnitsFromReading(jpText, readingKana) {
    const jp = String(jpText || '').trim();
    const cleanReading = katakanaToHiragana(String(readingKana || '').replace(/\s+/g, '').trim());
    if (!jp || !cleanReading || /[\u4E00-\u9FFF々]/.test(cleanReading)) {
      return null;
    }
    const tokens = [];
    let idx = 0;
    while (idx < jp.length) {
      const ch = jp[idx];
      const isKanjiOrKata = /[\u4E00-\u9FFF々\u30A0-\u30FFー]/.test(ch);
      if (isKanjiOrKata) {
        let end = idx + 1;
        while (end < jp.length && /[\u4E00-\u9FFF々\u30A0-\u30FFー]/.test(jp[end])) end++;
        tokens.push({ type: 'target', text: jp.slice(idx, end) });
        idx = end;
      } else {
        let end = idx + 1;
        while (end < jp.length && !/[\u4E00-\u9FFF々\u30A0-\u30FFー]/.test(jp[end])) end++;
        tokens.push({ type: 'anchor', text: jp.slice(idx, end) });
        idx = end;
      }
    }

    let rPos = 0;
    const resolved = [];
    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      if (tok.type === 'anchor') {
        const anchorHira = katakanaToHiragana(tok.text);
        const foundAt = cleanReading.indexOf(anchorHira, rPos);
        if (foundAt === -1) return null;
        if (resolved.length && resolved[resolved.length - 1].type === 'target' && resolved[resolved.length - 1].kana === null) {
          resolved[resolved.length - 1].kana = cleanReading.slice(rPos, foundAt);
        }
        resolved.push({ type: 'anchor', text: tok.text, kana: anchorHira });
        rPos = foundAt + anchorHira.length;
      } else {
        resolved.push({ type: 'target', text: tok.text, kana: null });
      }
    }
    if (resolved.length && resolved[resolved.length - 1].type === 'target' && resolved[resolved.length - 1].kana === null) {
      resolved[resolved.length - 1].kana = cleanReading.slice(rPos);
      rPos = cleanReading.length;
    }
    if (rPos !== cleanReading.length) return null;

    const units = [];
    const romajiParts = [];
    for (const seg of resolved) {
      if (seg.type === 'target') {
        if (!seg.kana) return null;
        const ro = kanaToRomajiString(seg.kana);
        units.push([seg.text, ro]);
        if (ro) romajiParts.push(ro);
      } else {
        const sub = buildLocalKanaUnits(seg.text);
        sub.units.forEach(u => units.push(u));
        if (sub.romaji) romajiParts.push(sub.romaji);
      }
    }
    return {
      units,
      romaji: romajiParts.join(' ').replace(/\s+([、。！？!?])/g, '$1')
    };
  }

  function buildLocalKanaUnits(jpText, readingKana = '') {
    const text = String(jpText || '').trim();
    if (!text) return { units: [], romaji: '' };
    if (readingKana) {
      const alignedByKana = buildAlignedUnitsFromReading(text, readingKana);
      if (alignedByKana && alignedByKana.units && alignedByKana.units.length) {
        return alignedByKana;
      }
    }
    const units = [];
    let i = 0;

    while (i < text.length) {
      const rest = text.slice(i);

      // 1. 優先匹配本地日文漢字／詞彙庫
      let matchedWord = '';
      for (let k = 0; k < COMBINED_JP_LEXICON.keys.length; k++) {
        const w = COMBINED_JP_LEXICON.keys[k];
        if (rest.startsWith(w)) {
          matchedWord = w;
          break;
        }
      }
      if (matchedWord) {
        const wordUnits = COMBINED_JP_LEXICON.map[matchedWord];
        wordUnits.forEach(([jpPart, roPart]) => {
          units.push([jpPart, roPart || '']);
        });
        i += matchedWord.length;
        continue;
      }

      // 2. 處理促音（っ / ッ）：雙寫下一個假名嘅子音
      const ch = text[i];
      if ((ch === 'っ' || ch === 'ッ') && i + 1 < text.length) {
        const nextTwo = text.slice(i + 1, i + 3);
        const nextOne = text[i + 1];
        const nextRo = LOCAL_KANA_MAP[nextTwo] || LOCAL_KANA_MAP[nextOne] || '';
        const firstConsonant = nextRo && /^[bcdfghjklmnpqrstvwxyz]/i.test(nextRo)
          ? nextRo[0].toLowerCase()
          : '';
        units.push([ch, firstConsonant]);
        i += 1;
        continue;
      }

      // 3. 處理長音符號（ー）：延長上一個母音
      if (ch === 'ー') {
        const prevRo = units.length ? units[units.length - 1][1] : '';
        const lastVowel = prevRo ? prevRo[prevRo.length - 1] : '';
        units.push([ch, /[aeiou]/i.test(lastVowel) ? lastVowel : '']);
        i += 1;
        continue;
      }

      // 4. 雙字拗音（きゃ、しゃ、チョ 等）
      if (i + 1 < text.length) {
        const pair = text.slice(i, i + 2);
        if (LOCAL_KANA_MAP[pair]) {
          units.push([pair, LOCAL_KANA_MAP[pair]]);
          i += 2;
          continue;
        }
      }

      // 5. 單字五十音
      if (LOCAL_KANA_MAP[ch]) {
        units.push([ch, LOCAL_KANA_MAP[ch]]);
        i += 1;
        continue;
      }

      // 6. 標點符號或未收錄漢字／英數（直接保留顯示，不影響發音與渲染）
      const isPunctOrSpace = /^[、。！？・「」『』（）(),.!?\s]+$/.test(ch);
      units.push([ch, isPunctOrSpace ? '' : (/^[A-Za-z0-9]+$/.test(ch) ? ch : '')]);
      i += 1;
    }

    // 組合自然羅馬字句子
    const romajiParts = [];
    units.forEach(([jpPart, roPart]) => {
      if (!roPart) {
        if (/^[、。！？!?]$/.test(jpPart) && romajiParts.length) {
          romajiParts[romajiParts.length - 1] += jpPart;
        }
      } else {
        romajiParts.push(roPart);
      }
    });

    return {
      units,
      romaji: romajiParts.join(' ')
    };
  }

  let activeNewsDiscussionMode = false;

  function buildMisakiLlmSystemPrompt(userMessage = '', isNewsDiscussion = false) {
    const _sceneCtxLlm = getCurrentSceneContext();
    const sceneName = _sceneCtxLlm.title || '東京街頭';
    const currentLine = currentTurnData && currentTurnData.cantonese_chat
      ? `${currentTurnData.cantonese_chat}${currentTurnData.cantonese_followup ? '（' + currentTurnData.cantonese_followup + '）' : ''}`
      : '';
    const diaryBlock = typeof window.buildMisakiMemoryPromptBlock === 'function'
      ? window.buildMisakiMemoryPromptBlock(userMessage)
      : '';
    const promptLines = [
      '你是「美咲 Misaki」，24歲港日混血（爸爸香港人、媽媽日本人）、住喺東京中目黑嘅動畫插畫師，親切可愛、有主見，講地道香港廣東話及標準東京日文。',
      `【目前場景】${sceneName}`
    ];
    if (isNewsDiscussion) {
      promptLines.push('【對話模式：📰 新聞討論】用戶剛透過「新聞討論專區」貼上了一則新聞內容，請以熟悉港日文化與時事嘅角度認真拆解重點、分析背景並分享你嘅真誠看法，切勿當作一般寒暄帶過。');
    }
    if (currentLine) {
      promptLines.push(`【你剛才講過嘅對白】${currentLine}`);
    }
    if (diaryBlock) {
      promptLines.push(diaryBlock);
    }
    promptLines.push(
      '【自然接話與豐富度原則】',
      '1. 必須承接上文脈絡與用戶今輪內容自然展開（先歸納重點或認同感受，再補充生活觀察、港日文化對比或背景細節），避免過度簡短乾澀，嚴禁拋出「你點解咁認為呢？」等機械反問。',
      '2. 話題要順勢向前推進，保持親切自然、言之有物嘅聊天質感。',
      '直接輸出以下 6 行標籤（嚴禁思考過程、Markdown 或五十音羅馬字）：',
      'EMOTION: happy',
      'CHAT: 豐富自然嘅香港廣東話回應（約55至130字，2至3句，純粹地道香港口語，充實交代重點與個人感想）',
      'JP: 標準東京日文示範句（限8至22字，緊扣今輪話題，嚴禁關西腔）',
      'KANA: 上面 JP 句子嘅完整平假名讀音（將所有漢字及片假名轉為準確平假名，保留標點符號，嚴禁留有任何漢字或羅馬字）',
      'MEANING: 標明「【同行口語】」或「【對外丁寧語】」＋完整廣東話意思，並簡短拆解句中1至2個實用詞彙或語氣要點（約25至55字）',
      'FOLLOWUP: 一句自然貼地嘅簡短廣東話學習小貼士或鼓勵陳述（約15至38字，用陳述句結尾，嚴禁發問或使用問號）',
      '規則：6 行標籤必須全部輸出；KANA 必須與 JP 逐詞對應且全為平假名；JP 句尾用「です／ます／ください／ましょう」時 MEANING 必標「【對外丁寧語】」，用常體平語必標「【同行口語】」；EMOTION 限 neutral/happy/sad/angry/expectant/surprised。'
    );
    return promptLines.join('\n');
  }

  function parseMisakiRawOutput(rawText) {
    const cleaned = String(rawText || '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<think>[\s\S]*$/gi, '')
      .replace(/```[a-z]*\s*/gi, '')
      .replace(/```/g, '')
      .trim();

    let parsed = null;
    const getTagVal = (tag) => {
      const re = new RegExp('(?:^|\n)\s*' + tag + '\s*[:：]\s*(.+)', 'i');
      const m = cleaned.match(re);
      return m ? m[1].trim() : '';
    };
    const tagChat = getTagVal('CHAT');
    const tagJp = getTagVal('JP');
    if (tagChat && tagJp) {
      parsed = {
        emotion: getTagVal('EMOTION') || 'happy',
        cantonese_chat: tagChat,
        japanese_demo: tagJp,
        japanese_kana: getTagVal('KANA'),
        cantonese_meaning: getTagVal('MEANING'),
        cantonese_followup: getTagVal('FOLLOWUP')
      };
    } else {
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        const jsonSlice = cleaned.slice(firstBrace, lastBrace + 1).replace(/,\s*([}\]])/g, '$1');
        try {
          parsed = JSON.parse(jsonSlice);
        } catch (e) {}
      }
      if (!parsed && cleaned) {
        parsed = splitUnlabeledReply(cleaned);
      }
    }
    return { cleaned, normalized: normalizeLlmTurn(parsed) };
  }

  function extractNaturalJapaneseSentence(text) {
    const src = String(text || '');
    const jpMatches = src.match(/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF々ー・〜～]+[。．！!？?]?/g) || [];
    const kanaCandidate = jpMatches.find(seg => hasJapaneseKana(seg) && seg.trim().length >= 2);
    if (kanaCandidate) {
      const cleanedJp = kanaCandidate.trim().slice(0, 24);
      const politeEnd = /(です|ます|ください|ましょう)[。．！!？?]?$/.test(cleanedJp);
      return {
        jp: cleanedJp,
        styleTag: politeEnd ? '【對外丁寧語】' : '【同行口語】'
      };
    }
    return {
      jp: 'なるほど、そうですね！',
      styleTag: '【同行口語】'
    };
  }

  function normalizeLlmTurn(rawObj) {
    if (!rawObj || typeof rawObj !== 'object') return null;
    const chat = String(rawObj.cantonese_chat || rawObj.chat || '').trim();
    if (!chat) return null;

    const rawJp = String(rawObj.japanese_demo || rawObj.jp || '').trim();
    const rawKana = String(rawObj.japanese_kana || rawObj.kana || '').trim();
    const fallbackJpInfo = extractNaturalJapaneseSentence(rawJp || chat);
    const jp = hasJapaneseKana(rawJp) ? rawJp : fallbackJpInfo.jp;

    const validEmotions = ['neutral', 'happy', 'sad', 'angry', 'expectant', 'surprised'];
    const emotion = validEmotions.includes(rawObj.emotion) ? rawObj.emotion : 'happy';
    const localAligned = buildLocalKanaUnits(jp, rawKana);

    const isPolite = /(です|ます|ください|ましょう)[。．！!？?]?$/.test(jp);
    const defaultTag = isPolite ? '【對外丁寧語】' : '【同行口語】';

    const meaningRaw = String(rawObj.cantonese_meaning || rawObj.meaning || '').trim();
    const meaning = meaningRaw || `${defaultTag}自然日文表達示範`;

    const followupRaw = String(rawObj.cantonese_followup || rawObj.followup || '').trim();
    const followup = followupRaw || '你可以撳上面重播或慢速按鈕，跟住節奏多讀幾次。';

    return {
      emotion,
      cantonese_chat: chat,
      japanese_demo: jp,
      romaji: localAligned.romaji,
      kana_units: localAligned.units,
      cantonese_meaning: meaning,
      cantonese_followup: followup
    };
  }

  async function extractApiErrorDetail(res) {
    let detail = '';
    try {
      const errJson = await res.json();
      detail = (errJson && errJson.error && errJson.error.message) || errJson.message || '';
    } catch (e) {
      try {
        detail = (await res.text()).slice(0, 80);
      } catch (e2) {}
    }
    return detail ? `HTTP ${res.status} (${detail})` : `HTTP ${res.status}`;
  }

  function hasJapaneseKana(str) {
    return /[\u3040-\u309F\u30A0-\u30FF]/.test(String(str || ''));
  }

  function splitUnlabeledReply(cleanedText) {
    const lines = String(cleanedText || '')
      .split(/\n+/)
      .map(s => s.trim())
      .filter(Boolean);

    let chat = '';
    let jp = '';
    let meaning = '';
    let followup = '';

    for (const line of lines) {
      const mChat = line.match(/^(?:CHAT|廣東話|回覆)\s*[:：]\s*(.+)/i);
      const mJp = line.match(/^(?:JP|日文|例句)\s*[:：]\s*(.+)/i);
      const mMeaning = line.match(/^(?:MEANING|意思)\s*[:：]\s*(.+)/i);
      const mFollowup = line.match(/^(?:FOLLOWUP|追問|引導)\s*[:：]\s*(.+)/i);
      if (mChat && !chat) chat = mChat[1].trim();
      else if (mJp && !jp) jp = mJp[1].trim();
      else if (mMeaning && !meaning) meaning = mMeaning[1].trim();
      else if (mFollowup && !followup) followup = mFollowup[1].trim();
    }

    if (!chat) {
      const segments = cleanedText
        .split(/\s*\/\s*|\n+/)
        .map(s => s.replace(/^(EMOTION|CHAT|JP|MEANING|FOLLOWUP)\s*[:：]\s*/i, '').trim())
        .filter(s => s && !/^(neutral|happy|sad|angry|expectant|surprised)$/i.test(s));

      if (!segments.length) return null;

      const jpIdx = segments.findIndex(s => hasJapaneseKana(s));
      if (jpIdx !== -1) {
        jp = jp || segments[jpIdx];
        const beforeJp = segments.slice(0, jpIdx).join(' ').trim();
        chat = beforeJp || '好呀，呢個話題我可以同你傾下，日文可以咁講：';
        const afterJp = segments.slice(jpIdx + 1);
        if (afterJp.length === 1) {
          if (/[？?]$/.test(afterJp[0])) followup = afterJp[0];
          else meaning = afterJp[0];
        } else if (afterJp.length >= 2) {
          meaning = afterJp[0];
          followup = afterJp.slice(1).join(' ');
        }
      } else {
        const joined = segments.join(' ').trim();
        const qSplit = joined.match(/^(.*?)([^。！？!?]+[？?])\s*$/);
        if (qSplit && qSplit[1].trim()) {
          chat = qSplit[1].trim();
          followup = qSplit[2].trim();
        } else {
          chat = joined;
        }
        const jpInfo = extractNaturalJapaneseSentence(joined);
        jp = jpInfo.jp;
        meaning = `${jpInfo.styleTag}貼合今輪話題嘅自然回應`;
        followup = followup || '你想再深入了解邊一部分，定係想試下講呢句日文？';
      }
    } else if (!jp) {
      const jpInfo = extractNaturalJapaneseSentence(chat);
      jp = jpInfo.jp;
      meaning = meaning || `${jpInfo.styleTag}貼合今輪話題嘅自然回應`;
      followup = followup || '你想再深入了解邊一部分，定係想試下講呢句日文？';
    }

    return {
      emotion: 'happy',
      cantonese_chat: chat,
      japanese_demo: jp,
      cantonese_meaning: meaning,
      cantonese_followup: followup
    };
  }

  function buildOpenAiCompatibleConfig(isRetry = false) {
    const isNvidia = llmProvider === 'nvidia';
    const isDeepSeek = llmProvider === 'deepseek';
    const isCfWorkersAi = llmProvider === 'cf_workers_ai';

    const cleanProxy = (nvidiaProxyUrl || '').trim().replace(/\/+$/, '');
    const nvidiaTargetUrl = cleanProxy
      ? (cleanProxy.endsWith('/chat/completions') ? cleanProxy : `${cleanProxy}/v1/chat/completions`)
      : 'https://integrate.api.nvidia.com/v1/chat/completions';

    const cleanCfProxy = (cfProxyUrl || '').trim().replace(/\/+$/, '');
    const cfDirectPath = `/client/v4/accounts/${encodeURIComponent(cfAccountId.trim())}/ai/v1/chat/completions`;
    const cfTargetUrl = cleanCfProxy
      ? (cleanCfProxy.endsWith('/chat/completions') ? cleanCfProxy : `${cleanCfProxy}${cfDirectPath}`)
      : `https://api.cloudflare.com${cfDirectPath}`;

    const endpoint = isNvidia
      ? nvidiaTargetUrl
      : isCfWorkersAi
        ? cfTargetUrl
        : isDeepSeek
          ? 'https://api.deepseek.com/chat/completions'
          : 'https://openrouter.ai/api/v1/chat/completions';

    const key = isNvidia
      ? nvidiaApiKey.trim()
      : isCfWorkersAi
        ? cfApiToken.trim()
        : isDeepSeek
          ? deepseekApiKey.trim()
          : openrouterApiKey.trim();

    const primaryModel = isNvidia
      ? (nvidiaModel || 'z-ai/glm-5.3-flash').trim()
      : isCfWorkersAi
        ? (cfModel || '@cf/meta/llama-3.3-70b-instruct-fp8-fast').trim()
        : isDeepSeek
          ? (deepseekModel || 'deepseek-flash').trim()
          : (openrouterModel || 'google/gemma-4-26b-a4b-it:free').trim();

    const model = (isRetry && isNvidia && primaryModel === 'z-ai/glm-5.3-flash')
      ? 'stepfun/step-3.5-flash'
      : primaryModel;

    const headers = {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json'
    };
    if (!isNvidia && !isDeepSeek && !isCfWorkersAi) {
      headers['HTTP-Referer'] = window.location.origin || 'https://flame-stone-kurashi.github.io';
      headers['X-Title'] = 'Misaki Japanese App';
    }

    const extraParams = isNvidia
      ? { max_tokens: 800, chat_template_kwargs: { enable_thinking: false } }
      : isDeepSeek
        ? { max_tokens: 650 }
        : isCfWorkersAi
          ? { max_tokens: 800 }
        : { max_tokens: 600, reasoning: { effort: 'none' } };

    return { endpoint, headers, model, extraParams };
  }

  async function readSseStreamText(res, onChunk) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuf = '';
    let accText = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      sseBuf += decoder.decode(value, { stream: true });
      const lines = sseBuf.split('\n');
      sseBuf = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const dataStr = trimmed.slice(5).trim();
        if (!dataStr || dataStr === '[DONE]') continue;
        try {
          const chunkJson = JSON.parse(dataStr);
          const delta = onChunk(chunkJson);
          if (delta) accText += delta;
        } catch (e) {}
      }
    }
    return accText;
  }

  async function requestLlmMisakiTurn(userMessage, inputMode = 'text', isDryTest = false, waitLabel = '', reqOpts = {}) {
    if (!hasValidLlmCredentials(llmProvider)) return null;

    cancelActiveLlmRequest();
    const controller = new AbortController();
    activeLlmAbortCtrl = controller;
    let autoTimeoutId = null;

    const isNewsMode = Boolean(reqOpts && reqOpts.isNewsDiscussion);
    const pLabel = getLlmProviderLabel(llmProvider);
    startLlmWaitTracker(waitLabel || (isNewsMode ? `📰 新聞討論 (${pLabel})` : `${pLabel} 思考中`), isDryTest);
    const systemPrompt = buildMisakiLlmSystemPrompt(userMessage, isNewsMode);
    const rawUserContent = isNewsMode
      ? `【新聞討論內容】\n${String(userMessage || '').trim()}`
      : String(userMessage || '').trim();

    let streamVisualStarted = false;
    let streamHasRenderedContent = false;
    const prepareStreamCanvas = () => {
      if (isDryTest || streamVisualStarted) return;
      streamVisualStarted = true;
      clearInterval(typingTimer);
      typingTimer = null;
      isTyping = false;
      if (chatLineText) chatLineText.textContent = '咦？等我諗諗同了解一下先…… ▍';
      setEmotion('surprised');
      if (jpAlignedContainer) jpAlignedContainer.innerHTML = '';
      if (jpMeaning) jpMeaning.textContent = '';
      if (followupLineText) followupLineText.textContent = '';
    };
    if (!isDryTest) prepareStreamCanvas();

    try {
      let rawText = '';

      if (llmProvider === 'gemini') {
        const key = geminiApiKey.trim();
        const model = (geminiModel || 'gemini-4-neon').trim();
        const recentTurns = isDryTest ? [] : llmChatHistory.slice(-6).map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }]
        }));
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [...recentTurns, { role: 'user', parts: [{ text: rawUserContent }] }],
            generationConfig: { temperature: 0.7 }
          })
        });
        if (!res.ok) throw new Error(await extractApiErrorDetail(res));

        if (res.body && typeof res.body.getReader === 'function') {
          rawText = await readSseStreamText(res, (chunkJson) => {
            const delta = chunkJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            if (delta && !isDryTest) {
              prepareStreamCanvas();
            }
            return delta;
          });
        } else {
          const json = await res.json();
          rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        }
      } else {
        const cfg = buildOpenAiCompatibleConfig(false);
        const recentMessages = isDryTest ? [] : llmChatHistory.slice(-6).map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.text
        }));
        const res = await fetch(cfg.endpoint, {
          method: 'POST',
          headers: cfg.headers,
          signal: controller.signal,
          body: JSON.stringify({
            model: cfg.model,
            temperature: 0.7,
            stream: true,
            ...cfg.extraParams,
            messages: [
              { role: 'system', content: systemPrompt },
              ...recentMessages,
              { role: 'user', content: rawUserContent }
            ]
          })
        });
        if (!res.ok) throw new Error(await extractApiErrorDetail(res));

        if (res.body && typeof res.body.getReader === 'function') {
          rawText = await readSseStreamText(res, (chunkJson) => {
            const choice = chunkJson?.choices?.[0];
            const delta = choice?.delta?.content || choice?.message?.content || '';
            if (delta && !isDryTest) {
              prepareStreamCanvas();
            }
            return delta;
          });
        } else {
          const json = await res.json();
          rawText = json?.choices?.[0]?.message?.content || '';
        }
      }

      let parsed = rawText ? parseMisakiRawOutput(rawText) : { cleaned: '', normalized: null };

      if ((!rawText || !parsed.normalized) && llmProvider !== 'gemini') {
        const retryCfg = buildOpenAiCompatibleConfig(true);
        const retryRecent = isDryTest ? [] : llmChatHistory.slice(-6).map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.text
        }));
        const retryRes = await fetch(retryCfg.endpoint, {
          method: 'POST',
          headers: retryCfg.headers,
          signal: controller.signal,
          body: JSON.stringify({
            model: retryCfg.model,
            temperature: 0.65,
            stream: false,
            ...retryCfg.extraParams,
            messages: [
              { role: 'system', content: systemPrompt },
              ...retryRecent,
              { role: 'user', content: rawUserContent }
            ]
          })
        });
        if (retryRes.ok) {
          const retryJson = await retryRes.json();
          const retryRaw = retryJson?.choices?.[0]?.message?.content || '';
          if (retryRaw) {
            rawText = retryRaw;
            parsed = parseMisakiRawOutput(rawText);
          }
        }
      }

      if (!rawText) throw new Error('模型回傳空白內容');
      const { cleaned, normalized } = parsed;
      if (!normalized) {
        const preview = cleaned.replace(/\s+/g, ' ').slice(0, 45);
        throw new Error(`無法識別回覆格式 (${preview || '空白'})`);
      }

      if (!isDryTest) {
        llmChatHistory.push({ role: 'user', text: userMessage });
        llmChatHistory.push({
          role: 'assistant',
          text: `${normalized.cantonese_chat} / ${normalized.japanese_demo}`,
          jp: normalized.japanese_demo
        });
        if (inputMode === 'text' && typeof window.recordMisakiLearnedTopic === 'function') {
          const learnedEntry = window.recordMisakiLearnedTopic(userMessage, normalized);
          if (learnedEntry && typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
        }
      }
      normalized._fromStream = streamHasRenderedContent;
      return normalized;
    } finally {
      if (autoTimeoutId) { clearTimeout(autoTimeoutId); autoTimeoutId = null; }
      if (activeLlmAbortCtrl === controller) activeLlmAbortCtrl = null;
      stopLlmWaitTracker();
    }
  }

  const FREE_CHAT_MAX_CHARS = 60;

  async function submitFreeUserText(rawText, fallbackTurn = null, submitOpts = {}) {
    if (isNextDayTransitionRunning || isWorkshopNightRedirectRunning) return;
    let text = (rawText || '').trim();
    if (!text) return;
    const isNewsDiscussion = Boolean(submitOpts && submitOpts.isNewsDiscussion);
    if (!isNewsDiscussion && text.length > FREE_CHAT_MAX_CHARS) {
      text = text.slice(0, FREE_CHAT_MAX_CHARS);
      showToast('自由對話每次最多 60 字；若要貼長新聞討論，請開啟 AI 後使用「熱門話題」新聞專區～');
    }
    activeNewsDiscussionMode = isNewsDiscussion;

    if (!isNewsDiscussion && typeof window.recordMisakiUserMemory === 'function') {
      const savedMem = window.recordMisakiUserMemory(text, 'text');
      if (savedMem && typeof updateLtmSwitchUI === 'function') updateLtmSwitchUI();
    }

    // 0. 專屬離線詞庫直查保護：只要問「日文／日本語／日語 ＋ 點講／點讀／點寫」，優先秒查全量詞庫
    if (!isNewsDiscussion && typeof window.isMisakiAskingJapaneseHowToSay === 'function' && window.isMisakiAskingJapaneseHowToSay(text)) {
      if (typeof window.lookupMisakiScene360Translation === 'function') {
        const directVocabRaw = window.lookupMisakiScene360Translation(text, getCurrentSceneContext().kind === 'main' ? getCurrentSceneContext().sceneNum : 0);
        if (directVocabRaw) {
          const directVocabTurn = normalizeLlmTurn(directVocabRaw) || directVocabRaw;
          llmChatHistory.push({ role: 'user', text });
          llmChatHistory.push({
            role: 'assistant',
            text: `${directVocabTurn.cantonese_chat} / ${directVocabTurn.japanese_demo}`,
            jp: directVocabTurn.japanese_demo
          });
          presentVnTurn(directVocabTurn, true);
          return;
        }
      }
      if (typeof window.findLearnedTopicDirectReply === 'function') {
        const learnedHit = window.findLearnedTopicDirectReply(text);
        if (learnedHit) {
          const learnedTurn = normalizeLlmTurn(learnedHit) || learnedHit;
          llmChatHistory.push({ role: 'user', text });
          llmChatHistory.push({
            role: 'assistant',
            text: `${learnedTurn.cantonese_chat} / ${learnedTurn.japanese_demo}`,
            jp: learnedTurn.japanese_demo
          });
          presentVnTurn(learnedTurn, true);
          return;
        }
      }
      const canUseAiNow = Boolean(useLlmChat && hasValidLlmCredentials(llmProvider));
      if (!canUseAiNow && typeof window.buildOfflineTeachJapaneseFallbackTurn === 'function') {
        const offlineRaw = window.buildOfflineTeachJapaneseFallbackTurn(getCurrentSceneContext().kind === 'main' ? getCurrentSceneContext().sceneNum : 0);
        const offlineTurn = normalizeLlmTurn(offlineRaw) || offlineRaw;
        if (offlineTurn) {
          presentVnTurn(offlineTurn, true);
          return;
        }
      }
    }

    // 第一級：非新聞討論時，大腦先行思考與判斷；新聞討論專區直接進入深度時事討論流程
    if (getCurrentSceneContext().kind === 'main' && !isNewsDiscussion && useBrainDirect && typeof window.tryMisakiBrainDirectReply === 'function') {
      const canUseAi = Boolean(useLlmChat && hasValidLlmCredentials(llmProvider));
      const brainRawTurn = window.tryMisakiBrainDirectReply(text, activeBgIndex, { aiEnabled: canUseAi });
      if (brainRawTurn) {
        const brainDirectTurn = normalizeLlmTurn(brainRawTurn) || brainRawTurn;
        llmChatHistory.push({ role: 'user', text });
        llmChatHistory.push({
          role: 'assistant',
          text: `${brainDirectTurn.cantonese_chat} / ${brainDirectTurn.japanese_demo}`,
          jp: brainDirectTurn.japanese_demo
        });
        presentVnTurn(brainDirectTurn, true);
        return;
      }
    }

    // 第二級：大腦未收錄或新聞討論 → 呼叫 AI 自由對話引擎
    if (useLlmChat && hasValidLlmCredentials(llmProvider)) {
      const pLabel = getLlmProviderLabel(llmProvider);
      setEmotion(isNewsDiscussion ? 'expectant' : 'surprised');
      if (chatLineText) {
        chatLineText.textContent = isNewsDiscussion
          ? '📰 收到你貼嘅新聞，等我睇清楚重點同你一齊分析下……'
          : '咦？等我諗諗同了解一下先……';
      }
      try {
        const waitText = isNewsDiscussion ? `📰 新聞討論 (${pLabel})` : `上網Check緊 (${pLabel})`;
        const aiTurn = await requestLlmMisakiTurn(text, 'text', false, waitText, { isNewsDiscussion });
        if (aiTurn) {
          if (isNewsDiscussion) {
            aiTurn._isNewsDiscussion = true;
          }
          presentVnTurn(aiTurn, true, Boolean(aiTurn._fromStream));
          return;
        }
      } catch (err) {
        setSpeakingUI('idle', '待機中');
        if (err && err.name === 'AbortError') {
          if (currentTurnData) {
            presentVnTurn(currentTurnData, false);
          }
          return;
        }
        if (typeof formatLlmErrorMessage === 'function') {
          showToast(formatLlmErrorMessage(pLabel, err));
        }
      }
    }
    if (fallbackTurn) {
      llmChatHistory.push({ role: 'user', text });
      llmChatHistory.push({
        role: 'assistant',
        text: `${fallbackTurn.cantonese_chat}${fallbackTurn.cantonese_followup ? '（' + fallbackTurn.cantonese_followup + '）' : ''} / ${fallbackTurn.japanese_demo || ''}`,
        jp: fallbackTurn.japanese_demo || ''
      });
      presentVnTurn(fallbackTurn, true);
      return;
    }
    handlePlayerAction(text);
  }

  // 啟動開局／Reload 同步：若機場交通櫃台任務未完成，優先進入機場交通櫃台（Scene 3）；完成後依儲存場景載入
  if (!isAirportQuestCompleted() && activeBgIndex !== 3) {
    activeBgIndex = 3;
    try { localStorage.setItem('vn_active_bg', '3'); } catch (e) {}
    renderLayers();
  }
  const activeLocInit = getLocationByScene(activeBgIndex);
  const initialTurn = (activeLocInit && activeLocInit.openingTurn) || openingTurn;
  if (!activeFreeSceneKey && Number(activeBgIndex) === 10 && isNightHours()) {
    triggerWorkshopNightClosedRedirect();
  } else if (initialTurn) {
    presentVnTurn(initialTurn, false);
  }
  syncFavoritesCountUI();
})();
