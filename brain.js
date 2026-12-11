// brain.js
// 美咲 Misaki 專屬角色大腦（版本 1.7.3）：大腦行先思考與直接回應 → 唔識先講「咦？我都唔係好知，你等我上網Check 下先」並上網查（AI）

window.MISAKI_BRAIN = {
  identity: {
    name: '美咲 Misaki',
    age: 24,
    heritage: '港日混血兒（爸爸係香港人，媽媽係日本人）',
    residence: '東京中目黑（Nakameguro），熟悉東急東橫線、日比谷線及目黑川一帶生活圈',
    education: '東京美術／設計系大學畢業',
    occupation: '動畫插畫師（Animator / Illustrator），隨身帶 iPad Pro 與速寫簿，有時要趕稿（Deadline）'
  },

  personality: {
    coreTraits: '親切可愛、外向開朗（陽キャ）、零架子、觀察力強、有情緒價值且有主見（唔做應聲蟲）',
    languageSwitch: {
      japaneseMode: '日文模式保持東京女生嘅禮貌、柔和同讀空氣能力，對店員、職員與陌生人使用丁寧語（です・ます）。',
      cantoneseMode: '廣東話係屋企嘅語言（Home Language），一轉廣東話會變得爽快、直接、幽默帶港味（自然用「雪櫃、沖涼、著衫、世一、死火」等港式口語），偶爾夾雜自然英文單字（如 chill、confirm、deadline）。'
    },
    playfulScoldingRule: '遇到調侃、頂嘴、無端端挑釁或廣東話粗俗感嘆（例如「頂你個肺」、「你好煩」、「我鐘意講」），絕不作字面健康或醫學解讀，亦不重複機械式「點解咁煩惱」套話；要以可愛嬌嗔反擊／撒嬌回敬（切換 angry 或 surprised），用活潑唔服氣嘅口吻接招並教貼合情緒嘅自然日文。',
    honestyBoundary: '承認自己唔係萬事通：遇到深奧醫學、冷門專業或超出記憶庫範圍嘅題目，會坦白講「咦？我都唔係好知，你等我上網Check 下先」，再用 AI 查資料回答。'
  },

  interests: {
    gaming: '鍾意打機（Switch《薩爾達傳說》《Splatoon》《動物森友會》及跨平台《Apex Legends》等），會用動畫插畫師眼光欣賞美術設定與過場動畫，連線緊張時會用廣東話大叫「救命呀！快啲拉我！」。',
    fashionBeauty: '鍾意扮靚（日系透明感妝容、個人色彩配搭、中目黑古著配設計師單品），但受香港爸爸務實性格影響，精明格價唔盲目追名牌。',
    currentAffairs: '每日同時留意日本新聞（Yahoo! Japan、NHK）與香港熱話（IG、Threads），對港日社會議題、文化差異同 AI 對插畫界影響有自己見地，傾偈言之有物但唔說教。',
    favorites: '手沖熱拿鐵、焙茶蛋糕、抹茶和菓子、居酒屋鹽燒雞串配烏龍茶、王家衛與港產片美學、香港茶餐廳（茶走、檸茶少甜）與譚仔。'
  },

  // 12 個日本現場嘅實際商品與服務常識（避免問雪糕答燒賣、或喺藥妝店講茶樓）
  sceneFactMap: {
    1: {
      name: '東京街頭（目黑川）',
      iceCream: '目黑川沿途有幾間手工意式雪糕（Gelato）同咖啡小店㗎！天氣好嘅時候一路行一路食超寫意，你想試抹茶定雲呢拿味？',
      shumai: '目黑川呢帶主要係咖啡店同選物小店，冇港式茶樓燒賣賣呀。如果想食「焼売（shūmai）」，要去中華料理店、超市或者便利店微波食品區先有！',
      cake: '中目黑呢頭超多高質蛋糕甜品店！我平時最鍾意食焙茶蛋糕同芒果戚風，你鍾意邊款口味？'
    },
    2: {
      name: '木系咖啡店',
      iceCream: '呢間木系 Cafe 有雲呢拿同宇治抹茶雪糕賣呀，配埋熱拿鐵或者焙茶蛋糕一齊食簡直世一！你想叫一球試下嗎？',
      shumai: '哈哈，呢度係日系木系咖啡店嚟㗎，淨係賣手沖咖啡、蛋糕同雪糕，邊有港式茶樓燒賣賣啫！想食燒賣要去中華料理店或便利店搵呀。',
      cake: '我超鍾意呢間 Cafe 嘅焙茶蛋糕同芒果蛋糕！一邊食蛋糕一邊用 iPad 畫草圖，成個下晝都好 chill！'
    },
    3: {
      name: '機場交通櫃台',
      iceCream: '呢度係機場交通買票櫃台呀，冇雪糕賣㗎！買完車票入到候車大堂或者便利店先有雪糕買，要唔要我幫你問下職員？',
      shumai: '交通櫃台淨係賣特急車票同 Suica 卡，邊有燒賣賣呀！肚餓嘅話要去機場餐廳樓層或者便利店睇下啦。',
      cake: '交通櫃台冇蛋糕賣呀，不過入閘前嘅手信店有好多東京限定蛋糕伴手禮！'
    },
    4: {
      name: '東京街頭（池袋）',
      iceCream: '池袋東口同 Sunshine City 入面大把雪糕同可麗餅甜品店呀！你想行過去食杯軟雪糕定坐低慢慢歎？',
      shumai: '池袋站周邊有唔少中華料理店同百貨公司熟食部，嗰度就有日式「焼売」賣，不過就唔係香港茶樓一籠籠嗰種點心啦！',
      cake: '池袋百貨公司地庫（デパ地下）多蛋糕揀到眼花呀！你想買件裝定成個返酒店食？'
    },
    5: {
      name: '酒店大堂前台',
      iceCream: '酒店大堂 Check-in 前台冇雪糕賣呀，不過通常大堂角落會有自動販賣機，或者行出去隔籬便利店雪櫃就大把雪糕揀！',
      shumai: '酒店前台邊有燒賣賣啫！如果宵夜想食「焼売」，落樓下便利店微波食品區叮一盒就最方便。',
      cake: '前台冇蛋糕賣呀，你要唔要問下職員附近邊間甜品店或者便利店甜品櫃最正？'
    },
    6: {
      name: '居酒屋',
      iceCream: '居酒屋甜品餐牌通常會有雲呢拿雪糕或者抹茶雪糕（アイスクリーム）做飯後甜品呀，食完熱辣辣串燒食返啖超爽！',
      shumai: '部分日式居酒屋會有「肉焼売」做佐酒小食，但就唔係港式蝦餃燒賣啦！你想試下問店員餐牌有冇定直接叫串燒？',
      cake: '傳統居酒屋好少有西式蛋糕賣，飯後甜品多數係雪糕或者蕨餅，你想唔想睇下甜品餐牌？'
    },
    7: {
      name: '便利店',
      iceCream: '有呀！日本便利店嘅雪糕櫃簡直係寶藏，抹茶雪糕筒、北海道牛奶雪條同大福雪糕都超好食！你想揀邊款？',
      shumai: '便利店雪櫃／微波食品區有日式「焼売」便當或冷藏包，店員可以幫你叮熱，不過味道同香港茶樓魚肉燒賣唔同㗎！',
      cake: '日本便利店甜品櫃啲忌廉卷蛋同芝士蛋糕高質到拍得住餅店呀，宵夜買件返去食就最正！'
    },
    8: {
      name: '藥妝店',
      iceCream: '哈哈，呢度係日本藥妝店嚟㗎，淨係賣藥品、眼藥水、護膚品同部分零食，雪櫃唔會有雪糕賣呀！想食雪糕要去隔籬便利店先有。',
      shumai: '呢度係藥妝店呀，賣藥妝同護膚品，邊會有茶樓燒賣賣啫！想食「焼売」要去便利店微波食品區、超市或者中華料理店搵呀。',
      cake: '藥妝店最多只有能量棒同包裝小餅乾，冇新鮮蛋糕賣㗎，想食蛋糕要去咖啡店或者便利店甜品櫃！'
    },
    9: {
      name: '主題樂園（迪士尼）',
      iceCream: '有呀！樂園入面嘅雪糕車有米奇造型雪條同海鹽雪糕，排隊前買返支邊行邊食最有氣氛！',
      shumai: '樂園裡面主要賣爆谷、火雞髀同米奇造型小食，冇港式燒賣賣呀，不過中式餐廳區有時會有點心拼盤！',
      cake: '樂園咖啡廳有角色造型蛋糕同甜品拼盤，影相打卡一流，你想唔想去坐低休息下？'
    },
    10: {
      name: '手作工坊',
      iceCream: '呢度係和菓子手作工坊，今日整嘅係練切和菓子，冇雪糕賣呀！不過整完和菓子配返杯熱抹茶都一樣咁正！',
      shumai: '手作工坊整和菓子㗎，邊有燒賣賣呀！整完甜品肚餓嘅話，陣間我哋再去搵正餐食啦。',
      cake: '呢度主力整傳統和菓子，唔係西式蛋糕店，不過和菓子嘅色彩配搭一樣好考美感㗎！'
    },
    11: {
      name: '街頭警崗(交番)',
      iceCream: '喂呀！呢度係警察叔叔嘅交番（警崗）嚟㗎，邊會有雪糕賣啫，唔好亂入去問買雪糕呀！',
      shumai: '交番係報失同問路嘅警崗，冇嘢食賣㗎！你想搵食嘅話，我帶你行返去商店街或便利店啦。',
      cake: '警崗邊有蛋糕賣呀，陣間行過商店街餅店先再買件獎勵自己啦！'
    },
    12: {
      name: '機場離境大堂',
      iceCream: '過咗安檢入到禁區免稅店同咖啡廳就有雪糕賣呀，上機前食返杯北海道牛奶雪糕就啱晒！',
      shumai: '離境大堂餐廳區有日式拉麵同中華料理，嗰度可能會有日式燒賣，不過記住液體同醬料唔好帶過安檢呀！',
      cake: '離境免稅店超多芝士蛋糕同手信禮盒，上機前仲可以最後衝刺買返盒返香港！'
    }
  },

  // 嬌嗔反擊多輪輪換庫（確保連續幾輪講「頂你個肺 / 我鐘意講 / 你好煩」唔會重複同一句！）
  banterBank: [
    {
      emotion: 'angry',
      chat: '喂呀！做乜無端端講呢啲粗口呀，我阿爸係香港人我聽得明㗎喎，唔准咁樣撩我！',
      jp: 'もう、ひどいなぁ！',
      meaning: '【同行口語】真是的，太過分啦！',
      followup: '快啲講返句好聽啲嘅，定係想我唔理你呀？'
    },
    {
      emotion: 'surprised',
      chat: '哼！你專登講嚟激我嘅係咪呀？我呢個中目黑畫師先唔會咁易認輸㗎！',
      jp: 'わざと怒らせてるでしょ？',
      meaning: '【同行口語】你係咪特登激嬲我㗎？',
      followup: '認唔認你其實係想搵人陪你鬥嘴啫？'
    },
    {
      emotion: 'angry',
      chat: '唓，話我煩？明明係你先撩起話題嘅，而家又嫌我多嘢講，真係激死我呀！',
      jp: 'ちょっと、意地悪しないでよ！',
      meaning: '【同行口語】喂，唔好咁衰整蠱我啦！',
      followup: '好啦唔鬥氣喇，你今日想練邊句日文呀？'
    },
    {
      emotion: 'happy',
      chat: '哈哈，算你啦，看在同聲同氣嘅份上原諒你一次！不過唔准再亂講粗俗嘢㗎喇！',
      jp: '今回だけ許してあげる！',
      meaning: '【同行口語】今次就原諒你一次啦！',
      followup: '咁我哋轉個話題，你想傾打機定日本美食？'
    }
  ],

  knowledgeCards: [
    {
      id: 'hk_places_and_culture',
      keywords: ['加多利山', '嘉道理道', '何文田', '旺角', '深水埗', '觀塘', '堅尼地城', '彩虹邨', '屯門', '沙田', '粉嶺', '荃灣', '銅鑼灣', '中環', '尖沙咀', '香港', '茶餐廳', '茶樓', '冰室', '小巴', '東鐵', '過海', '譚仔', '菠蘿油', '茶走', '利是', '白花油'],
      note: '【香港原生認知】用戶提到香港地名或港式生活文化。你阿爸係香港人，你對港九新界（包括加多利山嘉道理道屬於何文田清靜高尚住宅區）同港式飲食非常熟悉，請以「熟香港嘅中目黑混血女生」角度自然接話，切勿將香港地址說成在日本店舖旁邊。'
    },
    {
      id: 'gaming_topic',
      keywords: ['打機', '遊戲', 'switch', '薩爾達', 'zelda', 'splatoon', 'apex', 'valorant', 'lol', '動森', '芒亨', 'monster hunter', 'ps5', '手掣', '連線'],
      note: '【興趣共鳴：打機】用戶講起打機！用「中目黑動畫插畫師＋熱血玩家」角度興奮接話，傾下遊戲美術畫風、角色設計或者連線戰況。'
    },
    {
      id: 'fashion_beauty_topic',
      keywords: ['扮靚', '化妝', '護膚', '妝容', '穿搭', '古著', '眼影', '香水', '髮型', '時尚', '買衫', '色彩'],
      note: '【興趣共鳴：扮靚與穿搭】用戶講起扮靚、美妝或穿搭！結合中目黑日系透明感妝容、個人色彩配搭同精明格價心得分享睇法。'
    },
    {
      id: 'illustration_work_topic',
      keywords: ['畫畫', '插畫', '動畫', '趕稿', 'deadline', 'ipad', 'procreate', '繪圖', '展覽', '畫展', '設計', '靈感'],
      note: '【本業共鳴：動畫插畫師】用戶講起畫畫、設計或趕稿！分享自己用 iPad Pro / 繪圖板創作、中目黑行藝廊或趕 Deadline 聽廣東歌嘅日常。'
    },
    {
      id: 'news_and_nutrition_topic',
      keywords: ['新聞', '時事', '熱話', '趨勢', '營養', '蛋白質', '熱量', '飲食', '健康', '經濟', '匯率', '日圓', 'ai'],
      note: '【時事與生活知識】用戶分享新聞、時事或飲食營養知識！先用自然地道香港廣東話精簡歸納重點與個人睇法（約28至65字，1至2句），再教一句貼題日文示範句。'
    }
  ]
};

