// brain.js
// 美咲 Misaki 專屬角色大腦（版本 2.0.2）：大腦行先思考與直接回應 → 唔識先講「咦？我都唔係好知，你等我上網Check 下先」並上網查（AI）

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
    if (!Array.isArray(parsed)) return [];
    return parsed.map(item => typeof window.normalizeDiaryRecordTags === 'function' ? window.normalizeDiaryRecordTags(item) : item);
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
  const all = window.getMisakiMemoryRecords();
  const target = all.find(item => item.id === recordId);
  const list = all.filter(item => item.id !== recordId);
  window.saveMisakiMemoryRecords(list);
  if (target) {
    try {
      const rawCache = localStorage.getItem(window.MISAKI_LEARNED_CACHE_KEY);
      const cache = rawCache ? JSON.parse(rawCache) : [];
      if (Array.isArray(cache) && cache.length) {
        const cleanTagTopic = String(target.tagKey || '').replace(/^topic_/, '');
        const nextCache = cache.filter(c => {
          if (cleanTagTopic && c.question === cleanTagTopic) return false;
          if (target.jpPhrase && c.turn && c.turn.japanese_demo === target.jpPhrase) return false;
          return true;
        });
        localStorage.setItem(window.MISAKI_LEARNED_CACHE_KEY, JSON.stringify(nextCache));
      }
    } catch (e) {}
  }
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

window.MISAKI_DIARY_TAG_RULES = {
  '食物': [
    '食', '飲', '餐', '飯', '麵', '拉麵', '烏冬', '蕎麥', '壽司', '刺身', '燒肉', '串燒', '炸雞', '唐揚',
    '便當', '飯糰', '三文治', '麵包', '牛角包', '蛋糕', '芝士蛋糕', '焙茶', '抹茶', '拿鐵', '咖啡', '茶',
    '雪糕', '冰淇淋', '布甸', '泡芙', '甜品', '甜點', '朱古力', '零食', '餅乾', '生啤', '啤酒', '清酒', '梅酒',
    '燒賣', '點心', '菠蘿油', '枝豆', '玉子燒', '關東煮', '肉包', '水', '豆奶', '燕麥奶', '午餐', '晚餐', '早餐', '宵夜', '美食', '口味',
    '食べ', '飲み', 'コーヒー', 'ラテ', 'ケーキ', 'アイス', 'ラーメン', '寿司', '焼き鳥', 'おにぎり', '弁当', '抹茶', 'ほうじ茶', 'ビール'
  ],
  '地點': [
    '東京', '中目黑', '目黑川', '池袋', '新宿', '渋谷', '上野', '大阪', '京都', '北海道', '沖繩', '福岡', '名古屋', '札幌', '日本',
    '香港', '加多利山', '嘉道理道', '何文田', '旺角', '深水埗', '觀塘', '銅鑼灣', '中環', '尖沙咀', '沙田', '粉嶺', '屯門', '荃灣',
    '機場', '車站', '月台', '地鐵', '新幹線', '酒店', '前台', '居酒屋', '咖啡店', 'cafe', '便利店', '藥妝店', '迪士尼', '樂園',
    '世界市集', '手作工坊', '警崗', '交番', '離境', '免稅店', '百貨', '商場', '東口', '西口', '南口', '北口', '十字路口', '景點', '行程', '旅遊', '旅行',
    '駅', '空港', 'ホテル', 'カフェ', 'コンビニ', '居酒屋', '交番', 'ディズニー', '池袋', '新宿', '渋谷', '中目黒'
  ],
  '美妝': [
    '美妝', '化妝', '護膚', '妝容', '粉底', '氣墊', '遮瑕', '胭脂', '腮紅', '眼影', '眼線', '睫毛', '眉筆',
    '唇膏', '潤唇膏', '口紅', '防曬', '面膜', '保濕', '化妝水', '爽膚水', '乳液', '面霜', '精華', '美容液',
    '卸妝', '洗面', '潔面', '香水', '髮型', '染髮', '洗頭水', '護髮素', '美容', '透明感', '個人色彩',
    '化粧水', '乳液', '美容液', '日焼け止め', 'リップ', 'マスクパック', 'スキンケア', 'クレンジング', 'シャンプー'
  ],
  '藥品': [
    '藥', '眼藥水', '感冒藥', '止痛藥', '腸胃藥', '胃藥', '暈浪丸', '暈車藥', '喉糖', '潤喉糖', '退熱貼',
    '鎮痛貼', '貼布', '膏藥', '膠布', '創可貼', '維他命', '保健品', '藥房', '藥局', '醫藥', '發燒', '頭痛', '頭暈', '生髮', '脫髮',
    '目薬', '風邪薬', '鎮痛剤', '胃腸薬', '湿布', '絆創膏', 'のど飴', '薬局', '病院'
  ],
  '用品': [
    '用品', '日用品', '行李', '行李箱', '背囊', '袋', '膠袋', '環保袋', '密封袋', '雨傘', '遮', '毛巾', '浴巾',
    '牙刷', '牙膏', '風筒', '充電器', '行動電源', '尿袋', '插座', '轉換插', 'wi-fi', 'sim卡', '電話卡', '手機', '相機',
    '手信', '紀念品', '鎖匙扣', '公仔', '爆谷桶', '筷子', '匙羹', '飲管', '紙巾', '濕紙巾', '口罩', '電器', '家電', '梳',
    '荷物', 'スーツケース', 'レジ袋', 'エコバッグ', 'タオル', '歯ブラシ', 'コンセント', 'バッテリー', 'お土産', 'スマホ', '傘'
  ],
  '時裝': [
    '時裝', '穿搭', '著衫', '衫', '衣服', '服裝', '外套', '大衣', '羽絨', '冷衫', '毛衣', '衛衣', '恤衫', 't恤',
    '褲', '牛仔褲', '裙', '連身裙', '鞋', '波鞋', '靴', '拖鞋', '襪', '帽', '頭箍', '圍巾', '頸巾', '手袋', '銀包', '飾物',
    '古著', '疊穿', '洋蔥式', '時尚', '買衫',
    '服', '重ね着', 'カチューシャ', '財布', 'ファッション', '古着'
  ]
};

window.classifyMisakiDiaryTags = function({ text = '', category = '', sourceType = '', existingTags = [] } = {}) {
  const tagSet = new Set();
  const raw = String(text || '');
  const lower = raw.toLowerCase();

  // Preserve valid explicit non-fallback tags
  if (Array.isArray(existingTags)) {
    existingTags.forEach(t => {
      if (t && t !== '話題' && ['食物', '地點', '語音', '美妝', '藥品', '用品', '時裝'].includes(t)) {
        tagSet.add(t);
      }
    });
  }

  if (sourceType === 'voice_jp' || category === '日文足跡' || category === '語音' || raw.includes('【已掌握】') || raw.includes('【待加強】')) {
    tagSet.add('語音');
  }

  Object.entries(window.MISAKI_DIARY_TAG_RULES).forEach(([tagName, kwList]) => {
    if (kwList.some(kw => lower.includes(String(kw).toLowerCase()))) {
      tagSet.add(tagName);
    }
  });

  if (tagSet.size === 0) {
    tagSet.add('話題');
  }
  return Array.from(tagSet);
};

window.normalizeDiaryRecordTags = function(item) {
  if (!item || typeof item !== 'object') return item;
  const combinedText = `${item.summary || ''} ${item.jpPhrase || ''} ${(Array.isArray(item.keywords) ? item.keywords.join(' ') : '')}`;
  const computedTags = window.classifyMisakiDiaryTags({
    text: combinedText,
    category: item.category || '',
    existingTags: Array.isArray(item.tags) ? item.tags : []
  });
  return {
    ...item,
    tags: computedTags,
    category: computedTags[0]
  };
};

