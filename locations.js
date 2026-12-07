// locations.js
// 場景、地點清單、劇情劇本與詞彙彈幕辭典（已完整收錄全部 12 個日本旅遊與生活場景，每個場景均配有專屬開場對白）

window.MISAKI_VOCAB_DICT = {
  '世界市集': {
    speakText: 'ワールドバザール',
    units: [
      ['ワー', 'wā'], ['ル', 'ru'], ['ド', 'do'],
      ['バ', 'ba'], ['ザー', 'zā'], ['ル', 'ru']
    ],
    desc: '世界市集（World Bazaar），東京迪士尼樂園入口處嘅復古玻璃拱頂商店街，兩旁有好多商店同餐廳。'
  },
  '城堡': {
    speakText: 'お城',
    units: [
      ['お', 'o'], ['城', 'shiro'], ['（', ''],
      ['お', 'o'], ['しろ', 'shiro'],
      ['）', '']
    ],
    desc: '城堡（城＝しろ，前面加「お」更禮貌／親切），行過世界市集抬頭就見到。'
  },
  '玻璃拱頂': {
    speakText: 'ガラス屋根',
    units: [
      ['ガ', 'ga'], ['ラ', 'ra'], ['ス', 'su'],
      ['屋根', 'yane'], ['（', ''],
      ['や', 'ya'], ['ね', 'ne'],
      ['）', '']
    ],
    desc: '玻璃屋頂／玻璃拱頂（ガラス＝玻璃／Glass；屋根＝屋頂）。'
  },
  '遊樂設施': {
    speakText: 'アトラクション',
    units: [
      ['ア', 'a'], ['ト', 'to'], ['ラ', 'ra'], ['ク', 'ku'], ['ショ', 'sho'], ['ン', 'n']
    ],
    desc: '遊樂設施／機動遊戲（Attraction），樂園內問排隊時間或位置時最常用。'
  },
  '藥妝店': {
    speakText: 'ドラッグストア',
    units: [
      ['ド', 'do'], ['ラ', 'ra'], ['ッ', ''], ['グ', 'ggu'],
      ['ス', 'su'], ['ト', 'to'], ['ア', 'a']
    ],
    desc: '日本藥妝店（Drugstore），售賣常備藥、眼藥水、護膚品、化妝品同零食日用品。'
  },
  '退稅': {
    speakText: '免税手続き',
    units: [
      ['免税', 'menzei'],
      ['手', 'te'], ['続', 'tsu'], ['き', 'ki'], ['（', ''],
      ['め', 'me'], ['ん', 'n'], ['ぜ', 'ze'], ['い', 'i'],
      ['て', 'te'], ['つ', 'tsu'], ['づ', 'zu'], ['き', 'ki'],
      ['）', '']
    ],
    desc: '辦理免稅／退稅手續（手続き＝手續），結帳時出示護照正本即可。'
  },
  '導師': {
    speakText: '先生',
    units: [
      ['先生', 'sensei'], ['（', ''],
      ['せ', 'se'], ['ん', 'n'], ['せ', 'se'], ['い', 'i'],
      ['）', '']
    ],
    desc: '老師／導師（Sensei），手作工坊或體驗課堂稱呼教導你嘅師傅或導師非常自然。'
  },
  '酒店': {
    speakText: 'ホテル',
    units: [
      ['ホ', 'ho'], ['テ', 'te'], ['ル', 'ru']
    ],
    desc: '酒店／飯店（Hotel）。'
  },
  '前台': {
    speakText: 'フロント',
    units: [
      ['フ', 'fu'], ['ロ', 'ro'], ['ン', 'n'], ['ト', 'to']
    ],
    desc: '酒店前台／接待處（Front desk），辦理入住、寄存行李或問房務都喺呢度。'
  },
  '行李': {
    speakText: '荷物',
    units: [
      ['荷物', 'nimotsu'], ['（', ''],
      ['に', 'ni'], ['も', 'mo'], ['つ', 'tsu'],
      ['）', '']
    ],
    desc: '行李／物品（荷物＝にもつ），搭車、入住酒店寄存行李時必用。'
  },
  '串燒': {
    speakText: '焼き鳥',
    units: [
      ['焼', 'ya'], ['き', 'ki'], ['鳥', 'tori'], ['（', ''],
      ['や', 'ya'], ['き', 'ki'], ['と', 'to'], ['り', 'ri'],
      ['）', '']
    ],
    desc: '日式烤雞肉串／串燒，分鹽燒（塩／shio）同醬燒（タレ／tare）。'
  },
  '收銀台': {
    speakText: 'レジ',
    units: [
      ['レ', 're'], ['ジ', 'ji']
    ],
    desc: '收銀台／收銀機（Register 簡稱），便利店、藥妝店或商場結帳都叫 レジ。'
  },
  '埋單': {
    speakText: 'お会計',
    units: [
      ['お', 'o'], ['会計', 'kaikei'], ['（', ''],
      ['お', 'o'], ['か', 'ka'], ['い', 'i'], ['け', 'ke'], ['い', 'i'],
      ['）', '']
    ],
    desc: '結帳／埋單（お会計＝おかいけい），餐廳或居酒屋食完想埋單時講。'
  },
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
  '免稅': {
    speakText: '免税',
    units: [
      ['免税', 'menzei'], ['（', ''],
      ['め', 'me'], ['ん', 'n'], ['ぜ', 'ze'], ['い', 'i'],
      ['）', '']
    ],
    desc: '免稅／退稅（Tax-Free）。日本藥妝店及商場通常滿 5,000 日圓（未稅）並出示護照正本即可辦理。'
  },
  '眼藥水': {
    speakText: '目薬',
    units: [
      ['目薬', 'megusuri'], ['（', ''],
      ['め', 'me'], ['ぐ', 'gu'], ['す', 'su'], ['り', 'ri'],
      ['）', '']
    ],
    desc: '眼藥水（目＝眼睛；薬＝藥，連濁讀作 gusuri）。藥妝店超熱門必買商品之一。'
  },
  '護照': {
    speakText: 'パスポート',
    units: [
      ['パ', 'pa'], ['ス', 'su'], ['ポー', 'pō'], ['ト', 'to']
    ],
    desc: '護照（Passport），辦理免稅購物及酒店入住時必須出示正本。'
  },
  '排隊時間': {
    speakText: '待ち時間',
    units: [
      ['待', 'ma'], ['ち', 'chi'], ['時間', 'jikan'], ['（', ''],
      ['ま', 'ma'], ['ち', 'chi'], ['じ', 'ji'], ['か', 'ka'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '等候／排隊時間（待つ＝等待；時間＝時間），主題樂園玩機動遊戲或餐廳等位必問。'
  },
  '巡遊表演': {
    speakText: 'パレード',
    units: [
      ['パ', 'pa'], ['レー', 'rē'], ['ド', 'do']
    ],
    desc: '花車巡遊表演（Parade），東京迪士尼樂園世界市集及城堡前廣場每日定時舉行。'
  },
  '門票': {
    speakText: 'チケット',
    units: [
      ['チ', 'chi'], ['ケ', 'ke'], ['ット', 'tto']
    ],
    desc: '入場門票／飛（Ticket），樂園門票、展覽飛或交通券通用。'
  },
  '和菓子': {
    speakText: '和菓子',
    units: [
      ['和菓子', 'wagashi'], ['（', ''],
      ['わ', 'wa'], ['が', 'ga'], ['し', 'shi'],
      ['）', '']
    ],
    desc: '日本傳統精緻點心（和＝日式；菓子＝點心／糖果），常搭配抹茶一齊享用。'
  },
  '手作體驗': {
    speakText: '手作り体験',
    units: [
      ['手', 'te'], ['作', 'zuku'], ['り', 'ri'],
      ['体験', 'taiken'], ['（', ''],
      ['て', 'te'], ['づ', 'zu'], ['く', 'ku'], ['り', 'ri'],
      ['た', 'ta'], ['い', 'i'], ['け', 'ke'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '親手製作體驗活動（手作り＝手工製作；体験＝體驗），例如和菓子、陶藝、玻璃杯雕刻。'
  },
  '下一步': {
    speakText: '次の手順',
    units: [
      ['次', 'tsugi'], ['の', 'no'],
      ['手順', 'tejun'], ['（', ''],
      ['つ', 'tsu'], ['ぎ', 'gi'], ['の', 'no'],
      ['て', 'te'], ['じゅ', 'ju'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '下一個步驟／做法（次＝下一個；手順＝程序／步驟），跟導師學整手作時超實用。'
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
  },
  '銀包': {
    speakText: '財布',
    units: [
      ['財布', 'saifu'], ['（', ''],
      ['さ', 'sa'], ['い', 'i'], ['ふ', 'fu'],
      ['）', '']
    ],
    desc: '銀包／錢包（さいふ），去警署或失物認領處報失時最常用。'
  },
  '遺失物': {
    speakText: '忘れ物',
    units: [
      ['忘', 'wasu'], ['れ', 're'], ['物', 'mono'], ['（', ''],
      ['わ', 'wa'], ['す', 'su'], ['れ', 're'], ['も', 'mo'], ['の', 'no'],
      ['）', '']
    ],
    desc: '遺失物／漏低嘅物品（忘れる＝忘記；物＝物品）。'
  },
  '警署': {
    speakText: '交番',
    units: [
      ['交番', 'kōban'], ['（', ''],
      ['こ', 'ko'], ['う', 'u'], ['ば', 'ba'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '日本街頭常見嘅小型派出所／警崗（交番），蕩失路或唔見嘢都可以入去求助。'
  },
  '藥房': {
    speakText: '薬局',
    units: [
      ['薬局', 'yakkyoku'], ['（', ''],
      ['や', 'ya'], ['っ', ''], ['きょ', 'kyo'], ['く', 'ku'],
      ['）', '']
    ],
    desc: '藥房／藥局（やっきょく），買感冒藥、止痛藥或腸胃藥嘅地方。'
  },
  '登機閘口': {
    speakText: '搭乗口',
    units: [
      ['搭乗口', 'tōjōguchi'], ['（', ''],
      ['と', 'to'], ['う', 'u'], ['じょ', 'jo'], ['う', 'u'], ['ぐ', 'gu'], ['ち', 'chi'],
      ['）', '']
    ],
    desc: '機場登機閘口（搭乗＝登機；口＝出口／閘口）。'
  },
  '手信': {
    speakText: 'お土産',
    units: [
      ['お', 'o'], ['土産', 'miyage'], ['（', ''],
      ['お', 'o'], ['み', 'mi'], ['や', 'ya'], ['げ', 'ge'],
      ['）', '']
    ],
    desc: '伴手禮／手信（おみやげ），機場免稅店買禮盒送人時必用。'
  },
  '免稅店': {
    speakText: '免税店',
    units: [
      ['免税店', 'menzeiten'], ['（', ''],
      ['め', 'me'], ['ん', 'n'], ['ぜ', 'ze'], ['い', 'i'], ['て', 'te'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '機場或市區免稅商店（免税＝免稅；店＝商店）。'
  },
  '寄艙行李': {
    speakText: '預け荷物',
    units: [
      ['預', 'azu'], ['け', 'ke'], ['荷物', 'nimotsu'], ['（', ''],
      ['あ', 'a'], ['ず', 'zu'], ['け', 'ke'], ['に', 'ni'], ['も', 'mo'], ['つ', 'tsu'],
      ['）', '']
    ],
    desc: '航空公司托運／寄艙行李（預ける＝托付；荷物＝行李）。'
  }
};

// 全部 12 個場景設定（每個場景自帶 openingTurn，Reload 時會自動對齊目前場景）
window.MISAKI_LOCATIONS = [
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
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺成田機場入境與交通櫃台！剛落機要買車票去市區，或者問巴士乘車處喺邊，可以咁樣講：',
      japanese_demo: '空港リムジンバスの乗り場はどこですか？',
      romaji: 'Kūkō rimujin basu no noriba wa doko desu ka?',
      kana_units: [
        ['空港', 'kūkō'], ['リ', 'ri'], ['ム', 'mu'], ['ジ', 'ji'], ['ン', 'n'],
        ['バ', 'ba'], ['ス', 'su'], ['の', 'no'],
        ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問機場利木津巴士嘅乘車處喺邊度呀？」（空港＝機場；乗り場＝乘車處）',
      cantonese_followup: '你而家想問埋去東京站嘅車票喺邊買，定係直接去酒店辦理入住？',
      choices: [
        { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
        { label: '🏨 到達市區，去酒店前台辦理入住', prompt: '前往酒店前台辦理入住' }
      ]
    }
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
      { label: '💊 順路入池袋藥妝店買眼藥水同退稅', prompt: '前往藥妝店購物退稅' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺池袋街頭！池袋站出口多又容易行錯邊，想問路人東口喺邊個方向，可以有禮貌咁問：',
      japanese_demo: 'すみません、池袋駅の東口はどちらですか？',
      romaji: 'Sumimasen, Ikebukuro-eki no higashiguchi wa dochira desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['池袋駅', 'Ikebukuro-eki'], ['の', 'no'],
        ['東口', 'higashiguchi'], ['は', 'wa'],
        ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問池袋站嘅東口喺邊個方向呀？」（東口＝東出口；どちら＝哪邊／禮貌問方向）',
      cantonese_followup: '喺池袋街頭，你想再問行過去要幾多分鐘，定係問十字路口點轉？',
      choices: [
        { label: '🚶 問路人去池袋東口要行幾耐', prompt: '池袋問步行時間' },
        { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' }
      ]
    }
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
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '我哋而家喺酒店大堂前台！準備辦理入住、寄存行李或者要求安靜房間時，可以咁樣講：',
      japanese_demo: 'チェックインをお願いします。予約した梁です。',
      romaji: 'Chekkuin o onegai shimasu. Yoyaku shita Ryō desu.',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['予約', 'yoyaku'], ['し', 'shi'], ['た', 'ta'],
        ['梁', 'Ryō'], ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔該我想辦理入住。我係有預約嘅梁先生。」（チェックイン＝Check-in；予約した＝已預約的）',
      cantonese_followup: '喺酒店前台，你想問寄存行李、要求安靜非吸煙房，定係問 Wi-Fi 密碼？',
      choices: [
        { label: '🧳 問前台未夠鐘可唔可以寄存行李', prompt: '酒店寄存行李' },
        { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' }
      ]
    }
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
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺居酒屋入面！燈籠同烤串燒香氣好有氣氛，想問有咩推介同點串燒拼盤，可以咁講：',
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
      cantonese_followup: '喺居酒屋，你想再問邊款最受歡迎、講忌口走蔥，定係練習埋單？',
      choices: [
        { label: '🍢 問店員有咩招牌推介串燒', prompt: '居酒屋問推介' },
        { label: '🧅 同店員講唔食蔥／走芥末', prompt: '居酒屋講忌口' }
      ]
    }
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
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' },
      { label: '🛍️ 回應店員唔使膠袋（自備環保袋）', prompt: '便利店唔要膠袋' },
      { label: '💳 講明用 Suica / 交通卡 IC 付款', prompt: '便利店IC卡付款' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '我哋而家喺便利店收銀台前面！揀好飯糰、便當同飲品準備結帳，可以咁樣講唔使膠袋同用 Suica 畀錢：',
      japanese_demo: 'レジ袋はいりません。Suicaで払います。',
      romaji: 'Rejibukuro wa irimasen. Suica de haraimasu.',
      kana_units: [
        ['レ', 're'], ['ジ', 'ji'], ['袋', 'bukuro'], ['は', 'wa'],
        ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['。', ''],
        ['Suica', 'Suica'], ['で', 'de'],
        ['払', 'hara'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔使膠袋喇。我用 Suica（交通卡）畀錢。」（レジ袋＝膠袋；いりません＝不需要；払います＝支付）',
      cantonese_followup: '喺便利店，你想請店員幫個便當叮熱，定係再練埋用交通系 IC 卡付款？',
      choices: [
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店購物' },
        { label: '💳 講明用 Suica / 交通卡 IC 付款', prompt: '便利店IC卡付款' }
      ]
    }
  },
  {
    scene: 8,
    id: 'drugstore_tax_free',
    icon: '💊',
    title: '藥妝店／商場購物與退稅',
    tagText: '📍 藥妝店／商場購物與退稅',
    slotTitle: '場景 8：藥妝店／商場購物與退稅',
    slotSub: '點擊選取 16:9 橫圖（日本藥妝店免稅貨架場景圖）',
    pickerSub: '搵眼藥水與護膚品、確認存貨、辦理免稅退稅',
    prompt: '前往藥妝店購物退稅',
    defaultColors: ['#4a1d36', '#230d19'],
    defaultCanvasTitle: '16:9 橫向背景圖層（藥妝店／商場購物與退稅）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '👁️ 問店員人氣眼藥水放喺邊個貨架', prompt: '藥妝店搵商品' },
      { label: '🛂 買滿額度，出示護照辦理免稅退稅', prompt: '藥妝店辦理退稅' },
      { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺好熱鬧嘅日本藥妝店入面！貨架擺滿眼藥水、護膚品同免稅商品，想辦理免稅手續可以咁講：',
      japanese_demo: 'すみません、免税の手続きをお願いします。',
      romaji: 'Sumimasen, menzei no tetsuzuki o onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['免税', 'menzei'], ['の', 'no'],
        ['手続き', 'tetsuzuki'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，唔該幫我辦理免稅手續。」（免税＝免稅；手続き＝手續）',
      cantonese_followup: '喺藥妝店，你想問眼藥水放喺邊個貨架，定係問呢款商品仲有冇存貨？',
      choices: [
        { label: '👁️ 問店員人氣眼藥水放喺邊個貨架', prompt: '藥妝店搵商品' },
        { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' }
      ]
    }
  },
  {
    scene: 9,
    id: 'theme_park_world_bazaar',
    icon: '🏰',
    title: '景點／主題樂園購票與遊玩',
    tagText: '📍 東京迪士尼樂園 · 世界市集',
    slotTitle: '場景 9：景點／主題樂園購票與遊玩',
    slotSub: '點擊選取 16:9 橫圖（迪士尼世界市集場景圖）',
    pickerSub: '世界市集漫步、問設施排隊時間、巡遊表演時間',
    prompt: '前往主題樂園遊玩',
    defaultColors: ['#1e3a6e', '#0f1e3a'],
    defaultCanvasTitle: '16:9 橫向背景圖層（主題樂園世界市集）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '⏳ 問職員熱門設施而家要排隊幾耐', prompt: '樂園問排隊時間' },
      { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
      { label: '📸 請工作人員幫手喺城堡前影合照', prompt: '樂園請人影相' }
    ],
    openingTurn: {
      emotion: 'excited',
      cantonese_chat: '我哋而家喺東京迪士尼樂園嘅世界市集！望住前面座城堡好開心呀，想問熱門設施要排幾耐可以咁問：',
      japanese_demo: 'すみません、今このアトラクションの待ち時間は何分ですか？',
      romaji: 'Sumimasen, ima kono atorakushon no machijikan wa nanpun desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['今', 'ima'], ['こ', 'ko'], ['の', 'no'],
        ['ア', 'a'], ['ト', 'to'], ['ラ', 'ra'], ['ク', 'ku'], ['ショ', 'sho'], ['ン', 'n'],
        ['の', 'no'],
        ['待ち時間', 'machijikan'], ['は', 'wa'],
        ['何分', 'nanpun'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問而家呢個遊樂設施嘅排隊時間係幾多分鐘呀？」（アトラクション＝遊樂設施；待ち時間＝排隊時間）',
      cantonese_followup: '喺世界市集呢度，你想問今日花車巡遊幾點開始，定係請工作人員幫我哋影合照？',
      choices: [
        { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
        { label: '📸 請工作人員幫手喺城堡前影合照', prompt: '樂園請人影相' }
      ]
    }
  },
  {
    scene: 10,
    id: 'craft_workshop_wagashi',
    icon: '🍡',
    title: '手作工坊／體驗活動',
    tagText: '📍 日式和菓子手作體驗工坊',
    slotTitle: '場景 10：手作工坊／體驗活動',
    slotSub: '點擊選取 16:9 橫圖（日式和菓子手作工坊場景圖）',
    pickerSub: '聽導師講解步驟、請教塑形技巧、讚嘆成品',
    prompt: '前往手作工坊體驗',
    defaultColors: ['#3d3324', '#1d1811'],
    defaultCanvasTitle: '16:9 橫向背景圖層（手作工坊／體驗活動）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🙋 請教導師下一步應該點樣整', prompt: '手作問下一步' },
      { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' },
      { label: '🍵 多謝導師耐心指導並問可唔可以影相', prompt: '手作感謝與拍照' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺日式和菓子手作體驗工坊！木桌上面擺齊工具同材料，想請教導師下一步點樣整可以咁問：',
      japanese_demo: 'すみません、次の手順をもう一度教えていただけますか？',
      romaji: 'Sumimasen, tsugi no tejun o mō ichido oshiete itadakemasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['次', 'tsugi'], ['の', 'no'],
        ['手順', 'tejun'], ['を', 'o'],
        ['も', 'mo'], ['う', 'u'], ['一', 'ichi'], ['度', 'do'],
        ['教', 'oshi'], ['え', 'e'], ['て', 'te'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，可唔可以再教多我一次下一步嘅做法呀？」（手順＝步驟；教えていただけますか＝可以教我嗎）',
      cantonese_followup: '喺和菓子工坊，你想讚嘆整好嘅成品好靚，定係向導師道謝並問可唔可以影相？',
      choices: [
        { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' },
        { label: '🍵 多謝導師耐心指導並問可唔可以影相', prompt: '手作感謝與拍照' }
      ]
    }
  },
  {
    scene: 11,
    id: 'emergency_help',
    icon: '🆘',
    title: '突發狀況／求助與遺失物',
    tagText: '📍 街頭警崗（交番）與求助服務處',
    slotTitle: '場景 11：突發狀況／求助與遺失物',
    slotSub: '點擊選取 16:9 橫圖（日本街頭交番警崗場景圖）',
    pickerSub: '唔見銀包或手機報失、唔舒服搵藥房、緊急求助',
    prompt: '前往突發狀況求助',
    defaultColors: ['#3b2438', '#1d101b'],
    defaultCanvasTitle: '16:9 橫向背景圖層（突發狀況／求助與遺失物）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '👛 唔見咗銀包，去警崗（交番）報告遺失物', prompt: '求助遺失銀包' },
      { label: '💊 唔舒服想買感冒藥／止痛藥，問藥房喺邊', prompt: '求助尋找藥房' },
      { label: '📱 手機無電又連唔到網，借充電器或問 Wi-Fi', prompt: '求助手機充電' },
      { label: '🛫 旅程尾聲，準備出發去成田機場離境', prompt: '前往機場離境道別' }
    ],
    openingTurn: {
      emotion: 'surprised',
      cantonese_chat: '哎呀！旅行途中萬一唔見咗銀包、手機或者身體唔舒服，千祈唔好慌張，去附近警崗（交番）或服務台可以咁樣求助：',
      japanese_demo: 'すみません、財布を落としてしまいました。助けてください。',
      romaji: 'Sumimasen, saifu o otoshite shimaimashita. Tasukete kudasai.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['財布', 'saifu'], ['を', 'o'],
        ['落', 'oto'], ['と', 'to'], ['し', 'shi'], ['て', 'te'],
        ['し', 'shi'], ['ま', 'ma'], ['い', 'i'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', ''],
        ['助', 'tasu'], ['け', 'ke'], ['て', 'te'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，我唔見（跌）咗銀包。唔該幫幫我。」（財布＝銀包；落としてしまいました＝不小心弄丟了；助けてください＝請幫幫我）',
      cantonese_followup: '喺突發狀況下，你想練習點樣描述遺失物特徵、搵藥房買藥，定係借手機充電？',
      choices: [
        { label: '👛 描述遺失物顏色同唔見嘅地點', prompt: '求助遺失銀包' },
        { label: '💊 唔舒服想買感冒藥，問附近藥房喺邊', prompt: '求助尋找藥房' },
        { label: '📱 手機無電，問職員可唔可以借充電器', prompt: '求助手機充電' }
      ]
    }
  },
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
      { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' },
      { label: '🏰 去東京迪士尼樂園世界市集遊玩', prompt: '前往主題樂園遊玩' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '哈囉！我哋而家喺中目黑街角，我啱啱買咗杯熱咖啡，隨時可以陪你輕鬆練日文，今日過得點樣呀？',
      japanese_demo: '今日はどんな一日だった？',
      romaji: 'Kyō wa donna ichinichi datta?',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'],
        ['ど', 'do'], ['んな', 'nna'],
        ['一日', 'ichinichi'], ['だ', 'da'], ['った', 'tta'], ['？', '']
      ],
      cantonese_meaning: '「今日過得點樣呀？」（今日＝今日；どんな＝點樣嘅；一日＝一日）',
      cantonese_followup: '你想喺中目黑邊行邊傾，去藥妝店掃貨退稅，定係去東京迪士尼世界市集？',
      choices: [
        { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' }
      ]
    }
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
      { label: '🍡 下午去日式和菓子手作工坊體驗', prompt: '前往手作工坊體驗' },
      { label: '🏮 夜晚肚餓，轉去居酒屋點串燒', prompt: '前往居酒屋點菜' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '我哋而家坐喺東京木系咖啡店入面！呢度環境好舒服，啱晒坐低飲杯熱咖啡慢慢練日文：',
      japanese_demo: '今日はカフェでのんびりしてるよ。',
      romaji: 'Kyō wa kafe de nonbiri shite ru yo.',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'], ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
        ['のん', 'non'], ['び', 'bi'], ['り', 'ri'],
        ['し', 'shi'], ['て', 'te'], ['る', 'ru'], ['よ', 'yo'], ['。', '']
      ],
      cantonese_meaning: '「今日喺咖啡店悠閒咁休息緊呀。」（のんびりする＝悠閒放鬆）',
      cantonese_followup: '喺咖啡店坐住，你想傾下便利店新出嘅焙茶蛋糕，定係去體驗和菓子手作？',
      choices: [
        { label: '✨ 問佢便利店新出嘅焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '🍡 下午去日式和菓子手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  },
  {
    scene: 12,
    id: 'airport_departure_farewell',
    icon: '✈️',
    title: '機場離境、免稅店與道別',
    tagText: '📍 成田機場離境大堂 · 免稅購物區',
    slotTitle: '場景 12：機場離境、免稅店與道別',
    slotSub: '點擊選取 16:9 橫圖（機場離境大堂與免稅店場景圖）',
    pickerSub: '辦理登機寄艙、免稅店買最後手信、同美咲道別',
    prompt: '前往機場離境道別',
    defaultColors: ['#1e3252', '#0d1729'],
    defaultCanvasTitle: '16:9 橫向背景圖層（機場離境、免稅店與道別）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🧳 喺航空公司櫃台寄艙行李同確認登機閘口', prompt: '機場離境寄艙' },
      { label: '🎁 入到免稅店買最後衝刺手信禮盒', prompt: '機場免稅店手信' },
      { label: '🌸 臨上機前同美咲道別，約定下次再見', prompt: '機場同美咲道別' },
      { label: '🌸 返去東京中目黑街角重新開始旅程', prompt: '前往東京中目黑街角' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '話咁快就到旅程最後一日，我哋嚟到成田機場離境大堂喇！辦好寄艙行李之後，想問登機閘口喺邊可以咁問：',
      japanese_demo: 'すみません、搭乗口は何番ですか？',
      romaji: 'Sumimasen, tōjōguchi wa nanban desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['搭乗口', 'tōjōguchi'], ['は', 'wa'],
        ['何番', 'nanban'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問登機閘口係幾號呀？」（搭乗口＝登機口；何番＝幾號）',
      cantonese_followup: '過完安檢仲有時間，你想去免稅店掃最後手信，定係同美咲好好道別？',
      choices: [
        { label: '🧳 問寄艙行李重量限制同易碎貼紙', prompt: '機場離境寄艙' },
        { label: '🎁 去免稅店買手信禮盒同問可唔可以手提上機', prompt: '機場免稅店手信' },
        { label: '🌸 臨登機前同美咲講聲多謝同道別', prompt: '機場同美咲道別' }
      ]
    }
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
      cantonese_followup: '你想去藥妝店掃貨退稅，定係去東京迪士尼世界市集行下？',
      choices: [
        { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' },
        { label: '🏰 去東京迪士尼樂園世界市集遊玩', prompt: '前往主題樂園遊玩' }
      ]
    }
  },
  // 場景 8：藥妝店／商場購物與退稅
  {
    keys: ['藥妝', '退稅', '免稅', '前往藥妝店購物退稅'],
    scene: 8,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋入到嚟超熱鬧嘅日本藥妝店喇！成排貨架都係美妝同藥品，買滿額度想辦理免稅退稅，可以喺收銀處講：',
      japanese_demo: 'すみません、免税の手続きをお願いします。',
      romaji: 'Sumimasen, menzei no tetsuzuki o onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['免税', 'menzei'], ['の', 'no'],
        ['手続き', 'tetsuzuki'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，唔該幫我辦理免稅手續。」（免税＝免稅；手続き＝手續）',
      cantonese_followup: '記得準備定護照正本畀店員掃描！想唔想順便練埋問眼藥水喺邊個貨架？',
      choices: [
        { label: '👁️ 問店員人氣眼藥水放喺邊個貨架', prompt: '藥妝店搵商品' },
        { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' }
      ]
    }
  },
  {
    keys: ['藥妝店搵商品', '眼藥水', '貨架'],
    scene: 8,
    data: {
      emotion: 'happy',
      cantonese_chat: '藥妝店貨架多到眼花撩亂，想直接搵眼藥水區，可以畀手機圖片店員睇再問：',
      japanese_demo: 'すみません、目薬の売り場はどこですか？',
      romaji: 'Sumimasen, megusuri no uriba wa doko desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['目薬', 'megusuri'], ['の', 'no'],
        ['売り場', 'uriba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問眼藥水嘅專櫃／貨架喺邊度呀？」（目薬＝眼藥水；売り場＝售賣區）',
      cantonese_followup: '將「目薬」換成「日焼け止め（防曬）」或者「マスク（口罩）」都一樣啱用！',
      choices: [
        { label: '🛂 買夠數喇，去櫃台辦理免稅退稅', prompt: '藥妝店辦理退稅' },
        { label: '📦 問呢款商品仲有冇存貨', prompt: '藥妝店問存貨' }
      ]
    }
  },
  {
    keys: ['藥妝店辦理退稅', '護照'],
    scene: 8,
    data: {
      emotion: 'happy',
      cantonese_chat: '店員核對完免稅金額後，你遞上護照同講呢句就搞掂退稅流程：',
      japanese_demo: 'はい、パスポートです。よろしくお願いします。',
      romaji: 'Hai, pasupōto desu. Yoroshiku onegai shimasu.',
      kana_units: [
        ['は', 'ha'], ['い', 'i'], ['、', ''],
        ['パ', 'pa'], ['ス', 'su'], ['ポー', 'pō'], ['ト', 'to'],
        ['で', 'de'], ['す', 'su'], ['。', ''],
        ['よ', 'yo'], ['ろ', 'ro'], ['し', 'shi'], ['く', 'ku'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「好，呢本係我嘅護照。麻煩晒你。」（パスポート＝護照）',
      cantonese_followup: '買完藥妝戰利品，聽日不如一齊去東京迪士尼樂園玩成日！',
      choices: [
        { label: '🏰 出發去東京迪士尼樂園世界市集', prompt: '前往主題樂園遊玩' },
        { label: '🏨 拎住戰利品返酒店放低先', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  {
    keys: ['藥妝店問存貨', '存貨', '新貨'],
    scene: 8,
    data: {
      emotion: 'expectant',
      cantonese_chat: '見到貨架上熱門商品得返最後一盒，想問店員倉底仲有冇新貨，可以咁問：',
      japanese_demo: 'すみません、これの新しい在庫はありますか？',
      romaji: 'Sumimasen, kore no atarashii zaiko wa arimasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['こ', 'ko'], ['れ', 're'], ['の', 'no'],
        ['新', 'atara'], ['し', 'shi'], ['い', 'i'],
        ['在庫', 'zaiko'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問呢款仲有冇新嘅存貨呀？」（在庫＝存貨／庫存）',
      cantonese_followup: '學識「在庫（zaiko）」，以後幫家人朋友掃貨就唔怕買唔齊！',
      choices: [
        { label: '🛂 去收銀台辦理免稅退稅', prompt: '藥妝店辦理退稅' },
        { label: '🏰 轉去主題樂園世界市集行下', prompt: '前往主題樂園遊玩' }
      ]
    }
  },
  // 場景 9：景點／主題樂園購票與遊玩（東京迪士尼世界市集）
  {
    keys: ['主題樂園', '迪士尼', '世界市集', '樂園', '前往主題樂園遊玩'],
    scene: 9,
    data: {
      emotion: 'excited',
      cantonese_chat: '哇！我哋行入東京迪士尼樂園嘅世界市集喇，抬頭望穿玻璃拱頂就見到前面座城堡！想問職員熱門設施要排幾耐，可以興奮咁問：',
      japanese_demo: 'すみません、今このアトラクションの待ち時間は何分ですか？',
      romaji: 'Sumimasen, ima kono atorakushon no machijikan wa nanpun desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['今', 'ima'], ['こ', 'ko'], ['の', 'no'],
        ['ア', 'a'], ['ト', 'to'], ['ラ', 'ra'], ['ク', 'ku'], ['ショ', 'sho'], ['ン', 'n'],
        ['の', 'no'],
        ['待ち時間', 'machijikan'], ['は', 'wa'],
        ['何分', 'nanpun'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問而家呢個遊樂設施嘅排隊時間係幾多分鐘呀？」（アトラクション＝遊樂設施；待ち時間＝排隊時間）',
      cantonese_followup: '世界市集兩邊仲有好多精品店同氣球，想唔想再問埋巡遊表演幾點開始？',
      choices: [
        { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
        { label: '📸 請工作人員幫手喺城堡前影合照', prompt: '樂園請人影相' }
      ]
    }
  },
  {
    keys: ['樂園問排隊時間', '排隊時間'],
    scene: 9,
    data: {
      emotion: 'expectant',
      cantonese_chat: '如果想確認買門票或者排隊入場嘅流程，仲可以咁問職員：',
      japanese_demo: 'チケットはどこで買えますか？何時から入れますか？',
      romaji: 'Chiketto wa doko de kaemasu ka? Nanji kara hairemasu ka?',
      kana_units: [
        ['チ', 'chi'], ['ケ', 'ke'], ['ット', 'tto'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'],
        ['買', 'ka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', ''],
        ['何時', 'nanji'], ['か', 'ka'], ['ら', 'ra'],
        ['入', 'hai'], ['れ', 're'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問門票喺邊度買呀？幾點開始可以入場呀？」（チケット＝門票；入れますか＝可以進入嗎）',
      cantonese_followup: '日本主題樂園通常提早開閘，早啲到世界市集影相最靚！',
      choices: [
        { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
        { label: '📸 請工作人員幫手影合照', prompt: '樂園請人影相' }
      ]
    }
  },
  {
    keys: ['樂園問巡遊時間', '巡遊', '表演'],
    scene: 9,
    data: {
      emotion: 'happy',
      cantonese_chat: '嚟到樂園點可以錯過花車巡遊！企喺世界市集出口附近問工作人員：',
      japanese_demo: '今日のパレードは何時から始まりますか？',
      romaji: 'Kyō no parēdo wa nanji kara hajimarimasu ka?',
      kana_units: [
        ['今日', 'kyō'], ['の', 'no'],
        ['パ', 'pa'], ['レー', 'rē'], ['ド', 'do'], ['は', 'wa'],
        ['何時', 'nanji'], ['か', 'ka'], ['ら', 'ra'],
        ['始', 'haji'], ['ま', 'ma'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問今日嘅巡遊表演幾點開始呀？」（パレード＝巡遊；始まります＝開始）',
      cantonese_followup: '睇完巡遊影埋靚相，下午仲可以去體驗日式手作工坊！',
      choices: [
        { label: '📸 請工作人員幫手影合照', prompt: '樂園請人影相' },
        { label: '🍡 轉去和菓子手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  },
  {
    keys: ['樂園請人影相', '影相', '合照'],
    scene: 9,
    data: {
      emotion: 'happy',
      cantonese_chat: '企喺世界市集望住後面座城堡，想請旁邊嘅職員幫手影合照，可以遞部手機過去講：',
      japanese_demo: 'すみません、写真を撮ってもらえますか？',
      romaji: 'Sumimasen, shashin o totte moraemasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['写真', 'shashin'], ['を', 'o'],
        ['撮', 'to'], ['って', 'tte'],
        ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，可唔可以幫我哋影張相呀？」（写真を撮る＝影相）',
      cantonese_followup: '日本樂園工作人員影相超有儀式感，仲會幫你嗌口號！',
      choices: [
        { label: '🍡 接著去體驗日式和菓子手作工坊', prompt: '前往手作工坊體驗' },
        { label: '💊 離開前順路去藥妝店掃貨退稅', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },
  // 場景 10：手作工坊／體驗活動（和菓子手作體驗）
  {
    keys: ['手作', '工坊', '和菓子', '體驗', '前往手作工坊體驗'],
    scene: 10,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋嚟到充滿木香同日式庭院景緻嘅和菓子手作工坊喇！聽導師示範完，想請教下一步點樣整，可以禮貌咁問：',
      japanese_demo: 'すみません、次の手順をもう一度教えていただけますか？',
      romaji: 'Sumimasen, tsugi no tejun o mō ichido oshiete itadakemasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['次', 'tsugi'], ['の', 'no'],
        ['手順', 'tejun'], ['を', 'o'],
        ['も', 'mo'], ['う', 'u'], ['一', 'ichi'], ['度', 'do'],
        ['教', 'oshi'], ['え', 'e'], ['て', 'te'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，可唔可以再教多我一次下一步嘅做法呀？」（手順＝步驟；教えていただけますか＝可以教我嗎）',
      cantonese_followup: '用「教えていただけますか」向師傅請教非常敬重有禮，師傅一定會好開心細心教你！',
      choices: [
        { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' },
        { label: '🍵 多謝導師指導並問可唔可以影相留念', prompt: '手作感謝與拍照' }
      ]
    }
  },
  {
    keys: ['手作問下一步', '下一步', '做法'],
    scene: 10,
    data: {
      emotion: 'neutral',
      cantonese_chat: '用木棒壓花紋嗰陣唔確定力度，可以舉手問導師：',
      japanese_demo: 'こんな感じで合っていますか？',
      romaji: 'Konna kanji de atte imasu ka?',
      kana_units: [
        ['こ', 'ko'], ['んな', 'nna'],
        ['感じ', 'kanji'], ['で', 'de'],
        ['合', 'a'], ['って', 'tte'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問好似咁樣整啱唔啱呀？」（こんな感じ＝這種感覺／這樣子；合っていますか＝對嗎）',
      cantonese_followup: '呢句「合っていますか？」無論學整手作、填表格定確認地址都超級萬用！',
      choices: [
        { label: '✨ 整好喇！讚嘆成品好精緻好靚', prompt: '手作讚嘆成品' },
        { label: '🍵 多謝導師指導並問可唔可以影相', prompt: '手作感謝與拍照' }
      ]
    }
  },
  {
    keys: ['手作讚嘆成品', '成品', '好靚'],
    scene: 10,
    data: {
      emotion: 'happy',
      cantonese_chat: '哇，睇下我哋親手整出嚟嘅和菓子，色彩同花紋好似藝術品咁靚！可以開開心心講：',
      japanese_demo: 'わあ、すごく綺麗にできた！楽しいね！',
      romaji: 'Wā, sugoku kirei ni dekita! Tanoshii ne!',
      kana_units: [
        ['わ', 'wa'], ['あ', 'a'], ['、', ''],
        ['す', 'su'], ['ご', 'go'], ['く', 'ku'],
        ['綺麗', 'kirei'], ['に', 'ni'],
        ['で', 'de'], ['き', 'ki'], ['た', 'ta'], ['！', ''],
        ['楽', 'tano'], ['し', 'shi'], ['い', 'i'], ['ね', 'ne'], ['！', '']
      ],
      cantonese_meaning: '「哇，整得好靚呀！好好玩呢！」（綺麗にできた＝做得好漂亮；楽しい＝開心／好玩）',
      cantonese_followup: '臨走前記得向師傅講聲多謝同影張合照留念！',
      choices: [
        { label: '🍵 多謝導師指導並問可唔可以影相', prompt: '手作感謝與拍照' },
        { label: '🏮 夜晚去居酒屋食串燒慶祝', prompt: '前往居酒屋點菜' }
      ]
    }
  },
  {
    keys: ['手作感謝與拍照', '感謝'],
    scene: 10,
    data: {
      emotion: 'happy',
      cantonese_chat: '體驗結束臨走前，向師傅鞠躬講聲多謝並問可唔可以影相記錄：',
      japanese_demo: '丁寧に教えていただき、ありがとうございました。写真を撮ってもいいですか？',
      romaji: 'Teinei ni oshiete itadaki, arigatō gozaimashita. Shashin o totte mo ii desu ka?',
      kana_units: [
        ['丁寧', 'teinei'], ['に', 'ni'],
        ['教', 'oshi'], ['え', 'e'], ['て', 'te'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['き', 'ki'], ['、', ''],
        ['あ', 'a'], ['り', 'ri'], ['が', 'ga'], ['と', 'to'], ['う', 'u'],
        ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', ''],
        ['写真', 'shashin'], ['を', 'o'],
        ['撮', 'to'], ['って', 'tte'], ['も', 'mo'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「多謝你咁細心教我哋。請問可唔可以影張相呀？」（丁寧に＝細心／禮貌地；〜てもいいですか＝可以〜嗎）',
      cantonese_followup: '已經集齊 10 個精彩日本場景喇！你今日表現好犀利呀！',
      choices: [
        { label: '🏰 再去東京迪士尼世界市集行下', prompt: '前往主題樂園遊玩' },
        { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' }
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
        { label: '💊 順路入池袋藥妝店買眼藥水同退稅', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },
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
  {
    keys: ['便利店購物', '前往便利店購物結帳', '便利店購物結帳', '便利店結帳'],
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
        { label: '🍡 下午去日式和菓子手作工坊體驗', prompt: '前往手作工坊體驗' }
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
        { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' }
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
        { label: '🏰 帶佢去東京迪士尼樂園玩返轉賠罪', prompt: '前往主題樂園遊玩' },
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
        { label: '🍡 下午去日式和菓子手作工坊體驗', prompt: '前往手作工坊體驗' }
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
        { label: '💊 去藥妝店掃貨同辦理免稅手續', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },
  // 場景 11：突發狀況／求助與遺失物
  {
    keys: ['突發狀況', '求助', '遺失物', '交番', '警崗', '前往突發狀況求助'],
    scene: 11,
    data: {
      emotion: 'surprised',
      cantonese_chat: '我哋嚟到街頭警崗（交番）前面喇！萬一喺電車或者商場漏低咗隨身物品，可以向警察或職員講：',
      japanese_demo: 'すみません、電車の中に忘れ物をしました。',
      romaji: 'Sumimasen, densha no naka ni wasuremono o shimashita.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['電車', 'densha'], ['の', 'no'], ['中', 'naka'], ['に', 'ni'],
        ['忘れ物', 'wasuremono'], ['を', 'o'],
        ['し', 'shi'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
      ],
      cantonese_meaning: '「唔好意思，我喺電車入面漏低咗嘢（遺失物）。」（電車の中＝電車裡面；忘れ物＝遺失物）',
      cantonese_followup: '日本車站同警崗嘅失物認領系統好完善，接著要清楚講出件物品嘅顏色同特徵！',
      choices: [
        { label: '👛 描述唔見咗黑色銀包，入面有護照同卡', prompt: '求助遺失銀包' },
        { label: '💊 唔舒服想買感冒藥，問藥房喺邊', prompt: '求助尋找藥房' },
        { label: '📱 手機無電，問職員可唔可以借充電器', prompt: '求助手機充電' }
      ]
    }
  },
  {
    keys: ['求助遺失銀包', '銀包', '報失', '黑'],
    scene: 11,
    data: {
      emotion: 'sad',
      cantonese_chat: '警察會問你件遺失物係咩顏色同款式，你可以指住示意圖冷靜咁答：',
      japanese_demo: '黒い革の財布です。パスポートも入っています。',
      romaji: 'Kuroi kawa no saifu desu. Pasupōto mo haitte imasu.',
      kana_units: [
        ['黒', 'kuro'], ['い', 'i'],
        ['革', 'kawa'], ['の', 'no'],
        ['財布', 'saifu'], ['で', 'de'], ['す', 'su'], ['。', ''],
        ['パ', 'pa'], ['ス', 'su'], ['ポー', 'pō'], ['ト', 'to'], ['も', 'mo'],
        ['入', 'hai'], ['って', 'tte'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '「係黑色皮製嘅銀包。入面仲裝住護照。」（黒い＝黑色的；革＝皮革；入っています＝裝在裡面）',
      cantonese_followup: '好彩好快就搵返！唔見嘢真係嚇一跳，好在學識點用日文溝通。',
      choices: [
        { label: '💊 順便學埋唔舒服點樣搵藥房買藥', prompt: '求助尋找藥房' },
        { label: '🛫 平安無事，出發去機場準備離境', prompt: '前往機場離境道別' }
      ]
    }
  },
  {
    keys: ['求助尋找藥房', '藥房', '唔舒服', '感冒藥'],
    scene: 11,
    data: {
      emotion: 'expectant',
      cantonese_chat: '如果旅途中突然頭痛、喉嚨痛或者唔舒服，想搵最近嘅藥房買藥，可以問路人：',
      japanese_demo: '具合が悪いです。近くに薬局はありますか？',
      romaji: 'Guai ga warui desu. Chikaku ni yakkyoku wa arimasu ka?',
      kana_units: [
        ['具合', 'guai'], ['が', 'ga'],
        ['悪', 'waru'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['。', ''],
        ['近', 'chika'], ['く', 'ku'], ['に', 'ni'],
        ['薬局', 'yakkyoku'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「我身體唔舒服。請問附近有冇藥房呀？」（具合が悪い＝身體不適；薬局＝藥房）',
      cantonese_followup: '去到藥房仲可以同藥劑師講「風邪薬をください（唔該畀盒感冒藥我）」！',
      choices: [
        { label: '📱 手機無電，問職員可唔可以借充電器', prompt: '求助手機充電' },
        { label: '🛫 休息好喇，出發去成田機場離境', prompt: '前往機場離境道別' }
      ]
    }
  },
  {
    keys: ['求助手機充電', '充電', '無電', '電池'],
    scene: 11,
    data: {
      emotion: 'neutral',
      cantonese_chat: '影相影到手機無晒電又搵唔到路，去便利店或咖啡店服務台可以問：',
      japanese_demo: 'すみません、スマホを充電できる場所はありますか？',
      romaji: 'Sumimasen, sumaho o jūden dekiru basho wa arimasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['ス', 'su'], ['マ', 'ma'], ['ホ', 'ho'], ['を', 'o'],
        ['充電', 'jūden'], ['で', 'de'], ['き', 'ki'], ['る', 'ru'],
        ['場所', 'basho'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問有冇可以幫手機充電嘅地方呀？」（スマホ＝智能手機；充電できる＝可以充電）',
      cantonese_followup: '日本好多便利店同車站都有 ChargeSPOT 共享充電器租借機，問呢句即刻搵到！',
      choices: [
        { label: '👛 練習唔見銀包去警崗報失講法', prompt: '求助遺失銀包' },
        { label: '🛫 準備出發去成田機場離境與道別', prompt: '前往機場離境道別' }
      ]
    }
  },
  // 場景 12：機場離境、免稅店與道別
  {
    keys: ['離境', '道別', '免稅店', '手信', '搭乗口', '登機閘口', '前往機場離境道別'],
    scene: 12,
    data: {
      emotion: 'expectant',
      cantonese_chat: '我哋返到成田機場離境大堂喇！辦完登機手續拿到登機證，想確認登機閘口位置，可以問職員：',
      japanese_demo: 'すみません、搭乗口は何番ですか？',
      romaji: 'Sumimasen, tōjōguchi wa nanban desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['搭乗口', 'tōjōguchi'], ['は', 'wa'],
        ['何番', 'nanban'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「唔好意思，請問登機閘口係幾號呀？」（搭乗口＝登機閘口；何番＝幾號）',
      cantonese_followup: '距離登機仲有一段時間，你想去免稅店掃最後手信，定係同美咲影相道別？',
      choices: [
        { label: '🧳 辦理寄艙行李並請職員貼易碎標籤', prompt: '機場離境寄艙' },
        { label: '🎁 入免稅店買手信禮盒同問可唔可以手提', prompt: '機場免稅店手信' },
        { label: '🌸 臨登機前同美咲道別，約定下次再見', prompt: '機場同美咲道別' }
      ]
    }
  },
  {
    keys: ['機場離境寄艙', '寄艙', '易碎', '托運'],
    scene: 12,
    data: {
      emotion: 'happy',
      cantonese_chat: '買咗好多戰利品入喼，喺櫃台辦理寄艙行李時想請職員貼易碎物品貼紙，可以講：',
      japanese_demo: '割れ物が入っているので、シールを貼ってください。',
      romaji: 'Waremono ga haitte iru node, shīru o hatte kudasai.',
      kana_units: [
        ['割', 'wa'], ['れ', 're'], ['物', 'mono'], ['が', 'ga'],
        ['入', 'hai'], ['って', 'tte'], ['い', 'i'], ['る', 'ru'], ['の', 'no'], ['で', 'de'], ['、', ''],
        ['シー', 'shī'], ['ル', 'ru'], ['を', 'o'],
        ['貼', 'ha'], ['って', 'tte'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '「因為入面裝住易碎物品，唔該幫我貼張貼紙。」（割れ物＝易碎品；貼ってください＝請貼上）',
      cantonese_followup: '寄艙行李搞掂晒，輕鬆入禁區逛機場免稅店啦！',
      choices: [
        { label: '🎁 去免稅店買最後手信禮盒', prompt: '機場免稅店手信' },
        { label: '🌸 臨上機前同美咲好好道別', prompt: '機場同美咲道別' }
      ]
    }
  },
  {
    keys: ['機場免稅店手信', '免稅店手信', '買手信', '禮盒'],
    scene: 12,
    data: {
      emotion: 'happy',
      cantonese_chat: '機場免稅店擺滿東京香蕉、白色戀人同抹茶點心！想問店員可唔可以拎上機，可以問：',
      japanese_demo: 'このお土産は機内に持ち込めますか？',
      romaji: 'Kono omiyage wa kinai ni mochikomemasu ka?',
      kana_units: [
        ['こ', 'ko'], ['の', 'no'],
        ['お土産', 'omiyage'], ['は', 'wa'],
        ['機内', 'kinai'], ['に', 'ni'],
        ['持', 'mo'], ['ち', 'chi'], ['込', 'ko'], ['め', 'me'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '「請問呢份手信可唔可以手提帶入機艙呀？」（お土産＝手信；機内に持ち込む＝帶入機艙）',
      cantonese_followup: '喺免稅店買嘅手信通常會用專用密封袋裝好，可以直接手提登機！',
      choices: [
        { label: '🌸 買完手信，臨登機前同美咲道別', prompt: '機場同美咲道別' },
        { label: '🧳 確認登機閘口位置', prompt: '前往機場離境道別' }
      ]
    }
  },
  {
    keys: ['機場同美咲道別', '同美咲道別', '下次再見', '再見'],
    scene: 12,
    data: {
      emotion: 'happy',
      cantonese_chat: '今次同你一齊行勻東京 12 個場景真係好開心呀！多謝你陪我練日文，臨上機前我哋約定下次再見啦：',
      japanese_demo: '本当に楽しかったよ！また日本に来てね、気をつけて！',
      romaji: 'Hontō ni tanoshikatta yo! Mata Nihon ni kite ne, ki o tsukete!',
      kana_units: [
        ['本当', 'hontō'], ['に', 'ni'],
        ['楽', 'tano'], ['し', 'shi'], ['か', 'ka'], ['った', 'tta'], ['よ', 'yo'], ['！', ''],
        ['ま', 'ma'], ['た', 'ta'],
        ['日本', 'Nihon'], ['に', 'ni'],
        ['来', 'ki'], ['て', 'te'], ['ね', 'ne'], ['、', ''],
        ['気', 'ki'], ['を', 'o'],
        ['つ', 'tsu'], ['け', 'ke'], ['て', 'te'], ['！', '']
      ],
      cantonese_meaning: '「真係玩得好開心呀！下次再嚟日本玩啦，一路順風！」（また来てね＝下次再來喔；気をつけて＝小心／一路順風）',
      cantonese_followup: '全部 12 個日本旅遊場景已經圓滿解鎖！你想隨時揀任何一個地點繼續練習，定係自由同我傾計？',
      choices: [
        { label: '🌸 返去東京中目黑街角重新漫步', prompt: '前往東京中目黑街角' },
        { label: '🏰 再去東京迪士尼樂園世界市集玩', prompt: '前往主題樂園遊玩' }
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
    cantonese_followup: '想唔想試下轉去藥妝店、東京迪士尼世界市集或者和菓子手作工坊練對話？'
  }
];
