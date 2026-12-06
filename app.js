// app.js — 完整離線視覺小說互動、轉場停頓 2 秒再開聲、多引擎 AI 語音與本機統計

let activeLocationId = Number(localStorage.getItem('vn_active_location_id') || '1');
let autoReadEnabled = localStorage.getItem('vn_auto_read') !== 'false';
let aiVoiceEnabled = localStorage.getItem('vn_ai_voice') === 'true';
let voiceEngine = localStorage.getItem('vn_voice_engine') || 'fish';
let pitchLevel = localStorage.getItem('vn_pitch_level') || '1.16';
let customBgMap = JSON.parse(localStorage.getItem('vn_custom_bg_map') || '{}');
let customSpriteMap = JSON.parse(localStorage.getItem('vn_custom_sprite_map') || '{}');
let engineConfigs = JSON.parse(localStorage.getItem('vn_engine_configs') || '{"fish":{"key":"","model":""},"minimax":{"key":"","model":""},"azure":{"key":"","model":""}}');
let usageStats = JSON.parse(localStorage.getItem('vn_usage_stats') || '{"fish":0,"minimax":0,"azure":0,"system":0}');

let currentEmotion = 'expectant';
let currentTurnData = null;
let backlogHistory = [];
let typingTimer = null;
let sceneDelayTimer = null;
let isTyping = false;
let activeAudioEl = null;
let audioTimeoutId = null;

const stageBg = document.getElementById('stageBg');
const spriteLayer = document.getElementById('spriteLayer');
const statusPill = document.getElementById('statusPill');
const locBadge = document.getElementById('locBadge');
const emotionTag = document.getElementById('emotionTag');
const chatLineText = document.getElementById('chatLineText');
const followupLineText = document.getElementById('followupLineText');
const jpAlignedContainer = document.getElementById('jpAlignedContainer');
const jpMeaning = document.getElementById('jpMeaning');
const choicesContainer = document.getElementById('choicesContainer');
const autoReadBtn = document.getElementById('autoReadBtn');
const aiVoiceBtn = document.getElementById('aiVoiceBtn');
const engineBadge = document.getElementById('engineBadge');
const chatInput = document.getElementById('chatInput');

const EMOTION_META = {
  expectant: { label: '✨ 期待', brow: 'M68,66 Q80,60 92,66 M108,66 Q120,60 132,66', eye: 'sparkle', mouth: 'M86,110 Q100,124 114,110 Z' },
  happy:     { label: '😊 開心', brow: 'M68,68 Q80,63 92,68 M108,68 Q120,63 132,68', eye: 'smile',   mouth: 'M85,110 Q100,123 115,110 Z' },
  angry:     { label: '😠 唔開心', brow: 'M68,62 L92,72 M132,62 L108,72', eye: 'serious', mouth: 'M88,116 Q100,108 112,116' },
  surprised: { label: '😲 驚訝', brow: 'M68,60 Q80,52 92,60 M108,60 Q120,52 132,60', eye: 'wide',    mouth: 'M94,112 A6,8 0 1,0 106,112 A6,8 0 1,0 94,112' },
  neutral:   { label: '🙂 自然', brow: 'M68,68 Q80,65 92,68 M108,68 Q120,65 132,68', eye: 'normal',  mouth: 'M88,112 Q100,118 112,112' }
};

