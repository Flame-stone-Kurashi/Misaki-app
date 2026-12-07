// locations.js
// 場景、地點清單、劇情劇本與詞彙彈幕辭典（日後擴充至 12 個場景只需在此新增物件）

window.MISAKI_VOCAB_DICT = {
  '熱咖啡': {
    speakText: 'ホットコーヒー',
    units: [
      ['ホ', 'ho'], ['ッ', ''], ['ト', 'tto'],
      ['コー', 'kō'], ['ヒー', 'hī']
    ],
    desc: '熱咖啡（ホット＝熱／Hot；コーヒー＝咖啡／Coffee）。冰咖啡則係 アイスコーヒー (aisu kōhī)。'
  },
  '咖啡店': {
    speakText: 'カフェ',
    units: [
      ['カ', 'ka'], ['フェ', 'fe']
    ],
    desc: '咖啡店／Cafe。日本街頭常見時尚咖啡廳叫 カフェ，懷舊傳統咖啡館則叫 喫茶店 (kissaten)。'
  },
  '中目黑': {
    speakText: '中目黒',
    units: [
      ['中目黒', 'Nakameguro'], ['（', ''],
      ['な', 'na'], ['か', 'ka'], ['め', 'me'], ['ぐ', 'gu'], ['ろ', 'ro'],
      ['）', '']
    ],
    desc: '東京目黑區著名文青街區，沿目黑川有好多精品咖啡店同雜貨小店。'
  },
  '池袋': {
    speakText: '池袋',
    units: [
      ['池袋', 'Ikebukuro'], ['（', ''],
      ['い', 'i'], ['け', 'ke'], ['ぶ', 'bu'], ['く', 'ku'], ['ろ', 'ro'],
      ['）', '']
    ],
    desc: '東京三大副都心之一，分東口（Sunshine City、動漫街）同西口（百貨與美食街），大站出口好多。'
  },
  '東口': {
    speakText: '東口',
    units: [
      ['東口', 'higashiguchi'], ['（', ''],
      ['ひ', 'hi'], ['が', 'ga'], ['し', 'shi'], ['ぐ', 'gu'], ['ち', 'chi'],
      ['）', '']
    ],
    desc: '車站東出口（東＝ひがし；口＝ぐち，連濁讀作 guchi）。池袋東口通往 Sunshine City 同動漫百貨。'
  },
  '十字路口': {
    speakText: '交差点',
    units: [
      ['交差点', 'kōsaten'], ['（', ''],
      ['こ', 'ko'], ['う', 'u'], ['さ', 'sa'], ['てん', 'ten'],
      ['）', '']
    ],
    desc: '十字路口（こうさてん），日本問路指方向時最常聽到嘅地標名詞。'
  },
  '便利店': {
    speakText: 'コンビニ',
    units: [
      ['コン', 'kon'], ['ビ', 'bi'], ['ニ', 'ni']
    ],
    desc: '便利店（コンビニエンスストア 的簡稱），日本旅遊買宵夜、甜品同飲品必去。'
  },
  '焙茶蛋糕': {
    speakText: 'ほうじ茶ケーキ',
    units: [
      ['ほ', 'ho'], ['う', 'u'], ['じ', 'ji'], ['茶', 'cha'],
      ['ケー', 'kē'], ['キ', 'ki']
    ],
    desc: '焙茶蛋糕（ほうじ茶＝烘焙綠茶；ケーキ＝蛋糕）。'
  },
  '居酒屋': {
    speakText: '居酒屋',
    units: [
      ['居酒屋', 'izakaya'], ['（', ''],
      ['い', 'i'], ['ざ', 'za'], ['か', 'ka'], ['や', 'ya'],
      ['）', '']
    ],
    desc: '日式小酒館，提供串燒、炸物、刺身同酒類飲品，入座通常會先問飲咩。'
  },
  '拉麵店': {
    speakText: 'ラーメン屋',
    units: [
      ['ラー', 'rā'], ['メン', 'men'], ['屋', 'ya'], ['（', ''],
      ['らー', 'rā'], ['めん', 'men'], ['や', 'ya'],
      ['）', '']
    ],
    desc: '拉麵店（「〜屋」接喺食物後面表示專門店，例如 寿司屋、パン屋）。'
  },
  '拉麵': {
    speakText: 'ラーメン',
    units: [
      ['ラー', 'rā'], ['メン', 'men']
    ],
    desc: '日式拉麵（以片假名書寫）。'
  },
  '燒肉': {
    speakText: '焼肉',
    units: [
      ['焼肉', 'yakiniku'], ['（', ''],
      ['や', 'ya'], ['き', 'ki'], ['に', 'ni'], ['く', 'ku'],
      ['）', '']
    ],
    desc: '日式燒肉（焼く＝烤／煎；肉＝肉類）。'
  },
  '便當': {
    speakText: 'お弁当',
    units: [
      ['お', 'o'], ['弁当', 'bentō'], ['（', ''],
      ['お', 'o'], ['べん', 'ben'], ['とう', 'tō'],
      ['）', '']
    ],
    desc: '便當／盒飯，前面加上「お」係日文禮貌美稱。'
  },
  '炸雞': {
    speakText: '唐揚げ',
    units: [
      ['唐揚', 'karaa'], ['げ', 'ge'], ['（', ''],
      ['か', 'ka'], ['ら', 'ra'], ['あ', 'a'], ['げ', 'ge'],
      ['）', '']
    ],
    desc: '日式炸雞塊，便利店熱櫃常見人氣小食。'
  },
  '飯糰': {
    speakText: 'おにぎり',
    units: [
      ['お', 'o'], ['に', 'ni'], ['ぎ', 'gi'], ['り', 'ri']
    ],
    desc: '日式飯糰，便利店最經典嘅輕食。'
  },
  '新宿': {
    speakText: '新宿',
    units: [
      ['新宿', 'Shinjuku'], ['（', ''],
      ['しん', 'shin'], ['じゅ', 'ju'], ['く', 'ku'],
      ['）', '']
    ],
    desc: '東京最大交通樞紐之一，JR、地鐵同私鐵交匯，出口超過 200 個。'
  },
  '渋谷': {
    speakText: '渋谷',
    units: [
      ['渋谷', 'Shibuya'], ['（', ''],
      ['し', 'shi'], ['ぶ', 'bu'], ['や', 'ya'],
      ['）', '']
    ],
    desc: '東京潮流中心，以八公像同十字路口聞名。'
  },
  '車站': {
    speakText: '駅',
    units: [
      ['駅', 'eki'], ['（', ''],
      ['え', 'e'], ['き', 'ki'],
      ['）', '']
    ],
    desc: '火車站／地鐵站，問路時最常用嘅核心單字。'
  }
};

