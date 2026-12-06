// locations.js — 12 個共同前往地點、詞彙彈幕辭典與離線情境（目前完成第 1 場地：機場入境與交通櫃台）

const LOCATIONS_12 = [
  {
    id: 1,
    icon: '🛫',
    name: '機場入境與交通櫃台',
    category: '出發抵埗篇',
    desc: '買機場車票、問巴士上車處、入境簡單一句',
    colors: ['#1e3a5f', '#102038'],
    introTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋啱啱落機到機場喇！前面就係交通櫃台，想去市區買車票可以咁樣同職員講：',
      japanese_demo: '東京駅までの切符を二枚ください。',
      romaji: 'Tōkyō-eki made no kippu o nimai kudasai.',
      kana_units: [
        ['東京駅', 'Tōkyō-eki'], ['ま', 'ma'], ['で', 'de'], ['の', 'no'],
        ['切符', 'kippu'], ['を', 'o'], ['二枚', 'nimai'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「唔該畀兩張去東京站嘅車票。」（切符＝車票；二枚＝兩張）',
      cantonese_followup: '你平時去機場出市區鍾意搭鐵路定巴士？亦可以隨時喺度同我自由傾計！',
      choices: [
        { label: '🚌 練問去新宿嘅巴士上車處喺邊', prompt: '問機場巴士' },
        { label: '🛂 練入境海關簡單一句「嚟旅遊嘅」', prompt: '入境旅遊' },
        { label: '🚉 下一站：出發去大型火車站轉車', switchLoc: 2 }
      ]
    }
  },
  { id: 2, icon: '🚉', name: '大型火車站', category: '交通問路篇', desc: '新宿／渋谷問轉乘月台、IC 卡、行李櫃', colors: ['#263859', '#17223b'] },
  { id: 3, icon: '🏨', name: '酒店前台大堂', category: '住宿管理篇', desc: 'Check-in、禁煙房、遠離電梯靜房、寄存行李', colors: ['#3b3355', '#1f1a30'] },
  { id: 4, icon: '🌆', name: '東京街頭散步', category: '日常閒聊起點', desc: '中目黑川邊閒聊、約去下一個地方自然轉場', colors: ['#283655', '#1a2236'] },
  { id: 5, icon: '☕', name: '木系咖啡店', category: '輕食飲品篇', desc: '點冷熱咖啡、揀甜品、問 Wi-Fi 與洗手間', colors: ['#4a3525', '#241a14'] },
  { id: 6, icon: '🍜', name: '深夜拉麵店', category: '快餐點餐篇', desc: '吧台落單、揀麵條硬度與湯底濃淡、加配料', colors: ['#4a2525', '#241212'] },
  { id: 7, icon: '🍢', name: '熱鬧居酒屋／燒肉店', category: '聚餐社交篇', desc: '報人數入座、點串燒燒肉、走蔥少冰、埋單', colors: ['#4f2d1d', '#26150d'] },
  { id: 8, icon: '🏪', name: '24 小時便利店', category: '高頻購物篇', desc: '叮熱便當、要唔要膠袋餐具、季節限定甜品', colors: ['#1e3f3b', '#102220'] },
  { id: 9, icon: '💊', name: '藥妝店', category: '藥妝症狀篇', desc: '搵感冒腸胃藥、護膚保濕防曬、問免稅退稅', colors: ['#1c3d4d', '#0f212b'] },
  { id: 10, icon: '🏬', name: '百貨公司／電器舖', category: '退稅購物篇', desc: '問尺寸顏色、試穿試用、辦理免稅手續與包裝', colors: ['#3d2c4d', '#1f1629'] },
  { id: 11, icon: '⛩️', name: '傳統寺廟／文化景點', category: '觀光文化篇', desc: '參拜求籤、買御守手信、禮貌請路人影合照', colors: ['#4d2622', '#261210'] },
  { id: 12, icon: '🎡', name: '主題樂園／觀景台', category: '遊樂體驗篇', desc: '買門票與快證、問排隊等候時間、買紀念品', colors: ['#2b2d5c', '#151633'] }
];

const VOCAB_DICT = {
  '機場': {
    speakText: '空港',
    units: [
      ['空港', 'kūkō'], ['（', ''],
      ['く', 'ku'], ['う', 'u'], ['こ', 'ko'], ['う', 'u'],
      ['）', '']
    ],
    desc: '機場（例如 成田空港、羽田空港）。'
  },
  '巴士上車處': {
    speakText: 'バス乗り場',
    units: [
      ['バ', 'ba'], ['ス', 'su'],
      ['乗', 'no'], ['り', 'ri'], ['場', 'ba']
    ],
    desc: '巴士乘車處／上車月台（乗り場＝乘車處）。'
  },
  '車票': {
    speakText: '切符',
    units: [
      ['切符', 'kippu'], ['（', ''],
      ['き', 'ki'], ['っぷ', 'ppu'],
      ['）', '']
    ],
    desc: '車票／入場券。'
  },
  '熱咖啡': {
    speakText: 'ホットコーヒー',
    units: [
      ['ホ', 'ho'], ['ッ', ''], ['ト', 'tto'],
      ['コー', 'kō'], ['ヒー', 'hī']
    ],
    desc: '熱咖啡（ホット＝熱；コーヒー＝咖啡）。'
  },
  '咖啡店': {
    speakText: 'カフェ',
    units: [
      ['カ', 'ka'], ['フェ', 'fe']
    ],
    desc: '咖啡店／Cafe。'
  },
  '中目黑': {
    speakText: '中目黒',
    units: [
      ['中目黒', 'Nakameguro'], ['（', ''],
      ['な', 'na'], ['か', 'ka'], ['め', 'me'], ['ぐ', 'gu'], ['ろ', 'ro'],
      ['）', '']
    ],
    desc: '東京目黑區街區，沿目黑川有好多精品咖啡店同小店。'
  },
  '便利店': {
    speakText: 'コンビニ',
    units: [
      ['コン', 'kon'], ['ビ', 'bi'], ['ニ', 'ni']
    ],
    desc: '便利店（コンビニエンスストア 簡稱）。'
  },
  '焙茶蛋糕': {
    speakText: 'ほうじ茶ケーキ',
    units: [
      ['ほ', 'ho'], ['う', 'u'], ['じ', 'ji'], ['茶', 'cha'],
      ['ケー', 'kē'], ['キ', 'ki']
    ],
    desc: '焙茶蛋糕。'
  },
  '車站': {
    speakText: '駅',
    units: [
      ['駅', 'eki'], ['（', ''],
      ['え', 'e'], ['き', 'ki'],
      ['）', '']
    ],
    desc: '火車站／地鐵站。'
  }
};

const vnEpisodes = [
  {
    keys: ['問機場巴士', '巴士', '上車處'],
    data: {
      emotion: 'expectant',
      cantonese_chat: '落機想搭巴士去新宿，喺機場櫃台可以直接問巴士上車處喺邊度：',
      japanese_demo: '新宿行きのバス乗り場はどこですか？',
      romaji: 'Shinjuku-yuki no basu noriba wa doko desu ka?',
      kana_units: [
        ['新宿行', 'Shinjuku-yu'], ['き', 'ki'], ['の', 'no'],
        ['バ', 'ba'], ['ス', 'su'], ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問去新宿嘅巴士上車處喺邊度呀？」（〜行き＝開往〜）',
      cantonese_followup: '搵到巴士上車處就可以搭車出市區喇，你想再練入境一句定轉去下一站？',
      choices: [
        { label: '🛂 練入境海關簡單一句「嚟旅遊嘅」', prompt: '入境旅遊' },
        { label: '🚉 下一站：出發去大型火車站轉車', switchLoc: 2 },
        { label: '🗺️ 打開 12 個地點地圖', openLocModal: true }
      ]
    }
  },
  {
    keys: ['入境旅遊', '入境', '旅遊', '觀光'],
    data: {
      emotion: 'happy',
      cantonese_chat: '去日本自由行被問到嚟做乜，一句簡單自然嘅「観光で来ました」就搞掂：',
      japanese_demo: '観光で来ました。',
      romaji: 'Kankō de kimashita.',
      kana_units: [
        ['観光', 'kankō'], ['で', 'de'],
        ['来', 'ki'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
      ],
      cantonese_meaning: '「我係嚟旅遊觀光嘅。」（観光＝觀光／旅遊）',
      cantonese_followup: '搞掂入境手續，正式展開今次旅程！想去邊一個地點？',
      choices: [
        { label: '🚉 下一站：出發去大型火車站轉車', switchLoc: 2 },
        { label: '🏨 下一站：直接去酒店前台 Check-in', switchLoc: 3 },
        { label: '🗺️ 打開 12 個地點地圖', openLocModal: true }
      ]
    }
  },
  {
    keys: ['新聞', '今日傾新聞', '甜品', '蛋糕', '期待'],
    data: {
      emotion: 'expectant',
      cantonese_chat: '講起呢個我就超期待喇！便利店新出咗限量焙茶蛋糕，我放工就想去買嚟試：',
      japanese_demo: 'コンビニの新作ケーキ、仕事帰りに買いたいな！',
      romaji: 'Konbini no shinsaku kēki, shigoto-gaeri ni kaitai na!',
      kana_units: [
        ['コン', 'kon'], ['ビ', 'bi'], ['ニ', 'ni'], ['の', 'no'],
        ['新作', 'shinsaku'], ['ケー', 'kē'], ['キ', 'ki'], ['、', ''],
        ['仕事帰り', 'shigoto-gaeri'], ['に', 'ni'],
        ['買', 'ka'], ['い', 'i'], ['た', 'ta'], ['い', 'i'], ['な', 'na'], ['！', '']
      ],
      cantonese_meaning: '「好想放工順路買便利店新出嘅蛋糕呀！」（新作＝新品）',
      cantonese_followup: '如果香港便利店出呢類限定甜品，你會唔會即刻落街買嚟試？',
      choices: [
        { label: '😲 同佢講你已經買晒最後兩件', prompt: '好驚訝' },
        { label: '☕ 下一站：轉去木系咖啡店坐低傾', switchLoc: 5 },
        { label: '🗺️ 打開 12 個地點地圖', openLocModal: true }
      ]
    }
  },
  {
    keys: ['整蠱', '嬲', '憤怒', '激'],
    data: {
      emotion: 'angry',
      cantonese_chat: '喂呀！你竟然咁樣整蠱我，真是的，我真係嬲㗎喇！',
      japanese_demo: 'もう、本当に怒ったよ！',
      romaji: 'Mō, hontō ni okotta yo!',
      kana_units: [
        ['もう', 'mō'], ['、', ''],
        ['本当', 'hontō'], ['に', 'ni'],
        ['怒', 'oko'], ['った', 'tta'], ['よ', 'yo'], ['！', '']
      ],
      cantonese_meaning: '「真是的，我真係嬲㗎喇！」（本当に＝真的；怒った＝生氣了）',
      cantonese_followup: '講笑啫～你平時同朋友開玩笑嘅時候會唔會咁樣激對方？',
      choices: [
        { label: '☕ 請佢去木系咖啡店飲嘢𠱁返佢', switchLoc: 5 },
        { label: '😲 講個令佢大吃一驚嘅小秘密', prompt: '好驚訝' },
        { label: '🗺️ 打開 12 個地點地圖', openLocModal: true }
      ]
    }
  },
  {
    keys: ['驚訝', '好驚訝', '秘密', '竟然'],
    data: {
      emotion: 'surprised',
      cantonese_chat: '吓？！真係㗎？完全估唔到竟然會係咁，嚇親我一跳呀！',
      japanese_demo: 'えっ、本当なの？びっくりした！',
      romaji: 'E, hontō na no? Bikkuri shita!',
      kana_units: [
        ['えっ', 'e'], ['、', ''],
        ['本当', 'hontō'], ['な', 'na'], ['の', 'no'], ['？', ''],
        ['び', 'bi'], ['っく', 'kku'], ['り', 'ri'],
        ['し', 'shi'], ['た', 'ta'], ['！', '']
      ],
      cantonese_meaning: '「吓，真係㗎？嚇親我一跳呀！」（びっくりした＝嚇一跳／好驚訝）',
      cantonese_followup: '呢句「びっくりした」喺日本日常對話超級常用，你試下跟住讀一次？',
      choices: [
        { label: '✨ 傾下便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '🗺️ 打開 12 個地點地圖', openLocModal: true }
      ]
    }
  }
];

const freeChatPool = [
  {
    emotion: 'happy',
    cantonese_chat: '哈哈，聽你咁講我超級明白呀！無論喺邊個地方，同朋友傾計好有同感就會咁講：',
    japanese_demo: 'それ、めっちゃわかるよ！',
    romaji: 'Sore, meccha wakaru yo!',
    kana_units: [
      ['そ', 'so'], ['れ', 're'], ['、', ''],
      ['め', 'me'], ['っちゃ', 'ccha'],
      ['わ', 'wa'], ['か', 'ka'], ['る', 'ru'], ['よ', 'yo'], ['！', '']
    ],
    cantonese_meaning: '「嗰樣嘢我超級明白呀！」（めっちゃ＝超級／好；わかる＝明白）',
    cantonese_followup: '你想繼續喺呢度自由傾計，定係撳右上地點掣轉去其他地方？'
  }
];