function buildAnimeMisakiSvg(emotionKey) {
  const m = EMOTION_META[emotionKey] || EMOTION_META.happy;
  let eyesSvg = '';
  if (m.eye === 'smile') {
    eyesSvg = `
      <path d="M70,84 Q80,74 90,84" fill="none" stroke="#3b231c" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M110,84 Q120,74 130,84" fill="none" stroke="#3b231c" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (m.eye === 'wide') {
    eyesSvg = `
      <ellipse cx="80" cy="82" rx="7.5" ry="9" fill="#3b231c"/>
      <circle cx="77.5" cy="79" r="2.6" fill="#fff"/>
      <ellipse cx="120" cy="82" rx="7.5" ry="9" fill="#3b231c"/>
      <circle cx="117.5" cy="79" r="2.6" fill="#fff"/>`;
  } else {
    eyesSvg = `
      <ellipse cx="80" cy="82" rx="7" ry="8" fill="#3b231c"/>
      <circle cx="77.5" cy="79" r="2.5" fill="#fff"/>
      <circle cx="82" cy="84.5" r="1.3" fill="#fff"/>
      <ellipse cx="120" cy="82" rx="7" ry="8" fill="#3b231c"/>
      <circle cx="117.5" cy="79" r="2.5" fill="#fff"/>
      <circle cx="122" cy="84.5" r="1.3" fill="#fff"/>`;
  }

  return `
  <svg viewBox="0 0 200 220" width="185" height="205" xmlns="http://www.w3.org/2000/svg">
    <path d="M46,85 Q42,155 58,182 L142,182 Q158,155 154,85 Q150,24 100,24 Q50,24 46,85 Z" fill="#3d251e"/>
    <rect x="89" y="126" width="22" height="24" rx="8" fill="#ffe0cc"/>
    <path d="M44,220 Q48,154 78,148 L122,148 Q152,154 156,220 Z" fill="#f8fafc"/>
    <path d="M56,162 Q100,174 144,162" fill="none" stroke="#cbd5e1" stroke-width="3"/>
    <line x1="74" y1="149" x2="74" y2="165" stroke="#1e293b" stroke-width="3"/>
    <line x1="126" y1="149" x2="126" y2="165" stroke="#1e293b" stroke-width="3"/>
    <path d="M62,74 Q62,130 100,134 Q138,130 138,74 Q138,38 100,38 Q62,38 62,74 Z" fill="#ffe6d5"/>
    <ellipse cx="68" cy="96" rx="7" ry="4" fill="#fda4af" opacity="0.55"/>
    <ellipse cx="132" cy="96" rx="7" ry="4" fill="#fda4af" opacity="0.55"/>
    <path d="${m.brow}" fill="none" stroke="#3d251e" stroke-width="2.4" stroke-linecap="round"/>
    ${eyesSvg}
    <path d="${m.mouth}" fill="${m.mouth.includes('Z') ? '#fb7185' : 'none'}" stroke="#be123c" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M56,76 Q66,46 84,68 Q96,42 106,68 Q122,44 144,76 Q142,32 100,30 Q58,32 56,76 Z" fill="#4a2e25"/>
    <rect x="124" y="54" width="12" height="3.2" rx="1.6" fill="#f472b6" transform="rotate(14 124 54)"/>
  </svg>`;
}

function renderSprite(emotionKey) {
  currentEmotion = emotionKey || 'happy';
  const meta = EMOTION_META[currentEmotion] || EMOTION_META.happy;
  emotionTag.textContent = meta.label;

  const customUrl = customSpriteMap[currentEmotion] || customSpriteMap.happy;
  if (customUrl) {
    spriteLayer.innerHTML = `<img src="${customUrl}" alt="Misaki" />`;
  } else {
    spriteLayer.innerHTML = `<div class="sprite-fallback">${buildAnimeMisakiSvg(currentEmotion)}</div>`;
  }
}

function getLocationObj(id) {
  return LOCATIONS_12.find(item => item.id === Number(id)) || LOCATIONS_12[0];
}

function setSpeakingUI(state, text) {
  if (state === 'speaking') {
    statusPill.textContent = `🔊 ${text || '朗讀中...'}`;
    statusPill.classList.add('active');
  } else {
    statusPill.textContent = `● ${text || '準備就緒'}`;
    statusPill.classList.remove('active');
  }
}

function stopAllAudio() {
  if (audioTimeoutId) {
    clearTimeout(audioTimeoutId);
    audioTimeoutId = null;
  }
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl = null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  setSpeakingUI('idle', '準備就緒');
}

function saveStats(key) {
  usageStats[key] = (usageStats[key] || 0) + 1;
  localStorage.setItem('vn_usage_stats', JSON.stringify(usageStats));
}

function speakSystemJapanese(text, rate = 0.85) {
  stopAllAudio();
  if (!text) return;
  saveStats('system');
  if (!window.speechSynthesis) {
    setSpeakingUI('idle', '不支援系統語音');
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ja-JP';
  utter.rate = rate;
  utter.pitch = Number(pitchLevel) || 1.16;
  utter.onstart = () => setSpeakingUI('speaking', '讀日文中...');
  utter.onend = () => setSpeakingUI('idle', '準備就緒');
  utter.onerror = () => setSpeakingUI('idle', '準備就緒');

  audioTimeoutId = setTimeout(() => {
    setSpeakingUI('idle', '準備就緒');
  }, 4000);

  window.speechSynthesis.speak(utter);
}

async function speakWithAiEngine(text, rate = 0.85) {
  stopAllAudio();
  if (!text) return;
  const cfg = engineConfigs[voiceEngine] || { key: '', model: '' };
  if (!cfg.key) {
    setSpeakingUI('idle', '未設定 AI Key');
    return;
  }
  setSpeakingUI('speaking', `${voiceEngine.toUpperCase()} 合成中...`);

  const controller = new AbortController();
  audioTimeoutId = setTimeout(() => {
    controller.abort();
    setSpeakingUI('idle', 'AI 逾時（未轉系統音）');
  }, 4000);

  try {
    if (voiceEngine === 'fish') {
      const resp = await fetch('https://api.fish.audio/v1/tts', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text,
          reference_id: cfg.model || undefined,
          format: 'mp3',
          prosody: { speed: rate }
        }),
        signal: controller.signal
      });
      if (!resp.ok) throw new Error('Fish error');
      const blob = await resp.blob();
      clearTimeout(audioTimeoutId);
      saveStats('fish');
      const url = URL.createObjectURL(blob);
      activeAudioEl = new Audio(url);
      activeAudioEl.onended = () => { URL.revokeObjectURL(url); setSpeakingUI('idle', '準備就緒'); };
      await activeAudioEl.play();
    } else if (voiceEngine === 'minimax') {
      const resp = await fetch('https://api.minimax.chat/v1/t2a_v2', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'speech-01-turbo',
          text,
          stream: false,
          voice_setting: { voice_id: cfg.model || 'female-shaonv', speed: rate, pitch: 0 }
        }),
        signal: controller.signal
      });
      if (!resp.ok) throw new Error('MiniMax error');
      const json = await resp.json();
      clearTimeout(audioTimeoutId);
      saveStats('minimax');
      const hexAudio = json?.data?.audio;
      if (hexAudio) {
        const bytes = new Uint8Array(hexAudio.match(/.{1,2}/g).map(b => parseInt(b, 16)));
        const blob = new Blob([bytes], { type: 'audio/mp3' });
        const url = URL.createObjectURL(blob);
        activeAudioEl = new Audio(url);
        activeAudioEl.onended = () => { URL.revokeObjectURL(url); setSpeakingUI('idle', '準備就緒'); };
        await activeAudioEl.play();
      } else {
        setSpeakingUI('idle', '準備就緒');
      }
    } else {
      clearTimeout(audioTimeoutId);
      saveStats('azure');
      setSpeakingUI('idle', 'Azure 設定已記錄');
    }
  } catch (_) {
    clearTimeout(audioTimeoutId);
    setSpeakingUI('idle', 'AI 語音未能播放');
  }
}

function playFullTurn(data, rate = 0.85) {
  if (!data || !data.japanese_demo) return;
  if (aiVoiceEnabled) {
    speakWithAiEngine(data.japanese_demo, rate);
  } else {
    speakSystemJapanese(data.japanese_demo, rate);
  }
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function formatInteractiveText(str) {
  if (!str) return '';
  let out = str;
  Object.keys(VOCAB_DICT).forEach(term => {
    const safeTerm = escapeRegExp(term);
    out = out.replace(
      new RegExp(safeTerm, 'g'),
      `<span class="vocab-underline" data-vocab="${term}">${term}</span>`
    );
  });
  return out;
}

function appendAlignedUnits(container, units = [], fallbackDemo = '', fallbackRomaji = '') {
  container.innerHTML = '';
  if (Array.isArray(units) && units.length > 0) {
    units.forEach(([jp, ro]) => {
      const div = document.createElement('div');
      div.className = 'aligned-unit';
      div.innerHTML = `<span class="unit-jp">${jp}</span><span class="unit-ro">${ro || ''}</span>`;
      container.appendChild(div);
    });
    return;
  }
  const div = document.createElement('div');
  div.className = 'aligned-unit';
  div.innerHTML = `<span class="unit-jp">${fallbackDemo}</span><span class="unit-ro">${fallbackRomaji}</span>`;
  container.appendChild(div);
}

function presentVnTurn(data, shouldAutoPlay = true, isSceneTransition = false) {
  if (sceneDelayTimer) {
    clearTimeout(sceneDelayTimer);
    sceneDelayTimer = null;
  }
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  isTyping = false;

  currentTurnData = data;
  backlogHistory.push(data);
  renderSprite(data.emotion || 'happy');

  appendAlignedUnits(jpAlignedContainer, data.kana_units, data.japanese_demo, data.romaji);
  jpMeaning.textContent = data.cantonese_meaning;

  choicesContainer.innerHTML = '';
  const opts = data.choices || [
    { label: '🗺️ 揀另一個地方一齊去（12 個地點）', openLocModal: true },
    { label: '😠 講笑話整蠱美咲', prompt: '整蠱你' }
  ];
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.innerHTML = `<span>▶ ${opt.label}</span><span class="choice-tag">${opt.switchLoc ? '前往' : '選擇'}</span>`;
    btn.addEventListener('click', () => {
      if (opt.openLocModal) {
        renderLocationModalGrid();
        document.getElementById('locationModal').classList.add('open');
      } else if (opt.switchLoc) {
        goToLocation(opt.switchLoc, true);
      } else {
        handlePlayerAction(opt.prompt);
      }
    });
    choicesContainer.appendChild(btn);
  });

  chatLineText.textContent = '';
  followupLineText.textContent = '';

  const runDialogueAndSpeech = () => {
    isTyping = true;
    const fullChat = data.cantonese_chat;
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
    }, 26);

    if (shouldAutoPlay && autoReadEnabled) {
      playFullTurn(data);
    }
  };

  if (isSceneTransition) {
    stopAllAudio();
    setSpeakingUI('idle', '轉場停頓 (2s)...');
    sceneDelayTimer = setTimeout(() => {
      sceneDelayTimer = null;
      runDialogueAndSpeech();
    }, 2000);
  } else {
    runDialogueAndSpeech();
  }
}

function handlePlayerAction(rawText) {
  const text = (rawText || '').trim();
  if (!text) return;

  const matched = vnEpisodes.find(ep => ep.keys.some(k => text.includes(k)));
  if (matched) {
    presentVnTurn(matched.data, true, false);
    return;
  }

  const loc = getLocationObj(activeLocationId);
  const baseFree = freeChatPool[0];
  presentVnTurn({
    ...baseFree,
    cantonese_chat: `喺「${loc.name}」同你傾「${text}」好開心呀！日常想表達好有同感，可以咁講：`
  }, true, false);
}

function renderLayers() {
  const loc = getLocationObj(activeLocationId);
  locBadge.textContent = `📍 ${loc.name}`;
  if (customBgMap[loc.id]) {
    stageBg.style.backgroundImage = `url(${customBgMap[loc.id]})`;
  } else {
    stageBg.style.backgroundImage = `linear-gradient(135deg, ${loc.colors[0]}, ${loc.colors[1]})`;
  }
}

function goToLocation(locId, triggerIntro = true) {
  const locObj = getLocationObj(locId);
  const changed = locObj.id !== activeLocationId;
  activeLocationId = locObj.id;
  localStorage.setItem('vn_active_location_id', String(activeLocationId));
  renderLayers();
  if (triggerIntro && locObj.introTurn) {
    presentVnTurn(locObj.introTurn, true, changed);
  }
}

function syncTopButtons() {
  autoReadBtn.textContent = autoReadEnabled ? '🔊 自動讀' : '🔇 自動讀關';
  autoReadBtn.classList.toggle('active', autoReadEnabled);

  aiVoiceBtn.textContent = aiVoiceEnabled ? '🤖 AI聲：開' : '🤖 AI聲：關';
  aiVoiceBtn.classList.toggle('active', aiVoiceEnabled);

  engineBadge.textContent = aiVoiceEnabled ? `📊 ${voiceEngine.toUpperCase()}` : '📊 系統語音';
}

function renderLocationModalGrid() {
  const grid = document.getElementById('locationModalGrid');
  grid.innerHTML = '';
  LOCATIONS_12.forEach(loc => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `loc-tile ${loc.id === activeLocationId ? 'current' : ''}`;
    btn.innerHTML = `<div><strong>${loc.icon} ${loc.name}</strong></div><div style="font-size:11px;color:#cbd5e1;margin-top:3px;">${loc.category}</div>`;
    btn.addEventListener('click', () => {
      document.getElementById('locationModal').classList.remove('open');
      goToLocation(loc.id, true);
    });
    grid.appendChild(btn);
  });
}

function openVocabModal(term) {
  const item = VOCAB_DICT[term];
  if (!item) return;
  document.getElementById('vocabModalTitle').textContent = `詞彙解釋：${term}`;
  appendAlignedUnits(document.getElementById('vocabAlignedGrid'), item.units, item.speakText, '');
  document.getElementById('vocabDescText').textContent = item.desc;
  document.getElementById('vocabSpeakBtn').onclick = () => {
    if (aiVoiceEnabled) {
      speakWithAiEngine(item.speakText, 0.85);
    } else {
      speakSystemJapanese(item.speakText, 0.85);
    }
  };
  document.getElementById('vocabModal').classList.add('open');
}

function openBacklogModal() {
  const list = document.getElementById('backlogList');
  list.innerHTML = '';
  backlogHistory.slice().reverse().forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'backlog-item';
    div.innerHTML = `<div><strong>${item.japanese_demo}</strong></div><div style="color:#cbd5e1;margin:4px 0;">${item.cantonese_meaning}</div>`;
    const reBtn = document.createElement('button');
    reBtn.type = 'button';
    reBtn.className = 'pill-btn';
    reBtn.textContent = `🔁 重聽 (#${backlogHistory.length - idx})`;
    reBtn.addEventListener('click', () => playFullTurn(item, 0.85));
    div.appendChild(reBtn);
    list.appendChild(div);
  });
  document.getElementById('backlogModal').classList.add('open');
}