window.upsertMisakiDiaryEntry = function({ category = '', tags = [], sourceType = '', diaryText, tagKey = '', jpPhrase = '', status = '', keywords = [] }) {
  if (!window.isMisakiMemoryEnabled()) return null;
  const cleanDiary = String(diaryText || '').trim();
  if (!cleanDiary) return null;

  const list = window.getMisakiMemoryRecords();
  const timeStr = window._formatDiaryTimestamp();
  const combinedSource = `${cleanDiary} ${jpPhrase} ${(Array.isArray(keywords) ? keywords.join(' ') : '')}`;

  if (tagKey) {
    const existingIdx = list.findIndex(item => item.tagKey === tagKey);
    if (existingIdx !== -1) {
      const mergedTags = window.classifyMisakiDiaryTags({
        text: combinedSource,
        category,
        sourceType,
        existingTags: [...(list[existingIdx].tags || []), ...(Array.isArray(tags) ? tags : [])]
      });
      const updated = {
        ...list[existingIdx],
        tags: mergedTags,
        category: mergedTags[0],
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

  const finalTags = window.classifyMisakiDiaryTags({
    text: combinedSource,
    category,
    sourceType,
    existingTags: tags
  });

  const newRecord = {
    id: 'diary_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    tags: finalTags,
    category: finalTags[0],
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
      category: '語音',
      sourceType: 'voice_jp',
      tagKey: `jp_${targetJp}`,
      jpPhrase: targetJp,
      status: '已掌握',
      diaryText: `【已掌握】你已經好自然咁講出「${targetJp}」，發音清晰又有禮貌，下次可以挑戰進階講法！`,
      keywords: [targetJp]
    });
  }

  if (evalResult.grade === 'B' && cleanSpoken && !window._isNoisyOrTruncatedFragment(cleanSpoken)) {
    return window.upsertMisakiDiaryEntry({
      category: '語音',
      sourceType: 'voice_jp',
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

window._isSuspiciousHallucinatedTurn = function(turn) {
  if (!turn || typeof turn !== 'object') return true;
  const chat = String(turn.cantonese_chat || '');
  const jp = String(turn.japanese_demo || '');
  // 攔截常見 AI 錯譯幻覺（例如將檸檬茶亂譯做 レモンチャイ 或 熱レモン茶）
  if (/(レモンチャイ|熱レモン茶|凍レモン茶)/.test(chat + jp)) return true;
  return false;
};

window.findLearnedTopicDirectReply = function(userText) {
  if (!window.isMisakiMemoryEnabled()) return null;
  const q = String(userText || '').trim().replace(/[？?！!。．]+$/g, '');
  if (q.length < 3) return null;
  try {
    const rawCache = localStorage.getItem(window.MISAKI_LEARNED_CACHE_KEY);
    const cache = rawCache ? JSON.parse(rawCache) : [];
    if (!Array.isArray(cache) || !cache.length) return null;
    const validCache = cache.filter(item => item && item.turn && !window._isSuspiciousHallucinatedTurn(item.turn));
    if (validCache.length !== cache.length) {
      localStorage.setItem(window.MISAKI_LEARNED_CACHE_KEY, JSON.stringify(validCache));
    }
    const hit = validCache.find(item => item.question === q || (item.question.length >= 4 && q.includes(item.question)));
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

// 12 場景 × 30 詞彙翻譯庫（共 360 個實用詞彙，版本 1.7.4）
window.MISAKI_SCENE_360_VOCAB = {
  "1": [
    [
      "散步",
      "散歩",
      "sanpo",
      "【同行口語】散步、行下",
      "散歩しようよ。",
      "一齊散下步啦。"
    ],
    [
      "微風",
      "そよ風",
      "soyokaze",
      "【同行口語】微風",
      "そよ風が気持ちいいね。",
      "微風吹過好舒服呢。"
    ],
    [
      "櫻花",
      "桜",
      "sakura",
      "【同行口語】櫻花",
      "桜がきれいだね。",
      "櫻花好靚呢。"
    ],
    [
      "河岸",
      "川沿い",
      "kawazoi",
      "【同行口語】河邊／河岸",
      "川沿いを歩こう。",
      "沿住河邊行啦。"
    ],
    [
      "橋",
      "橋",
      "hashi",
      "【同行口語】橋",
      "あの橋を渡ろう。",
      "我哋過對面嗰條橋啦。"
    ],
    [
      "路牌",
      "案内板",
      "annaiban",
      "【對外丁寧語】路牌／指示牌",
      "案内板はどこですか？",
      "請問指示牌喺邊度？"
    ],
    [
      "斑馬線",
      "横断歩道",
      "ōdanhodō",
      "【對外丁寧語】斑馬線",
      "横断歩道を渡ります。",
      "行過斑馬線。"
    ],
    [
      "紅綠燈",
      "信号",
      "shingō",
      "【同行口語】紅綠燈／交通燈",
      "信号が青になったよ。",
      "轉綠燈喇。"
    ],
    [
      "咖啡店",
      "カフェ",
      "kafe",
      "【同行口語】咖啡店",
      "カフェで休もうか？",
      "去咖啡店抖下好唔好？"
    ],
    [
      "雜貨店",
      "雑貨屋",
      "zakkaya",
      "【同行口語】雜貨小店",
      "かわいい雑貨屋だね。",
      "好得意嘅雜貨店呢。"
    ],
    [
      "選物店",
      "セレクトショップ",
      "serekuto shoppu",
      "【同行口語】選物店",
      "セレクトショップに寄ろう。",
      "順路去選物店睇下。"
    ],
    [
      "藝廊",
      "ギャラリー",
      "gyararī",
      "【同行口語】畫廊／藝廊",
      "ギャラリーを見てみよう。",
      "入去藝廊睇下啦。"
    ],
    [
      "黃昏",
      "夕方",
      "yūgata",
      "【同行口語】黃昏／傍晚",
      "夕方の空がきれい。",
      "黃昏個天好靚。"
    ],
    [
      "街燈",
      "街灯",
      "gaitō",
      "【同行口語】街燈",
      "街灯がついたね。",
      "街燈著晒喇呢。"
    ],
    [
      "自拍",
      "自撮り",
      "jidori",
      "【同行口語】自拍",
      "自撮りしようよ！",
      "一齊自拍啦！"
    ],
    [
      "合照",
      "一緒に写真",
      "issho ni shashin",
      "【同行口語】合照",
      "一緒に写真を撮ろう！",
      "一齊影張合照啦！"
    ],
    [
      "排隊",
      "並ぶ",
      "narabu",
      "【同行口語】排隊",
      "ちょっと並ぼうか。",
      "排一陣隊好唔好？"
    ],
    [
      "人氣店",
      "人気店",
      "ninkiten",
      "【同行口語】人氣店",
      "そこ、人気店なんだよ。",
      "嗰間係人氣店嚟㗎。"
    ],
    [
      "巷仔",
      "路地",
      "roji",
      "【同行口語】小巷／巷仔",
      "この路地を入ってみよう。",
      "轉入呢條小巷睇下。"
    ],
    [
      "地圖",
      "地図",
      "chizu",
      "【對外丁寧語】地圖",
      "地図を見てもいいですか？",
      "可以睇下地圖嗎？"
    ],
    [
      "方向",
      "方向",
      "hōkō",
      "【對外丁寧語】方向",
      "駅はどちらの方向ですか？",
      "車站係邊個方向？"
    ],
    [
      "轉左",
      "左に曲がる",
      "hidari ni magaru",
      "【對外丁寧語】轉左",
      "左に曲がってください。",
      "請向左手邊轉彎。"
    ],
    [
      "轉右",
      "右に曲がる",
      "migi ni magaru",
      "【對外丁寧語】轉右",
      "右に曲がってください。",
      "請向右手邊轉彎。"
    ],
    [
      "直行",
      "まっすぐ行く",
      "massugu iku",
      "【對外丁寧語】直行",
      "まっすぐ行ってください。",
      "請一直直行。"
    ],
    [
      "休息",
      "休憩",
      "kyūkei",
      "【同行口語】休息／抖下",
      "ちょっと休憩しよう。",
      "休息一陣先啦。"
    ],
    [
      "口渴",
      "のどが渇いた",
      "nodo ga kawaita",
      "【同行口語】口渴",
      "のどが渇いたね。",
      "好口渴呢。"
    ],
    [
      "天氣",
      "天気",
      "tenki",
      "【同行口語】天氣",
      "今日はいい天気だね。",
      "今日天氣好好呢。"
    ],
    [
      "晴天",
      "晴れ",
      "hare",
      "【同行口語】晴天",
      "明日は晴れかな？",
      "聽日會唔會好天？"
    ],
    [
      "陰天",
      "曇り",
      "kumori",
      "【同行口語】陰天",
      "今日は曇りだね。",
      "今日陰天呢。"
    ],
    [
      "落雨",
      "雨",
      "ame",
      "【同行口語】落雨",
      "雨が降ってきたよ。",
      "開始落雨喇。"
    ]
  ],
  "2": [
    [
      "藍莓芝士蛋糕",
      "ブルーベリーチーズケーキ",
      "burūberī chīzukēki",
      "【點餐詞彙】藍莓芝士蛋糕",
      "ブルーベリーチーズケーキをください。",
      "唔該畀一件藍莓芝士蛋糕我。"
    ],
    [
      "抹茶拿鐵",
      "抹茶ラテ",
      "matcha rate",
      "【點餐詞彙】抹茶拿鐵",
      "抹茶ラテを一つください。",
      "唔該畀一杯抹茶拿鐵。"
    ],
    [
      "手沖咖啡",
      "ハンドドリップコーヒー",
      "hando dorippu kōhī",
      "【點餐詞彙】手沖咖啡",
      "ハンドドリップコーヒーはありますか？",
      "請問有冇手沖咖啡？"
    ],
    [
      "美式咖啡",
      "アメリカーノ",
      "amerikāno",
      "【點餐詞彙】美式咖啡",
      "アメリカーノをください。",
      "唔該畀一杯美式咖啡。"
    ],
    [
      "卡布奇諾",
      "カプチーノ",
      "kapuchīno",
      "【點餐詞彙】卡布奇諾",
      "カプチーノを一つください。",
      "唔該畀一杯卡布奇諾。"
    ],
    [
      "鮮奶咖啡",
      "カフェラテ",
      "kafe rate",
      "【點餐詞彙】鮮奶咖啡／拿鐵",
      "カフェラテをお願いします。",
      "唔該要一杯拿鐵。"
    ],
    [
      "燕麥奶",
      "オーツミルク",
      "ōtsu miruku",
      "【點餐詞彙】燕麥奶",
      "オーツミルクに変更できますか？",
      "可以轉做燕麥奶嗎？"
    ],
    [
      "豆奶",
      "豆乳",
      "tōnyū",
      "【點餐詞彙】豆奶／豆漿",
      "豆乳に変えてください。",
      "唔該幫我轉做豆奶。"
    ],
    [
      "少甜",
      "甘さ控えめ",
      "amasa hikaeme",
      "【點餐詞彙】少甜／微甜",
      "甘さ控えめでお願いします。",
      "唔該少甜。"
    ],
    [
      "走甜",
      "砂糖なし",
      "satō nashi",
      "【點餐詞彙】走甜／唔加糖",
      "砂糖なしでお願いします。",
      "唔該走甜。"
    ],
    [
      "熱飲",
      "ホット",
      "hotto",
      "【點餐詞彙】熱飲",
      "ホットでお願いします。",
      "唔該要熱飲。"
    ],
    [
      "凍飲",
      "アイス",
      "aisu",
      "【點餐詞彙】凍飲",
      "アイスでお願いします。",
      "唔該要凍飲。"
    ],
    [
      "冰塊",
      "氷",
      "kōri",
      "【點餐詞彙】冰塊",
      "氷少なめでお願いします。",
      "唔該少冰。"
    ],
    [
      "蛋糕卷",
      "ロールケーキ",
      "rōru kēki",
      "【點餐詞彙】蛋糕卷",
      "ロールケーキはおいしいよ。",
      "蛋糕卷好好味㗎。"
    ],
    [
      "士多啤梨蛋糕",
      "いちごショートケーキ",
      "ichigo shōto kēki",
      "【點餐詞彙】士多啤梨忌廉蛋糕",
      "いちごショートケーキをください。",
      "唔該畀件士多啤梨蛋糕我。"
    ],
    [
      "提拉米蘇",
      "ティラミス",
      "tiramisu",
      "【點餐詞彙】提拉米蘇",
      "ティラミスはありますか？",
      "請問有冇提拉米蘇？"
    ],
    [
      "鬆餅",
      "パンケーキ",
      "pankēki",
      "【點餐詞彙】班戟／鬆餅",
      "パンケーキを食べたいな。",
      "好想食鬆餅呀。"
    ],
    [
      "牛角包",
      "クロワッサン",
      "kurowassan",
      "【點餐詞彙】牛角包",
      "クロワッサンを一つください。",
      "唔該畀一個牛角包。"
    ],
    [
      "三文治",
      "サンドイッチ",
      "sandoitchi",
      "【點餐詞彙】三文治",
      "サンドイッチをください。",
      "唔該畀一份三文治我。"
    ],
    [
      "餐牌",
      "メニュー",
      "menyū",
      "【對外丁寧語】餐牌",
      "メニューを見せてもらえますか？",
      "可以畀我睇下餐牌嗎？"
    ],
    [
      "堂食",
      "イートイン",
      "ītoin",
      "【對外丁寧語】堂食／店內享用",
      "イートインでお願いします。",
      "唔該堂食。"
    ],
    [
      "外賣",
      "テイクアウト",
      "teikuauto",
      "【對外丁寧語】外賣／帶走",
      "テイクアウトでお願いします。",
      "唔該外賣帶走。"
    ],
    [
      "靠窗位",
      "窓際の席",
      "madogiwa no seki",
      "【對外丁寧語】靠窗座位",
      "窓際の席は空いていますか？",
      "請問靠窗位有冇空？"
    ],
    [
      "插座",
      "コンセント",
      "konsento",
      "【對外丁寧語】電源插座",
      "コンセントは使えますか？",
      "可以用插座嗎？"
    ],
    [
      "Wi-Fi",
      "Wi-Fi",
      "Waifai",
      "【對外丁寧語】Wi-Fi 網絡",
      "Wi-Fiのパスワードは何ですか？",
      "Wi-Fi 密碼係咩？"
    ],
    [
      "紙巾",
      "紙ナプキン",
      "kami napukin",
      "【對外丁寧語】紙巾",
      "紙ナプキンをいただけますか？",
      "可以畀啲紙巾我嗎？"
    ],
    [
      "糖漿",
      "シロップ",
      "shiroppu",
      "【對外丁寧語】糖漿",
      "シロップをください。",
      "唔該畀啲糖漿我。"
    ],
    [
      "攪拌棒",
      "マドラー",
      "madorā",
      "【對外丁寧語】攪拌棒",
      "マドラーはありますか？",
      "請問有冇攪拌棒？"
    ],
    [
      "飲管",
      "ストロー",
      "sutorō",
      "【對外丁寧語】飲管",
      "ストローをください。",
      "唔該畀支飲管我。"
    ],
    [
      "埋單",
      "お会計",
      "okaikei",
      "【對外丁寧語】埋單／結帳",
      "お会計をお願いします。",
      "唔該埋單。"
    ]
  ],
  "3": [
    [
      "特急列車",
      "特急電車",
      "tokkyū densha",
      "【對外丁寧語】特急列車",
      "特急電車は何番線ですか？",
      "請問特急列車喺幾號月台？"
    ],
    [
      "新幹線",
      "新幹線",
      "Shinkansen",
      "【對外丁寧語】新幹線",
      "新幹線の切符を買いたいです。",
      "我想買新幹線車票。"
    ],
    [
      "利木津巴士",
      "リムジンバス",
      "rimujin basu",
      "【對外丁寧語】機場利木津巴士",
      "リムジンバスの乗り場はどこですか？",
      "請問利木津巴士乘車處喺邊？"
    ],
    [
      "單程票",
      "片道切符",
      "katamichi kippu",
      "【對外丁寧語】單程車票",
      "片道切符を一枚ください。",
      "唔該畀一張單程票。"
    ],
    [
      "來回票",
      "往復切符",
      "ōfuku kippu",
      "【對外丁寧語】來回車票",
      "往復切符はありますか？",
      "請問有冇來回票？"
    ],
    [
      "指定席",
      "指定席",
      "shiteiseki",
      "【對外丁寧語】指定席（對號座位）",
      "指定席をお願いします。",
      "唔該要指定席。"
    ],
    [
      "自由席",
      "自由席",
      "jiyūseki",
      "【對外丁寧語】自由席",
      "自由席はどこですか？",
      "請問自由席喺邊？"
    ],
    [
      "月台",
      "番線",
      "bansen",
      "【對外丁寧語】月台",
      "何番線から出ますか？",
      "由幾號月台開出？"
    ],
    [
      "檢票閘口",
      "改札",
      "kaisatsu",
      "【對外丁寧語】檢票閘口",
      "改札はどこですか？",
      "請問閘口喺邊度？"
    ],
    [
      "交通卡",
      "交通系ICカード",
      "kōtsūkei IC kādo",
      "【對外丁寧語】交通電子卡",
      "交通系ICカードで買えますか？",
      "可以用交通卡畀錢嗎？"
    ],
    [
      "西瓜卡",
      "Suica",
      "Suika",
      "【對外丁寧語】Suica 西瓜卡",
      "Suicaはどこで買えますか？",
      "請問 Suica 喺邊度買？"
    ],
    [
      "增值",
      "チャージ",
      "chāji",
      "【對外丁寧語】增值",
      "チャージをお願いします。",
      "唔該幫我增值。"
    ],
    [
      "餘額",
      "残高",
      "zandaka",
      "【對外丁寧語】餘額",
      "残高を確認したいです。",
      "我想查下餘額。"
    ],
    [
      "頭等車廂",
      "グリーン車",
      "gurīnsha",
      "【對外丁寧語】頭等／綠色車廂",
      "グリーン車の席はありますか？",
      "請問有冇綠色車廂座位？"
    ],
    [
      "行李架",
      "荷物棚",
      "nimotsudana",
      "【對外丁寧語】行李架",
      "大きい荷物はどこに置きますか？",
      "大件行李放喺邊度？"
    ],
    [
      "班次",
      "本数",
      "honsū",
      "【對外丁寧語】班次",
      "一時間に何本ありますか？",
      "一小時有幾多班車？"
    ],
    [
      "首班車",
      "始発",
      "shihatsu",
      "【對外丁寧語】首班車",
      "始発は何時ですか？",
      "首班車幾點開？"
    ],
    [
      "尾班車",
      "終電",
      "shūden",
      "【對外丁寧語】尾班車",
      "終電は何時ですか？",
      "尾班車幾點？"
    ],
    [
      "轉車",
      "乗り換え",
      "norikae",
      "【對外丁寧語】轉車",
      "どこで乗り換えますか？",
      "喺邊度轉車？"
    ],
    [
      "直達",
      "直通",
      "chokutsū",
      "【對外丁寧語】直達／直通",
      "この電車は直通ですか？",
      "呢班車係咪直達？"
    ],
    [
      "東京站",
      "東京駅",
      "Tōkyō-eki",
      "【對外丁寧語】東京站",
      "東京駅までいくらですか？",
      "去東京站幾多錢？"
    ],
    [
      "新宿站",
      "新宿駅",
      "Shinjuku-eki",
      "【對外丁寧語】新宿站",
      "新宿駅に行きたいです。",
      "我想去新宿站。"
    ],
    [
      "上野站",
      "上野駅",
      "Ueno-eki",
      "【對外丁寧語】上野站",
      "上野駅まで一本ですか？",
      "去上野站係咪直達唔使轉？"
    ],
    [
      "渋谷站",
      "渋谷駅",
      "Shibuya-eki",
      "【對外丁寧語】渋谷站",
      "渋谷駅は何番線ですか？",
      "去渋谷站喺幾號月台？"
    ],
    [
      "池袋站",
      "池袋駅",
      "Ikebukuro-eki",
      "【對外丁寧語】池袋站",
      "池袋駅までの切符をください。",
      "唔該畀張去池袋站嘅車票。"
    ],
    [
      "乘車處",
      "乗り場",
      "noriba",
      "【對外丁寧語】乘車處",
      "バスの乗り場はどこですか？",
      "請問巴士乘車處喺邊？"
    ],
    [
      "候車室",
      "待合室",
      "machiaishitsu",
      "【對外丁寧語】候車室",
      "待合室はどこですか？",
      "請問候車室喺邊？"
    ],
    [
      "售票機",
      "券売機",
      "kenbaiki",
      "【對外丁寧語】自動售票機",
      "券売機で買えますか？",
      "可以喺售票機買嗎？"
    ],
    [
      "路線圖",
      "路線図",
      "rosenzu",
      "【對外丁寧語】路線圖",
      "路線図を見てもいいですか？",
      "可以睇下路線圖嗎？"
    ],
    [
      "到達時間",
      "到着時間",
      "tōchaku jikan",
      "【對外丁寧語】到達時間",
      "到着時間は何時ですか？",
      "預計幾點到達？"
    ]
  ],
  "4": [
    [
      "東口",
      "東口",
      "higashiguchi",
      "【對外丁寧語】東出口",
      "東口はどちらですか？",
      "請問東口喺邊個方向？"
    ],
    [
      "西口",
      "西口",
      "nishiguchi",
      "【對外丁寧語】西出口",
      "西口へはどう行きますか？",
      "去西口點行？"
    ],
    [
      "南口",
      "南口",
      "minamiguchi",
      "【對外丁寧語】南出口",
      "南口は近いですか？",
      "南口近唔近？"
    ],
    [
      "北口",
      "北口",
      "kitaguchi",
      "【對外丁寧語】北出口",
      "北口はどこですか？",
      "請問北口喺邊度？"
    ],
    [
      "中央口",
      "中央口",
      "chūōguchi",
      "【對外丁寧語】中央出口",
      "中央口から出られますか？",
      "可以由中央口出嗎？"
    ],
    [
      "十字路口",
      "交差点",
      "kōsaten",
      "【對外丁寧語】十字路口",
      "次の交差点を右ですか？",
      "係咪下個十字路口轉右？"
    ],
    [
      "行人天橋",
      "歩道橋",
      "hodōkyō",
      "【對外丁寧語】行人天橋",
      "歩道橋を渡りますか？",
      "要唔要行行人天橋？"
    ],
    [
      "地下街",
      "地下街",
      "chikagai",
      "【對外丁寧語】地下街",
      "地下街を通れますか？",
      "可以行地下街過去嗎？"
    ],
    [
      "百貨公司",
      "デパート",
      "depāto",
      "【對外丁寧語】百貨公司",
      "近くにデパートはありますか？",
      "請問附近有冇百貨公司？"
    ],
    [
      "電器鋪",
      "家電量販店",
      "kaden ryōhanten",
      "【對外丁寧語】大型電器店",
      "家電量販店はどちらですか？",
      "請問電器鋪喺邊個方向？"
    ],
    [
      "動漫店",
      "アニメショップ",
      "anime shoppu",
      "【同行口語】動漫商店",
      "アニメショップに行きたいな。",
      "好想去動漫店睇下。"
    ],
    [
      "夾公仔機",
      "クレーンゲーム",
      "kurēn gēmu",
      "【同行口語】夾公仔機",
      "クレーンゲームやってみよう！",
      "試下夾公仔啦！"
    ],
    [
      "扭蛋機",
      "ガチャガチャ",
      "gachagacha",
      "【同行口語】扭蛋機",
      "ガチャガチャがあるよ！",
      "嗰度有扭蛋機喎！"
    ],
    [
      "便利店",
      "コンビニ",
      "konbini",
      "【同行口語】便利店",
      "コンビニはどこにある？",
      "便利店喺邊度？"
    ],
    [
      "藥妝店",
      "ドラッグストア",
      "doraggusutoa",
      "【對外丁寧語】藥妝店",
      "近くにドラッグストアはありますか？",
      "請問附近有冇藥妝店？"
    ],
    [
      "的士站",
      "タクシー乗り場",
      "takushī noriba",
      "【對外丁寧語】的士站",
      "タクシー乗り場はどこですか？",
      "請問的士站喺邊度？"
    ],
    [
      "巴士站",
      "バス停",
      "basutei",
      "【對外丁寧語】巴士站",
      "一番近いバス停はどこですか？",
      "最近嘅巴士站喺邊？"
    ],
    [
      "升降機",
      "エレベーター",
      "erebētā",
      "【對外丁寧語】升降機",
      "エレベーターはどこですか？",
      "請問升降機喺邊度？"
    ],
    [
      "扶手電梯",
      "エスカレーター",
      "esukarētā",
      "【對外丁寧語】扶手電梯",
      "エスカレーターはありますか？",
      "請問有冇扶手電梯？"
    ],
    [
      "樓梯",
      "階段",
      "kaidan",
      "【對外丁寧語】樓梯",
      "階段を下ります。",
      "行樓梯落去。"
    ],
    [
      "地鐵站",
      "地下鉄の駅",
      "chikatetsu no eki",
      "【對外丁寧語】地鐵站",
      "地下鉄の駅はどこですか？",
      "請問地鐵站喺邊度？"
    ],
    [
      "轉乘",
      "乗り換え",
      "norikae",
      "【對外丁寧語】轉乘",
      "乗り換えは簡単ですか？",
      "轉車方唔方便？"
    ],
    [
      "步行時間",
      "徒歩時間",
      "toho jikan",
      "【對外丁寧語】步行時間",
      "徒歩何分くらいですか？",
      "步行大概要幾多分鐘？"
    ],
    [
      "幾多分鐘",
      "何分",
      "nanpun",
      "【對外丁寧語】幾多分鐘",
      "歩いて何分ですか？",
      "行過去要幾多分鐘？"
    ],
    [
      "附近",
      "近く",
      "chikaku",
      "【對外丁寧語】附近",
      "この近くにカフェはありますか？",
      "呢附近有冇咖啡店？"
    ],
    [
      "對面",
      "向かい側",
      "mukaigawa",
      "【對外丁寧語】對面",
      "道路の向かい側ですか？",
      "係咪喺馬路對面？"
    ],
    [
      "隔離",
      "隣",
      "tonari",
      "【同行口語】隔離／旁邊",
      "駅の隣にあるよ。",
      "就喺車站隔離㗎。"
    ],
    [
      "轉角",
      "角",
      "kado",
      "【對外丁寧語】轉角",
      "角を曲がってください。",
      "請喺轉角位轉彎。"
    ],
    [
      "地標",
      "目印",
      "mejirushi",
      "【對外丁寧語】地標／標誌",
      "何か目印はありますか？",
      "有冇咩明顯地標？"
    ],
    [
      "迷路",
      "道に迷う",
      "michi ni mayou",
      "【同行口語】蕩失路／迷路",
      "ちょっと道に迷っちゃった。",
      "好似有啲蕩失路呀。"
    ]
  ],
  "5": [
    [
      "辦理入住",
      "チェックイン",
      "chekkuin",
      "【對外丁寧語】辦理入住",
      "チェックインをお願いします。",
      "唔該我想辦理入住。"
    ],
    [
      "退房",
      "チェックアウト",
      "chekkuauto",
      "【對外丁寧語】退房",
      "チェックアウトは何時までですか？",
      "請問退房到幾點？"
    ],
    [
      "預約編號",
      "予約番号",
      "yoyaku bangō",
      "【對外丁寧語】預約編號",
      "予約番号はこれです。",
      "呢個係我嘅預約編號。"
    ],
    [
      "護照",
      "パスポート",
      "pasupōto",
      "【對外丁寧語】護照",
      "パスポートはこちらです。",
      "護照喺呢度。"
    ],
    [
      "房卡",
      "ルームキー",
      "rūmu kī",
      "【對外丁寧語】房卡／門匙",
      "ルームキーをいただけますか？",
      "可以畀張房卡我嗎？"
    ],
    [
      "密碼",
      "パスワード",
      "pasuwādo",
      "【對外丁寧語】密碼",
      "Wi-Fiのパスワードは何ですか？",
      "Wi-Fi 密碼係幾多？"
    ],
    [
      "電梯",
      "エレベーター",
      "erebētā",
      "【對外丁寧語】電梯／升降機",
      "エレベーターはどこですか？",
      "請問電梯喺邊度？"
    ],
    [
      "高樓層",
      "上の階",
      "ue no kai",
      "【對外丁寧語】高樓層",
      "上の階はありますか？",
      "請問有冇高啲嘅樓層？"
    ],
    [
      "低樓層",
      "下の階",
      "shita no kai",
      "【對外丁寧語】低樓層",
      "下の階をお願いできますか？",
      "可以安排低啲嘅樓層嗎？"
    ],
    [
      "安靜房間",
      "静かな部屋",
      "shizuka na heya",
      "【對外丁寧語】安靜嘅房間",
      "静かな部屋をお願いします。",
      "唔該安排安靜啲嘅房間。"
    ],
    [
      "非吸煙房",
      "禁煙ルーム",
      "kin’en rūmu",
      "【對外丁寧語】非吸煙房",
      "禁煙ルームで予約しています。",
      "我訂咗非吸煙房。"
    ],
    [
      "吸煙房",
      "喫煙ルーム",
      "kitsuen rūmu",
      "【對外丁寧語】吸煙房",
      "喫煙ルームはありますか？",
      "請問有冇吸煙房？"
    ],
    [
      "雙人床",
      "ダブルベッド",
      "daburu beddo",
      "【對外丁寧語】雙人床",
      "ダブルベッドの部屋ですか？",
      "係咪雙人床房？"
    ],
    [
      "兩張單人床",
      "ツインルーム",
      "tsuin rūmu",
      "【對外丁寧語】雙床房（兩張單人床）",
      "ツインルームに変更できますか？",
      "可以轉做雙床房嗎？"
    ],
    [
      "加床",
      "エキストラベッド",
      "ekisutora beddo",
      "【對外丁寧語】加床",
      "ベッドを追加できますか？",
      "可以加一張床嗎？"
    ],
    [
      "兒童牙刷",
      "子供用歯ブラシ",
      "kodomoyō haburashi",
      "【對外丁寧語】兒童牙刷",
      "子供用歯ブラシはありますか？",
      "請問有冇兒童牙刷？"
    ],
    [
      "兒童拖鞋",
      "子供用スリッパ",
      "kodomoyō surippa",
      "【對外丁寧語】兒童拖鞋",
      "子供用スリッパをください。",
      "唔該畀對兒童拖鞋我。"
    ],
    [
      "浴巾",
      "バスタオル",
      "basutaoru",
      "【對外丁寧語】浴巾",
      "バスタオルをもう一枚ください。",
      "唔該畀多一條浴巾我。"
    ],
    [
      "毛巾",
      "タオル",
      "taoru",
      "【對外丁寧語】毛巾",
      "タオルをいただけますか？",
      "可以畀啲毛巾我嗎？"
    ],
    [
      "風筒",
      "ドライヤー",
      "doraiyā",
      "【對外丁寧語】風筒／吹風機",
      "部屋にドライヤーはありますか？",
      "請問房入面有冇風筒？"
    ],
    [
      "冷氣",
      "エアコン",
      "eakon",
      "【對外丁寧語】冷氣／空調",
      "エアコンの使い方を教えてください。",
      "可以教我冷氣點用嗎？"
    ],
    [
      "暖氣",
      "暖房",
      "danbō",
      "【對外丁寧語】暖氣",
      "暖房をつけてもいいですか？",
      "可以開暖氣嗎？"
    ],
    [
      "寄存行李",
      "荷物を預ける",
      "nimotsu o azukeru",
      "【對外丁寧語】寄存行李",
      "荷物を預かってもらえますか？",
      "可以幫我寄存行李嗎？"
    ],
    [
      "領取行李",
      "荷物を受け取る",
      "nimotsu o uketoru",
      "【對外丁寧語】領取行李",
      "荷物を引き取りに来ました。",
      "我嚟拎返寄存嘅行李。"
    ],
    [
      "早餐券",
      "朝食券",
      "chōshokuken",
      "【對外丁寧語】早餐券",
      "朝食券は必要ですか？",
      "早餐要唔要早餐券？"
    ],
    [
      "早餐時間",
      "朝食の時間",
      "chōshoku no jikan",
      "【對外丁寧語】早餐時間",
      "朝食は何時からですか？",
      "早餐幾點開始？"
    ],
    [
      "自助餐",
      "ビュッフェ",
      "byuffe",
      "【對外丁寧語】自助餐",
      "朝食はビュッフェですか？",
      "早餐係咪自助餐？"
    ],
    [
      "自動販賣機",
      "自動販売機",
      "jidō hanbaiki",
      "【對外丁寧語】自動販賣機",
      "自動販売機はどこにありますか？",
      "請問自動販賣機喺邊？"
    ],
    [
      "製冰機",
      "製氷機",
      "seihyōki",
      "【對外丁寧語】製冰機",
      "製氷機は何階ですか？",
      "製冰機喺幾樓？"
    ],
    [
      "代叫的士",
      "タクシーを呼ぶ",
      "takushī o yobu",
      "【對外丁寧語】代叫的士",
      "タクシーを呼んでもらえますか？",
      "可以幫我叫架的士嗎？"
    ]
  ],
  "6": [
    [
      "串燒拼盤",
      "焼き鳥の盛り合わせ",
      "yakitori no moriawase",
      "【對外丁寧語】串燒拼盤",
      "焼き鳥の盛り合わせをください。",
      "唔該畀一份串燒拼盤。"
    ],
    [
      "鹽燒",
      "塩",
      "shio",
      "【對外丁寧語】鹽燒",
      "塩でお願いします。",
      "唔該要鹽燒。"
    ],
    [
      "醬燒",
      "タレ",
      "tare",
      "【對外丁寧語】醬燒／醬汁",
      "タレでお願いします。",
      "唔該要醬燒。"
    ],
    [
      "雞翼",
      "手羽先",
      "tebasaki",
      "【對外丁寧語】雞翼",
      "手羽先を二本ください。",
      "唔該畀兩串雞翼。"
    ],
    [
      "雞皮",
      "鶏皮",
      "torikawa",
      "【對外丁寧語】雞皮",
      "鶏皮はおいしいですか？",
      "雞皮好唔好食？"
    ],
    [
      "雞軟骨",
      "なんこつ",
      "nankotsu",
      "【對外丁寧語】雞軟骨",
      "なんこつをください。",
      "唔該畀串雞軟骨。"
    ],
    [
      "免治雞肉棒",
      "つくね",
      "tsukune",
      "【對外丁寧語】免治雞肉棒",
      "つくねを二つください。",
      "唔該畀兩串免治雞肉棒。"
    ],
    [
      "五花腩",
      "豚バラ",
      "butabara",
      "【對外丁寧語】五花腩",
      "豚バラをください。",
      "唔該畀串五花腩。"
    ],
    [
      "牛舌",
      "牛タン",
      "gyūtan",
      "【對外丁寧語】牛舌",
      "牛タンはありますか？",
      "請問有冇牛舌？"
    ],
    [
      "唐揚炸雞",
      "唐揚げ",
      "karaage",
      "【對外丁寧語】日式炸雞",
      "唐揚げを一つください。",
      "唔該畀一份日式炸雞。"
    ],
    [
      "枝豆",
      "枝豆",
      "edamame",
      "【對外丁寧語】枝豆",
      "枝豆をお願いします。",
      "唔該要枝豆。"
    ],
    [
      "玉子燒",
      "玉子焼き",
      "tamagoyaki",
      "【對外丁寧語】日式玉子燒",
      "玉子焼きをください。",
      "唔該畀份玉子燒。"
    ],
    [
      "薯仔沙律",
      "ポテトサラダ",
      "poteto sarada",
      "【對外丁寧語】薯仔沙律",
      "ポテトサラダをください。",
      "唔該畀份薯仔沙律。"
    ],
    [
      "刺身拼盤",
      "刺身盛り合わせ",
      "sashimi moriawase",
      "【對外丁寧語】刺身拼盤",
      "刺身盛り合わせをください。",
      "唔該畀份刺身拼盤。"
    ],
    [
      "三文魚",
      "サーモン",
      "sāmon",
      "【對外丁寧語】三文魚",
      "サーモンが好きです。",
      "我鍾意食三文魚。"
    ],
    [
      "吞拿魚",
      "マグロ",
      "maguro",
      "【對外丁寧語】吞拿魚",
      "マグロをください。",
      "唔該畀份吞拿魚。"
    ],
    [
      "燒飯糰",
      "焼きおにぎり",
      "yaki onigiri",
      "【對外丁寧語】燒飯糰",
      "焼きおにぎりをください。",
      "唔該畀個燒飯糰。"
    ],
    [
      "茶漬飯",
      "お茶漬け",
      "ochazuke",
      "【對外丁寧語】茶漬飯",
      "お茶漬けを食べたいです。",
      "我想食茶漬飯。"
    ],
    [
      "拉麵",
      "ラーメン",
      "rāmen",
      "【對外丁寧語】拉麵",
      "締めにラーメンを食べよう。",
      "食碗拉麵做收尾啦。"
    ],
    [
      "生啤酒",
      "生ビール",
      "nama bīru",
      "【對外丁寧語】生啤酒",
      "生ビールを一つください。",
      "唔該畀一杯生啤。"
    ],
    [
      "梅酒",
      "梅酒",
      "umeshu",
      "【對外丁寧語】梅酒",
      "梅酒をロックでください。",
      "唔該畀杯加冰梅酒。"
    ],
    [
      "清酒",
      "日本酒",
      "Nihonshu",
      "【對外丁寧語】日本清酒",
      "おすすめの日本酒はありますか？",
      "請問有冇推介清酒？"
    ],
    [
      "威士忌梳打",
      "ハイボール",
      "haibōru",
      "【對外丁寧語】Highball（威士忌梳打）",
      "ハイボールをください。",
      "唔該畀杯 Highball。"
    ],
    [
      "烏龍茶",
      "ウーロン茶",
      "ūroncha",
      "【對外丁寧語】烏龍茶",
      "ウーロン茶を一つください。",
      "唔該畀杯烏龍茶。"
    ],
    [
      "可樂",
      "コーラ",
      "kōra",
      "【對外丁寧語】可樂",
      "コーラをください。",
      "唔該畀杯可樂。"
    ],
    [
      "走冰",
      "氷なし",
      "kōri nashi",
      "【對外丁寧語】走冰",
      "氷なしでお願いします。",
      "唔該走冰。"
    ],
    [
      "少冰",
      "氷少なめ",
      "kōri sukuname",
      "【對外丁寧語】少冰",
      "氷少なめでお願いします。",
      "唔該少冰。"
    ],
    [
      "前菜小食",
      "お通し",
      "otōshi",
      "【對外丁寧語】前菜小食",
      "お通しは何ですか？",
      "請問呢個前菜小食係咩？"
    ],
    [
      "禁煙席",
      "禁煙席",
      "kin’enseki",
      "【對外丁寧語】禁煙座位",
      "禁煙席はありますか？",
      "請問有冇禁煙座位？"
    ],
    [
      "埋單",
      "お会計",
      "okaikei",
      "【對外丁寧語】埋單",
      "お会計をお願いします。",
      "唔該埋單。"
    ]
  ],
  "7": [
    [
      "飯糰",
      "おにぎり",
      "onigiri",
      "【對外丁寧語】飯糰",
      "おにぎりを二つください。",
      "唔該畀兩個飯糰。"
    ],
    [
      "三文治",
      "サンドイッチ",
      "sandoitchi",
      "【對外丁寧語】三文治",
      "サンドイッチを買います。",
      "我買呢份三文治。"
    ],
    [
      "便當",
      "お弁当",
      "obentō",
      "【對外丁寧語】便當",
      "お弁当を温めてください。",
      "唔該幫我叮熱個便當。"
    ],
    [
      "叮熱",
      "温める",
      "atatameru",
      "【對外丁寧語】叮熱／加熱",
      "温めてもらえますか？",
      "可以幫我叮熱嗎？"
    ],
    [
      "關東煮",
      "おでん",
      "oden",
      "【對外丁寧語】關東煮",
      "おでんをください。",
      "唔該畀啲關東煮。"
    ],
    [
      "炸雞塊",
      "唐揚げ",
      "karaage",
      "【對外丁寧語】炸雞塊",
      "唐揚げを一つください。",
      "唔該畀一份炸雞塊。"
    ],
    [
      "肉包",
      "肉まん",
      "nikuman",
      "【對外丁寧語】肉包",
      "肉まんを一つください。",
      "唔該畀一個肉包。"
    ],
    [
      "杯麵",
      "カップ麺",
      "kappu men",
      "【對外丁寧語】杯麵",
      "お湯はありますか？",
      "請問有冇熱水？"
    ],
    [
      "沙律",
      "サラダ",
      "sarada",
      "【對外丁寧語】沙律",
      "サラダを買います。",
      "我買呢盒沙律。"
    ],
    [
      "布甸",
      "プリン",
      "purin",
      "【對外丁寧語】布甸",
      "プリンがおいしいよ！",
      "布甸好好食㗎！"
    ],
    [
      "忌廉泡芙",
      "シュークリーム",
      "shū kurīmu",
      "【對外丁寧語】忌廉泡芙",
      "シュークリームをください。",
      "唔該畀個忌廉泡芙。"
    ],
    [
      "瑞士卷",
      "ロールケーキ",
      "rōru kēki",
      "【對外丁寧語】瑞士卷",
      "ロールケーキを買おう。",
      "買條瑞士卷食啦。"
    ],
    [
      "雪糕筒",
      "ソフトクリーム",
      "sofuto kurīmu",
      "【對外丁寧語】軟雪糕／雪糕筒",
      "アイスを買って帰ろう。",
      "買支雪糕返去食啦。"
    ],
    [
      "牛奶雪條",
      "アイスバー",
      "aisu bā",
      "【對外丁寧語】雪條",
      "ミルクアイスがおいしいね。",
      "牛奶雪條好味呢。"
    ],
    [
      "樽裝水",
      "ペットボトルの水",
      "petto botoru no mizu",
      "【對外丁寧語】樽裝水",
      "水をください。",
      "唔該畀支水我。"
    ],
    [
      "綠茶",
      "緑茶",
      "ryokucha",
      "【對外丁寧語】綠茶",
      "緑茶を一つください。",
      "唔該畀支綠茶。"
    ],
    [
      "烏龍茶",
      "ウーロン茶",
      "ūroncha",
      "【對外丁寧語】烏龍茶",
      "ウーロン茶を買います。",
      "我買呢支烏龍茶。"
    ],
    [
      "咖啡機",
      "コーヒーマシン",
      "kōhī mashin",
      "【對外丁寧語】咖啡機",
      "コーヒーの入れ方を教えてください。",
      "可以教我咖啡機點用嗎？"
    ],
    [
      "膠袋",
      "レジ袋",
      "rejibukuro",
      "【對外丁寧語】膠袋",
      "レジ袋はいりません。",
      "唔使膠袋喇。"
    ],
    [
      "環保袋",
      "エコバッグ",
      "eko baggu",
      "【對外丁寧語】環保袋",
      "エコバッグに入れます。",
      "我放入自己環保袋。"
    ],
    [
      "即棄筷子",
      "お箸",
      "ohashi",
      "【對外丁寧語】筷子",
      "お箸をください。",
      "唔該畀對筷子我。"
    ],
    [
      "膠匙羹",
      "スプーン",
      "supūn",
      "【對外丁寧語】匙羹",
      "スプーンをいただけますか？",
      "可以畀隻匙羹我嗎？"
    ],
    [
      "飲管",
      "ストロー",
      "sutorō",
      "【對外丁寧語】飲管",
      "ストローをください。",
      "唔該畀支飲管我。"
    ],
    [
      "濕紙巾",
      "ウェットティッシュ",
      "uetto tisshu",
      "【對外丁寧語】濕紙巾",
      "ウェットティッシュはありますか？",
      "請問有冇濕紙巾？"
    ],
    [
      "收據",
      "レシート",
      "reshīto",
      "【對外丁寧語】收據",
      "レシートをください。",
      "唔該畀張收據我。"
    ],
    [
      "交通卡付款",
      "交通系ICで払う",
      "kōtsūkei IC de harau",
      "【對外丁寧語】用交通卡付款",
      "Suicaで払います。",
      "我用 Suica 畀錢。"
    ],
    [
      "信用卡",
      "クレジットカード",
      "kurejitto kādo",
      "【對外丁寧語】信用卡",
      "クレジットカードは使えますか？",
      "可以用信用卡嗎？"
    ],
    [
      "現金",
      "現金",
      "genkin",
      "【對外丁寧語】現金",
      "現金で払います。",
      "我用現金畀錢。"
    ],
    [
      "增值",
      "チャージ",
      "chāji",
      "【對外丁寧語】增值",
      "チャージしてください。",
      "唔該幫我增值。"
    ],
    [
      "自動櫃員機",
      "ATM",
      "Ē-Tī-Emu",
      "【對外丁寧語】自動櫃員機",
      "ATMはどこにありますか？",
      "請問 ATM 喺邊度？"
    ]
  ],
  "8": [
    [
      "眼藥水",
      "目薬",
      "megusuri",
      "【對外丁寧語】眼藥水",
      "目薬の売り場はどこですか？",
      "請問眼藥水專櫃喺邊？"
    ],
    [
      "感冒藥",
      "風邪薬",
      "kazegusuri",
      "【對外丁寧語】感冒藥",
      "風邪薬を探しています。",
      "我搵緊感冒藥。"
    ],
    [
      "止痛藥",
      "鎮痛剤",
      "chintsūzai",
      "【對外丁寧語】止痛藥",
      "鎮痛剤はありますか？",
      "請問有冇止痛藥？"
    ],
    [
      "腸胃藥",
      "胃腸薬",
      "ichōyaku",
      "【對外丁寧語】腸胃藥",
      "胃腸薬をください。",
      "唔該畀盒腸胃藥我。"
    ],
    [
      "暈浪丸",
      "乗り物酔いの薬",
      "norimono yoi no kusuri",
      "【對外丁寧語】暈車／暈浪藥",
      "乗り物酔いの薬はありますか？",
      "請問有冇暈車浪藥？"
    ],
    [
      "喉糖",
      "のど飴",
      "nodoame",
      "【對外丁寧語】潤喉糖",
      "のど飴はどこですか？",
      "潤喉糖喺邊度？"
    ],
    [
      "退熱貼",
      "冷却シート",
      "reikyaku shīto",
      "【對外丁寧語】退熱／降溫貼",
      "冷却シートを買います。",
      "我買呢盒退熱貼。"
    ],
    [
      "鎮痛貼布",
      "湿布",
      "shippu",
      "【對外丁寧語】鎮痛貼布",
      "湿布はどこにありますか？",
      "請問鎮痛貼布喺邊？"
    ],
    [
      "膠布",
      "絆創膏",
      "bansōkō",
      "【對外丁寧語】膠布",
      "絆創膏をください。",
      "唔該畀盒膠布我。"
    ],
    [
      "口罩",
      "マスク",
      "masuku",
      "【對外丁寧語】口罩",
      "マスクの売り場はどこですか？",
      "請問口罩喺邊區？"
    ],
    [
      "維他命",
      "ビタミン剤",
      "bitaminzai",
      "【對外丁寧語】維他命補充劑",
      "ビタミン剤を探しています。",
      "我搵緊維他命。"
    ],
    [
      "防曬霜",
      "日焼け止め",
      "hiyakedome",
      "【對外丁寧語】防曬霜",
      "日焼け止めはどれですか？",
      "防曬霜喺邊款？"
    ],
    [
      "保濕面膜",
      "保湿パック",
      "hoshitsu pakku",
      "【對外丁寧語】保濕面膜",
      "保湿パックが人気ですか？",
      "保濕面膜邊款最人氣？"
    ],
    [
      "化妝水",
      "化粧水",
      "keshōsui",
      "【對外丁寧語】化妝水",
      "化粧水を探しています。",
      "我搵緊化妝水。"
    ],
    [
      "乳液",
      "乳液",
      "nyūeki",
      "【對外丁寧語】乳液",
      "乳液の売り場はどこですか？",
      "請問乳液喺邊個專櫃？"
    ],
    [
      "精華液",
      "美容液",
      "biyōeki",
      "【對外丁寧語】精華液",
      "美容液はありますか？",
      "請問有冇精華液？"
    ],
    [
      "卸妝油",
      "クレンジングオイル",
      "kurenjingu oiru",
      "【對外丁寧語】卸妝油",
      "クレンジングオイルをください。",
      "唔該畀支卸妝油我。"
    ],
    [
      "洗面膏",
      "洗顔料",
      "senganryō",
      "【對外丁寧語】洗面膏",
      "洗顔料はどこですか？",
      "洗面膏喺邊度？"
    ],
    [
      "潤唇膏",
      "リップクリーム",
      "rippu kurīmu",
      "【對外丁寧語】潤唇膏",
      "リップクリームを買います。",
      "我買呢支潤唇膏。"
    ],
    [
      "護手霜",
      "ハンドクリーム",
      "hando kurīmu",
      "【對外丁寧語】護手霜",
      "ハンドクリームはありますか？",
      "請問有冇護手霜？"
    ],
    [
      "洗頭水",
      "シャンプー",
      "shanpū",
      "【對外丁寧語】洗頭水",
      "シャンプーを探しています。",
      "我搵緊洗頭水。"
    ],
    [
      "護髮素",
      "コンディショナー",
      "kondishonā",
      "【對外丁寧語】護髮素",
      "コンディショナーはどこですか？",
      "護髮素喺邊度？"
    ],
    [
      "牙膏",
      "歯磨き粉",
      "hamigakiko",
      "【對外丁寧語】牙膏",
      "歯磨き粉を買います。",
      "我買呢支牙膏。"
    ],
    [
      "染髮劑",
      "ヘアカラー",
      "hea karā",
      "【對外丁寧語】染髮劑",
      "ヘアカラーはありますか？",
      "請問有冇染髮劑？"
    ],
    [
      "貨架",
      "売り場",
      "uriba",
      "【對外丁寧語】貨架／專櫃",
      "その売り場はどこですか？",
      "請問嗰個專櫃喺邊？"
    ],
    [
      "存貨",
      "在庫",
      "zaiko",
      "【對外丁寧語】存貨",
      "在庫はありますか？",
      "請問仲有冇存貨？"
    ],
    [
      "試用裝",
      "テスター",
      "tesutā",
      "【對外丁寧語】試用裝",
      "テスターはありますか？",
      "請問有冇試用裝？"
    ],
    [
      "免稅",
      "免税",
      "menzei",
      "【對外丁寧語】免稅",
      "免税手続きをお願いします。",
      "唔該幫我辦理免稅手續。"
    ],
    [
      "密封袋",
      "免税袋",
      "menzeibukuro",
      "【對外丁寧語】免稅密封袋",
      "この袋は開けられませんか？",
      "呢個袋係咪唔開得？"
    ],
    [
      "護照",
      "パスポート",
      "pasupōto",
      "【對外丁寧語】護照",
      "パスポートを見せます。",
      "我畀護照你睇。"
    ]
  ],
  "9": [
    [
      "世界市集",
      "ワールドバザール",
      "wārudo bazāru",
      "【同行口語】世界市集",
      "ワールドバザールを通ろう。",
      "行過世界市集啦。"
    ],
    [
      "城堡",
      "お城",
      "oshiro",
      "【同行口語】城堡",
      "お城がきれいに見えるね！",
      "望到座城堡好靚呀！"
    ],
    [
      "遊樂設施",
      "アトラクション",
      "atorakushon",
      "【對外丁寧語】遊樂設施",
      "このアトラクションは何分待ち？",
      "呢個設施要等幾耐？"
    ],
    [
      "排隊時間",
      "待ち時間",
      "machijikan",
      "【對外丁寧語】排隊時間",
      "待ち時間は何分ですか？",
      "排隊時間係幾多分鐘？"
    ],
    [
      "快速通行證",
      "ファストパス",
      "fasuto pasu",
      "【對外丁寧語】快速通行證",
      "これを使うと早く乗れますか？",
      "用呢個可以快啲玩到嗎？"
    ],
    [
      "花車巡遊",
      "パレード",
      "parēdo",
      "【對外丁寧語】花車巡遊",
      "パレードは何時からですか？",
      "巡遊幾點開始？"
    ],
    [
      "煙花表演",
      "花火",
      "hanabi",
      "【對外丁寧語】煙花表演",
      "今日の花火はありますか？",
      "今晚有冇煙花？"
    ],
    [
      "入場門票",
      "チケット",
      "chiketto",
      "【對外丁寧語】入場門票",
      "チケットを見せてください。",
      "請出示門票。"
    ],
    [
      "二維碼",
      "QRコード",
      "kyūāru kōdo",
      "【對外丁寧語】二維碼",
      "QRコードを出してください。",
      "請開返個 QR Code。"
    ],
    [
      "再入園",
      "再入園",
      "sainyūen",
      "【對外丁寧語】再入園",
      "再入園はできますか？",
      "可以再入園嗎？"
    ],
    [
      "手印",
      "ハンドスタンプ",
      "hando sutanpu",
      "【對外丁寧語】手印",
      "スタンプを押してください。",
      "唔該幫我蓋手印。"
    ],
    [
      "爆谷桶",
      "ポップコーンバケット",
      "poppukōn baketto",
      "【對外丁寧語】爆谷桶",
      "ポップコーンバケットはどこ？",
      "爆谷桶喺邊度買？"
    ],
    [
      "焦糖爆谷",
      "キャラメルポップコーン",
      "kyarameru poppukōn",
      "【同行口語】焦糖爆谷",
      "キャラメル味がおいしいよ！",
      "焦糖味好好食㗎！"
    ],
    [
      "火雞髀",
      "ターキーレッグ",
      "tākī reggu",
      "【同行口語】火雞髀",
      "ターキーレッグを食べよう！",
      "食火雞髀啦！"
    ],
    [
      "米奇雪條",
      "ミッキーアイスバー",
      "Mikkī aisu bā",
      "【同行口語】米奇造型雪條",
      "アイスバーを買おうよ！",
      "去買支雪條食啦！"
    ],
    [
      "紀念品店",
      "お土産屋さん",
      "omiyage-yasan",
      "【對外丁寧語】紀念品店",
      "お土産屋さんはどちらですか？",
      "請問紀念品店喺邊？"
    ],
    [
      "頭箍",
      "カチューシャ",
      "kachūsha",
      "【同行口語】頭箍",
      "かわいいカチューシャだね！",
      "呢個頭箍好得意呢！"
    ],
    [
      "公仔",
      "ぬいぐるみ",
      "nuigurumi",
      "【同行口語】毛公仔",
      "ぬいぐるみを見に行こう！",
      "去睇下毛公仔啦！"
    ],
    [
      "鎖匙扣",
      "キーホルダー",
      "kī horudā",
      "【對外丁寧語】鎖匙扣",
      "キーホルダーを買います。",
      "我買呢個鎖匙扣。"
    ],
    [
      "合照",
      "写真",
      "shashin",
      "【對外丁寧語】合照",
      "写真を撮ってもらえますか？",
      "可以幫我哋影張相嗎？"
    ],
    [
      "工作人員",
      "キャストさん",
      "kyasuto-san",
      "【對外丁寧語】工作人員",
      "キャストさんに聞いてみよう。",
      "問下工作人員先。"
    ],
    [
      "洗手間",
      "お手洗い",
      "otearai",
      "【對外丁寧語】洗手間",
      "お手洗いはどこですか？",
      "請問洗手間喺邊度？"
    ],
    [
      "育嬰室",
      "ベビーセンター",
      "bebī sentā",
      "【對外丁寧語】育嬰室",
      "ベビーセンターはどこですか？",
      "請問育嬰室喺邊？"
    ],
    [
      "嬰兒車",
      "ベビーカー",
      "bebīkā",
      "【對外丁寧語】嬰兒車",
      "ベビーカーを借りたいです。",
      "我想借嬰兒車。"
    ],
    [
      "身高限制",
      "身長制限",
      "shinchō seigen",
      "【對外丁寧語】身高限制",
      "身長制限はありますか？",
      "請問有冇身高限制？"
    ],
    [
      "儲物櫃",
      "コインロッカー",
      "koin rokkā",
      "【對外丁寧語】儲物櫃",
      "コインロッカーはどこですか？",
      "請問儲物櫃喺邊？"
    ],
    [
      "充電寶租借",
      "モバイルバッテリー貸出",
      "mobairu batterī kashidashi",
      "【對外丁寧語】充電寶租借",
      "バッテリーを借りられますか？",
      "可以借充電寶嗎？"
    ],
    [
      "集合地點",
      "待ち合わせ場所",
      "machiawase basho",
      "【同行口語】集合地點",
      "待ち合わせ場所を決めよう。",
      "約定喺邊度集合先。"
    ],
    [
      "閉園時間",
      "閉園時間",
      "heien jikan",
      "【對外丁寧語】閉園時間",
      "今日の閉園は何時ですか？",
      "今日幾點閉園？"
    ],
    [
      "接駁巴士",
      "シャトルバス",
      "shatoru basu",
      "【對外丁寧語】接駁巴士",
      "シャトルバスはどこから出ますか？",
      "接駁巴士喺邊度上車？"
    ]
  ],
  "10": [
    [
      "和菓子",
      "和菓子",
      "wagashi",
      "【對外丁寧語】和菓子",
      "和菓子作りは楽しいですね。",
      "整和菓子真係好好玩呢。"
    ],
    [
      "練切",
      "練り切り",
      "nerikiri",
      "【對外丁寧語】練切和菓子",
      "練り切りを作ります。",
      "我哋整練切和菓子。"
    ],
    [
      "抹茶",
      "抹茶",
      "matcha",
      "【對外丁寧語】抹茶",
      "抹茶と一緒にいただきます。",
      "配埋抹茶一齊食。"
    ],
    [
      "紅豆餡",
      "あんこ",
      "anko",
      "【對外丁寧語】紅豆餡",
      "あんこを中に入れます。",
      "將紅豆餡包入去。"
    ],
    [
      "白豆餡",
      "白あん",
      "shiroan",
      "【對外丁寧語】白豆餡",
      "白あんもおいしいですよ。",
      "白豆餡都好好食㗎。"
    ],
    [
      "導師",
      "先生",
      "sensei",
      "【對外丁寧語】導師／老師",
      "先生、質問があります。",
      "老師，我有問題想問。"
    ],
    [
      "圍裙",
      "エプロン",
      "epuron",
      "【對外丁寧語】圍裙",
      "エプロンをつけてください。",
      "請戴上圍裙。"
    ],
    [
      "工具",
      "道具",
      "dōgu",
      "【對外丁寧語】工具",
      "この道具はどう使いますか？",
      "呢件工具點用？"
    ],
    [
      "竹籤",
      "竹串",
      "takegushi",
      "【對外丁寧語】竹籤",
      "竹串で模様をつけます。",
      "用竹籤壓出花紋。"
    ],
    [
      "木模",
      "木型",
      "kigata",
      "【對外丁寧語】木模",
      "木型に押し込みます。",
      "壓入木模定型。"
    ],
    [
      "揉麵團",
      "生地をこねる",
      "kiji o koneru",
      "【對外丁寧語】揉麵團",
      "生地を丸くこねます。",
      "將麵團揉成圓形。"
    ],
    [
      "壓花紋",
      "模様をつける",
      "moyō o tsukeru",
      "【對外丁寧語】壓花紋",
      "きれいな模様がついたね！",
      "花紋壓得好靚呢！"
    ],
    [
      "塑形",
      "形を整える",
      "katachi o totonoeru",
      "【對外丁寧語】塑形",
      "手で形を整えます。",
      "用手整理好形狀。"
    ],
    [
      "上色",
      "色をつける",
      "iro o tsukeru",
      "【對外丁寧語】上色",
      "好きな色をつけましょう。",
      "揀鍾意嘅顏色上色啦。"
    ],
    [
      "漸層色",
      "グラデーション",
      "guradēshon",
      "【同行口語】漸層色",
      "グラデーションがきれい！",
      "漸層色好靚呀！"
    ],
    [
      "下一步",
      "次の手順",
      "tsugi no tejun",
      "【對外丁寧語】下一步",
      "次の手順を教えてください。",
      "請教我下一步點整。"
    ],
    [
      "力度",
      "力加減",
      "chikarakagen",
      "【對外丁寧語】力度",
      "力加減が難しいですね。",
      "力度真係唔易控制呢。"
    ],
    [
      "輕手啲",
      "優しく",
      "yasashiku",
      "【對外丁寧語】輕手啲／溫柔地",
      "優しく押さえてください。",
      "請輕輕力按壓。"
    ],
    [
      "風乾",
      "乾かす",
      "kawakasu",
      "【對外丁寧語】風乾",
      "少し乾かします。",
      "放一陣風乾。"
    ],
    [
      "定型",
      "固める",
      "katameru",
      "【對外丁寧語】定型／凝固",
      "どのくらいで固まりますか？",
      "要幾耐先定型？"
    ],
    [
      "完成品",
      "完成品",
      "kanseihin",
      "【對外丁寧語】完成品",
      "完成品を見せてください。",
      "請畀我睇下完成品。"
    ],
    [
      "包裝盒",
      "箱",
      "hako",
      "【對外丁寧語】包裝盒",
      "箱に入れてもらえますか？",
      "可以放入盒度嗎？"
    ],
    [
      "手信袋",
      "手提げ袋",
      "tesagebukuro",
      "【對外丁寧語】手提袋",
      "袋はありますか？",
      "請問有冇袋？"
    ],
    [
      "保冷劑",
      "保冷剤",
      "horeizai",
      "【對外丁寧語】保冷劑",
      "保冷剤を入れてください。",
      "唔該幫我放保冷劑。"
    ],
    [
      "保存期限",
      "賞味期限",
      "shōmi kigen",
      "【對外丁寧語】最佳賞味期限",
      "賞味期限はいつまでですか？",
      "最佳賞味期限去到幾時？"
    ],
    [
      "影相留念",
      "写真を撮る",
      "shashin o toru",
      "【對外丁寧語】影相留念",
      "写真を撮ってもいいですか？",
      "可以影相留念嗎？"
    ],
    [
      "茶席",
      "お茶席",
      "ochaseki",
      "【對外丁寧語】茶席",
      "お茶席はこちらですか？",
      "請問茶席喺呢邊嗎？"
    ],
    [
      "品嚐",
      "味わう",
      "ajiwau",
      "【同行口語】品嚐",
      "ゆっくり味わおうね。",
      "慢慢品嚐下啦。"
    ],
    [
      "體驗課程",
      "体験コース",
      "taiken kōsu",
      "【對外丁寧語】體驗課程",
      "体験コースは何分ですか？",
      "體驗課程要幾多分鐘？"
    ],
    [
      "預約時間",
      "予約時間",
      "yoyaku jikan",
      "【對外丁寧語】預約時間",
      "予約時間を確認したいです。",
      "我想確認預約時間。"
    ]
  ],
  "11": [
    [
      "警崗",
      "交番",
      "kōban",
      "【對外丁寧語】警崗／派出所",
      "近くに交番はありますか？",
      "請問附近有冇警崗？"
    ],
    [
      "警察",
      "お巡りさん",
      "omawarisan",
      "【同行口語】警察",
      "お巡りさんに聞いてみよう。",
      "去問下警察先。"
    ],
    [
      "報失",
      "紛失届を出す",
      "funshitsutodoke o dasu",
      "【對外丁寧語】報失",
      "紛失届を出したいです。",
      "我想辦理報失。"
    ],
    [
      "遺失物",
      "忘れ物",
      "wasuremono",
      "【對外丁寧語】遺失物",
      "忘れ物をしました。",
      "我唔見咗嘢。"
    ],
    [
      "銀包",
      "財布",
      "saifu",
      "【對外丁寧語】銀包",
      "財布を落としました。",
      "我跌咗銀包。"
    ],
    [
      "手機",
      "スマホ",
      "sumaho",
      "【對外丁寧語】手機",
      "スマホをなくしました。",
      "我唔見咗手機。"
    ],
    [
      "護照",
      "パスポート",
      "pasupōto",
      "【對外丁寧語】護照",
      "パスポートが入っています。",
      "入面有護照。"
    ],
    [
      "背囊",
      "リュック",
      "ryukku",
      "【對外丁寧語】背囊",
      "黒いリュックです。",
      "係黑色背囊。"
    ],
    [
      "相機",
      "カメラ",
      "kamera",
      "【對外丁寧語】相機",
      "カメラを忘れました。",
      "我漏低咗部相機。"
    ],
    [
      "雨傘",
      "傘",
      "kasa",
      "【對外丁寧語】雨傘",
      "傘を置き忘れました。",
      "我唔記得拎走把遮。"
    ],
    [
      "車票",
      "切符",
      "kippu",
      "【對外丁寧語】車票",
      "切符をなくしました。",
      "我唔見咗張車票。"
    ],
    [
      "信用卡",
      "クレジットカード",
      "kurejitto kādo",
      "【對外丁寧語】信用卡",
      "カードも入っています。",
      "入面仲有信用卡。"
    ],
    [
      "現金",
      "現金",
      "genkin",
      "【對外丁寧語】現金",
      "現金が入っています。",
      "入面有現金。"
    ],
    [
      "黑色",
      "黒色",
      "kuroiro",
      "【對外丁寧語】黑色",
      "黒色の財布です。",
      "係黑色銀包。"
    ],
    [
      "白色",
      "白色",
      "shiroiro",
      "【對外丁寧語】白色",
      "白色のケースです。",
      "係白色外殼。"
    ],
    [
      "紅色",
      "赤色",
      "akairo",
      "【對外丁寧語】紅色",
      "赤色のバッグです。",
      "係紅色袋。"
    ],
    [
      "藍色",
      "青色",
      "aoiro",
      "【對外丁寧語】藍色",
      "青色の傘です。",
      "係藍色雨遮。"
    ],
    [
      "遺失時間",
      "なくした時間",
      "nakushita jikan",
      "【對外丁寧語】唔見嘅時間",
      "一時間前くらいになくしました。",
      "大約一小時前唔見嘅。"
    ],
    [
      "電車上",
      "電車の中",
      "densha no naka",
      "【對外丁寧語】電車上",
      "電車の中に忘れました。",
      "漏低喺電車上面。"
    ],
    [
      "車站內",
      "駅の中",
      "eki no naka",
      "【對外丁寧語】車站內",
      "駅の中で落としたと思います。",
      "應該係喺車站入面跌咗。"
    ],
    [
      "報失單",
      "遺失届",
      "ishitsutodoke",
      "【對外丁寧語】報失單",
      "これに書けばいいですか？",
      "填喺呢張單度就可以嗎？"
    ],
    [
      "聯絡電話",
      "電話番号",
      "denwa bangō",
      "【對外丁寧語】聯絡電話",
      "電話番号を書きます。",
      "我寫低聯絡電話。"
    ],
    [
      "酒店地址",
      "ホテルの住所",
      "hoteru no jūsho",
      "【對外丁寧語】酒店地址",
      "ホテルの住所はこれです。",
      "呢個係酒店地址。"
    ],
    [
      "失物認領處",
      "忘れ物センター",
      "wasuremono sentā",
      "【對外丁寧語】失物認領處",
      "忘れ物センターはどこですか？",
      "請問失物認領處喺邊？"
    ],
    [
      "走散",
      "はぐれる",
      "hagureru",
      "【對外丁寧語】走散／失散",
      "家族とはぐれました。",
      "我同屋企人走散咗。"
    ],
    [
      "藥房",
      "薬局",
      "yakkyoku",
      "【對外丁寧語】藥房",
      "近くに薬局はありますか？",
      "請問附近有冇藥房？"
    ],
    [
      "醫院",
      "病院",
      "byōin",
      "【對外丁寧語】醫院",
      "一番近い病院はどこですか？",
      "最近嘅醫院喺邊度？"
    ],
    [
      "急症室",
      "救急外来",
      "kyūkyū gairai",
      "【對外丁寧語】急症室",
      "救急外来はどちらですか？",
      "請問急症室喺邊個方向？"
    ],
    [
      "發燒",
      "熱がある",
      "netsu ga aru",
      "【對外丁寧語】發燒",
      "少し熱があります。",
      "我有少少發燒。"
    ],
    [
      "頭暈",
      "めまいがする",
      "memai ga suru",
      "【對外丁寧語】頭暈",
      "頭が痛くてめまいがします。",
      "頭痛同埋有啲頭暈。"
    ]
  ],
  "12": [
    [
      "航空公司櫃台",
      "チェックインカウンター",
      "chekkuin kauntā",
      "【對外丁寧語】航空公司辦理登機櫃台",
      "チェックインカウンターはどこですか？",
      "請問登機櫃台喺邊度？"
    ],
    [
      "登機證",
      "搭乗券",
      "tōjōken",
      "【對外丁寧語】登機證",
      "搭乗券をお願いします。",
      "唔該畀登機證我。"
    ],
    [
      "護照",
      "パスポート",
      "pasupōto",
      "【對外丁寧語】護照",
      "パスポートと航空券です。",
      "呢度係護照同機票。"
    ],
    [
      "寄艙行李",
      "預け荷物",
      "azuke nimotsu",
      "【對外丁寧語】寄艙行李",
      "荷物を預けたいです。",
      "我想寄艙行李。"
    ],
    [
      "手提行李",
      "手荷物",
      "tenimotsu",
      "【對外丁寧語】手提行李",
      "手荷物は一つです。",
      "我得一件手提行李。"
    ],
    [
      "行李磅秤",
      "はかり",
      "hakari",
      "【對外丁寧語】磅秤",
      "重さを量ってもらえますか？",
      "可以幫我磅下重量嗎？"
    ],
    [
      "超重",
      "重量オーバー",
      "jūryō ōbā",
      "【對外丁寧語】超重",
      "重量オーバーしていますか？",
      "請問有冇超重？"
    ],
    [
      "易碎標籤",
      "割れ物シール",
      "waremono shīru",
      "【對外丁寧語】易碎標籤",
      "割れ物シールを貼ってください。",
      "唔該幫我貼易碎標籤。"
    ],
    [
      "靠窗位",
      "窓側の席",
      "madogawa no seki",
      "【對外丁寧語】靠窗座位",
      "窓側の席をお願いします。",
      "唔該安排靠窗座位。"
    ],
    [
      "走廊位",
      "通路側の席",
      "tsūrogawa no seki",
      "【對外丁寧語】走廊座位",
      "通路側の席はありますか？",
      "請問有冇走廊位？"
    ],
    [
      "相鄰座位",
      "隣同士の席",
      "tonari dōshi no seki",
      "【對外丁寧語】相鄰座位",
      "隣同士の席をお願いします。",
      "唔該安排坐埋一齊嘅位。"
    ],
    [
      "登機閘口",
      "搭乗口",
      "tōjōguchi",
      "【對外丁寧語】登機閘口",
      "搭乗口は何番ですか？",
      "請問登機閘口係幾號？"
    ],
    [
      "登機時間",
      "搭乗時間",
      "tōjō jikan",
      "【對外丁寧語】登機時間",
      "搭乗は何時からですか？",
      "幾點開始登機？"
    ],
    [
      "延誤",
      "遅延",
      "chien",
      "【對外丁寧語】延誤",
      "飛行機は遅れていますか？",
      "請問班機有冇延誤？"
    ],
    [
      "保安檢查",
      "保安検査場",
      "hoan kensajō",
      "【對外丁寧語】保安檢查",
      "保安検査場はどこですか？",
      "請問安檢喺邊度？"
    ],
    [
      "液體限制",
      "液体物の制限",
      "ekitaibutsu no seigen",
      "【對外丁寧語】液體攜帶限制",
      "飲み物は持ち込めますか？",
      "飲品可以帶入去嗎？"
    ],
    [
      "行動電源",
      "モバイルバッテリー",
      "mobairu batterī",
      "【對外丁寧語】行動電源／尿袋",
      "モバイルバッテリーは手荷物です。",
      "行動電源放喺手提行李。"
    ],
    [
      "出境審查",
      "出国審査",
      "shukkoku shinsa",
      "【對外丁寧語】出境審查",
      "出国審査はどちらですか？",
      "請問出境審查喺邊個方向？"
    ],
    [
      "海關",
      "税関",
      "zeikan",
      "【對外丁寧語】海關",
      "税関の手続きはどこですか？",
      "請問海關手續喺邊度？"
    ],
    [
      "免稅申報",
      "免税手続き",
      "menzei tetsuzuki",
      "【對外丁寧語】免稅手續",
      "免税の手続きは必要ですか？",
      "需唔需要做免稅手續？"
    ],
    [
      "免稅店",
      "免税店",
      "menzeiten",
      "【對外丁寧語】免稅店",
      "免税店は近くにありますか？",
      "附近有冇免稅店？"
    ],
    [
      "白色戀人",
      "白い恋人",
      "Shiroi Koibito",
      "【同行口語】白色戀人朱古力餅",
      "白い恋人をお土産に買おう！",
      "買盒白色戀人做手信啦！"
    ],
    [
      "薯條三兄弟",
      "じゃがポックル",
      "Jaga Pokkuru",
      "【同行口語】薯條三兄弟",
      "じゃがポックルはおいしいね。",
      "薯條三兄弟好味呢。"
    ],
    [
      "東京香蕉",
      "東京ばな奈",
      "Tōkyō Banana",
      "【同行口語】東京香蕉蛋糕",
      "東京ばな奈を買ったよ。",
      "買咗東京香蕉呀。"
    ],
    [
      "清酒禮盒",
      "日本酒ギフト",
      "Nihonshu gifuto",
      "【對外丁寧語】清酒禮盒",
      "お土産用の日本酒はありますか？",
      "請問有冇做手信嘅清酒？"
    ],
    [
      "抹茶手信",
      "抹茶のお土産",
      "matcha no omiyage",
      "【對外丁寧語】抹茶手信",
      "抹茶のお菓子を探しています。",
      "我搵緊抹茶點心做手信。"
    ],
    [
      "外幣兌換",
      "両替",
      "ryōgae",
      "【對外丁寧語】外幣兌換",
      "両替所はどこですか？",
      "請問兌換店喺邊度？"
    ],
    [
      "飲水機",
      "給水器",
      "kyūsuiki",
      "【對外丁寧語】飲水機",
      "給水器はどこにありますか？",
      "請問飲水機喺邊？"
    ],
    [
      "吸煙室",
      "喫煙室",
      "kitsuenshitsu",
      "【對外丁寧語】吸煙室",
      "喫煙室はどこですか？",
      "請問吸煙室喺邊？"
    ],
    [
      "候機室",
      "搭乗待合室",
      "tōjō machiaishitsu",
      "【對外丁寧語】候機室",
      "搭乗待合室はこちらですか？",
      "請問候機室喺呢邊嗎？"
    ]
  ]
};

window._misakiVocabIndexCache = null;

window.getMisakiVocabIndex = function() {
  if (window._misakiVocabIndexCache) return window._misakiVocabIndexCache;

  const exactMap = new Map();
  const allEntries = [];

  const sceneObj = window.MISAKI_SCENE_360_VOCAB || {};
  Object.keys(sceneObj).forEach(scKey => {
    const scNum = Number(scKey);
    const list = sceneObj[scKey] || [];
    const locObj = (Array.isArray(window.MISAKI_LOCATIONS) ? window.MISAKI_LOCATIONS : []).find(l => l.scene === scNum);
    const scName = (locObj && locObj.title) || `場景 ${scNum}`;
    list.forEach(entry => {
      const item = { entry, scene: scNum, sourceLabel: `${scName}常用詞` };
      allEntries.push(item);
      if (!exactMap.has(entry[0])) exactMap.set(entry[0], []);
      exactMap.get(entry[0]).push(item);
    });
  });

  const extraBatches = [
    { arr: window.MISAKI_EXTRA_VOCAB, label: '港日生活擴充字庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B2, label: '交通住宿詞庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B3, label: '購物藥妝詞庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B4, label: '醫療緊急詞庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B5, label: '日常會話詞庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B6, label: 'N4核心動詞與句型庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B7, label: 'N4敬語與謙讓語庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B8, label: '美容零售護膚詞庫' },
    { arr: window.MISAKI_EXTRA_VOCAB_B9, label: '家庭親子與港式日常庫' }
  ];

  extraBatches.forEach(batch => {
    if (Array.isArray(batch.arr)) {
      batch.arr.forEach(entry => {
        const item = { entry, scene: 0, sourceLabel: batch.label };
        allEntries.push(item);
        if (!exactMap.has(entry[0])) exactMap.set(entry[0], []);
        exactMap.get(entry[0]).push(item);
      });
    }
  });

  if (allEntries.length > 0) {
    window._misakiVocabIndexCache = { exactMap, allEntries };
  }
  return { exactMap, allEntries };
};

window.normalizeCantoneseVocabAlias = function(str) {
  return String(str || '')
    .replace(/檸檬茶/g, '檸茶')
    .replace(/檸檬水/g, '檸水')
    .replace(/冰檸檬茶/g, '凍檸茶')
    .replace(/冰檸茶/g, '凍檸茶')
    .replace(/熱檸檬茶/g, '熱檸茶')
    .replace(/凍檸檬茶/g, '凍檸茶')
    .replace(/熱檸檬水/g, '熱檸水')
    .replace(/凍檸檬水/g, '凍檸水')
    .replace(/冰淇淋/g, '雪糕')
    .replace(/起司/g, '芝士')
    .replace(/外帶/g, '外賣')
    .replace(/內用/g, '堂食')
    .replace(/行動電源/g, '尿袋')
    .replace(/衛生紙/g, '紙巾')
    .replace(/洗手間/g, '廁所')
    .replace(/化妝水/g, '爽膚水／化妝水')
    .replace(/bb車/gi, '嬰兒車／BB車')
    .replace(/推車/g, '嬰兒車／BB車')
    .replace(/紙尿褲/g, '尿片／紙尿褲')
    .replace(/紙尿片/g, '尿片／紙尿褲')
    .replace(/ot/gi, '加班 OT')
    .replace(/上班/g, '返工／上班')
    .replace(/下班/g, '放工／下班')
    .replace(/性價比/g, '格價／性價比')
    .trim();
};

window.lookupMisakiScene360Translation = function(queryText, sceneNum = 1) {
  const raw = String(queryText || '').trim();
  if (!raw) return null;

  const cleanedQuery = raw
    .replace(/(日文|日本語|日語)/g, '')
    .replace(/(點講|點讀|點寫|係咩|是什麼|怎麼說|怎麼讀)/g, '')
    .replace(/[？?！!。．、，～〜\s]+$/g, '')
    .replace(/^(請問|唔該|我想知|我想問|幫我查|幫我睇)/g, '')
    .trim();

  const aliasedCleaned = window.normalizeCantoneseVocabAlias(cleanedQuery);
  const aliasedRaw = window.normalizeCantoneseVocabAlias(raw);
  const candidates = Array.from(new Set([cleanedQuery, aliasedCleaned, raw, aliasedRaw].filter(Boolean)));
  const targetScene = Number(sceneNum) || 1;
  const { exactMap, allEntries } = window.getMisakiVocabIndex();

  // 1. O(1) 毫秒級精準 Map 命中
  for (const c of candidates) {
    if (exactMap.has(c)) {
      const hits = exactMap.get(c);
      const chosen = hits.find(h => h.scene === targetScene) || hits[0];
      const [term, jp, ro, meaning, exJp, exMeaning] = chosen.entry;
      return {
        emotion: 'happy',
        cantonese_chat: `「${term}」日文可以講「${jp}」（${ro}），實戰時亦可以套用「${exJp}」！`,
        japanese_demo: jp,
        cantonese_meaning: `${meaning}；例句：${exJp}（${exMeaning}）`,
        cantonese_followup: '想試下跟住讀一次上面句日文，定係再問其他詞彙？',
        _fromBrain: true
      };
    }
  }

  // 2. 加權模糊匹配
  let bestHit = null;
  let bestScore = 0;

  for (let i = 0; i < allEntries.length; i++) {
    const item = allEntries[i];
    const [term] = item.entry;
    const sceneBonus = item.scene === targetScene ? 35 : 0;
    for (const c of candidates) {
      let score = 0;
      if (c.length >= 2 && term.includes(c)) {
        score = 600 - Math.abs(term.length - c.length) * 10 + sceneBonus;
      } else if (term.length >= 2 && c.includes(term)) {
        score = 450 + term.length * 15 + sceneBonus;
      }
      if (score > bestScore) {
        bestScore = score;
        bestHit = item;
      }
    }
  }

  if (bestHit && bestScore > 0) {
    const [term, jp, ro, meaning, exJp, exMeaning] = bestHit.entry;
    return {
      emotion: 'happy',
      cantonese_chat: `「${term}」日文可以講「${jp}」（${ro}），實戰時亦可以套用「${exJp}」！`,
      japanese_demo: jp,
      cantonese_meaning: `${meaning}；例句：${exJp}（${exMeaning}）`,
      cantonese_followup: '想試下跟住讀一次上面句日文，定係再問其他詞彙？',
      _fromBrain: true
    };
  }
  return null;
};

window.buildOfflineTeachJapaneseFallbackTurn = function(sceneNum) {
  const locs = Array.isArray(window.MISAKI_LOCATIONS) ? window.MISAKI_LOCATIONS : [];
  const curLoc = locs.find(l => l.scene === Number(sceneNum)) || locs[0];
  const openTurn = curLoc && curLoc.openingTurn;
  const demoJp = (openTurn && openTurn.japanese_demo) || 'すみません、これはありますか？';
  const demoMeaning = (openTurn && openTurn.cantonese_meaning) || '【對外丁寧語】唔好意思，請問有呢樣嗎？';

  return {
    emotion: 'happy',
    cantonese_chat: '哈哈哈！我個大腦今日未上線呀……',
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
    if (typeof window.lookupMisakiScene360Translation === 'function') {
      const dbHit = window.lookupMisakiScene360Translation(text, sceneNum);
      if (dbHit) return dbHit;
    }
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


// 語音「講日文」三級評估判斷系統（PASS / PARTIAL / UNCLEAR）＋ B/C 級雙候選（A / B）反問確認機制（版本 2.0.2）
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