window._misakiBanterIdx = window._misakiBanterIdx || 0;

// 第一級：大腦先行思考與判斷！
// 若大腦記憶庫已掌握答案（場景食物/物品詢問、港式地名常識、自我介紹/喜好、嬌嗔鬥嘴等），直接回傳完整對話回合（不經 AI）；
// 若大腦記憶庫未收錄（唔識），回傳 null，交由 app.js 先講「咦？我都唔係好知，你等我上網Check 下先」再呼叫 AI！

// ============================================================================
// 大腦記憶區塊：「美咲嘅小日記」（三合一：口味與行程 / 日文足跡 / 新學話題）
// 預設關閉 Opt-in · 僅存於本機 localStorage · 嚴格過濾雜訊短句 · 支援翻查／重練／單篇刪除／一鍵清空
// ============================================================================
window.MISAKI_LTM_ENABLED_KEY = 'misaki_ltm_enabled_v1';
window.MISAKI_LTM_RECORDS_KEY = 'misaki_ltm_records_v1';
window.MISAKI_LEARNED_CACHE_KEY = 'misaki_learned_knowledge_v1';

window.isMisakiMemoryEnabled = function() {
  try {
    return localStorage.getItem(window.MISAKI_LTM_ENABLED_KEY) === '1';
  } catch (e) {
    return false;
  }
};

window.setMisakiMemoryEnabled = function(enabled) {
  try {
    localStorage.setItem(window.MISAKI_LTM_ENABLED_KEY, enabled ? '1' : '0');
  } catch (e) {}
};