function openSettingsModal() {
  const engineSelect = document.getElementById('voiceEngineSelect');
  const keyInput = document.getElementById('apiKeyInput');
  const modelInput = document.getElementById('voiceModelInput');
  const pitchSelect = document.getElementById('pitchLevelSelect');
  const statsBox = document.getElementById('usageStatsBox');

  engineSelect.value = voiceEngine;
  pitchSelect.value = pitchLevel;

  const loadEngineFields = () => {
    const cur = engineConfigs[engineSelect.value] || { key: '', model: '' };
    keyInput.value = cur.key || '';
    modelInput.value = cur.model || '';
  };
  loadEngineFields();

  engineSelect.onchange = () => {
    voiceEngine = engineSelect.value;
    localStorage.setItem('vn_voice_engine', voiceEngine);
    loadEngineFields();
    syncTopButtons();
  };

  keyInput.oninput = () => {
    engineConfigs[engineSelect.value] = {
      ...(engineConfigs[engineSelect.value] || {}),
      key: keyInput.value.trim()
    };
    localStorage.setItem('vn_engine_configs', JSON.stringify(engineConfigs));
  };

  modelInput.oninput = () => {
    engineConfigs[engineSelect.value] = {
      ...(engineConfigs[engineSelect.value] || {}),
      model: modelInput.value.trim()
    };
    localStorage.setItem('vn_engine_configs', JSON.stringify(engineConfigs));
  };

  pitchSelect.onchange = () => {
    pitchLevel = pitchSelect.value;
    localStorage.setItem('vn_pitch_level', pitchLevel);
  };

  statsBox.textContent = `本機累計次數（非官網實時同步）— 系統語音：${usageStats.system || 0} 次｜Fish Audio：${usageStats.fish || 0} 次｜MiniMax：${usageStats.minimax || 0} 次｜Azure：${usageStats.azure || 0} 次`;
  document.getElementById('settingsModal').classList.add('open');
}