// 目前已建立的 4 個場景設定（保持與原有 vn_bg_1 ~ vn_bg_4 儲存鍵相容）
window.MISAKI_LOCATIONS = [
  {
    scene: 1,
    id: 'tokyo_street',
    icon: '🌸',
    title: '東京中目黑街角',
    tagText: '📍 東京中目黑街角',
    slotTitle: '場景 1：東京街頭',
    slotSub: '點擊選取 16:9 橫圖',
    pickerSub: '街頭漫步、輕鬆聊天、便利店話題',
    prompt: '前往東京中目黑街角',
    defaultColors: ['#283655', '#1a2236'],
    defaultCanvasTitle: '16:9 橫向背景圖層（東京街頭）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
      { label: '🧭 轉去池袋街頭練習問出口同指路', prompt: '前往池袋街頭問路' },
      { label: '😠 試下講笑話激下美咲', prompt: '整蠱你' }
    ]
  },
  {
    scene: 2,
    id: 'cafe_indoor',
    icon: '☕',
    title: '東京木系咖啡店',
    tagText: '📍 東京木系咖啡店',
    slotTitle: '場景 2：咖啡店室內',
    slotSub: '點擊選取 16:9 橫圖',
    pickerSub: '悠閒歎咖啡、甜品閒聊、輕鬆對話',
    prompt: '轉去咖啡店',
    defaultColors: ['#4a3525', '#241a14'],
    defaultCanvasTitle: '16:9 橫向背景圖層（東京咖啡店）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
      { label: '😠 講笑話話唔幫佢買單整蠱佢', prompt: '整蠱你' },
      { label: '😄 練習去餐廳點一碗白飯', prompt: '餐廳點餐練習' }
    ]
  },
  {
    scene: 3,
    id: 'narita_arrival_transit',
    icon: '🛫',
    title: '成田機場入境與交通櫃台',
    tagText: '📍 成田機場入境與交通櫃台',
    slotTitle: '場景 3：成田機場入境與交通櫃台',
    slotSub: '點擊選取 16:9 橫圖（機場入境與交通櫃台場景圖）',
    pickerSub: '機場問路、巴士及 JR 車票查詢',
    prompt: '機場入境與交通櫃台',
    defaultColors: ['#1e3a5f', '#0f1f38'],
    defaultCanvasTitle: '16:9 橫向背景圖層（成田機場入境與交通櫃台）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🎫 問職員 JR 同巴士售票處喺邊', prompt: '機場買車票' },
      { label: '😊 練習便利店買飯糰叮熱對話', prompt: '便利店購物' },
      { label: '🧭 去池袋街頭練習問路與出口方向', prompt: '前往池袋街頭問路' }
    ]
  },
  {
    scene: 4,
    id: 'ikebukuro_street_directions',
    icon: '🧭',
    title: '東京街頭與問路（池袋）',
    tagText: '📍 東京街頭與問路（池袋）',
    slotTitle: '場景 4：東京街頭與問路（池袋）',
    slotSub: '點擊選取 16:9 橫圖（池袋街頭問路場景圖）',
    pickerSub: '搵池袋東口、問步行時間、十字路口指路',
    prompt: '前往池袋街頭問路',
    defaultColors: ['#2c3e50', '#16222f'],
    defaultCanvasTitle: '16:9 橫向背景圖層（東京街頭與問路・池袋）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🚶 問路人去池袋東口要行幾耐', prompt: '池袋問步行時間' },
      { label: '🏢 問 Sunshine City 喺邊個方向', prompt: '池袋問地標方向' },
      { label: '😢 蕩失路問最近地鐵入口喺邊', prompt: '東京搭車問路' }
    ]
  }
];

