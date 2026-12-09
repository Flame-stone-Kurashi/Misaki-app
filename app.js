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
  const charImg = document.getElementById('charImg');
  const sceneTag = document.getElementById('sceneTag');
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
    sad: 'vn_char_sad',
    angry: 'vn_char_angry',
    expectant: 'vn_char_expectant',
    surprised: 'vn_char_surprised'
  };

  const EMOTION_LABELS = {
    neutral: '😊 微笑',
    closed: '😊 微笑',
    open: '🗣️ 說話',
    happy: '😄 開心',
    sad: '😢 唔開心',
    angry: '😠 憤怒',
    expectant: '✨ 期待',
    surprised: '😲 驚訝'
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

  function formatInteractiveText(rawText) {
    if (!rawText) return '';
    const escaped = escapeHtml(rawText);
    if (!VOCAB_REGEX) return escaped;
    return escaped.replace(VOCAB_REGEX, (match) => {
      return `<span class="vocab-term" data-vocab="${match}">${match}</span>`;
    });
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

  const sprites = {
    closed: '',
    open: '',
    happy: '',
    sad: '',
    angry: '',
    expectant: '',
    surprised: ''
  };
  let currentEmotion = 'neutral';

  const APP_VERSION = '版本 1.3.6';
  const ASSET_VER_QUERY = 'v=1.3.6';

  const BUILTIN_BG_PATHS = {};
  LOCATIONS.forEach(loc => {
    BUILTIN_BG_PATHS[loc.scene] = `./bg_${loc.scene}.jpg?${ASSET_VER_QUERY}`;
  });

  const BUILTIN_SPRITE_PATHS = {
    closed: `./char_closed.png?${ASSET_VER_QUERY}`,
    open: `./char_open.png?${ASSET_VER_QUERY}`,
    happy: `./char_happy.png?${ASSET_VER_QUERY}`,
    sad: `./char_sad.png?${ASSET_VER_QUERY}`,
    angry: `./char_angry.png?${ASSET_VER_QUERY}`,
    expectant: `./char_expectant.png?${ASSET_VER_QUERY}`,
    surprised: `./char_surprised.png?${ASSET_VER_QUERY}`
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

  // 圖片載入失敗回退保護（若根目錄某張圖不存在，自動回退預設佔位圖）
  [bgImgA, bgImgB].forEach(bgEl => {
    bgEl.addEventListener('error', () => {
      const curSrc = bgEl.getAttribute('src') || '';
      if (curSrc.includes('.jpg')) {
        bgEl.src = curSrc.replace('.jpg', '.png');
      } else if (!curSrc.startsWith('data:')) {
        bgDataMap[activeBgIndex] = '';
        bgEl.src = defaultBgCache[activeBgIndex];
        setupBanner.style.display = 'inline-block';
      }
    });
  });

  charImg.addEventListener('error', () => {
    const curSrc = charImg.getAttribute('src') || '';
    if (!curSrc.startsWith('data:')) {
      if (currentEmotion !== 'neutral' && sprites.closed && curSrc !== sprites.closed) {
        charImg.src = sprites.closed;
      } else {
        Object.keys(BUILTIN_SPRITE_PATHS).forEach(k => {
          if (sprites[k] === curSrc) sprites[k] = '';
        });
        charImg.src = defaultChar;
        setupBanner.style.display = 'inline-block';
      }
    }
  });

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

    incomingEl.onload = () => {
      incomingEl.onload = null;
      applyCrossfade();
    };
    incomingEl.src = targetBg;
    if (incomingEl.complete) {
      incomingEl.onload = null;
      applyCrossfade();
    }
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

  function renderLayers() {
    const loc = getLocationByScene(activeBgIndex);
    const targetBg = bgDataMap[activeBgIndex] || defaultBgCache[activeBgIndex];
    crossfadeBackground(targetBg);

    sceneTag.textContent = (loc && loc.tagText) || '📍 東京街頭（目黑川）';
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

  function startCharSpeak() {
    if (isSpeakingAnim) return;
    isSpeakingAnim = true;

    if (currentEmotion !== 'neutral' && sprites[currentEmotion]) {
      charImg.src = sprites[currentEmotion];
      return;
    }

    const closedSrc = sprites.closed || sprites.open || defaultChar;
    const openSrc = sprites.open || closedSrc;

    function stepMouth() {
      if (!isSpeakingAnim) return;
      mouthFlag = !mouthFlag;
      charImg.src = mouthFlag ? openSrc : closedSrc;
      const nextDelay = mouthFlag
        ? 110 + Math.floor(Math.random() * 90)
        : 95 + Math.floor(Math.random() * 140);
      lipTimer = setTimeout(stepMouth, nextDelay);
    }

    stepMouth();
  }

  function stopCharSpeak() {
    isSpeakingAnim = false;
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
  const choicesContainer = document.getElementById('choicesContainer');
  const btnReplayAll = document.getElementById('btnReplayAll');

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
  }

  document.getElementById('dialogueBox').addEventListener('click', (e) => {
    const vocabEl = e.target.closest('.vocab-term');
    if (vocabEl) {
      e.stopPropagation();
      finishTypingImmediately();
      openVocabDanmaku(vocabEl.getAttribute('data-vocab'));
      return;
    }
    if (e.target.closest('button')) return;
    finishTypingImmediately();
  });

  function presentVnTurn(data, shouldAutoPlay = true, skipTypingAnimation = false) {
    if (!data) return;
    currentTurnData = data;
    backlogHistory.push(data);
    setEmotion(data.emotion || 'neutral');

    appendAlignedUnits(jpAlignedContainer, data.kana_units, data.japanese_demo, data.romaji);
    jpMeaning.textContent = data.cantonese_meaning;

    choicesContainer.innerHTML = '';

    const hubBtn = document.createElement('button');
    hubBtn.type = 'button';
    hubBtn.className = 'choice-item scene-hub-btn';
    hubBtn.innerHTML = `<span>▶ 🗺️ 去其他地方吧！</span><span class="choice-arrow">地點清單</span>`;
    hubBtn.addEventListener('click', () => openScenePickerDanmaku());
    choicesContainer.appendChild(hubBtn);

    const curLoc = getLocationByScene(activeBgIndex);
    const fallbackThree = (curLoc && curLoc.defaultChoices) || (LOCATIONS[0] && LOCATIONS[0].defaultChoices) || [];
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

    if (isTrendingTopicsScene(activeBgIndex)) {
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

    if (skipTypingAnimation) {
      isTyping = false;
      chatLineText.innerHTML = formatInteractiveText(fullChat);
      followupLineText.innerHTML = formatInteractiveText(data.cantonese_followup);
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
    currentDialogueOptions.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-option-btn';
      btn.style.borderColor = 'rgba(244, 114, 182, 0.42)';
      btn.innerHTML = `
        <div style="padding-right:8px;">${opt.label}</div>
        <span class="scene-option-badge" style="background:rgba(244,114,182,0.2);color:#fbcfe8;">選擇 ▶</span>
      `;
      btn.addEventListener('click', () => {
        dialoguePickerBackdrop.classList.remove('open');
        handlePlayerAction(opt.prompt);
      });
      dialoguePickerList.appendChild(btn);
    });
    dialoguePickerBackdrop.classList.add('open');
  }

  document.getElementById('closeDialoguePickerBtn').addEventListener('click', () => {
    dialoguePickerBackdrop.classList.remove('open');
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
          cantonese_followup: '你今次換咗幾多算日圓？定係想喺下面輸入框貼段財經新聞同我一齊拆解？'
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
          cantonese_followup: '你平時去日本旅行會唔會格價搵性價比高嘅小店？'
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
          cantonese_followup: '你想學多啲日本年輕人潮語，定係貼一則你想傾嘅日本新聞入嚟？'
        }
      },
      {
        id: 'paste_news_prompt',
        isPasteHelper: true,
        label: '📰 貼一段最新新聞／時事畀美咲點評（直接輸入貼上即可）',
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
          cantonese_followup: '你平時用 AI 幫手做嘢定係學外語多啲呀？'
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
          cantonese_followup: '你下次想去東京、大阪定係北海道玩呀？'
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
          cantonese_followup: '你鍾意凍凍地飲熱拿鐵，定係全年都飲凍啡？'
        }
      },
      {
        id: 'paste_news_prompt',
        isPasteHelper: true,
        label: '📰 貼一段最新新聞／時事畀美咲點評（直接輸入貼上即可）',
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
    const loc = getLocationByScene(sceneNum);
    const locId = loc && loc.id;
    return Number(sceneNum) === 6 || Number(sceneNum) === 2 || locId === 'izakaya_ordering' || locId === 'cafe_indoor';
  }

  const trendingTopicsBackdrop = document.getElementById('trendingTopicsBackdrop');
  const trendingTopicsList = document.getElementById('trendingTopicsList');

  function openTrendingTopicsDanmaku() {
    if (!trendingTopicsBackdrop || !trendingTopicsList) return;
    const topics = TRENDING_TOPICS_BY_SCENE[activeBgIndex] || TRENDING_TOPICS_BY_SCENE[6] || [];
    trendingTopicsList.innerHTML = '';
    topics.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-option-btn';
      btn.style.borderColor = 'rgba(251, 146, 60, 0.5)';
      btn.innerHTML = `
        <div style="padding-right:8px;">${item.label}</div>
        <span class="scene-option-badge" style="background:rgba(251,146,60,0.22);color:#fed7aa;">傾呢單 ▶</span>
      `;
      btn.addEventListener('click', () => {
        trendingTopicsBackdrop.classList.remove('open');
        if (item.isPasteHelper) {
          if (item.localTurn) {
            presentVnTurn(item.localTurn, true);
          }
          if (textInputEl) {
            textInputEl.placeholder = '喺度貼上新聞標題或報道段落，再按「送出」...';
            textInputEl.focus();
          }
          return;
        }
        submitFreeUserText(item.prompt, item.localTurn || null);
      });
      trendingTopicsList.appendChild(btn);
    });
    trendingTopicsBackdrop.classList.add('open');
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

  function openScenePickerDanmaku() {
    scenePickerList.innerHTML = '';
    LOCATIONS.forEach(dest => {
      const isCurrent = activeBgIndex === dest.scene;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isCurrent ? 'scene-option-btn current-loc' : 'scene-option-btn';
      btn.innerHTML = `
        <div>
          <div>${dest.icon} ${dest.title}</div>
          <div style="font-size:11px;color:#94a3b8;font-weight:400;margin-top:2px;">${dest.pickerSub}</div>
        </div>
        <span class="scene-option-badge">${isCurrent ? '身處此地' : '前往 ▶'}</span>
      `;
      btn.addEventListener('click', () => {
        scenePickerBackdrop.classList.remove('open');
        handlePlayerAction(dest.prompt, dest.scene);
      });
      scenePickerList.appendChild(btn);
    });
    scenePickerBackdrop.classList.add('open');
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

  function handlePlayerAction(rawText, forcedScene) {
    const text = rawText.trim();
    if (!text) return;

    sceneSwitchDelayPending = false;
    // 優先精準比對完整 prompt / key（同場景最優先），其次先比對較長嘅關鍵字
    const exactMatches = vnEpisodes.filter(ep => ep.keys.some(k => text === k));
    let matched = exactMatches.find(ep => ep.scene === activeBgIndex) || exactMatches[0];
    if (!matched) {
      const candidates = [];
      vnEpisodes.forEach(ep => {
        ep.keys.forEach(k => {
          if (text.includes(k) || k.includes(text)) {
            const isSameScene = ep.scene === activeBgIndex ? 1 : 0;
            candidates.push({ ep, keyLen: k.length, isSameScene });
          }
        });
      });
      candidates.sort((a, b) => {
        if (b.isSameScene !== a.isSameScene) return b.isSameScene - a.isSameScene;
        return b.keyLen - a.keyLen;
      });
      if (candidates.length) {
        matched = candidates[0].ep;
      }
    }
    const targetScene = forcedScene || (matched && matched.scene);
    if (targetScene && targetScene !== activeBgIndex) {
      switchScene(targetScene);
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
        nextData = freeChatPool[freeIdx % freeChatPool.length];
        freeIdx++;
      }
    }
    if (nextData) {
      presentVnTurn(nextData, true);
    }
  }

  function handleSpokenJapaneseInput(spokenJp) {
    const raw = (spokenJp || '').trim();
    if (!raw) {
      presentVnTurn({
        emotion: 'sad',
        cantonese_chat: '我聽不懂，你試試輸入中文讓我知，我要教你。',
        japanese_demo: 'もう一度ゆっくり言ってみてね。',
        romaji: 'Mō ichido yukkuri itte mite ne.',
        kana_units: [
          ['も', 'mo'], ['う', 'u'], ['一', 'ichi'], ['度', 'do'],
          ['ゆ', 'yu'], ['っく', 'kku'], ['り', 'ri'],
          ['言', 'i'], ['っ', ''], ['て', 'tte'],
          ['み', 'mi'], ['て', 'te'], ['ね', 'ne'], ['。', '']
        ],
        cantonese_meaning: '「請再慢慢講一次畀我聽啦。」',
        cantonese_followup: '你可以先喺下面輸入中文話畀我知你想表達乜，我即刻教返你日文。'
      }, true);
      return;
    }

    const lower = raw.toLowerCase();
    if (raw.includes('コーヒー') || raw.includes('カフェ') || raw.includes('飲') || raw.includes('珈琲') || lower.includes('coffee')) {
      presentVnTurn({
        emotion: 'expectant',
        cantonese_chat: '你是在說想喝咖啡嗎？如果去到咖啡店想點一杯咖啡，可以咁樣講：',
        japanese_demo: 'コーヒーをください。',
        romaji: 'Kōhī o kudasai.',
        kana_units: [
          ['コー', 'kō'], ['ヒー', 'hī'], ['を', 'o'],
          ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
        ],
        cantonese_meaning: '「唔該畀我一杯咖啡。」（〜をください＝請給我〜）',
        cantonese_followup: '你係想飲熱咖啡定係冰咖啡呀？'
      }, true);
      return;
    }

    presentVnTurn({
      emotion: 'happy',
      cantonese_chat: '你講得很好呀！聽得出你好努力試住用日文表達，我哋再順住練落去：',
      japanese_demo: 'とても上手に言えたよ！',
      romaji: 'Totemo jōzu ni ieta yo!',
      kana_units: [
        ['と', 'to'], ['て', 'te'], ['も', 'mo'],
        ['上手', 'jōzu'], ['に', 'ni'],
        ['言', 'i'], ['え', 'e'], ['た', 'ta'], ['よ', 'yo'], ['！', '']
      ],
      cantonese_meaning: '「你講得好叻呀！」（とても＝非常；上手＝擅長／叻）',
      cantonese_followup: '想繼續用日文試多一句，定係想輸入中文問我點講？'
    }, true);
  }

  const statusPill = document.getElementById('statusPill');
  const statusText = document.getElementById('statusText');
  const autoReadBtn = document.getElementById('autoReadBtn');
  const aiVoiceToggleBtn = document.getElementById('aiVoiceToggleBtn');
  const hudQuotaBtn = document.getElementById('hudQuotaBtn');
  const modalAiSwitchBtn = document.getElementById('modalAiSwitchBtn');
  const modalQuotaDetail = document.getElementById('modalQuotaDetail');
  const providerBillingLink = document.getElementById('providerBillingLink');

  const aiProviderSelect = document.getElementById('aiProviderSelect');
  const fishFields = document.getElementById('fishFields');
  const minimaxFields = document.getElementById('minimaxFields');
  const azureFields = document.getElementById('azureFields');

  const fishApiKeyInput = document.getElementById('fishApiKeyInput');
  const fishModelSelect = document.getElementById('fishModelSelect');
  const fishVoiceIdInput = document.getElementById('fishVoiceIdInput');

  const minimaxApiKeyInput = document.getElementById('minimaxApiKeyInput');
  const minimaxGroupIdInput = document.getElementById('minimaxGroupIdInput');
  const minimaxModelSelect = document.getElementById('minimaxModelSelect');
  const minimaxVoiceIdInput = document.getElementById('minimaxVoiceIdInput');

  const azureApiKeyInput = document.getElementById('azureApiKeyInput');
  const azureRegionInput = document.getElementById('azureRegionInput');
  const azureJaVoiceSelect = document.getElementById('azureJaVoiceSelect');
  const azureHkVoiceSelect = document.getElementById('azureHkVoiceSelect');

  const aiScopeSelect = document.getElementById('aiScopeSelect');
  const pitchLevelSelect = document.getElementById('pitchLevelSelect');

  let autoReadEnabled = true;
  let useAiVoice = false;
  let aiProvider = 'fish';
  let aiScope = 'pure_jp';

  let fishApiKey = '';
  let fishModel = 's3-pro-free';
  let fishVoiceId = '';

  let minimaxApiKey = '';
  let minimaxGroupId = '';
  let minimaxModel = 'speech-02-turbo';
  let minimaxVoiceId = '';

  let azureApiKey = '';
  let azureRegion = 'eastasia';
  let azureJaVoice = 'ja-JP-NanamiNeural';
  let azureHkVoice = 'zh-HK-HiuGaaiNeural';

  let localStats = { fish: 0, minimax: 0, azure: 0 };

  let nativePitch = 1.24;
  let speechSessionId = 0;
  let activeAudioEl = null;
  let activeAbortCtrl = null;

  const aiAudioCache = new Map();
  const VALID_PITCHES = ['1.00', '1.08', '1.16', '1.24', '1.32'];

  try {
    useAiVoice = localStorage.getItem('misaki_use_ai_voice') === 'true';
    const savedProv = localStorage.getItem('misaki_ai_provider') || 'fish';
    aiProvider = ['fish', 'minimax', 'azure'].includes(savedProv) ? savedProv : 'fish';
    const savedScope = localStorage.getItem('misaki_ai_scope') || 'pure_jp';
    aiScope = savedScope === 'bilingual_ai' ? 'bilingual_ai' : 'pure_jp';

    fishApiKey = localStorage.getItem('misaki_fish_api_key') || '';
    fishModel = localStorage.getItem('misaki_fish_model') || 's3-pro-free';
    fishVoiceId = localStorage.getItem('misaki_fish_voice_id') || '';

    minimaxApiKey = localStorage.getItem('misaki_minimax_api_key') || '';
    minimaxGroupId = localStorage.getItem('misaki_minimax_group_id') || '';
    minimaxModel = localStorage.getItem('misaki_minimax_model') || 'speech-02-turbo';
    minimaxVoiceId = localStorage.getItem('misaki_minimax_voice_id') || '';

    azureApiKey = localStorage.getItem('misaki_azure_api_key') || '';
    azureRegion = localStorage.getItem('misaki_azure_region') || 'eastasia';
    azureJaVoice = localStorage.getItem('misaki_azure_ja_voice') || 'ja-JP-NanamiNeural';
    azureHkVoice = localStorage.getItem('misaki_azure_hk_voice') || 'zh-HK-HiuGaaiNeural';

    localStats.fish = Number(localStorage.getItem('misaki_stat_fish') || localStorage.getItem('misaki_fish_used_est') || '0') || 0;
    localStats.minimax = Number(localStorage.getItem('misaki_stat_minimax') || '0') || 0;
    localStats.azure = Number(localStorage.getItem('misaki_stat_azure') || '0') || 0;

    const savedPitch = localStorage.getItem('misaki_native_pitch') || '1.24';
    nativePitch = VALID_PITCHES.includes(savedPitch) ? Number(savedPitch) : 1.24;
  } catch (e) {}

  aiProviderSelect.value = aiProvider;
  fishApiKeyInput.value = fishApiKey;
  fishModelSelect.value = fishModel;
  fishVoiceIdInput.value = fishVoiceId;

  minimaxApiKeyInput.value = minimaxApiKey;
  minimaxGroupIdInput.value = minimaxGroupId;
  minimaxModelSelect.value = minimaxModel;
  minimaxVoiceIdInput.value = minimaxVoiceId;

  azureApiKeyInput.value = azureApiKey;
  azureRegionInput.value = azureRegion;
  azureJaVoiceSelect.value = azureJaVoice;
  azureHkVoiceSelect.value = azureHkVoice;

  pitchLevelSelect.value = nativePitch.toFixed(2);

  function hasValidProviderCredentials(prov = aiProvider) {
    if (prov === 'fish') return Boolean(fishApiKey.trim());
    if (prov === 'minimax') return Boolean(minimaxApiKey.trim() && minimaxGroupId.trim());
    if (prov === 'azure') return Boolean(azureApiKey.trim() && azureRegion.trim());
    return false;
  }

  function getProviderShortName(prov = aiProvider) {
    if (prov === 'minimax') return 'MiniMax';
    if (prov === 'azure') return 'Azure';
    return 'Fish';
  }

  function renderProviderFieldsVisibility(prov = aiProviderSelect.value) {
    fishFields.style.display = prov === 'fish' ? 'flex' : 'none';
    minimaxFields.style.display = prov === 'minimax' ? 'flex' : 'none';
    azureFields.style.display = prov === 'azure' ? 'flex' : 'none';

    if (prov === 'fish') {
      providerBillingLink.href = 'https://fish.audio/zh-CN/app/billing/';
      providerBillingLink.textContent = 'Fish 帳單 ↗';
    } else if (prov === 'minimax') {
      providerBillingLink.href = 'https://platform.minimaxi.com/user-center/payment/balance';
      providerBillingLink.textContent = 'MiniMax 帳單 ↗';
    } else {
      providerBillingLink.href = 'https://portal.azure.com/#view/Microsoft_Azure_Billing/SubscriptionsBlade';
      providerBillingLink.textContent = 'Azure 帳單 ↗';
    }
    updateQuotaDisplay(prov);
  }

  aiProviderSelect.addEventListener('change', () => {
    renderProviderFieldsVisibility(aiProviderSelect.value);
  });

  function enforceScopeRule() {
    if (!useAiVoice && aiScope === 'bilingual_ai') {
      aiScope = 'pure_jp';
      try { localStorage.setItem('misaki_ai_scope', 'pure_jp'); } catch (e) {}
    }
    aiScopeSelect.value = aiScope;
    const bilingualOpt = aiScopeSelect.querySelector('option[value="bilingual_ai"]');
    if (bilingualOpt) {
      bilingualOpt.disabled = !useAiVoice;
    }
    btnReplayAll.classList.toggle('locked-ai', !useAiVoice);
  }

  function updateQuotaDisplay(prov = aiProvider) {
    if (prov === 'fish') {
      const pts = localStats.fish;
      hudQuotaBtn.textContent = fishApiKey.trim() ? `📊 Fish本機: ~${pts.toLocaleString()}點` : '📊 Fish: 未設Key';
      modalQuotaDetail.textContent = `📊 Fish Audio 本機累計估算：~${pts.toLocaleString()} 點`;
    } else if (prov === 'minimax') {
      const chars = localStats.minimax;
      hudQuotaBtn.textContent = (minimaxApiKey.trim() && minimaxGroupId.trim()) ? `📊 MiniMax本機: ${chars.toLocaleString()}字` : '📊 MiniMax: 未設Key';
      modalQuotaDetail.textContent = `📊 MiniMax 本機累計合成：${chars.toLocaleString()} 字元`;
    } else {
      const chars = localStats.azure;
      hudQuotaBtn.textContent = (azureApiKey.trim() && azureRegion.trim()) ? `📊 Azure本機: ${chars.toLocaleString()}字` : '📊 Azure: 未設Key';
      modalQuotaDetail.textContent = `📊 Azure 本機累計：${chars.toLocaleString()} 字元（F0 免費層每月 50 萬字）`;
    }
  }

  function recordLocalUsage(text, prov = aiProvider) {
    if (prov === 'fish') {
      const bytes = new TextEncoder().encode(text).length;
      localStats.fish += Math.max(10, bytes * 15);
      try { localStorage.setItem('misaki_stat_fish', String(localStats.fish)); } catch (e) {}
    } else if (prov === 'minimax') {
      localStats.minimax += text.length;
      try { localStorage.setItem('misaki_stat_minimax', String(localStats.minimax)); } catch (e) {}
    } else if (prov === 'azure') {
      localStats.azure += text.length;
      try { localStorage.setItem('misaki_stat_azure', String(localStats.azure)); } catch (e) {}
    }
    updateQuotaDisplay(prov);
  }

  function updateAiModeUI() {
    enforceScopeRule();
    renderProviderFieldsVisibility(aiProvider);
    const pName = getProviderShortName(aiProvider);
    if (useAiVoice) {
      aiVoiceToggleBtn.classList.add('ai-on');
      aiVoiceToggleBtn.textContent = aiScope === 'bilingual_ai' ? `🗣️ ${pName}雙語: 開` : `🌸 ${pName}日文: 開`;
      modalAiSwitchBtn.classList.add('enabled');
      modalAiSwitchBtn.textContent = `已開啟（${pName}）`;
    } else {
      aiVoiceToggleBtn.classList.remove('ai-on');
      aiVoiceToggleBtn.textContent = '🆓 AI聲: 關';
      modalAiSwitchBtn.classList.remove('enabled');
      modalAiSwitchBtn.textContent = '已關閉（純日文）';
    }
  }

  updateAiModeUI();

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3800);
  }

  function stopAllAudio() {
    speechSessionId++;
    if (activeAbortCtrl) {
      try { activeAbortCtrl.abort(); } catch (e) {}
      activeAbortCtrl = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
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

  function toggleAiVoiceMode() {
    const nextState = !useAiVoice;
    if (nextState && !hasValidProviderCredentials(aiProvider)) {
      settingsModal.classList.add('open');
      showToast(`請先填妥 ${getProviderShortName(aiProvider)} 嘅認證資料再開啟 AI 聲線～`);
      return;
    }
    useAiVoice = nextState;
    if (!useAiVoice && aiScope === 'bilingual_ai') {
      aiScope = 'pure_jp';
      try { localStorage.setItem('misaki_ai_scope', 'pure_jp'); } catch (e) {}
    }
    try { localStorage.setItem('misaki_use_ai_voice', String(useAiVoice)); } catch (e) {}
    updateAiModeUI();
    stopAllAudio();
    showToast(useAiVoice ? `已開啟 ${getProviderShortName(aiProvider)} AI 語音模式 ✨` : '已切換為免費系統純日文（0 秒秒開）🆓');
  }

  aiVoiceToggleBtn.addEventListener('click', toggleAiVoiceMode);
  modalAiSwitchBtn.addEventListener('click', () => {
    applySettingsFromInputs(false);
    if (!useAiVoice && !hasValidProviderCredentials(aiProvider)) {
      showToast(`請先填妥 ${getProviderShortName(aiProvider)} 必填欄位～`);
      return;
    }
    useAiVoice = !useAiVoice;
    if (!useAiVoice && aiScopeSelect.value === 'bilingual_ai') {
      aiScopeSelect.value = 'pure_jp';
      aiScope = 'pure_jp';
    }
    try { localStorage.setItem('misaki_use_ai_voice', String(useAiVoice)); } catch (e) {}
    updateAiModeUI();
  });

  aiScopeSelect.addEventListener('change', () => {
    if (!useAiVoice && aiScopeSelect.value === 'bilingual_ai') {
      aiScopeSelect.value = 'pure_jp';
      showToast('雙語朗讀只限開啟 AI 聲時使用～');
    }
  });

  hudQuotaBtn.addEventListener('click', () => {
    updateAiModeUI();
    settingsModal.classList.add('open');
  });

  document.getElementById('resetQuotaBtn').addEventListener('click', () => {
    const targetProv = aiProviderSelect.value;
    localStats[targetProv] = 0;
    try { localStorage.setItem(`misaki_stat_${targetProv}`, '0'); } catch (e) {}
    updateQuotaDisplay(targetProv);
    showToast(`已歸零 ${getProviderShortName(targetProv)} 本機累計統計`);
  });

  async function fetchFishSingle(text, speed, sessionId, signal) {
    const bodyPayload = {
      text: text,
      format: 'mp3',
      mp3_bitrate: 64,
      prosody: { speed: speed }
    };
    if (fishVoiceId.trim()) {
      bodyPayload.reference_id = fishVoiceId.trim();
    }
    const res = await fetch('https://api.fish.audio/v1/tts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${fishApiKey.trim()}`,
        'Content-Type': 'application/json',
        'model': fishModel
      },
      body: JSON.stringify(bodyPayload),
      signal
    });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    const blob = await res.blob();
    if (sessionId !== speechSessionId) return null;
    return URL.createObjectURL(blob);
  }

  async function fetchMinimaxSingle(text, langType, speed, sessionId, signal) {
    const voiceId = minimaxVoiceId.trim() || 'female-shaonv';
    const url = `https://api.minimax.chat/v1/t2a_v2?GroupId=${encodeURIComponent(minimaxGroupId.trim())}`;
    const bodyPayload = {
      model: minimaxModel,
      text: text,
      stream: false,
      voice_setting: {
        voice_id: voiceId,
        speed: speed,
        vol: 1.0,
        pitch: 0
      },
      audio_setting: {
        sample_rate: 32000,
        bitrate: 128000,
        format: 'mp3',
        channel: 1
      },
      language_boost: langType === 'ja' ? 'Japanese' : 'Chinese,Yue'
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${minimaxApiKey.trim()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bodyPayload),
      signal
    });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    const json = await res.json();
    if (json.base_resp && json.base_resp.status_code !== 0) {
      throw new Error(`MINIMAX_${json.base_resp.status_code}`);
    }
    const hexAudio = json.data && json.data.audio;
    if (!hexAudio) throw new Error('MINIMAX_EMPTY_AUDIO');
    if (sessionId !== speechSessionId) return null;

    const bytes = new Uint8Array(hexAudio.length / 2);
    for (let i = 0; i < hexAudio.length; i += 2) {
      bytes[i / 2] = parseInt(hexAudio.substr(i, 2), 16);
    }
    const blob = new Blob([bytes], { type: 'audio/mp3' });
    return URL.createObjectURL(blob);
  }

  function escapeXml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  async function fetchAzureSingle(text, langType, speed, sessionId, signal) {
    const region = azureRegion.trim().toLowerCase();
    const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
    const isJa = langType === 'ja';
    const xmlLang = isJa ? 'ja-JP' : 'zh-HK';
    const voiceName = isJa ? azureJaVoice : azureHkVoice;
    const ratePct = `${Math.round((speed - 1) * 100)}%`;

    const ssml = `<speak version='1.0' xml:lang='${xmlLang}'><voice name='${voiceName}'><prosody rate='${ratePct}'>${escapeXml(text)}</prosody></voice></speak>`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': azureApiKey.trim(),
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-16khz-64kbitrate-mono-mp3'
      },
      body: ssml,
      signal
    });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    const blob = await res.blob();
    if (sessionId !== speechSessionId) return null;
    return URL.createObjectURL(blob);
  }

  async function fetchAiAudioUnified(text, langType, speed, sessionId) {
    const cacheKey = `${aiProvider}|${fishModel}|${fishVoiceId}|${minimaxModel}|${minimaxVoiceId}|${azureRegion}|${azureJaVoice}|${azureHkVoice}|${langType}|${speed}|${text}`;
    if (aiAudioCache.has(cacheKey)) {
      return aiAudioCache.get(cacheKey);
    }

    const controller = new AbortController();
    activeAbortCtrl = controller;
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    try {
      let url = null;
      if (aiProvider === 'fish') {
        url = await fetchFishSingle(text, speed, sessionId, controller.signal);
      } else if (aiProvider === 'minimax') {
        url = await fetchMinimaxSingle(text, langType, speed, sessionId, controller.signal);
      } else if (aiProvider === 'azure') {
        url = await fetchAzureSingle(text, langType, speed, sessionId, controller.signal);
      }

      if (url && sessionId === speechSessionId) {
        aiAudioCache.set(cacheKey, url);
        recordLocalUsage(text, aiProvider);
      }
      return url;
    } finally {
      clearTimeout(timeoutId);
      if (activeAbortCtrl === controller) activeAbortCtrl = null;
    }
  }

  function playAudioUrl(audioUrl, sessionId) {
    return new Promise((resolve) => {
      if (!audioUrl || sessionId !== speechSessionId) {
        resolve(false);
        return;
      }
      const audio = new Audio(audioUrl);
      activeAudioEl = audio;
      let settled = false;
      const finish = (ok) => {
        if (!settled) {
          settled = true;
          if (activeAudioEl === audio) activeAudioEl = null;
          resolve(ok);
        }
      };
      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);
      audio.play().catch(() => finish(false));
    });
  }

  function speakSegmentNative(text, langType, rate, sessionId) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text || sessionId !== speechSessionId) {
        resolve();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.pitch = nativePitch;
      utter.lang = langType === 'ja' ? 'ja-JP' : 'zh-HK';
      let finished = false;
      const done = () => { if (!finished) { finished = true; resolve(); } };
      utter.onend = done;
      utter.onerror = done;
      setTimeout(done, Math.max(2500, text.length * (langType === 'ja' ? 420 : 280)));
      window.speechSynthesis.speak(utter);
    });
  }

  function notifyAiErrorAndSuggestFree(err) {
    const pName = getProviderShortName(aiProvider);
    if (err && err.name === 'AbortError') {
      showToast(`⏳ ${pName} 等候逾時（超過 4 秒），建議按上方轉用「免費系統語音」`);
    } else if (err && (err.message === 'HTTP_401' || err.message === 'HTTP_403')) {
      showToast(`🔑 ${pName} Key 或區域無效，請檢查設定或轉用「免費系統語音」`);
    } else if (err && err.message === 'HTTP_402') {
      showToast(`⚠️ ${pName} 額度不足或需付費權限，建議按上方轉用「免費系統語音」`);
    } else {
      showToast(`⚠️ ${pName} 語音連線失敗，建議按上方轉用「免費系統語音」`);
    }
  }

  async function speakWithAiOrNative(text, langType, rate, sessionId) {
    if (useAiVoice && hasValidProviderCredentials(aiProvider)) {
      const pName = getProviderShortName(aiProvider);
      try {
        setSpeakingUI('loading', langType === 'ja' ? `${pName} 準備日文...` : `${pName} 合成廣東話...`);
        const url = await fetchAiAudioUnified(text, langType, rate, sessionId);
        if (sessionId !== speechSessionId) return false;
        setSpeakingUI('speaking', langType === 'ja' ? `${pName} 讀日文中...` : `${pName} 講廣東話中...`);
        const ok = await playAudioUrl(url, sessionId);
        return ok;
      } catch (err) {
        if (sessionId !== speechSessionId) return false;
        notifyAiErrorAndSuggestFree(err);
        setSpeakingUI('idle', '待機中');
        return false;
      }
    }

    if (sessionId !== speechSessionId) return false;
    setSpeakingUI('speaking', langType === 'ja' ? '朗讀中...' : '講緊廣東話...');
    await speakSegmentNative(text, langType, rate, sessionId);
    return true;
  }

  async function playJapaneseOnly(jpText, rate = 0.85) {
    stopAllAudio();
    const sid = speechSessionId;
    await speakWithAiOrNative(jpText, 'ja', rate, sid);
    if (sid === speechSessionId) setSpeakingUI('idle', '待機中');
  }

  async function playAiBilingualUnified(data, sid) {
    const pName = getProviderShortName(aiProvider);
    const introText = data.cantonese_chat;
    const jpText = data.japanese_demo;
    const outroText = `${data.cantonese_meaning}。${data.cantonese_followup}`;

    setSpeakingUI('loading', `${pName} 合成雙語中...`);
    const introPromise = fetchAiAudioUnified(introText, 'zh', 1.0, sid);
    const jpPromise = fetchAiAudioUnified(jpText, 'ja', 0.85, sid);
    const outroPromise = fetchAiAudioUnified(outroText, 'zh', 1.0, sid);

    try {
      const introUrl = await introPromise;
      if (sid !== speechSessionId) return;
      setSpeakingUI('speaking', `${pName} 講廣東話中...`);
      await playAudioUrl(introUrl, sid);
      if (sid !== speechSessionId) return;

      setSpeakingUI('loading', `${pName} 準備日文...`);
      const jpUrl = await jpPromise;
      if (sid !== speechSessionId) return;
      setSpeakingUI('speaking', `${pName} 讀日文中...`);
      await playAudioUrl(jpUrl, sid);
      if (sid !== speechSessionId) return;

      setSpeakingUI('loading', `${pName} 準備解說...`);
      const outroUrl = await outroPromise;
      if (sid !== speechSessionId) return;
      setSpeakingUI('speaking', `${pName} 講解說中...`);
      await playAudioUrl(outroUrl, sid);
    } catch (err) {
      if (sid !== speechSessionId) return;
      notifyAiErrorAndSuggestFree(err);
    } finally {
      if (sid === speechSessionId) setSpeakingUI('idle', '待機中');
    }
  }

  async function playFullTurn(data) {
    stopAllAudio();
    const sid = speechSessionId;
    enforceScopeRule();

    if (sceneSwitchDelayPending) {
      sceneSwitchDelayPending = false;
      setSpeakingUI('loading', '場景轉換中...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      if (sid !== speechSessionId || !autoReadEnabled) return;
    }

    if (useAiVoice && hasValidProviderCredentials(aiProvider) && aiScope === 'bilingual_ai') {
      await playAiBilingualUnified(data, sid);
      return;
    }

    await speakWithAiOrNative(data.japanese_demo, 'ja', 0.85, sid);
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
  btnReplayAll.addEventListener('click', async () => {
    if (!currentTurnData) return;
    if (!useAiVoice || !hasValidProviderCredentials(aiProvider)) {
      showToast('雙語朗讀只限開啟 AI 聲時使用～');
      return;
    }
    stopAllAudio();
    const sid = speechSessionId;
    await playAiBilingualUnified(currentTurnData, sid);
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
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  micBtn.addEventListener('click', () => {
    if (!SpeechRec || window.location.protocol === 'file:') {
      showToast('目前環境未能直接啟動日文咪高峰，請直接輸入中文自由對話～');
      textInputEl.focus();
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'ja-JP';
      recognition.interimResults = false;
      let receivedResult = false;
      micBtn.textContent = '🔴 聽日文中...';
      recognition.onresult = async (e) => {
        receivedResult = true;
        const transcript = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || '';
        if (transcript.trim() && useLlmChat && hasValidLlmCredentials()) {
          const pLabel = getLlmProviderLabel();
          try {
            const aiTurn = await requestLlmMisakiTurn(transcript.trim(), 'voice_jp', false, `${pLabel} 聆聽理解中`);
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
      };
      recognition.onerror = () => {
        micBtn.textContent = '🎙️ 講日文';
        handleSpokenJapaneseInput('');
      };
      recognition.onend = () => {
        micBtn.textContent = '🎙️ 講日文';
        if (!receivedResult) {
          handleSpokenJapaneseInput('');
        }
      };
      recognition.start();
    } catch (err) {
      micBtn.textContent = '🎙️ 講日文';
      handleSpokenJapaneseInput('');
    }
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
    updateAiModeUI();
    settingsModal.classList.add('open');
  });
  document.getElementById('closeSettingsBtn').addEventListener('click', () => settingsModal.classList.remove('open'));

  function applySettingsFromInputs(refreshUI = true) {
    aiProvider = aiProviderSelect.value;

    fishApiKey = fishApiKeyInput.value.trim();
    fishModel = fishModelSelect.value;
    fishVoiceId = fishVoiceIdInput.value.trim();

    minimaxApiKey = minimaxApiKeyInput.value.trim();
    minimaxGroupId = minimaxGroupIdInput.value.trim();
    minimaxModel = minimaxModelSelect.value;
    minimaxVoiceId = minimaxVoiceIdInput.value.trim();

    azureApiKey = azureApiKeyInput.value.trim();
    azureRegion = azureRegionInput.value.trim() || 'eastasia';
    azureJaVoice = azureJaVoiceSelect.value;
    azureHkVoice = azureHkVoiceSelect.value;

    const chosenPitch = pitchLevelSelect.value;
    nativePitch = VALID_PITCHES.includes(chosenPitch) ? Number(chosenPitch) : 1.24;

    if (!hasValidProviderCredentials(aiProvider) && useAiVoice) {
      useAiVoice = false;
    }

    aiScope = useAiVoice ? aiScopeSelect.value : 'pure_jp';

    try {
      localStorage.setItem('misaki_use_ai_voice', String(useAiVoice));
      localStorage.setItem('misaki_ai_provider', aiProvider);
      localStorage.setItem('misaki_ai_scope', aiScope);

      localStorage.setItem('misaki_fish_api_key', fishApiKey);
      localStorage.setItem('misaki_fish_model', fishModel);
      localStorage.setItem('misaki_fish_voice_id', fishVoiceId);

      localStorage.setItem('misaki_minimax_api_key', minimaxApiKey);
      localStorage.setItem('misaki_minimax_group_id', minimaxGroupId);
      localStorage.setItem('misaki_minimax_model', minimaxModel);
      localStorage.setItem('misaki_minimax_voice_id', minimaxVoiceId);

      localStorage.setItem('misaki_azure_api_key', azureApiKey);
      localStorage.setItem('misaki_azure_region', azureRegion);
      localStorage.setItem('misaki_azure_ja_voice', azureJaVoice);
      localStorage.setItem('misaki_azure_hk_voice', azureHkVoice);

      localStorage.setItem('misaki_native_pitch', nativePitch.toFixed(2));
    } catch (e) {}

    if (refreshUI) {
      updateAiModeUI();
    }
  }

  document.getElementById('saveVoiceBtn').addEventListener('click', () => {
    applySettingsFromInputs(true);
    settingsModal.classList.remove('open');
    showToast('已儲存設定！');
  });

  document.getElementById('testVoiceBtn').addEventListener('click', async () => {
    applySettingsFromInputs(true);
    stopAllAudio();
    const sid = speechSessionId;
    await speakWithAiOrNative('今日も一緒に頑張ろうね！', 'ja', 0.85, sid);
    if (sid === speechSessionId) setSpeakingUI('idle', '待機中');
  });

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
        showToast(`請先填妥 ${pLabel} API Key 再開啟自由對話～`);
        return;
      }
      useLlmChat = !useLlmChat;
      saveLlmStateToStorage();
      updateLlmSwitchUI();
      showToast(useLlmChat ? `已開啟 ${pLabel} 自由對話 ✨` : '已關閉 AI 自由對話');
    });
  }

  const prevSaveVoiceBtn = document.getElementById('saveVoiceBtn');
  if (prevSaveVoiceBtn) {
    prevSaveVoiceBtn.addEventListener('click', () => {
      syncLlmInputsToState();
      if (useLlmChat && !hasValidLlmCredentials(llmProvider)) {
        useLlmChat = false;
      }
      saveLlmStateToStorage();
      updateLlmSwitchUI();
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
    const extra = window.MISAKI_KANJI_ROMAJI_LEXICON || {};
    Object.keys(extra).forEach(k => { map[k] = extra[k]; });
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
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    return { map, keys };
  })();

  function buildLocalKanaUnits(jpText) {
    const text = String(jpText || '').trim();
    if (!text) return { units: [], romaji: '' };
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

  function buildMisakiLlmSystemPrompt() {
    return [
      '你是「美咲 Misaki」，親切活潑、懂地道香港廣東話的東京女生日文對話夥伴，可陪用戶自由傾任何話題（毋須局限於目前場景）。',
      '若用戶貼入新聞標題、報道段落或時事話題，請先用簡潔地道香港廣東話講出重點與睇法，再附上一句貼題日文示範句。',
      '直接輸出以下 5 行標籤（嚴禁思考過程、Markdown 或五十音羅馬字）：',
      'EMOTION: happy',
      'CHAT: 簡短自然香港廣東話回應（限20至45字內，1至2句，語氣自然唔生硬）',
      'JP: 標準東京日文示範句（6至18字，必須使用標準語如「〜だね／〜だよ／〜ですね」）',
      'MEANING: 日文句子嘅簡明廣東話意思',
      'FOLLOWUP: 一句簡短地道廣東話跟進問題（限25字內）',
      '規則：',
      '1. JP 必須為標準東京日文，嚴禁使用關西腔或方言（如「〜やん」「〜やで」「〜やねん」）。',
      '2. CHAT 必須為純粹自然香港口語（如「好唔定」、「放晴」），切勿夾雜生硬翻譯腔或生造怪字。',
      '3. EMOTION 限 neutral/happy/sad/angry/expectant/surprised。'
    ].join('\n');
  }

  function normalizeLlmTurn(rawObj) {
    if (!rawObj || typeof rawObj !== 'object') return null;
    const jp = String(rawObj.japanese_demo || rawObj.jp || '').trim();
    const chat = String(rawObj.cantonese_chat || rawObj.chat || '').trim();
    if (!jp || !chat) return null;

    const validEmotions = ['neutral', 'happy', 'sad', 'angry', 'expectant', 'surprised'];
    const emotion = validEmotions.includes(rawObj.emotion) ? rawObj.emotion : 'happy';

    // 永遠由本地引擎 0ms 生成標準對齊的 kana_units 與 romaji
    const localAligned = buildLocalKanaUnits(jp);

    return {
      emotion,
      cantonese_chat: chat,
      japanese_demo: jp,
      romaji: localAligned.romaji,
      kana_units: localAligned.units,
      cantonese_meaning: String(rawObj.cantonese_meaning || rawObj.meaning || '').trim(),
      cantonese_followup: String(rawObj.cantonese_followup || rawObj.followup || '').trim()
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
    // 支援模型省略標籤時以 "/" 或換行分隔的格式，例如：
    // "廣東話回應 / 日文句子 / 意思 / 跟進問題"
    let segments = cleanedText
      .split(/\s*\/\s*|\n+/)
      .map(s => s.replace(/^(EMOTION|CHAT|JP|MEANING|FOLLOWUP)\s*[:：]\s*/i, '').trim())
      .filter(s => s && !/^(neutral|happy|sad|angry|expectant|surprised)$/i.test(s));

    if (!segments.length) return null;

    let jpIdx = segments.findIndex(s => hasJapaneseKana(s));
    let chat = '';
    let jp = '';
    let meaning = '';
    let followup = '';

    if (jpIdx !== -1) {
      jp = segments[jpIdx];
      if (jpIdx > 0) {
        chat = segments.slice(0, jpIdx).join(' ');
      } else {
        chat = '好呀，呢句日文可以咁樣講：';
      }
      const afterJp = segments.slice(jpIdx + 1);
      if (afterJp.length === 1) {
        if (/[？?]$/.test(afterJp[0])) {
          followup = afterJp[0];
        } else {
          meaning = afterJp[0];
        }
      } else if (afterJp.length >= 2) {
        meaning = afterJp[0];
        followup = afterJp.slice(1).join(' ');
      }
    } else {
      // 若模型完全未寫日文假名，仍保留廣東話回覆，避免整句報錯回退
      chat = segments[0];
      jp = 'そうですね！';
      meaning = segments[1] || '係呀！';
      followup = segments[2] || '';
    }

    return {
      emotion: 'happy',
      cantonese_chat: chat,
      japanese_demo: jp,
      cantonese_meaning: meaning,
      cantonese_followup: followup
    };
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
      // 第三層智能語言分流兜底：處理模型省略英文標籤、直接用 "/" 或換行輸出
      if (!parsed && cleaned) {
        parsed = splitUnlabeledReply(cleaned);
      }
    }
    return { cleaned, normalized: normalizeLlmTurn(parsed) };
  }

  let lastStreamJpPreview = '';
  let lastStreamKanaAt = 0;
  let lastStreamEmotion = '';

  function renderStreamingPreview(partialRaw) {
    const cleaned = String(partialRaw || '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<think>[\s\S]*$/gi, '')
      .trim();
    if (!cleaned) return;

    const getPartialTag = (tag) => {
      const re = new RegExp('(?:^|\n)\s*' + tag + '\s*[:：]\s*([^\n]*)', 'i');
      const m = cleaned.match(re);
      return m ? m[1].trim() : '';
    };

    const emo = getPartialTag('EMOTION');
    if (emo && emo !== lastStreamEmotion && ['neutral', 'happy', 'sad', 'angry', 'expectant', 'surprised'].includes(emo)) {
      lastStreamEmotion = emo;
      setEmotion(emo);
    }

    let chatText = getPartialTag('CHAT');
    let jpText = getPartialTag('JP');
    let meaningText = getPartialTag('MEANING');
    let followupText = getPartialTag('FOLLOWUP');

    // 若模型尚未輸出完整標籤名（例如只收到 "EMOTION" 或 "CHAT" 尚未見冒號），先等待不誤當正文顯示
    const hasAnyKnownTagHeader = /(?:^|\n)\s*(?:EMOTION|CHAT|JP|MEANING|FOLLOWUP)\b/i.test(cleaned);
    if (!chatText && !jpText && !hasAnyKnownTagHeader) {
      const fallbackPreview = splitUnlabeledReply(cleaned);
      if (fallbackPreview) {
        chatText = fallbackPreview.cantonese_chat;
        jpText = fallbackPreview.japanese_demo === 'そうですね！' ? '' : fallbackPreview.japanese_demo;
        meaningText = fallbackPreview.cantonese_meaning;
        followupText = fallbackPreview.cantonese_followup;
      }
    }

    if (chatText && chatLineText) {
      chatLineText.textContent = chatText + (jpText ? ' ▾' : ' ▍');
    }
    if (jpText && jpAlignedContainer) {
      const now = Date.now();
      if (jpText !== lastStreamJpPreview && (now - lastStreamKanaAt >= 140)) {
        lastStreamJpPreview = jpText;
        lastStreamKanaAt = now;
        const localPreview = buildLocalKanaUnits(jpText);
        appendAlignedUnits(jpAlignedContainer, localPreview.units, jpText, localPreview.romaji);
      }
    }
    if (meaningText && jpMeaning && jpMeaning.textContent !== meaningText) {
      jpMeaning.textContent = meaningText;
    }
    if (followupText && followupLineText) {
      followupLineText.textContent = followupText;
    }
  }

  async function requestLlmMisakiTurn(userMessage, inputMode = 'text', isDryTest = false, waitLabel = '') {
    if (!hasValidLlmCredentials(llmProvider)) return null;

    cancelActiveLlmRequest();
    const controller = new AbortController();
    activeLlmAbortCtrl = controller;
    let autoTimeoutId = null;
    if (!isDryTest) {
      autoTimeoutId = setTimeout(() => {
        try { controller.abort(new Error('LLM_TIMEOUT')); } catch (e) {}
      }, 8500);
    }
    const pLabel = getLlmProviderLabel(llmProvider);
    startLlmWaitTracker(waitLabel || `${pLabel} 思考中`, isDryTest);
    const systemPrompt = buildMisakiLlmSystemPrompt();
    const modePrefix = inputMode === 'voice_jp'
      ? '[用戶日文語音] '
      : '[用戶訊息] ';

    let streamVisualStarted = false;
    let streamHasRenderedContent = false;
    const prepareStreamCanvas = () => {
      if (isDryTest || streamVisualStarted) return;
      streamVisualStarted = true;
      lastStreamJpPreview = '';
      lastStreamKanaAt = 0;
      lastStreamEmotion = '';
      clearInterval(typingTimer);
      typingTimer = null;
      isTyping = false;
      if (chatLineText) chatLineText.textContent = '美咲諗緊點答你… ▍';
      if (jpAlignedContainer) jpAlignedContainer.innerHTML = '';
      if (jpMeaning) jpMeaning.textContent = '';
      if (followupLineText) followupLineText.textContent = '';
    };
    if (!isDryTest) {
      prepareStreamCanvas();
    }

    try {
      let rawText = '';

      if (llmProvider === 'gemini') {
        const key = geminiApiKey.trim();
        const model = (geminiModel || 'gemini-4-neon').trim();
        // 縮減為最近 2 輪（4 條訊息），加快首字回應
        const recentTurns = isDryTest ? [] : llmChatHistory.slice(-4).map(m => ({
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
            contents: [...recentTurns, { role: 'user', parts: [{ text: modePrefix + userMessage }] }],
            generationConfig: { temperature: 0.7 }
          })
        });
        if (!res.ok) {
          throw new Error(await extractApiErrorDetail(res));
        }

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let sseBuf = '';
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
                const delta = (chunkJson && chunkJson.candidates && chunkJson.candidates[0] &&
                  chunkJson.candidates[0].content && chunkJson.candidates[0].content.parts &&
                  chunkJson.candidates[0].content.parts[0] && chunkJson.candidates[0].content.parts[0].text) || '';
                if (delta) {
                  rawText += delta;
                  if (!isDryTest) {
                    prepareStreamCanvas();
                    streamHasRenderedContent = true;
                    renderStreamingPreview(rawText);
                  }
                }
              } catch (e) {}
            }
          }
        } else {
          const json = await res.json();
          rawText = (json && json.candidates && json.candidates[0] && json.candidates[0].content &&
            json.candidates[0].content.parts && json.candidates[0].content.parts[0] &&
            json.candidates[0].content.parts[0].text) || '';
        }
      } else {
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
        const model = isNvidia
          ? (nvidiaModel || 'z-ai/glm-5.3-flash').trim()
          : isCfWorkersAi
            ? (cfModel || '@cf/meta/llama-3.3-70b-instruct-fp8-fast').trim()
            : isDeepSeek
              ? (deepseekModel || 'deepseek-flash').trim()
              : (openrouterModel || 'google/gemma-4-26b-a4b-it:free').trim();

        const headers = {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json'
        };
        if (!isNvidia && !isDeepSeek && !isCfWorkersAi) {
          headers['HTTP-Referer'] = window.location.origin || 'https://flame-stone-kurashi.github.io';
          headers['X-Title'] = 'Misaki Japanese App';
        }

        // 縮減為最近 2 輪（4 條訊息），降低免費節點首字延遲
        const recentMessages = isDryTest ? [] : llmChatHistory.slice(-4).map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.text
        }));

        const extraParams = isNvidia
          ? {
              max_tokens: 800,
              chat_template_kwargs: { enable_thinking: false }
            }
          : (isDeepSeek || isCfWorkersAi)
            ? { max_tokens: 650 }
            : {
                max_tokens: 600,
                reasoning: { effort: 'none' }
              };

        const res = await fetch(endpoint, {
          method: 'POST',
          headers,
          signal: controller.signal,
          body: JSON.stringify({
            model,
            temperature: 0.7,
            stream: true,
            ...extraParams,
            messages: [
              { role: 'system', content: systemPrompt },
              ...recentMessages,
              { role: 'user', content: modePrefix + userMessage }
            ]
          })
        });
        if (!res.ok) {
          throw new Error(await extractApiErrorDetail(res));
        }

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let sseBuf = '';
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
                const choice = chunkJson && chunkJson.choices && chunkJson.choices[0];
                const delta = (choice && choice.delta && choice.delta.content) ||
                  (choice && choice.message && choice.message.content) || '';
                if (delta) {
                  rawText += delta;
                  if (!isDryTest) {
                    prepareStreamCanvas();
                    streamHasRenderedContent = true;
                    renderStreamingPreview(rawText);
                  }
                }
              } catch (e) {}
            }
          }
        } else {
          const json = await res.json();
          rawText = (json && json.choices && json.choices[0] && json.choices[0].message &&
            json.choices[0].message.content) || '';
        }
      }

      let parsed = rawText ? parseMisakiRawOutput(rawText) : { cleaned: '', normalized: null };

      // 若初次串流回傳空白或格式未完整（常見於部分推理模型超時），自動以非串流快速重試一次
      if ((!rawText || !parsed.normalized) && llmProvider !== 'gemini') {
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
        const retryEndpoint = isNvidia
          ? nvidiaTargetUrl
          : isCfWorkersAi
            ? cfTargetUrl
            : isDeepSeek
              ? 'https://api.deepseek.com/chat/completions'
              : 'https://openrouter.ai/api/v1/chat/completions';
        const retryKey = isNvidia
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
        const retryModel = (isNvidia && primaryModel === 'z-ai/glm-5.3-flash')
          ? 'stepfun/step-3.5-flash'
          : primaryModel;
        const retryHeaders = {
          'Authorization': `Bearer ${retryKey}`,
          'Content-Type': 'application/json'
        };
        if (!isNvidia && !isDeepSeek && !isCfWorkersAi) {
          retryHeaders['HTTP-Referer'] = window.location.origin || 'https://flame-stone-kurashi.github.io';
          retryHeaders['X-Title'] = 'Misaki Japanese App';
        }
        const retryRes = await fetch(retryEndpoint, {
          method: 'POST',
          headers: retryHeaders,
          signal: controller.signal,
          body: JSON.stringify({
            model: retryModel,
            temperature: 0.65,
            stream: false,
            max_tokens: 700,
            ...(isNvidia ? { chat_template_kwargs: { enable_thinking: false } } : {}),
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: modePrefix + userMessage }
            ]
          })
        });
        if (retryRes.ok) {
          const retryJson = await retryRes.json();
          const retryRaw = (retryJson && retryJson.choices && retryJson.choices[0] &&
            retryJson.choices[0].message && retryJson.choices[0].message.content) || '';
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
          text: `${normalized.cantonese_chat} / ${normalized.japanese_demo}`
        });
      }
      normalized._fromStream = streamHasRenderedContent;
      return normalized;
    } finally {
      if (autoTimeoutId) {
        clearTimeout(autoTimeoutId);
      }
      if (activeLlmAbortCtrl === controller) {
        activeLlmAbortCtrl = null;
      }
      stopLlmWaitTracker();
    }
  }

  async function submitFreeUserText(rawText, fallbackTurn = null) {
    const text = (rawText || '').trim();
    if (!text) return;

    if (useLlmChat && hasValidLlmCredentials(llmProvider)) {
      const pLabel = getLlmProviderLabel(llmProvider);
      try {
        const aiTurn = await requestLlmMisakiTurn(text, 'text', false, `${pLabel} 思考中`);
        if (aiTurn) {
          presentVnTurn(aiTurn, true, Boolean(aiTurn._fromStream));
          return;
        }
      } catch (err) {
        setSpeakingUI('idle', '待機中');
        // 若係用戶手動按「停止」，直接中止並還原目前對白
        if (err && err.name === 'AbortError' && (!err.message || err.message !== 'LLM_TIMEOUT')) {
          if (currentTurnData) {
            presentVnTurn(currentTurnData, false);
          }
          return;
        }
        // API 失敗、回傳空白或逾時：靜默改用設計對白，唔彈出紅色錯誤干擾體驗
      }
    }
    if (fallbackTurn) {
      presentVnTurn(fallbackTurn, true);
      return;
    }
    handlePlayerAction(text);
  }

  // 啟動開局／Reload 同步：依目前儲存嘅場景（activeBgIndex）載入對應對白，不自動播聲
  const activeLocInit = getLocationByScene(activeBgIndex);
  const initialTurn = (activeLocInit && activeLocInit.openingTurn) || openingTurn;
  if (initialTurn) {
    presentVnTurn(initialTurn, false);
  }
})();