autoReadBtn.addEventListener('click', () => {
  autoReadEnabled = !autoReadEnabled;
  localStorage.setItem('vn_auto_read', String(autoReadEnabled));
  syncTopButtons();
});

aiVoiceBtn.addEventListener('click', () => {
  aiVoiceEnabled = !aiVoiceEnabled;
  localStorage.setItem('vn_ai_voice', String(aiVoiceEnabled));
  syncTopButtons();
});

locBadge.addEventListener('click', () => {
  renderLocationModalGrid();
  document.getElementById('locationModal').classList.add('open');
});

document.getElementById('closeLocModal').addEventListener('click', () => {
  document.getElementById('locationModal').classList.remove('open');
});

document.getElementById('closeVocabModal').addEventListener('click', () => {
  document.getElementById('vocabModal').classList.remove('open');
});

document.getElementById('backlogBtn').addEventListener('click', openBacklogModal);
document.getElementById('closeBacklogModal').addEventListener('click', () => {
  document.getElementById('backlogModal').classList.remove('open');
});

document.getElementById('settingsBtn').addEventListener('click', openSettingsModal);
document.getElementById('closeSettingsModal').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.remove('open');
});

document.getElementById('bgUploadInput').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    customBgMap[activeLocationId] = reader.result;
    localStorage.setItem('vn_custom_bg_map', JSON.stringify(customBgMap));
    renderLayers();
  };
  reader.readAsDataURL(file);
});