window.MISAKI_EPISODES = [
  {
    keys: ['前往東京中目黑街角', '中目黑街角'],
    scene: 1,
    data: {
      emotion: 'happy',
      cantonese_chat: '我哋返到東京中目黑街角喇！微風吹過好舒服，行街嗰陣隨時可以咁樣輕鬆傾計：',
      japanese_demo: 'ちょっと散歩しながら話そうよ！',
      romaji: 'Chotto sanpo shinagara hanasō yo!',
      kana_units: [
        ['ちょ', 'cho'], ['っと', 'tto'],
        ['散歩', 'sanpo'], ['し', 'shi'], ['な', 'na'], ['が', 'ga'], ['ら', 'ra'],
        ['話', 'hana'], ['そう', 'sō'], ['よ', 'yo'], ['！', '']
      ],
      cantonese_meaning: '「一齊散下步邊行邊傾啦！」（散歩＝散步；〜ながら＝一邊〜一邊〜）',
      cantonese_followup: '你想問下便利店新出嘅甜品，定係去池袋街頭練習問路？',
      choices: [
        { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '🧭 轉去池袋街頭練習問出口同指路', prompt: '前往池袋街頭問路' }
      ]
    }
  },
  {
    keys: ['池袋', '問路', '東口', '方向', '十字路口'],
    scene: 4,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋嚟到池袋街頭喇！池袋大站分東口同西口，好易行錯方向，想問路人池袋站東口喺邊，可以有禮貌咁講：',
      japanese_demo: 'すみません、池袋駅の東口はどちらですか？',
      romaji: 'Sumimasen, Ikebukuro-eki no higashiguchi wa dochira desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['池袋駅', 'Ikebukuro-eki'], ['の', 'no'],
        ['東口', 'higashiguchi'], ['は', 'wa'],
        ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問池袋站嘅東口喺邊個方向呀？」（東口＝東出口；どちら＝哪邊／禮貌問方向）',
      cantonese_followup: '用「どちら」代替「どこ」問方向會更加斯文得體！想再練埋問行幾耐定係問地標方向？',
      choices: [
        { label: '🚶 問路人行過去大概需要幾多分鐘', prompt: '池袋問步行時間' },
        { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' }
      ]
    }
  },
  {
    keys: ['池袋問步行時間', '行幾耐', '幾多分鐘', '步行'],
    scene: 4,
    data: {
      emotion: 'happy',
      cantonese_chat: '問完方向之後，最實用就係確認行過去要幾耐，免得行過龍：',
      japanese_demo: 'ここから歩いて何分ぐらいかかりますか？',
      romaji: 'Koko kara aruite nanpun gurai kakarimasu ka?',
      kana_units: [
        ['こ', 'ko'], ['こ', 'ko'], ['か', 'ka'], ['ら', 'ra'],
        ['歩', 'aru'], ['い', 'i'], ['て', 'te'],
        ['何分', 'nanpun'], ['ぐ', 'gu'], ['ら', 'ra'], ['い', 'i'],
        ['か', 'ka'], ['か', 'ka'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「由呢度行過去大概要幾多分鐘呀？」（歩いて＝步行；何分ぐらい＝大約幾分鐘）',
      cantonese_followup: '如果對方答「五分ぐらいです（大約五分鐘）」，即係好近好快到喇！',
      choices: [
        { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' },
        { label: '🧭 再練一次問池袋站東口喺邊', prompt: '前往池袋街頭問路' }
      ]
    }
  },
  {
    keys: ['池袋問地標方向', 'Sunshine', '地標'],
    scene: 4,
    data: {
      emotion: 'happy',
      cantonese_chat: '喺池袋東口行出大馬路，想確認前面個十字路口係咪轉右，可以指住前面問：',
      japanese_demo: '次の交差点を右に曲がればいいですか？',
      romaji: 'Tsugi no kōsaten o migi ni magareba ii desu ka?',
      kana_units: [
        ['次', 'tsugi'], ['の', 'no'],
        ['交差点', 'kōsaten'], ['を', 'o'],
        ['右', 'migi'], ['に', 'ni'],
        ['曲', 'ma'], ['が', 'ga'], ['れ', 're'], ['ば', 'ba'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「係咪喺下一個十字路口轉右就到呀？」（交差点＝十字路口；右に曲がる＝向右轉）',
      cantonese_followup: '轉左就將「右（migi）」換成「左（hidari）」，直行就係「まっすぐ（massugu）」！',
      choices: [
        { label: '🚶 問行過去大概要幾多分鐘', prompt: '池袋問步行時間' },
        { label: '☕ 行到攰，轉去咖啡店坐低休息', prompt: '轉去咖啡店' }
      ]
    }
  },
  {
    keys: ['機場', '入境', '交通櫃台', '成田', '去機場'],
    scene: 3,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋嚟到成田機場入境與交通櫃台喇！剛落機要買車票去市區，或者問職員巴士同 JR 櫃台喺邊，可以禮貌咁講：',
      japanese_demo: '空港リムジンバスの乗り場はどこですか？',
      romaji: 'Kūkō rimujin basu no noriba wa doko desu ka?',
      kana_units: [
        ['空港', 'kūkō'], ['リ', 'ri'], ['ム', 'mu'], ['ジ', 'ji'], ['ン', 'n'],
        ['バ', 'ba'], ['ス', 'su'], ['の', 'no'],
        ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問機場利木津巴士嘅乘車處喺邊度呀？」（空港＝機場；乗り場＝乘車處）',
      cantonese_followup: '你平時去東京落機之後，鍾意搭 Skyliner、N’EX 定係利木津巴士出市區？',
      choices: [
        { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
        { label: '😊 練習機場便利店買飯糰叮熱對話', prompt: '便利店購物' }
      ]
    }
  },
  {
    keys: ['機場買車票', '售票處', '車票'],
    data: {
      emotion: 'happy',
      cantonese_chat: '喺交通櫃台買車票去東京市區好簡單，只要指住路線圖同職員講呢句就得：',
      japanese_demo: '東京駅までの切符を二枚ください。',
      romaji: 'Tōkyō-eki made no kippu o nimai kudasai.',
      kana_units: [
        ['東京駅', 'Tōkyō-eki'], ['ま', 'ma'], ['で', 'de'], ['の', 'no'],
        ['切符', 'kippu'], ['を', 'o'],
        ['二枚', 'nimai'], ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「唔該畀兩張去東京站嘅車票我。」（切符＝車票；二枚＝兩張）',
      cantonese_followup: '學識呢句，以後喺機場櫃台買飛就唔使怕雞同鴨講喇！',
      choices: [
        { label: '🚌 再問下利木津巴士乘車處喺邊', prompt: '機場入境與交通櫃台' },
        { label: '😊 練習便利店買飯糰叮熱對話', prompt: '便利店購物' }
      ]
    }
  },
  {
    keys: ['咖啡', '轉去咖啡店', '休息', '週末'],
    scene: 2,
    data: {
      emotion: 'happy',
      cantonese_chat: '好開心呀！我哋入到嚟中目黑呢間木系咖啡店喇，今日就喺咖啡店悠閒咁休息下啦：',
      japanese_demo: '今日はカフェでのんびりしてるよ。',
      romaji: 'Kyō wa kafe de nonbiri shite ru yo.',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'], ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
        ['のん', 'non'], ['び', 'bi'], ['り', 'ri'],
        ['し', 'shi'], ['て', 'te'], ['る', 'ru'], ['よ', 'yo'], ['。', '']
      ],
      cantonese_meaning: '「今日喺咖啡店悠閒咁休息緊呀。」（のんびりする＝悠閒放鬆）',
      cantonese_followup: '你平時放假鍾意留喺屋企抖下，定係鍾意周圍搵咖啡店坐？',
      choices: [
        { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '😠 講笑話話唔幫佢買單整蠱佢', prompt: '整蠱你' }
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
      cantonese_meaning: '「好想放工順路買便利店新出嘅蛋糕呀！」（新作＝新品；仕事帰り＝放工回家路上）',
      cantonese_followup: '如果香港便利店出呢類限定甜品，你會唔會即刻落街買嚟試？',
      choices: [
        { label: '😲 同佢講你已經買晒最後兩件', prompt: '好驚訝' },
        { label: '😄 練習去餐廳點一碗白飯', prompt: '餐廳點餐練習' }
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
        { label: '😲 講個令佢大吃一驚嘅小秘密', prompt: '好驚訝' },
        { label: '😊 返去正經練習餐廳點餐', prompt: '餐廳點餐練習' }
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
        { label: '😄 練習餐廳點餐句子', prompt: '餐廳點餐練習' }
      ]
    }
  },
  {
    keys: ['搭車', '車站', '地鐵', '唔開心', '蕩失路'],
    data: {
      emotion: 'sad',
      cantonese_chat: '嗚⋯⋯東京新宿同渋谷車站出口多到好似迷宮咁，蕩失路嗰陣就要問路人去車站點行：',
      japanese_demo: '駅までどうやって行きますか？',
      romaji: 'Eki made dō yatte ikimasu ka?',
      kana_units: [
        ['駅', 'eki'], ['ま', 'ma'], ['で', 'de'],
        ['どう', 'dō'], ['や', 'ya'], ['って', 'tte'],
        ['行', 'i'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問去車站要點樣行呀？」（駅＝車站；どうやって＝點樣）',
      cantonese_followup: '你之前去東京或者大阪自由行，有冇試過喺大站入面蕩失路？',
      choices: [
        { label: '✨ 傾下便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '😊 練習便利店加熱便當對話', prompt: '便利店購物' }
      ]
    }
  },
  {
    keys: ['餐廳', '點餐', '飯', '食'],
    data: {
      emotion: 'happy',
      cantonese_chat: '去日本旅行入到居酒屋或者拉麵店，想叫一碗白飯就可以開開心心講呢句：',
      japanese_demo: 'ご飯を一つください。',
      romaji: 'Gohan o hitotsu kudasai.',
      kana_units: [
        ['ご', 'go'], ['飯', 'han'], ['を', 'o'],
        ['一', 'hito'], ['つ', 'tsu'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「唔該畀一碗白飯我。」（一つ＝一個／一份；ください＝請給我）',
      cantonese_followup: '你平時去日本旅行，最鍾意食拉麵定係燒肉多啲呀？',
      choices: [
        { label: '✨ 傾下便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '😠 試下講笑話激下美咲', prompt: '整蠱你' }
      ]
    }
  },
  {
    keys: ['便利店', '購物', '叮熱'],
    data: {
      emotion: 'neutral',
      cantonese_chat: '日本便利店買便當時，想請店員幫你叮熱佢，可以直接同佢講呢句：',
      japanese_demo: '温めてもらえますか？',
      romaji: 'Atatamete moraemasu ka?',
      kana_units: [
        ['温', 'atata'], ['め', 'me'], ['て', 'te'],
        ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「可唔可以幫我叮熱佢呀？」（温める＝加熱；もらえますか＝可以幫我做嗎）',
      cantonese_followup: '你去日本便利店夜晚宵夜最愛買邊款炸雞或者飯糰？',
      choices: [
        { label: '✨ 傾下便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '🧭 去池袋街頭練習問出口同指路', prompt: '前往池袋街頭問路' }
      ]
    }
  }
];

window.MISAKI_FREE_CHAT_POOL = [
  {
    emotion: 'happy',
    cantonese_chat: '哈哈，聽你咁講我超級明白呀！平時同朋友傾計好有同感就會咁講：',
    japanese_demo: 'それ、めっちゃわかるよ！',
    romaji: 'Sore, meccha wakaru yo!',
    kana_units: [
      ['そ', 'so'], ['れ', 're'], ['、', ''],
      ['め', 'me'], ['っちゃ', 'ccha'],
      ['わ', 'wa'], ['か', 'ka'], ['る', 'ru'], ['よ', 'yo'], ['！', '']
    ],
    cantonese_meaning: '「嗰樣嘢我超級明白呀！」（めっちゃ＝超級／好；わかる＝明白）',
    cantonese_followup: '你平時睇日劇或者動漫嘅時候，有冇聽過呢個口頭禪？'
  },
  {
    emotion: 'expectant',
    cantonese_chat: '原來係咁！唔好勉強自己，每日慢慢嚟練一句實用日文就得㗎喇：',
    japanese_demo: '無理しないで、ゆっくりでいいよ。',
    romaji: 'Muri shinaide, yukkuri de ii yo.',
    kana_units: [
      ['無理', 'muri'], ['し', 'shi'], ['な', 'na'], ['い', 'i'], ['で', 'de'], ['、', ''],
      ['ゆ', 'yu'], ['っく', 'kku'], ['り', 'ri'],
      ['で', 'de'], ['い', 'i'], ['い', 'i'], ['よ', 'yo'], ['。', '']
    ],
    cantonese_meaning: '「唔好勉強自己，慢慢嚟就得㗎喇。」（無理しないで＝唔好勉強；ゆっくり＝慢慢）',
    cantonese_followup: '想唔想試下轉去池袋街頭練習問路，定係繼續喺呢度傾落去？'
  }
];

window.MISAKI_OPENING_TURN = {
  emotion: 'happy',
  cantonese_chat: '哈囉！我啱啱喺中目黑買咗杯熱咖啡，隨時可以陪你輕鬆練日文，今日過得點樣呀？',
  japanese_demo: '今日はどんな一日だった？',
  romaji: 'Kyō wa donna ichinichi datta?',
  kana_units: [
    ['今日', 'kyō'], ['は', 'wa'],
    ['ど', 'do'], ['んな', 'nna'],
    ['一日', 'ichinichi'], ['だ', 'da'], ['った', 'tta'], ['？', '']
  ],
  cantonese_meaning: '「今日過得點樣呀？」（今日＝今日；どんな＝點樣嘅；一日＝一日）',
  cantonese_followup: '你想喺呢度邊行邊傾，定係去池袋街頭練習問路？',
  choices: [
    { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
    { label: '🧭 轉去池袋街頭練習問出口同指路', prompt: '前往池袋街頭問路' }
  ]
};