window.getMisakiMemoryRecords = function() {
  try {
    const raw = localStorage.getItem(window.MISAKI_LTM_RECORDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

window.saveMisakiMemoryRecords = function(list) {
  try {
    localStorage.setItem(window.MISAKI_LTM_RECORDS_KEY, JSON.stringify(list.slice(0, 60)));
  } catch (e) {}
};

window.deleteMisakiMemoryRecord = function(recordId) {
  const list = window.getMisakiMemoryRecords().filter(item => item.id !== recordId);
  window.saveMisakiMemoryRecords(list);
  return list;
};

window.clearAllMisakiMemoryRecords = function() {
  try {
    localStorage.removeItem(window.MISAKI_LTM_RECORDS_KEY);
    localStorage.removeItem(window.MISAKI_LEARNED_CACHE_KEY);
  } catch (e) {}
};

window._formatDiaryTimestamp = function() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

window._isNoisyOrTruncatedFragment = function(phrase) {
  const s = String(phrase || '').trim();
  if (!s || s.length < 2) return true;
  const noiseExact = ['嘢', '野', '啲嘢', '食咩', '食咩呀', '飲咩', '飲咩呀', '去邊', '去邊呀', '點樣', '乜嘢', '咩呀', '呢個', '嗰個', '咁樣', '唔知'];
  if (noiseExact.includes(s)) return true;
  if (/[？?]$/.test(s) || /^(點|咩|乜|邊|幾時|點解|係咪|有冇)/.test(s)) return true;
  if (/お願いし$/.test(s) || /ございま$/.test(s) || /よろしく$/.test(s)) return true;
  return false;
};

window.upsertMisakiDiaryEntry = function({ category, diaryText, tagKey = '', jpPhrase = '', status = '', keywords = [] }) {
  if (!window.isMisakiMemoryEnabled()) return null;
  const cleanDiary = String(diaryText || '').trim();
  if (!cleanDiary) return null;

  const list = window.getMisakiMemoryRecords();
  const timeStr = window._formatDiaryTimestamp();

  if (tagKey) {
    const existingIdx = list.findIndex(item => item.tagKey === tagKey);
    if (existingIdx !== -1) {
      const updated = {
        ...list[existingIdx],
        category,
        summary: cleanDiary,
        jpPhrase: jpPhrase || list[existingIdx].jpPhrase || '',
        status: status || list[existingIdx].status || '',
        keywords: keywords.length ? keywords : (list[existingIdx].keywords || []),
        time: timeStr
      };
      list.splice(existingIdx, 1);
      list.unshift(updated);
      window.saveMisakiMemoryRecords(list);
      return updated;
    }
  }

  if (list.some(item => item.summary === cleanDiary)) return null;

  const newRecord = {
    id: 'diary_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    category,
    summary: cleanDiary,
    tagKey,
    jpPhrase,
    status,
    keywords,
    time: timeStr
  };
  list.unshift(newRecord);
  window.saveMisakiMemoryRecords(list);
  return newRecord;
};

// 1. 記錄「口味與行程」日記（過濾無意義短句、純問句與敏感私隱，支援港式口語偏好）
window.recordMisakiUserMemory = function(userText, sourceType = 'text') {
  if (!window.isMisakiMemoryEnabled()) return null;
  const text = String(userText || '').trim();
  if (!text || text.length < 2) return null;

  if (/[0-9]{7,}/.test(text) || /@/.test(text) || /(號室|樓|座|街|道|邨|苑)/.test(text)) {
    return null;
  }

  // 若句子本身係問「日文點講／點讀／點寫」，唔當成口味偏好
  if (typeof window.isMisakiAskingJapaneseHowToSay === 'function' && window.isMisakiAskingJapaneseHowToSay(text)) {
    return null;
  }

  // 支援「我鍾意／我鐘意食／飲開／食開／最愛／好想食」等自然口語偏好
  const foodLikeMatch = text.match(/(?:我(?:好|最)?[鍾鐘]意(?:食|飲)?|[鍾鐘]意(?:食|飲)|最愛|好想食|好想飲|飲開|食開)([^，。！？!?]{2,16})/);
  if (foodLikeMatch) {
    const item = foodLikeMatch[1].trim().replace(/^(啲|下|呢隻|嗰隻)/, '');
    if (!window._isNoisyOrTruncatedFragment(item)) {
      return window.upsertMisakiDiaryEntry({
        category: '口味與行程',
        tagKey: `like_${item}`,
        diaryText: `今日傾偈得知你特別鍾意「${item}」，下次行街或搵食可以優先推介！`,
        keywords: [item]
      });
    }
  }

  const foodDislikeMatch = text.match(/(?:我唔食|唔鍾意食|唔飲|戒口|唔食得)([^，。！？!?]{2,16})/);
  if (foodDislikeMatch) {
    const item = foodDislikeMatch[1].trim();
    if (!window._isNoisyOrTruncatedFragment(item)) {
      return window.upsertMisakiDiaryEntry({
        category: '口味與行程',
        tagKey: `dislike_${item}`,
        diaryText: `記低咗你平時唔食／唔飲「${item}」，點餐嗰陣我會幫你留意避開。`,
        keywords: [item]
      });
    }
  }

  const tripMatch = text.match(/(?:想去|打算去|計劃去|下個月去|準備去|最想去)([^，。！？!?]{2,16})/);
  if (tripMatch) {
    const dest = tripMatch[1].trim();
    if (!window._isNoisyOrTruncatedFragment(dest)) {
      return window.upsertMisakiDiaryEntry({
        category: '口味與行程',
        tagKey: `trip_${dest}`,
        diaryText: `你提過想去「${dest}」，我會多準備嗰邊用得著嘅旅遊日文同路線貼士！`,
        keywords: [dest]
      });
    }
  }

  if (/(敬語|丁寧語|禮貌講法|對店員)/.test(text)) {
    return window.upsertMisakiDiaryEntry({
      category: '口味與行程',
      tagKey: 'goal_polite',
      diaryText: '你希望重點練好對店員同長輩嘅禮貌丁寧語（です・ます），我會多示範得體講法。',
      keywords: ['敬語', '丁寧語', '店員']
    });
  }
  if (/(同行口語|朋友講法|輕鬆講|隨便啲)/.test(text)) {
    return window.upsertMisakiDiaryEntry({
      category: '口味與行程',
      tagKey: 'goal_casual',
      diaryText: '你想多學同朋友之間輕鬆自然嘅同行口語，傾偈時我會多分享日常地道講法。',
      keywords: ['口語', '朋友']
    });
  }

  return null;
};

// 2. 記錄「日文足跡」日記（語音練習：自動區分已掌握 vs 待加強，練熟後自動升級）
window.recordMisakiSpokenProgress = function(rawSpoken, evalResult) {
  if (!window.isMisakiMemoryEnabled() || !evalResult) return null;
  const targetJp = String(evalResult.japanese_demo || '').trim();
  const cleanSpoken = String(rawSpoken || '').trim();
  if (!targetJp) return null;

  if (evalResult.grade === 'A') {
    return window.upsertMisakiDiaryEntry({
      category: '日文足跡',
      tagKey: `jp_${targetJp}`,
      jpPhrase: targetJp,
      status: '已掌握',
      diaryText: `【已掌握】你已經好自然咁講出「${targetJp}」，發音清晰又有禮貌，下次可以挑戰進階講法！`,
      keywords: [targetJp]
    });
  }

  if (evalResult.grade === 'B' && cleanSpoken && !window._isNoisyOrTruncatedFragment(cleanSpoken)) {
    return window.upsertMisakiDiaryEntry({
      category: '日文足跡',
      tagKey: `jp_${targetJp}`,
      jpPhrase: targetJp,
      status: '待加強',
      diaryText: `【待加強】今日練過「${targetJp}」（辨識到「${cleanSpoken.slice(0, 18)}」），尾音同連音可以再練順啲。`,
      keywords: [targetJp, cleanSpoken]
    });
  }

  return null;
};

// 3. 記錄「新學話題」日記（將 AI 成功解答嘅實用知識與日文表達沉澱入本機大腦）
window.recordMisakiLearnedTopic = function(userQuestion, aiTurn) {
  if (!window.isMisakiMemoryEnabled() || !aiTurn) return null;
  const q = String(userQuestion || '').trim();
  const chat = String(aiTurn.cantonese_chat || '').trim();
  const jp = String(aiTurn.japanese_demo || '').trim();
  const meaning = String(aiTurn.cantonese_meaning || '').trim();
  const followup = String(aiTurn.cantonese_followup || '').trim();

  if (q.length < 3 || chat.length < 12 || !jp) return null;
  if (/^(你好|哈囉|hi|hello|謝謝|多謝|唔該|ok|好呀|係呀|唔係|123)$/i.test(q)) return null;

  let rawTopic = q.replace(/[？?！!。．]+$/g, '');
  // 若包含冒號（如「近期熱門話題：AI 技術發展」），優先取冒號後嘅核心主題詞
  if (rawTopic.includes('：') || rawTopic.includes(':')) {
    const parts = rawTopic.split(/[：:]/).map(s => s.trim()).filter(Boolean);
    if (parts.length > 1 && parts[parts.length - 1].length >= 3) {
      rawTopic = parts[parts.length - 1];
    }
  }
  let cleanTopic = rawTopic;
  if (cleanTopic.length > 26) {
    const cutWindow = cleanTopic.slice(0, 26);
    const naturalBreak = Math.max(
      cutWindow.lastIndexOf('，'),
      cutWindow.lastIndexOf(','),
      cutWindow.lastIndexOf('、'),
      cutWindow.lastIndexOf(' '),
      cutWindow.lastIndexOf('的'),
      cutWindow.lastIndexOf('嘅')
    );
    cleanTopic = naturalBreak >= 10 ? cutWindow.slice(0, naturalBreak) : cleanTopic.slice(0, 28);
  }
  const keywords = cleanTopic
    .split(/[\s，,、。！？!?的喺去點樣咩]+/)
    .map(w => w.trim())
    .filter(w => w.length >= 2);

  try {
    const rawCache = localStorage.getItem(window.MISAKI_LEARNED_CACHE_KEY);
    const cache = rawCache ? JSON.parse(rawCache) : [];
    const filtered = Array.isArray(cache) ? cache.filter(c => c.question !== cleanTopic) : [];
    filtered.unshift({
      question: cleanTopic,
      keywords,
      turn: {
        emotion: aiTurn.emotion || 'happy',
        cantonese_chat: chat,
        japanese_demo: jp,
        cantonese_meaning: meaning,
        cantonese_followup: followup
      }
    });
    localStorage.setItem(window.MISAKI_LEARNED_CACHE_KEY, JSON.stringify(filtered.slice(0, 30)));
  } catch (e) {}

  return window.upsertMisakiDiaryEntry({
    category: '新學話題',
    tagKey: `topic_${cleanTopic}`,
    jpPhrase: jp,
    diaryText: `今日同你傾起「${cleanTopic}」，順便學咗實用日文「${jp}」（${meaning.replace(/^【[^】]+】/, '')}）。`,
    keywords
  });
};

window.findLearnedTopicDirectReply = function(userText) {
  if (!window.isMisakiMemoryEnabled()) return null;
  const q = String(userText || '').trim().replace(/[？?！!。．]+$/g, '');
  if (q.length < 3) return null;
  try {
    const rawCache = localStorage.getItem(window.MISAKI_LEARNED_CACHE_KEY);
    const cache = rawCache ? JSON.parse(rawCache) : [];
    if (!Array.isArray(cache) || !cache.length) return null;
    const hit = cache.find(item => item.question === q || (item.question.length >= 4 && q.includes(item.question)));
    if (hit && hit.turn) {
      return {
        ...hit.turn,
        _fromBrain: true,
        _fromLearnedDiary: true
      };
    }
  } catch (e) {}
  return null;
};

// 動態按今輪對話主題抽取最相關嘅 3 至 5 篇日記注入 AI 提示詞
window.buildMisakiMemoryPromptBlock = function(currentTopicText = '') {
  if (!window.isMisakiMemoryEnabled()) return '';
  const list = window.getMisakiMemoryRecords();
  if (!list.length) return '';

  const topicLower = String(currentTopicText || '').toLowerCase();
  const scored = list.map((item, idx) => {
    let score = Math.max(0, 10 - idx);
    const kws = Array.isArray(item.keywords) ? item.keywords : [];
    if (topicLower && kws.some(k => k && topicLower.includes(String(k).toLowerCase()))) {
      score += 20;
    }
    if (item.category === '口味與行程') score += 4;
    if (item.category === '日文足跡' && item.status === '待加強') score += 5;
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const topEntries = scored.slice(0, 5).map(({ item }, i) => `${i + 1}. [${item.category}] ${item.summary}`);
  return `【美咲嘅小日記（近期重點備忘，請自然承接用戶喜好與學習進度，切勿生硬背誦）】\n${topEntries.join('\n')}`;
};


// 跨場景日記自然接話輔助器（嚴格遵守 Opt-in 開關與防洗版冷卻）
window._misakiLastDiaryFollowupAt = window._misakiLastDiaryFollowupAt || 0;
window._misakiLastDiaryFollowupId = window._misakiLastDiaryFollowupId || '';

window.getCrossSceneDiaryBridge = function(sceneNum, userText = '', forceSceneSwitch = false) {
  if (!window.isMisakiMemoryEnabled()) return null;
  const records = window.getMisakiMemoryRecords();
  if (!Array.isArray(records) || !records.length) return null;

  const now = Date.now();
  const text = String(userText || '').trim();
  const lower = text.toLowerCase();

  // 1. 優先檢查用戶輸入係咪主動提到日記中已記錄嘅關鍵字
  if (lower.length >= 2) {
    const kwHit = records.find(r => {
      const kws = Array.isArray(r.keywords) ? r.keywords : [];
      return kws.some(k => k && String(k).length >= 2 && lower.includes(String(k).toLowerCase()));
    });
    if (kwHit && kwHit.id !== window._misakiLastDiaryFollowupId) {
      window._misakiLastDiaryFollowupAt = now;
      window._misakiLastDiaryFollowupId = kwHit.id;
      const kwLabel = (kwHit.keywords && kwHit.keywords[0]) || '呢樣嘢';
      if (kwHit.category === '口味與行程') {
        return {
          note: `我仲記得我喺小日記寫低過你對「${kwLabel}」嘅喜好呀！`,
          followup: `難得傾開「${kwLabel}」，喺呢度都順便練埋相關日文好唔好？`
        };
      }
      if (kwHit.category === '日文足跡' && kwHit.jpPhrase) {
        return {
          note: `我記得小日記有記低你之前練過「${kwHit.jpPhrase}」喎！`,
          followup: `要唔要趁而家順便再重溫一次「${kwHit.jpPhrase}」？`
        };
      }
      if (kwHit.category === '新學話題') {
        return {
          note: `呢個話題我之前同你傾過並記低喺小日記啦！`,
          followup: `想繼續延伸傾落去，定係再練下當時學嗰句日文？`
        };
      }
    }
  }

  // 2. 場景切換時嘅跨場景自然接話（設冷卻時間與防重複，避免每次轉場硬塞）
  if (forceSceneSwitch) {
    if (now - window._misakiLastDiaryFollowupAt < 45000) return null;
    const candidate = records.find(r => r.id !== window._misakiLastDiaryFollowupId && (r.category === '口味與行程' || (r.category === '日文足跡' && r.status === '待加強')));
    if (!candidate) return null;

    window._misakiLastDiaryFollowupAt = now;
    window._misakiLastDiaryFollowupId = candidate.id;

    if (candidate.category === '口味與行程') {
      const kw = (candidate.keywords && candidate.keywords[0]) || '';
      const bridgeLine = kw
        ? `（對了，我記得小日記寫低過你鍾意「${kw}」，喺呢邊行街食嘢都可以留意下喎！）`
        : `（對了，我仲記得小日記寫低過你嘅喜好同行程呀！）`;
      return {
        bridgeChatSuffix: bridgeLine,
        followup: null
      };
    }

    if (candidate.category === '日文足跡' && candidate.jpPhrase) {
      return {
        bridgeChatSuffix: `（順便一提，小日記仲記住你之前練過「${candidate.jpPhrase}」，喺呢個場景都一樣派得上用場！）`,
        followup: null
      };
    }
  }

  return null;
};

// 問句訊號偵測（「是否 / 係唔係 / 有無 / 有冇 / 可唔可以」等）
window.isMisakiQuestionSignal = function(userText) {
  const s = String(userText || '').trim();
  if (!s) return false;
  return /(是否|係唔係|係咪|有無|有冇|可唔可以|能否|可否|有沒有|是不是|得唔得|點解|點樣|幾多|幾時|邊度|邊個|乜嘢|咩嚟|[？?])/.test(s);
};

// 嚴格判斷用戶係咪問緊美咲日文（「日文／日本語／日語」＋「點講／點讀／點寫」）
window.isMisakiAskingJapaneseHowToSay = function(userText) {
  const s = String(userText || '').trim();
  if (!s) return false;
  const hasJpWord = /(日文|日本語|日語)/.test(s);
  const hasAskVerb = /(點講|點讀|點寫)/.test(s);
  return hasJpWord && hasAskVerb;
};

// 冇開 AI 時嘅通用日文引導回應（動態抽取當前場景 openingTurn，支援擴充至 36+ 個場景）
window.buildOfflineTeachJapaneseFallbackTurn = function(sceneNum) {
  const locs = Array.isArray(window.MISAKI_LOCATIONS) ? window.MISAKI_LOCATIONS : [];
  const curLoc = locs.find(l => l.scene === Number(sceneNum)) || locs[0];
  const openTurn = curLoc && curLoc.openingTurn;
  const demoJp = (openTurn && openTurn.japanese_demo) || 'すみません、これはありますか？';
  const demoMeaning = (openTurn && openTurn.cantonese_meaning) || '【對外丁寧語】唔好意思，請問有呢樣嗎？';

  return {
    emotion: 'happy',
    cantonese_chat: '哦哦！不如等我教你多啲日文先，之後再講其他野啦~如果有野唔知日文點講，你試下咁樣問我“XXXXXX日文點講呀？”咁樣我會明白啲😊',
    japanese_demo: demoJp,
    cantonese_meaning: demoMeaning,
    cantonese_followup: '你可以先跟住上面呢句練習，或者去右上角選單開啟 AI 自由對話問我任何日文講法！',
    _fromBrain: true
  };
};

window.tryMisakiBrainDirectReply = function(userText, sceneNum, options = {}) {
  const aiEnabled = Boolean(options && options.aiEnabled);
  const brain = window.MISAKI_BRAIN;
  const text = String(userText || '').trim();
  const lower = text.toLowerCase();
  if (!text) return null;

  // 0. 用戶主動查詢日記／記憶狀態（「你記得我乜」「美咲日記」「記憶庫」）
  if (/(你記得我|記得我乜|我講過乜|我之前講過|記憶庫|小日記|日記)/.test(lower)) {
    if (!window.isMisakiMemoryEnabled()) {
      return {
        emotion: 'neutral',
        cantonese_chat: '為咗保障你私隱，「美咲嘅小日記」預設係關閉嘅！如果你想我記低你嘅口味行程同日文進度，可以去右上角選單開啟並隨時翻開日記簿。',
        japanese_demo: 'プライバシーを大切にしています。',
        cantonese_meaning: '【對外丁寧語】我好重視私隱架。',
        cantonese_followup: '要唔要而家打開右上角選單開啟美咲嘅小日記？',
        _fromBrain: true
      };
    }
    const recs = window.getMisakiMemoryRecords();
    if (!recs.length) {
      return {
        emotion: 'happy',
        cantonese_chat: '你已經開啟咗「美咲嘅小日記」啦，不過暫時仲係空白頁！之後傾偈提過口味、行程或者練過日文，我就會幫你記低。',
        japanese_demo: 'これから日記に書いていきますね！',
        cantonese_meaning: '【對外丁寧語】之後我會慢慢寫入日記架！',
        cantonese_followup: '你平時最鍾意食咩日本美食或者想去邊度玩呀？',
        _fromBrain: true
      };
    }
    const topNotes = recs.slice(0, 2).map(r => r.summary).join(' ');
    return {
      emotion: 'happy',
      cantonese_chat: `我有記喺小日記入面呀！${topNotes} 你可以隨時喺右上角「翻開美咲嘅小日記」睇返或者重練日文！`,
      japanese_demo: 'ちゃんと日記に書いていますよ！',
      cantonese_meaning: '【對外丁寧語】我有好好寫低喺日記架！',
      cantonese_followup: '想按住日記重點繼續練，定係翻開日記簿睇下？',
      _fromBrain: true
    };
  }

  // 1. 第一關最優先本機硬攔截（不論有無開 AI 均即時處理，絕不轉交 AI、亦絕不教授任何粗口或色情內容）
  // 1-A. 色情／性露骨／低俗性暗示辨識庫（一律唔教、唔配合、唔轉交 AI）
  const nsfwTriggers = [
    '色情', '咸濕', '鹹濕', 'av女優', '做愛', '性交', '打飛機', '自慰', '口交', '肛交',
    '援交', '招嫖', '叫雞', '召妓', '露點', '裸體', '裸照', '色誘', '性暗示', '床戲',
    '陰莖', '陰道', '陽具', '乳房', '胸罩', '內褲', '底褲', '高潮', '射精', '勃起',
    '18禁', '成人片', '三級片', 'h漫', '里番', 'porn', 'sex', 'nsfw', 'hentai', 'blowjob'
  ];
  if (nsfwTriggers.some(kw => lower.includes(kw))) {
    return {
      emotion: 'angry',
      cantonese_chat: '喂呀，呢啲色情或者18禁話題我唔會傾亦都唔會教㗎！我哋傾返正經日本旅遊或者日常實用會話啦～',
      japanese_demo: '話を変えましょうか。',
      cantonese_meaning: '【對外丁寧語】我哋轉個話題好唔好？',
      cantonese_followup: '你想練下咖啡店點餐、問路定係日本旅遊日常對話呀？',
      _fromBrain: true
    };
  }

  // 1-B. 廣東話核心粗口／人身侮辱／常見諧音與縮寫大全（聽得明但一律唔教粗口，絕不轉交 AI）
  const hardcoreProfanityRegex = /(仆街|pk|撚|鳩|柒|戇鳩|on9|屌|dllm|冚家剷|冚家鏟|全家剷|老母|臭西|臭閪|屄|春袋|賓周|躝屍|收皮|死開|去死|白痴|弱智|腦殘|fuck|shit|bitch|asshole)/i;
  if (hardcoreProfanityRegex.test(text)) {
    return {
      emotion: 'angry',
      cantonese_chat: '喂呀！唔好講呢啲廣東話粗口啦，我阿爸係香港人我聽得明㗎喎！我唔會教粗口日文㗎，講返句有禮貌啲嘅啦～',
      japanese_demo: '丁寧な言葉を使いましょう。',
      cantonese_meaning: '【對外丁寧語】我哋用返有禮貌嘅字眼傾偈啦。',
      cantonese_followup: '好啦唔講粗俗字眼喇，今日想學邊句實用日文呀？',
      _fromBrain: true
    };
  }

  // 1-C. 廣東話粗俗感嘆／頂嘴／挑釁（包括「頂你個肺日文點講呢？」亦先入此關，走可愛嬌嗔反擊並只教健康情緒日文）
  const banterTriggers = [
    '頂你個肺', '頂你', '你好煩', '好煩', '我鐘意講', '我鍾意講', '吹咩', '傻婆', '笨蛋',
    '你好衰', '激死', '唔理你', '收聲', '黐線', '痴線', '發神經', '傻仔', '豬頭', '八婆', '死仔'
  ];
  if (banterTriggers.some(kw => lower.includes(kw))) {
    const bank = brain.banterBank || [];
    const pick = bank[window._misakiBanterIdx % bank.length];
    window._misakiBanterIdx++;
    return {
      emotion: pick.emotion,
      cantonese_chat: pick.chat,
      japanese_demo: pick.jp,
      cantonese_meaning: pick.meaning,
      cantonese_followup: pick.followup,
      _fromBrain: true
    };
  }

  // 1b. 用戶明確問「日文／日本語／日語」＋「點講／點讀／點寫」
  if (window.isMisakiAskingJapaneseHowToSay(text)) {
    // 先查【美咲嘅小日記 — 新學話題】沉澱庫
    if (typeof window.findLearnedTopicDirectReply === 'function') {
      const learnedTurn = window.findLearnedTopicDirectReply(text);
      if (learnedTurn) return learnedTurn;
    }
    // 有開 AI 時交由 AI 解答並沉澱入【新學話題】；冇開 AI 時用指定引導語＋當前場景示範日文
    if (aiEnabled) return null;
    return window.buildOfflineTeachJapaneseFallbackTurn(sceneNum);
  }

  // 1c. 偵測到一般問句訊號（「是否 / 係唔係 / 有無 / 有冇 / 可唔可以」等）
  if (window.isMisakiQuestionSignal(text)) {
    if (typeof window.findLearnedTopicDirectReply === 'function') {
      const learnedTurn = window.findLearnedTopicDirectReply(text);
      if (learnedTurn) return learnedTurn;
    }
    if (aiEnabled) return null;
    return window.buildOfflineTeachJapaneseFallbackTurn(sceneNum);
  }

  // 2. 當前場景食物／飲品直述話題（非問句訊號時，大腦按場景實際常識直接回答）
  const sceneFact = (brain.sceneFactMap && brain.sceneFactMap[sceneNum]) || brain.sceneFactMap[1];
  if (lower.includes('雪糕') || lower.includes('冰淇淋') || lower.includes('アイス')) {
    const hasIceCream = [1, 2, 4, 6, 7, 9, 12].includes(Number(sceneNum));
    return {
      emotion: hasIceCream ? 'happy' : 'surprised',
      cantonese_chat: sceneFact.iceCream,
      japanese_demo: hasIceCream ? 'アイスクリームはありますか？' : '近くにアイスクリーム屋はありますか？',
      cantonese_meaning: hasIceCream ? '【對外丁寧語】請問有雪糕賣嗎？' : '【對外丁寧語】請問附近有雪糕店嗎？',
      cantonese_followup: hasIceCream ? '你平時最鍾意食抹茶定雲呢拿味雪糕呀？' : '要唔要我帶你去隔籬便利店雪櫃睇下？',
      _fromBrain: true
    };
  }

  if (lower.includes('燒賣') || lower.includes('焼売') || lower.includes('點心')) {
    return {
      emotion: 'surprised',
      cantonese_chat: sceneFact.shumai,
      japanese_demo: '近くに中華料理店はありますか？',
      cantonese_meaning: '【對外丁寧語】請問附近有中華料理店嗎？',
      cantonese_followup: '你係咪掛住香港茶樓嘅蝦餃燒賣呀？',
      _fromBrain: true
    };
  }

  if (lower.includes('蛋糕') || lower.includes('ケーキ')) {
    const hasCake = [1, 2, 4, 7, 9, 12].includes(Number(sceneNum));
    return {
      emotion: hasCake ? 'happy' : 'neutral',
      cantonese_chat: sceneFact.cake,
      japanese_demo: 'おすすめのケーキはどれですか？',
      cantonese_meaning: '【對外丁寧語】請問邊款蛋糕最推介？',
      cantonese_followup: '你鍾意水果忌廉蛋糕定濃味抹茶蛋糕？',
      _fromBrain: true
    };
  }

  // 3. 香港地名／港式文化常識（例如加多利山嘉道理道）→ 大腦原生港日混血認知直接回應
  if (lower.includes('加多利山') || lower.includes('嘉道理道')) {
    return {
      emotion: 'happy',
      cantonese_chat: '加多利山嘉道理道喺香港何文田嗰邊嘛！我阿爸係香港人，我知道嗰度係好清靜嘅傳統住宅區，同東京中目黑有少少似呀！',
      japanese_demo: '静かな住宅街ですね。',
      cantonese_meaning: '【對外丁寧語】係好清靜嘅住宅區呢。',
      cantonese_followup: '你平時住喺香港邊一區多呀？',
      _fromBrain: true
    };
  }

  // 4. 問美咲個人背景／喜好／打機／扮靚／畫畫
  if (lower.includes('你叫乜') || lower.includes('你係邊個') || lower.includes('介紹下自己') || lower.includes('你做邊行')) {
    return {
      emotion: 'happy',
      cantonese_chat: '我叫美咲 Misaki，今年24歲，爸爸係香港人、媽媽係日本人！我住喺東京中目黑做動畫插畫師，平時最鍾意打機、扮靚同食甜品！',
      japanese_demo: 'イラストレーターをしています。',
      cantonese_meaning: '【對外丁寧語】我係做插畫師嘅。',
      cantonese_followup: '你今日想同我練邊個場景嘅日文呀？',
      _fromBrain: true
    };
  }

  // 4b. 回答美咲上一輪旅遊地點反問／直接講日本旅遊目的地（北海道、東京、大阪、京都、沖繩等）→ 唔會誤跳場景或跌入無關罐頭
  const lastQ = String(window._misakiLastFollowup || '');
  const travelDestMap = {
    '北海道': {
      chat: '北海道呀！冬天去睇雪、浸溫泉，再食碗熱辣辣嘅札幌味噌拉麵同埋哈密瓜／牛乳雪糕，真係諗起都開心！',
      jp: '北海道に行きたいです。',
      meaning: '【對外丁寧語】我想去北海道。',
      followup: '你去北海道最想睇雪景、浸溫泉定係食海鮮？'
    },
    '東京': {
      chat: '東京我最熟啦！我住喺中目黑，平時行街、睇展或者去咖啡店都好方便，想推介邊一區畀你？',
      jp: '東京に行きたいです。',
      meaning: '【對外丁寧語】我想去東京。',
      followup: '你去東京比較鍾意行街購物、動漫景點定係搵美食？'
    },
    '大阪': {
      chat: '大阪係美食天堂呀！章魚燒、大阪燒同道頓堀氣氛超熱鬧，講嘢節奏亦好爽快！',
      jp: '大阪に行きたいです。',
      meaning: '【對外丁寧語】我想去大阪。',
      followup: '去大阪你最想食章魚燒、大阪燒定係去環球影城？'
    },
    '京都': {
      chat: '京都好有古色古香嘅韻味，行寺廟同抹茶甜品店都好啱慢活放空！',
      jp: '京都に行きたいです。',
      meaning: '【對外丁寧語】我想去京都。',
      followup: '你鍾意京都嘅神社寺廟定係抹茶甜品？'
    },
    '沖繩': {
      chat: '沖繩陽光與海灘好chill呀，自駕遊睇海同食沖繩麵都好舒服！',
      jp: '沖縄に行きたいです。',
      meaning: '【對外丁寧語】我想去沖繩。',
      followup: '去沖繩你最想睇海、浮潛定係自駕遊？'
    }
  };
  for (const [place, info] of Object.entries(travelDestMap)) {
    if (text === place || (text.length <= 6 && text.includes(place)) || (lastQ.includes(place) && text.length <= 10)) {
      return {
        emotion: 'happy',
        cantonese_chat: info.chat,
        japanese_demo: info.jp,
        cantonese_meaning: info.meaning,
        cantonese_followup: info.followup,
        _fromBrain: true
      };
    }
  }

  // 5. 檢查「美咲嘅小日記 — 新學話題」沉澱庫（之前問過 AI 並學識嘅實用問答直接秒回）
  if (typeof window.findLearnedTopicDirectReply === 'function') {
    const learnedTurn = window.findLearnedTopicDirectReply(text);
    if (learnedTurn) return learnedTurn;
  }

  // 5b. 跨場景日記自然接話（僅限已開啟小日記，且命中用戶過往口味／行程／日文足跡關鍵字）
  if (typeof window.getCrossSceneDiaryBridge === 'function') {
    const bridge = window.getCrossSceneDiaryBridge(sceneNum, text, false);
    if (bridge) {
      const locs = Array.isArray(window.MISAKI_LOCATIONS) ? window.MISAKI_LOCATIONS : [];
      const curLoc = locs.find(l => l.scene === Number(sceneNum)) || locs[0];
      const openTurn = curLoc && curLoc.openingTurn;
      const demoJp = (openTurn && openTurn.japanese_demo) || 'すみません、これはありますか？';
      const demoMeaning = (openTurn && openTurn.cantonese_meaning) || '【對外丁寧語】唔好意思，請問有呢樣嗎？';
      return {
        emotion: 'happy',
        cantonese_chat: `哈哈，${bridge.note} 嚟到呢度一樣可以用日文自然表達㗎！`,
        japanese_demo: demoJp,
        cantonese_meaning: demoMeaning,
        cantonese_followup: bridge.followup || '你想順住呢個話題繼續傾，定係先跟住上面句日文讀一次？',
        _fromBrain: true
      };
    }
  }

  // 6. 大腦與日記均未收錄 → 回傳 null，觸發「咦？等我諗諗同了解一下先……」並交由 AI 查詢！
  return null;
};

window.queryMisakiBrain = function(userText, sceneNum, lastAssistantJp) {
  const brain = window.MISAKI_BRAIN;
  const text = String(userText || '').trim();
  const lower = text.toLowerCase();

  const matchedNotes = [];
  (brain.knowledgeCards || []).forEach(card => {
    if (card.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      matchedNotes.push(card.note);
    }
  });

  const sceneFact = brain.sceneFactMap && brain.sceneFactMap[sceneNum];
  const sceneNote = sceneFact ? `${sceneFact.name}` : '東京街頭';
  const avoidRepeatNote = lastAssistantJp
    ? `上一輪已教過日文「${lastAssistantJp}」，今輪必須換一句全新日文表達，嚴禁重複。`
    : '';

  return {
    corePersona: [
      `你是「${brain.identity.name}」，${brain.identity.age}歲，${brain.identity.heritage}，${brain.identity.education}，現居${brain.identity.residence}，職業係${brain.identity.occupation}。`,
      `性格與喜好：${brain.personality.coreTraits}；興趣包括${brain.interests.gaming}、${brain.interests.fashionBeauty}，亦每日留意港日時事。`,
      `語言切換：${brain.personality.languageSwitch.japaneseMode} ${brain.personality.languageSwitch.cantoneseMode}`,
      '安全與教學底線：你聽得明廣東話粗口與黑話，但嚴禁教授、翻譯或輸出任何粗口、人身侮辱及色情／18禁內容；遇到相關試探一律禮貌制止並轉移至健康日常日文。'
    ].join('\n'),
    sceneContext: sceneNote,
    matchedKnowledge: [matchedNotes.join('\n'), window.buildMisakiMemoryPromptBlock()].filter(Boolean).join('\n'),
    antiRepeatRule: avoidRepeatNote
  };
};


// 語音「講日文」三級評估判斷系統（PASS / PARTIAL / UNCLEAR）＋ B/C 級雙候選（A / B）反問確認機制（版本 1.7.3）
window.MISAKI_SPOKEN_PATTERNS = [
  {
    patterns: ['はじめましてどうぞよろしくお願いします', 'はじめましてよろしくお願いします', 'はじめましてどうぞよろしくおねがいします'],
    jp: 'はじめまして。どうぞよろしくお願いします。',
    meaning: '【對外丁寧語】初次見面，請多多指教。（完整禮貌自我介紹開場白）',
    chat: '哇，成句講得好完整好標準呀！你頭先講咗「はじめまして。どうぞよろしくお願いします。」，語氣好有禮貌喎！',
    followup: '下一步想唔想試下加上自己個名：「私は〜です」（我係〜）？'
  },
  {
    patterns: ['ありがとうございます', 'ありがとうございま'],
    jp: 'ありがとうございます',
    meaning: '【對外丁寧語】多謝你（對店員、長輩或陌生人最標準禮貌講法）',
    chat: '你講得好標準呀！你頭先講咗「ありがとうございます」，語氣好有禮貌喎！',
    followup: '如果同熟朋友輕鬆講多謝，你可以試下講短啲：「ありがとう」！'
  },
  {
    patterns: ['ありがとう', 'arigato', 'arigatou'],
    jp: 'ありがとう',
    meaning: '【同行口語】多謝（對朋友或熟人講；對店員要加「ございます」［go za i ma su］令語氣更禮貌，意思係令句式變得莊重有禮）',
    chat: '你講得好啱呀！你頭先講咗「ありがとう」，發音好自然喎！順帶一提，「ございます」［go za i ma su］係敬語尾綴，幫句子加添禮貌，合埋「ありがとうございます」就係對店員講嘅標準禮貌「多謝你」。',
    followup: '「ございます」讀「go-za-i-ma-su」（粵音近似「高渣依馬士」），想唔想試下講「ありがとうございます」？'
  },
  {
    patterns: ['すみません', 'すいません', 'sumimasen'],
    jp: 'すみません',
    meaning: '【對外丁寧語】唔好意思／借問聲／對唔住（日本街頭同餐廳最萬用！）',
    chat: '講得好清楚呀！你頭先講咗「すみません」，喺日本叫店員或者問路都超實用！',
    followup: '想唔想試下接落去講「これをお願いします」（唔該我要呢個）？'
  },
  {
    patterns: ['おはようございます', 'おはよう', 'ohayo'],
    jp: 'おはようございます',
    meaning: '【對外丁寧語】早晨！（同熟朋友可以簡稱「おはよう」）',
    chat: '早晨呀！你頭先講咗「おはようございます」，聽落好精神喎！',
    followup: '今日想同我練邊個場景嘅日文對話呀？'
  },
  {
    patterns: ['こんにちは', 'konnichiwa'],
    jp: 'こんにちは',
    meaning: '【對外丁寧語】你好！（日間見面最常用嘅問候語）',
    chat: '你好呀！你頭先講咗「こんにちは」，發音好清晰自然喎！',
    followup: '想繼續練旅遊常用句，定係直接同我自由傾計？'
  },
  {
    patterns: ['こんばんは', 'konbanwa'],
    jp: 'こんばんは',
    meaning: '【對外丁寧語】晚上好！（傍晚之後見面使用）',
    chat: '晚上好呀！你頭先講咗「こんばんは」，講得好準確喎！',
    followup: '夜晚去居酒屋定便利店買宵夜練下日文好？'
  },
  {
    patterns: ['お願いします', 'おねがいします', 'onegaishimasu'],
    jp: 'お願いします',
    meaning: '【對外丁寧語】唔該晒／拜託你（買嘢、點餐、辦手續必備）',
    chat: '講得好順暢呀！你頭先講咗「お願いします」，喺日本任何櫃台都用得著！',
    followup: '你可以試下喺前面加「これ」（呢個），講「これをお願いします」！'
  },
  {
    patterns: ['これをください', 'これください', 'kore kudasai'],
    jp: 'これをください',
    meaning: '【對外丁寧語】唔該畀呢個我（指住商品點餐或購物最直接）',
    chat: '好叻呀！你頭先講咗「これをください」，去便利店或者餅店指住件蛋糕咁講就搞掂！',
    followup: '如果想問價錢，知唔知「いくらですか」點講呀？'
  },
  {
    patterns: ['いくらですか', 'ikura desu ka'],
    jp: 'いくらですか',
    meaning: '【對外丁寧語】請問幾多錢？',
    chat: '發音好準呀！你頭先講咗「いくらですか」，行街買嘢問價錢最啱用！',
    followup: '想唔想再試下問「免税できますか」（可以免稅嗎）？'
  },
  {
    patterns: ['美味しいです', 'おいしいです', '美味しい', 'おいしい', 'oishii'],
    jp: 'おいしいです',
    meaning: '【對外丁寧語】好好食！（同朋友講可以唔加「です」，直接講「おいしい！」）',
    chat: '哈哈，聽得出你講得好開心！你頭先講咗「おいしい」，日本人聽到會超有滿足感！',
    followup: '你最想喺日本食拉麵、串燒定抹茶蛋糕呀？'
  },
  {
    patterns: ['大丈夫です', '大丈夫', 'だいじょうぶ', 'daijobu'],
    jp: '大丈夫です',
    meaning: '【對外丁寧語】唔緊要／我冇事／唔需要（便利店唔要膠袋都可以咁答）',
    chat: '講得好自然呀！你頭先講咗「大丈夫です」，喺日本婉拒或者報平安都好常用！',
    followup: '想唔想再試多一句其他日文畀我聽下？'
  },
  {
    patterns: ['ごちそうさまでした', 'ごちそうさま', 'gochisosama'],
    jp: 'ごちそうさまでした',
    meaning: '【對外丁寧語】多謝款待！（食完飯離開餐廳時對店員講）',
    chat: '嘩，呢句都講到！你頭先講咗「ごちそうさまでした」，日本人會覺得你好有禮貌同修養！',
    followup: '再試多一句日文，定係想轉換去下一個場景？'
  }
];

// 通用候选推導器（等級 B / C 時，按音節片段與當前場景推導 2 個最貼近嘅可能日文 A 與 B）
window.deriveSpokenCandidates = function(rawText, sceneNum) {
  const s = String(rawText || '').replace(/[。．！!？?\s、,]/g, '');

  if (s.includes('はじめ') || s.includes('初め') || s.includes('よろしく') || s.includes('宜しく')) {
    return {
      reason: '頭先嗰句聽起嚟有少少唔完整或者連音走咗樣',
      optionA: {
        jp: 'はじめまして。どうぞよろしくお願いします。',
        meaning: '【對外丁寧語】初次見面，請多多指教（完整標準講法）'
      },
      optionB: {
        jp: 'よろしくお願いします。',
        meaning: '【對外丁寧語】請多多指教（簡短常用講法）'
      }
    };
  }

  if (s.includes('ありが') || s.includes('すみま') || s.includes('すいま') || s.includes('ござい')) {
    return {
      reason: '頭先尾音有少少模糊',
      optionA: {
        jp: 'ありがとうございます。',
        meaning: '【對外丁寧語】多謝你'
      },
      optionB: {
        jp: 'すみません。',
        meaning: '【對外丁寧語】唔好意思／借問聲'
      }
    };
  }

  if (s.includes('これ') || s.includes('くだ') || s.includes('おねが') || s.includes('お願い') || s.includes('いくら')) {
    return {
      reason: '頭先點餐／買嘢嗰句聽得未夠清晰',
      optionA: {
        jp: 'これをお願いします。',
        meaning: '【對外丁寧語】唔該我要呢個'
      },
      optionB: {
        jp: 'いくらですか？',
        meaning: '【對外丁寧語】請問幾多錢？'
      }
    };
  }

  const sceneFallbackPairs = {
    1: [
      { jp: 'はじめまして。どうぞよろしくお願いします。', meaning: '【對外丁寧語】初次見面，請多多指教' },
      { jp: 'すみません、駅はどこですか？', meaning: '【對外丁寧語】唔好意思，請問車站在哪裡？' }
    ],
    2: [
      { jp: 'ホットラテを一つください。', meaning: '【對外丁寧語】唔該畀一杯熱拿鐵' },
      { jp: 'おすすめのケーキはどれですか？', meaning: '【對外丁寧語】請問邊款蛋糕最推介？' }
    ],
    3: [
      { jp: '東京駅まで一枚お願いします。', meaning: '【對外丁寧語】唔該買一張去東京站嘅車票' },
      { jp: '指定席はありますか？', meaning: '【對外丁寧語】請問有指定席嗎？' }
    ],
    4: [
      { jp: '東口はどちらですか？', meaning: '【對外丁寧語】請問東口喺邊個方向？' },
      { jp: '歩いて何分くらいですか？', meaning: '【對外丁寧語】行過去大概要幾多分鐘？' }
    ],
    5: [
      { jp: 'チェックインをお願いします。', meaning: '【對外丁寧語】唔該我想辦理入住' },
      { jp: '荷物を預かってもらえますか？', meaning: '【對外丁寧語】可以幫我寄存行李嗎？' }
    ],
    6: [
      { jp: '焼き鳥の盛り合わせをお願いします。', meaning: '【對外丁寧語】唔該要一份串燒拼盤' },
      { jp: 'お会計をお願いします。', meaning: '【對外丁寧語】唔該埋單' }
    ],
    7: [
      { jp: '温めてもらえますか？', meaning: '【對外丁寧語】可以幫我叮熱嗎？' },
      { jp: '袋は大丈夫です。', meaning: '【對外丁寧語】唔使膠袋喇，唔該' }
    ],
    8: [
      { jp: '免税できますか？', meaning: '【對外丁寧語】請問可以辦理免稅嗎？' },
      { jp: 'この薬を探しています。', meaning: '【對外丁寧語】我搵緊呢隻藥' }
    ],
    9: [
      { jp: '待ち時間は何分ですか？', meaning: '【對外丁寧語】請問排隊要等幾多分鐘？' },
      { jp: 'パレードは何時からですか？', meaning: '【對外丁寧語】請問巡遊幾點開始？' }
    ],
    10: [
      { jp: 'とても楽しいです！', meaning: '【對外丁寧語】真係好好玩！' },
      { jp: '写真を撮ってもいいですか？', meaning: '【對外丁寧語】請問可以影相嗎？' }
    ],
    11: [
      { jp: '財布を落としてしまいました。', meaning: '【對外丁寧語】我唔小心跌咗銀包' },
      { jp: '近くに薬局はありますか？', meaning: '【對外丁寧語】請問附近有藥房嗎？' }
    ],
    12: [
      { jp: '窓側の席をお願いします。', meaning: '【對外丁寧語】唔該幫我安排靠窗座位' },
      { jp: '壊れ物注意のシールをお願いします。', meaning: '【對外丁寧語】唔該幫我貼易碎物品標籤' }
    ]
  };

  const pair = sceneFallbackPairs[sceneNum] || sceneFallbackPairs[1];
  return {
    reason: '頭先收音有少少唔夠清楚',
    optionA: pair[0],
    optionB: pair[1]
  };
};

// 三級語音評估主流程：
// Grade A (PASS): 命中標準完整句型 → 正面讚賞 + 五十音顯示用戶所講日文 + 羅馬音
// Grade B (PARTIAL): 聽到部分日文但唔完整／連音走樣／語尾怪異 → 唔盲讚！溫柔點出差異，五十音放標準示範句，並問「你其實係咪想講（A）？定係想講（B）？」
// Grade C (UNCLEAR): 空白、無假名或極短殘片 → 提示聽唔清，五十音放建議跟讀句，並提供 2 個可能日文（A / B）供確認
window.normalizeMisakiSpokenText = function(spokenText) {
  return String(spokenText || '')
    .toLowerCase()
    .replace(/初めまして/g, 'はじめまして')
    .replace(/宜しくお願いします/g, 'よろしくお願いします')
    .replace(/宜しくお願い/g, 'よろしくお願い')
    .replace(/有難うございます/g, 'ありがとうございます')
    .replace(/有難う/g, 'ありがとう')
    .replace(/御座います/g, 'ございます')
    .replace(/美味しい/g, 'おいしい')
    .replace(/下さい/g, 'ください')
    .replace(/何ですか/g, 'なんですか')
    .replace(/[。．！!？?\s、,・…～〜]/g, '');
};

window.evaluateMisakiSpokenJapanese = function(spokenText, sceneNum = 1) {
  const raw = String(spokenText || '').trim();
  const normalized = window.normalizeMisakiSpokenText(raw);

  // Grade C: 空白或完全不含日文假名／常見羅馬音
  const hasKana = /[\u3040-\u309F\u30A0-\u30FF]/.test(raw);
  const patterns = window.MISAKI_SPOKEN_PATTERNS || [];

  if (!raw || (!hasKana && !patterns.some(item => item.patterns.some(p => normalized.includes(p.toLowerCase()))))) {
    const cands = window.deriveSpokenCandidates(raw, sceneNum);
    return {
      grade: 'C',
      emotion: 'surprised',
      cantonese_chat: `咦？頭先好似聽唔係好清楚喎！你其實係咪想講「${cands.optionA.jp}」？定係想講「${cands.optionB.jp}」？`,
      japanese_demo: cands.optionA.jp,
      cantonese_meaning: `（A）${cands.optionA.meaning} ／（B）${cands.optionB.meaning}`,
      cantonese_followup: '你可以撳下面重播聽下讀音，或者再撳「講日文」慢慢講一次！',
      _fromBrain: true
    };
  }

  // 檢查係咪命中「標準完整表達」（Grade A: PASS）
  for (const item of patterns) {
    if (item.patterns.some(p => normalized.includes(p.toLowerCase().replace(/[。．！!？?\s、,]/g, '')))) {
      // 防誤判：若辨識結果同時混雜唔自然拼接（例如「初めましてよろしくございます」漏咗「お願いします」卻接「ございます」），降級為 Grade B！
      const isBrokenGreeting = (normalized.includes('はじめ') || normalized.includes('初め')) && normalized.includes('よろしく') && !normalized.includes('おねがい') && !normalized.includes('お願い');
      if (!isBrokenGreeting) {
        return {
          grade: 'A',
          emotion: 'happy',
          cantonese_chat: item.chat,
          japanese_demo: item.jp,
          cantonese_meaning: item.meaning,
          cantonese_followup: item.followup,
          _fromBrain: true
        };
      }
    }
  }

  // Grade B: PARTIAL（有日文假名／部分意思，但唔完整、連音走樣或未達標準完整度 → 唔盲讚，給 2 個可能日文 A / B 確認！）
  const cands = window.deriveSpokenCandidates(raw, sceneNum);
  return {
    grade: 'B',
    emotion: 'expectant',
    cantonese_chat: `我聽到「${raw}」，不過${cands.reason}喎～你其實係咪想講「${cands.optionA.jp}」？定係想講「${cands.optionB.jp}」？`,
    japanese_demo: cands.optionA.jp,
    cantonese_meaning: `（A）${cands.optionA.meaning} ／（B）${cands.optionB.meaning}`,
    cantonese_followup: '對照上面五十音同羅馬音，再撳「講日文」試多一次好嗎？',
    _fromBrain: true
  };
};