document.getElementById('spriteUploadInput').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const emo = document.getElementById('spriteEmotionSelect').value || 'happy';
  const reader = new FileReader();
  reader.onload = () => {
    customSpriteMap[emo] = reader.result;
    localStorage.setItem('vn_custom_sprite_map', JSON.stringify(customSpriteMap));
    renderSprite(currentEmotion);
  };
  reader.readAsDataURL(file);
});

document.getElementById('replayJpBtn').addEventListener('click', () => {
  if (currentTurnData) playFullTurn(currentTurnData, 0.85);
});

document.getElementById('slowJpBtn').addEventListener('click', () => {
  if (currentTurnData) playFullTurn(currentTurnData, 0.65);
});

document.getElementById('bilingualBtn').addEventListener('click', () => {
  if (!aiVoiceEnabled) {
    setSpeakingUI('idle', '雙語重聽需開啟 AI 聲');
    return;
  }
  if (currentTurnData) {
    speakWithAiEngine(`${currentTurnData.japanese_demo} ${currentTurnData.cantonese_meaning}`, 0.85);
  }
});

document.getElementById('micBtn').addEventListener('click', () => {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    setSpeakingUI('idle', '瀏覽器未支援語音輸入');
    return;
  }
  const rec = new SpeechRec();
  rec.lang = 'ja-JP';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  setSpeakingUI('speaking', '聆聽日文中...');
  rec.onresult = (ev) => {
    const transcript = ev.results?.[0]?.[0]?.transcript || '';
    setSpeakingUI('idle', '準備就緒');
    if (transcript) handlePlayerAction(transcript);
  };
  rec.onerror = () => setSpeakingUI('idle', '未辨識到語音');
  rec.onend = () => {
    if (statusPill.textContent.includes('聆聽日文中')) {
      setSpeakingUI('idle', '準備就緒');
    }
  };
  rec.start();
});

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = chatInput.value.trim();
  if (!val) return;
  chatInput.value = '';
  handlePlayerAction(val);
});

document.addEventListener('click', (e) => {
  const target = e.target.closest('.vocab-underline');
  if (target) {
    openVocabModal(target.dataset.vocab);
  }
});

// 初始化啟動
syncTopButtons();
renderLayers();
const initLoc = getLocationObj(activeLocationId);
if (initLoc && initLoc.introTurn) {
  presentVnTurn(initLoc.introTurn, false, false);
}
