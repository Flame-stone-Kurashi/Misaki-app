// locations.js
// 場景、地點清單、劇情劇本與詞彙彈幕辭典（目前已收錄 7 個日本旅遊與生活場景）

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
  '辦理入住': {
    speakText: 'チェックイン',
    units: [
      ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n']
    ],
    desc: '酒店 Check-in（チェックイン），辦理退房則係 チェックアウト (chekkuauto)。'
  },
  '寄存行李': {
    speakText: '荷物を預ける',
    units: [
      ['荷物', 'nimotsu'], ['を', 'o'],
      ['預', 'azu'], ['け', 'ke'], ['る', 'ru'], ['（', ''],
      ['に', 'ni'], ['も', 'mo'], ['つ', 'tsu'], ['を', 'o'],
      ['あ', 'a'], ['ず', 'zu'], ['け', 'ke'], ['る', 'ru'],
      ['）', '']
    ],
    desc: '寄存行李（荷物＝行李；預ける＝寄放／交託）。未到入住時間前放低行李必用。'
  },
  '安靜房間': {
    speakText: '静かな部屋',
    units: [
      ['静', 'shizu'], ['か', 'ka'], ['な', 'na'],
      ['部屋', 'heya'], ['（', ''],
      ['し', 'shi'], ['ず', 'zu'], ['か', 'ka'], ['な', 'na'],
      ['へ', 'he'], ['や', 'ya'],
      ['）', '']
    ],
    desc: '安靜嘅房間（静かな＝安靜的；部屋＝房間），想遠離電梯或馬路嘈音時可以主動提出。'
  },
  '串燒拼盤': {
    speakText: '焼き鳥の盛り合わせ',
    units: [
      ['焼き鳥', 'yakitori'], ['の', 'no'],
      ['盛', 'mo'], ['り', 'ri'], ['合', 'a'], ['わ', 'wa'], ['せ', 'se']
    ],
    desc: '日式串燒拼盤（焼き鳥＝烤雞肉串；盛り合わせ＝拼盤／綜合拼盤）。'
  },
  '餐牌': {
    speakText: 'メニュー',
    units: [
      ['メ', 'me'], ['ニュー', 'nyū']
    ],
    desc: '餐牌／菜單（Menu），想睇中文或英文餐牌可以問「英語のメニューはありますか？」。'
  },
  '不加蔥': {
    speakText: 'ネギ抜き',
    units: [
      ['ネ', 'ne'], ['ギ', 'gi'], ['抜', 'nu'], ['き', 'ki'], ['（', ''],
      ['ね', 'ne'], ['ぎ', 'gi'], ['ぬ', 'nu'], ['き', 'ki'],
      ['）', '']
    ],
    desc: '走蔥／不加蔥（「〜抜き」接喺食材後面表示走某樣配料，例如 ワサビ抜き＝走芥末）。'
  },
  '膠袋': {
    speakText: 'レジ袋',
    units: [
      ['レ', 're'], ['ジ', 'ji'], ['袋', 'bukuro'], ['（', ''],
      ['れ', 're'], ['じ', 'ji'], ['ぶ', 'bu'], ['く', 'ku'], ['ろ', 'ro'],
      ['）', '']
    ],
    desc: '收銀處購物膠袋（レジ＝收銀機；袋＝袋子），日本便利店膠袋需額外收費，店員通常會問要唔要。'
  },
  '交通卡': {
    speakText: '交通系ICカード',
    units: [
      ['交通系', 'kōtsūkei'], ['IC', 'IC'], ['カー', 'kā'], ['ド', 'do']
    ],
    desc: '日本交通電子支付卡統稱，包括 Suica（西瓜卡）、PASMO、ICOCA 等，便利店結帳通用。'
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

// 目前已建立的 7 個場景設定（保持與原有 vn_bg_1 ~ vn_bg_7 儲存鍵相容）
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
      { label: '🏨 返酒店前台辦理入住同寄存行李', prompt: '前往酒店前台辦理入住' }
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
      { label: '🏮 夜晚肚餓，轉去居酒屋點串燒', prompt: '前往居酒屋點菜' },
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
      { label: '🏨 到達市區，去酒店前台辦理入住', prompt: '前往酒店前台辦理入住' },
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
      { label: '🏪 順路入便利店買宵夜同結帳', prompt: '前往便利店購物結帳' }
    ]
  },
  {
    scene: 5,
    id: 'hotel_checkin',
    icon: '🏨',
    title: '酒店前台 Check-in 與客房設施',
    tagText: '📍 酒店前台 Check-in 與客房設施',
    slotTitle: '場景 5：酒店前台 Check-in 與客房設施',
    slotSub: '點擊選取 16:9 橫圖（酒店大堂前台場景圖）',
    pickerSub: '辦理入住、寄存行李、要求安靜房間與 Wi-Fi',
    prompt: '前往酒店前台辦理入住',
    defaultColors: ['#3b2f2f', '#1c1616'],
    defaultCanvasTitle: '16:9 橫向背景圖層（酒店前台 Check-in）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🧳 問前台未夠鐘可唔可以寄存行李', prompt: '酒店寄存行李' },
      { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' },
      { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' }
    ]
  },
  {
    scene: 6,
    id: 'izakaya_ordering',
    icon: '🏮',
    title: '居酒屋／餐廳點菜與口味溝通',
    tagText: '📍 居酒屋／餐廳點菜與口味溝通',
    slotTitle: '場景 6：居酒屋／餐廳點菜與口味溝通',
    slotSub: '點擊選取 16:9 橫圖（日式居酒屋吧台場景圖）',
    pickerSub: '睇餐牌問推介、點串燒飲品、講忌口不加蔥',
    prompt: '前往居酒屋點菜',
    defaultColors: ['#4a2518', '#22100a'],
    defaultCanvasTitle: '16:9 橫向背景圖層（居酒屋／餐廳點菜）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🍢 問店員有咩招牌推介串燒', prompt: '居酒屋問推介' },
      { label: '🧅 同店員講唔食蔥／走芥末', prompt: '居酒屋講忌口' },
      { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
    ]
  },
  {
    scene: 7,
    id: 'convenience_store_checkout',
    icon: '🏪',
    title: '便利店購物與結帳',
    tagText: '📍 便利店購物與結帳',
    slotTitle: '場景 7：便利店購物與結帳',
    slotSub: '點擊選取 16:9 橫圖（日本便利店貨架與收銀台場景圖）',
    pickerSub: '加熱便當、要唔要膠袋、用交通卡 IC 付款',
    prompt: '前往便利店購物結帳',
    defaultColors: ['#1b3b36', '#0e201d'],
    defaultCanvasTitle: '16:9 橫向背景圖層（便利店購物與結帳）',
    fullWidthSlot: true,
    defaultChoices: [
      { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' },
      { label: '🛍️ 回應店員唔使膠袋（自備環保袋）', prompt: '便利店唔要膠袋' },
      { label: '💳 講明用 Suica / 交通卡 IC 付款', prompt: '便利店IC卡付款' }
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
      cantonese_followup: '你想去酒店前台練習辦理入住，定係去池袋街頭練習問路？',
      choices: [
        { label: '🏨 去酒店前台辦理入住同寄存行李', prompt: '前往酒店前台辦理入住' },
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
  // 場景 5：酒店前台 Check-in 與客房設施
  {
    keys: ['酒店', '辦理入住', 'Check-in', '前台'],
    scene: 5,
    data: {
      emotion: 'happy',
      cantonese_chat: '我哋到達酒店大堂前台喇！遞上護照同預訂資料時，同職員講呢句就可以順利辦理入住：',
      japanese_demo: 'チェックインをお願いします。予約した梁です。',
      romaji: 'Chekkuin o onegai shimasu. Yoyaku shita Ryō desu.',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['予約', 'yoyaku'], ['し', 'shi'], ['た', 'ta'],
        ['梁', 'Ryō'], ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔該我想辦理入住。我係有預約嘅梁先生。」（チェックイン＝Check-in；予約した＝已預約的）',
      cantonese_followup: '辦入住時仲可以順便練習寄存行李，或者要求遠離電梯嘅安靜房間！',
      choices: [
        { label: '🧳 問前台未夠鐘可唔可以寄存行李', prompt: '酒店寄存行李' },
        { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' }
      ]
    }
  },
  {
    keys: ['酒店寄存行李', '寄存行李', '行李'],
    scene: 5,
    data: {
      emotion: 'expectant',
      cantonese_chat: '如果朝早落機未到下午三點入住時間，想先放低行李出去行街，可以同前台講：',
      japanese_demo: 'チェックイン前ですが、荷物を預かってもらえますか？',
      romaji: 'Chekkuin mae desu ga, nimotsu o azukatte moraemasu ka?',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n'],
        ['前', 'mae'], ['で', 'de'], ['す', 'su'], ['が', 'ga'], ['、', ''],
        ['荷物', 'nimotsu'], ['を', 'o'],
        ['預', 'azu'], ['か', 'ka'], ['って', 'tte'],
        ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「雖然未到入住時間，可唔可以幫我寄存行李呀？」（荷物＝行李；預かってもらえますか＝可以幫我保管嗎）',
      cantonese_followup: '日本酒店一般都會畀一張行李牌你，返嚟拎房時交返張牌就得。',
      choices: [
        { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' },
        { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' }
      ]
    }
  },
  {
    keys: ['酒店安靜房間需求', '安靜房間', '非吸煙', '電梯'],
    scene: 5,
    data: {
      emotion: 'neutral',
      cantonese_chat: '想瞓得好啲，希望酒店安排遠離電梯同埋安靜嘅非吸煙房，可以咁樣禮貌提出：',
      japanese_demo: 'エレベーターから離れた静かな禁煙ルームがいいです。',
      romaji: 'Erebētā kara hanareta shizuka na kin’en rūmu ga ii desu.',
      kana_units: [
        ['エ', 'e'], ['レ', 're'], ['ベー', 'bē'], ['ター', 'tā'],
        ['か', 'ka'], ['ら', 'ra'],
        ['離', 'hana'], ['れ', 're'], ['た', 'ta'],
        ['静', 'shizu'], ['か', 'ka'], ['な', 'na'],
        ['禁煙', 'kin’en'], ['ルー', 'rū'], ['ム', 'mu'],
        ['が', 'ga'], ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「我希望要遠離電梯、安靜嘅非吸煙房間。」（離れた＝遠離的；禁煙ルーム＝非吸煙房）',
      cantonese_followup: '如果同小朋友一齊住，仲可以加句「子供用の歯ブラシはありますか？（有冇小童牙刷？）」！',
      choices: [
        { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' },
        { label: '🏮 安頓好行李，夜晚去居酒屋食飯', prompt: '前往居酒屋點菜' }
      ]
    }
  },
  {
    keys: ['酒店客房設施查詢', 'Wi-Fi', '密碼', '早餐'],
    scene: 5,
    data: {
      emotion: 'happy',
      cantonese_chat: '拎房卡之前想確認下房入面嘅 Wi-Fi 密碼，直接指住房卡套問：',
      japanese_demo: '部屋のWi-Fiのパスワードは何ですか？',
      romaji: 'Heya no Waifai no pasuwādo wa nan desu ka?',
      kana_units: [
        ['部屋', 'heya'], ['の', 'no'],
        ['Wi-Fi', 'Waifai'], ['の', 'no'],
        ['パ', 'pa'], ['ス', 'su'], ['ワー', 'wā'], ['ド', 'do'],
        ['は', 'wa'], ['何', 'nan'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問房間嘅 Wi-Fi 密碼係咩呀？」（部屋＝房間；パスワード＝Password）',
      cantonese_followup: '搞掂晒酒店手續，肚餓未呀？不如一齊去居酒屋搵好嘢食！',
      choices: [
        { label: '🏮 轉去居酒屋練習點串燒同問推介', prompt: '前往居酒屋點菜' },
        { label: '🏪 落樓下便利店買宵夜同飲品', prompt: '前往便利店購物結帳' }
      ]
    }
  },
  // 場景 6：居酒屋／餐廳點菜與口味溝通
  {
    keys: ['居酒屋', '點菜', '串燒'],
    scene: 6,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋入到嚟充滿氣氛嘅居酒屋喇！坐低睇餐牌前，想問店員有咩招牌推介，可以咁講：',
      japanese_demo: 'おすすめは何ですか？焼き鳥の盛り合わせをください。',
      romaji: 'Osusume wa nan desu ka? Yakitori no moriawase o kudasai.',
      kana_units: [
        ['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me'],
        ['は', 'wa'], ['何', 'nan'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
        ['焼き鳥', 'yakitori'], ['の', 'no'],
        ['盛り合わせ', 'moriawase'], ['を', 'o'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「請問有咩推介呀？唔該畀一份串燒拼盤我。」（おすすめ＝推介；盛り合わせ＝拼盤）',
      cantonese_followup: '第一次入居酒屋唔知點揀，叫「焼き鳥の盛り合わせ」就最穩陣！',
      choices: [
        { label: '🧅 同店員講唔食蔥／走芥末（口味忌口）', prompt: '居酒屋講忌口' },
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
      ]
    }
  },
  {
    keys: ['居酒屋問推介', '推介'],
    scene: 6,
    data: {
      emotion: 'happy',
      cantonese_chat: '如果想問清楚呢間鋪頭邊款料理最受歡迎，仲可以咁問：',
      japanese_demo: 'このお店の一番人気はどれですか？',
      romaji: 'Kono omise no ichiban ninki wa dore desu ka?',
      kana_units: [
        ['こ', 'ko'], ['の', 'no'], ['お', 'o'], ['店', 'mise'], ['の', 'no'],
        ['一番', 'ichiban'], ['人気', 'ninki'], ['は', 'wa'],
        ['ど', 'do'], ['れ', 're'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問呢間店最受歡迎（第一人氣）係邊款呀？」（一番人気＝最受歡迎；どれ＝哪一個）',
      cantonese_followup: '呢句無論喺居酒屋、拉麵店定甜品鋪都一樣啱用！',
      choices: [
        { label: '🧅 同店員講唔食蔥／走芥末', prompt: '居酒屋講忌口' },
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
      ]
    }
  },
  {
    keys: ['居酒屋講忌口', '忌口', '不加蔥', '走蔥', '辣'],
    scene: 6,
    data: {
      emotion: 'neutral',
      cantonese_chat: '如果唔食蔥、唔食芥末或者唔想太辣，落單時只要講「〜抜きでお願いします」就得：',
      japanese_demo: 'すみません、ネギ抜きでお願いします。',
      romaji: 'Sumimasen, negi nuki de onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['ネ', 'ne'], ['ギ', 'gi'], ['抜', 'nu'], ['き', 'ki'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，唔該幫我走蔥（不加蔥）。」（ネギ抜き＝不加蔥）',
      cantonese_followup: '想唔辣就可以講「辛くないのでお願いします（唔該要唔辣嘅）」！',
      choices: [
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' },
        { label: '🏪 返酒店前順路去便利店買飲品', prompt: '前往便利店購物結帳' }
      ]
    }
  },
  {
    keys: ['居酒屋埋單', '埋單', '結帳'],
    scene: 6,
    data: {
      emotion: 'happy',
      cantonese_chat: '食飽飲足準備埋單，望住店員舉一舉手同佢講呢句就得：',
      japanese_demo: 'すみません、お会計をお願いします。',
      romaji: 'Sumimasen, okaikei o onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['お', 'o'], ['会計', 'kaikei'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，唔該埋單。」（お会計＝結帳／埋單）',
      cantonese_followup: '有時店員會遞個牌仔畀你行去收銀處埋單，有時就喺座位直接收款。',
      choices: [
        { label: '🏪 順路去便利店買甜品同水', prompt: '前往便利店購物結帳' },
        { label: '🏨 返酒店休息啦', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  // 場景 7：便利店購物與結帳
  {
    keys: ['前往便利店購物結帳', '便利店購物結帳', '便利店結帳'],
    scene: 7,
    data: {
      emotion: 'happy',
      cantonese_chat: '我哋入到便利店揀好飯糰、便當同綠茶去收銀台喇！店員通常會問要唔要膠袋同埋點付款：',
      japanese_demo: 'レジ袋はいりません。Suicaで払います。',
      romaji: 'Rejibukuro wa irimasen. Suica de haraimasu.',
      kana_units: [
        ['レ', 're'], ['ジ', 'ji'], ['袋', 'bukuro'], ['は', 'wa'],
        ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['。', ''],
        ['Suica', 'Suica'], ['で', 'de'],
        ['払', 'hara'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔使膠袋喇。我用 Suica（交通卡）畀錢。」（レジ袋＝膠袋；いりません＝不需要；払います＝支付）',
      cantonese_followup: '日本便利店收銀機旁邊通常有個讀卡器，講完「Suicaで」再自己喺螢幕揀交通系IC拍卡就得！',
      choices: [
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' },
        { label: '🛍️ 淨係講「唔使膠袋，多謝」', prompt: '便利店唔要膠袋' }
      ]
    }
  },
  {
    keys: ['便利店唔要膠袋', '唔要膠袋', '唔使膠袋', '膠袋'],
    scene: 7,
    data: {
      emotion: 'happy',
      cantonese_chat: '當店員問「レジ袋はご利用ですか？（需要膠袋嗎？）」，微笑搖頭講呢句最自然：',
      japanese_demo: '大丈夫です、いりません。ありがとうございます。',
      romaji: 'Daijōbu desu, irimasen. Arigatō gozaimasu.',
      kana_units: [
        ['大丈夫', 'daijōbu'], ['で', 'de'], ['す', 'su'], ['、', ''],
        ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['。', ''],
        ['あ', 'a'], ['り', 'ri'], ['が', 'ga'], ['と', 'to'], ['う', 'u'],
        ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔緊要，唔使喇，多謝。」（大丈夫です＝唔使客氣／沒問題）',
      cantonese_followup: '如果想買個大膠袋裝嘢，就講「大きい袋を一枚ください（唔該畀一個大袋我）」！',
      choices: [
        { label: '💳 講明用交通卡 IC 付款', prompt: '便利店IC卡付款' },
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' }
      ]
    }
  },
  {
    keys: ['便利店IC卡付款', 'IC卡', '交通卡', 'Suica'],
    scene: 7,
    data: {
      emotion: 'expectant',
      cantonese_chat: '無論用 Suica、PASMO 定 ICOCA 拍卡，都可以直接用呢句同店員講：',
      japanese_demo: '交通系ICカードでお願いします。',
      romaji: 'Kōtsūkei IC kādo de onegai shimasu.',
      kana_units: [
        ['交通系', 'kōtsūkei'], ['IC', 'IC'], ['カー', 'kā'], ['ド', 'do'],
        ['で', 'de'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔該用交通系 IC 卡付款。」（交通系ICカード＝交通電子卡）',
      cantonese_followup: '學識呢句，去到關西（ICOCA）定東京（Suica）都通用，唔怕講錯卡名！',
      choices: [
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' },
        { label: '🏨 買完宵夜返酒店休息啦', prompt: '前往酒店前台辦理入住' }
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
        { label: '🏨 到達市區，去酒店前台辦理入住', prompt: '前往酒店前台辦理入住' }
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
        { label: '🏨 去酒店前台辦理入住', prompt: '前往酒店前台辦理入住' }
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
        { label: '🏮 夜晚肚餓，轉去居酒屋點串燒', prompt: '前往居酒屋點菜' }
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
        { label: '🏪 立即入便利店買宵夜同結帳', prompt: '前往便利店購物結帳' },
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
        { label: '🏮 去居酒屋請佢食串燒賠罪', prompt: '前往居酒屋點菜' }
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
        { label: '🏨 去酒店前台練習辦理入住', prompt: '前往酒店前台辦理入住' }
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
        { label: '🧭 去池袋街頭練習問出口方向', prompt: '前往池袋街頭問路' },
        { label: '🏪 順路去便利店買飲品休息', prompt: '前往便利店購物結帳' }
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
        { label: '🏮 去居酒屋問招牌推介串燒', prompt: '前往居酒屋點菜' },
        { label: '😠 試下講笑話激下美咲', prompt: '整蠱你' }
      ]
    }
  },
  {
    keys: ['便利店', '購物', '叮熱'],
    scene: 7,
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
        { label: '💳 講明唔使膠袋＋用 Suica 付款', prompt: '前往便利店購物結帳' },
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
    cantonese_followup: '想唔想試下轉去酒店前台、居酒屋或者便利店場景練對話？'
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
  cantonese_followup: '你想去酒店前台辦理入住、去居酒屋食串燒，定係去便利店買宵夜？',
  choices: [
    { label: '🏨 去酒店前台辦理入住同寄存行李', prompt: '前往酒店前台辦理入住' },
    { label: '🏮 去居酒屋點串燒同問招牌推介', prompt: '前往居酒屋點菜' }
  ]
};
