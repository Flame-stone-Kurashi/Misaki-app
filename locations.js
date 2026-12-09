// locations.js
// 場景、地點清單、劇情劇本與詞彙彈幕辭典（版本 1.3.8：已完整收錄全部 12 個場景，每個場景新增 6 個實用對白並補齊關鍵字彙彈幕）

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
    desc: '【點餐詞彙】熱咖啡（ホット＝熱／Hot；コーヒー＝咖啡／Coffee）。冰咖啡則係 アイスコーヒー (aisu kōhī)。'
  },
  '芝士蛋糕': {
    speakText: 'チーズケーキ',
    units: [
      ['チー', 'chī'], ['ズ', 'zu'], ['ケー', 'kē'], ['キ', 'ki']
    ],
    desc: '【點餐詞彙】芝士蛋糕（Cheese Cake）。落單時加「を一つください」即「唔該畀一件芝士蛋糕」。'
  },
  '豆奶': {
    speakText: '豆乳',
    units: [
      ['豆乳', 'tōnyū'], ['（', ''], ['と', 'to'], ['う', 'u'], ['にゅ', 'nyu'], ['う', 'u'], ['）', '']
    ],
    desc: '【點餐詞彙】豆奶／豆漿。咖啡店轉奶時講「豆乳に変更できますか？（可以轉豆奶嗎？）」。'
  },
  '電源插座': {
    speakText: 'コンセント',
    units: [
      ['コ', 'ko'], ['ン', 'n'], ['セ', 'se'], ['ン', 'n'], ['ト', 'to']
    ],
    desc: '【生活詞彙】牆身電源插座（和製英語 Concentric plug 簡稱）。日本電壓為 100V 兩腳扁插。'
  },
  '指定席': {
    speakText: '指定席',
    units: [
      ['指定席', 'shiteiseki'], ['（', ''], ['し', 'shi'], ['て', 'te'], ['い', 'i'], ['せ', 'se'], ['き', 'ki'], ['）', '']
    ],
    desc: '【交通詞彙】對號入座嘅指定席車票；自由席則為「自由席 (jiyūseki)」。'
  },
  '月台': {
    speakText: '番線',
    units: [
      ['番線', 'bansen'], ['（', ''], ['ば', 'ba'], ['ん', 'n'], ['せ', 'se'], ['ん', 'n'], ['）', '']
    ],
    desc: '【交通詞彙】日本車站表示幾號月台用「〜番線」，例如 1 號月台係「1番線」。'
  },
  '檢票閘口': {
    speakText: '改札',
    units: [
      ['改札', 'kaisatsu'], ['（', ''], ['か', 'ka'], ['い', 'i'], ['さ', 'sa'], ['つ', 'tsu'], ['）', '']
    ],
    desc: '【交通詞彙】車站出入拍卡／入飛嘅檢票閘口（改札口 kaisatsuguchi）。'
  },
  '升降機': {
    speakText: 'エレベーター',
    units: [
      ['エ', 'e'], ['レ', 're'], ['ベー', 'bē'], ['ター', 'tā']
    ],
    desc: '【交通詞彙】升降機／電梯（Elevator）；扶手電梯則係「エスカレーター (esukarētā)」，切勿混淆。'
  },
  '退房': {
    speakText: 'チェックアウト',
    units: [
      ['チェ', 'che'], ['ック', 'kku'], ['ア', 'a'], ['ウ', 'u'], ['ト', 'to']
    ],
    desc: '【住宿詞彙】酒店辦理退房（Check-out）。日本酒店通常 10:00 或 11:00 退房。'
  },
  '毛巾': {
    speakText: 'タオル',
    units: [
      ['タ', 'ta'], ['オ', 'o'], ['ル', 'ru']
    ],
    desc: '【住宿詞彙】毛巾（Towel）；浴巾係「バスタオル (basutaoru)」，牙刷係「歯ブラシ (haburashi)」。'
  },
  '生啤': {
    speakText: '生ビール',
    units: [
      ['生', 'nama'], ['ビー', 'bī'], ['ル', 'ru']
    ],
    desc: '【居酒屋詞彙】生啤酒（Draft Beer），日本居酒屋入座第一輪最常點嘅飲品。'
  },
  '走冰': {
    speakText: '氷なし',
    units: [
      ['氷', 'kōri'], ['な', 'na'], ['し', 'shi']
    ],
    desc: '【點餐句型】「名詞＋なし」表示「唔要／走某樣配料」，例如 氷なし（走冰）、ネギなし（走蔥）。'
  },
  '鎮痛貼布': {
    speakText: '湿布',
    units: [
      ['湿布', 'shippu'], ['（', ''], ['し', 'shi'], ['っ', ''], ['ぷ', 'pu'], ['）', '']
    ],
    desc: '【藥妝詞彙】舒緩肌肉痠痛嘅鎮痛貼布；膠布則叫「絆創膏 (bansōkō)」。'
  },
  '保濕': {
    speakText: '保湿',
    units: [
      ['保湿', 'hoshitsu'], ['（', ''], ['ほ', 'ho'], ['し', 'shi'], ['つ', 'tsu'], ['）', '']
    ],
    desc: '【藥妝詞彙】保濕護膚功能，選購面膜、化粧水或乳液時最常見標示。'
  },
  '靠窗': {
    speakText: '窓側',
    units: [
      ['窓側', 'madogawa'], ['（', ''], ['ま', 'ma'], ['ど', 'do'], ['が', 'ga'], ['わ', 'wa'], ['）', '']
    ],
    desc: '【機場／交通詞彙】飛機或列車靠窗座位；走廊位則係「通路側 (tsūrogawa)」。'
  },
  '行動電源': {
    speakText: 'モバイルバッテリー',
    units: [
      ['モ', 'mo'], ['バ', 'ba'], ['イ', 'i'], ['ル', 'ru'],
      ['バ', 'ba'], ['ッ', ''], ['テ', 'te'], ['リー', 'rī']
    ],
    desc: '【機場詞彙】外置充電器／尿袋，航空規定必須放入手提行李（機内持ち込み），嚴禁寄艙。'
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
  '非吸煙房': {
    speakText: '禁煙ルーム',
    units: [
      ['禁煙', 'kin’en'], ['ルー', 'rū'], ['ム', 'mu'], ['（', ''],
      ['き', 'ki'], ['ん', 'n'], ['え', 'e'], ['ん', 'n'], ['る', 'ru'], ['ー', ''], ['む', 'mu'],
      ['）', '']
    ],
    desc: '非吸煙房間（禁煙＝禁止吸煙；ルーム＝Room）。日本酒店訂房同入住時經常確認。'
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
  '推介': {
    speakText: 'おすすめ',
    units: [
      ['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me']
    ],
    desc: '推薦／推介料理（おすすめ），去餐廳或居酒屋唔知食咩時問店員最實用。'
  },
  '拼盤': {
    speakText: '盛り合わせ',
    units: [
      ['盛', 'mo'], ['り', 'ri'], ['合', 'a'], ['わ', 'wa'], ['せ', 'se'], ['（', ''],
      ['も', 'mo'], ['り', 'ri'], ['あ', 'a'], ['わ', 'wa'], ['せ', 'se'],
      ['）', '']
    ],
    desc: '拼盤／綜合拼盤（刺身盛り合わせ＝刺身拼盤；焼き鳥の盛り合わせ＝串燒拼盤）。'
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
  '貨架': {
    speakText: '売り場',
    units: [
      ['売', 'u'], ['り', 'ri'], ['場', 'ba'], ['（', ''],
      ['う', 'u'], ['り', 'ri'], ['ば', 'ba'],
      ['）', '']
    ],
    desc: '售賣區／專櫃／貨架（売り場＝うりば），喺百貨公司或藥妝店搵特定商品區域必用。'
  },
  '存貨': {
    speakText: '在庫',
    units: [
      ['在庫', 'zaiko'], ['（', ''],
      ['ざ', 'za'], ['い', 'i'], ['こ', 'ko'],
      ['）', '']
    ],
    desc: '存貨／庫存（ざいこ），見到貨架賣晒想問倉底仲有冇新貨時講。'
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
  '合照': {
    speakText: '写真',
    units: [
      ['写真', 'shashin'], ['（', ''],
      ['しゃ', 'sha'], ['し', 'shi'], ['ん', 'n'],
      ['）', '']
    ],
    desc: '相片／合照（しゃしん），請工作人員幫手影相時講「写真を撮ってもらえますか？」。'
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
  '機場': {
    speakText: '空港',
    units: [
      ['空港', 'kūkō'], ['（', ''],
      ['く', 'ku'], ['う', 'u'], ['こ', 'ko'], ['う', 'u'],
      ['）', '']
    ],
    desc: '機場／航空港（くうこう），例如成田空港（Narita Kūkō）、羽田空港（Haneda Kūkō）。'
  },
  '乘車處': {
    speakText: '乗り場',
    units: [
      ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['（', ''],
      ['の', 'no'], ['り', 'ri'], ['ば', 'ba'],
      ['）', '']
    ],
    desc: '乘車處／上車站（のりば），問巴士站、的士站或月台位置時必用。'
  },
  '車票': {
    speakText: '切符',
    units: [
      ['切符', 'kippu'], ['（', ''],
      ['き', 'ki'], ['っ', ''], ['ぷ', 'pu'],
      ['）', '']
    ],
    desc: '車票／火車飛（きっぷ），喺售票機或櫃台買單程飛、特急券時用到。'
  },
  '易碎': {
    speakText: '割れ物',
    units: [
      ['割', 'wa'], ['れ', 're'], ['物', 'mono'], ['（', ''],
      ['わ', 'wa'], ['れ', 're'], ['も', 'mo'], ['の', 'no'],
      ['）', '']
    ],
    desc: '易碎物品（割れる＝破裂／打碎；物＝物品），寄艙行李貼易碎標籤時必用。'
  },
  '機艙': {
    speakText: '機内',
    units: [
      ['機内', 'kinai'], ['（', ''],
      ['き', 'ki'], ['な', 'na'], ['い', 'i'],
      ['）', '']
    ],
    desc: '飛機機艙內（機内に持ち込む＝手提帶入機艙）。'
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

// 全部 12 個場景設定（每個場景自帶 openingTurn + 完整 8~9 個 defaultChoices 對白選項）
window.MISAKI_LOCATIONS = [
  {
    scene: 3,
    id: 'narita_arrival_transit',
    icon: '🛫',
    title: '機場交通櫃台',
    tagText: '📍 機場交通櫃台',
    slotTitle: '場景 3：機場交通櫃台',
    slotSub: '點擊選取 16:9 橫圖（機場交通櫃台場景圖）',
    pickerSub: '機場問路、巴士及 JR 車票查詢……',
    prompt: '機場買車票',
    defaultColors: ['#1e3a5f', '#0f1f38'],
    defaultCanvasTitle: '16:9 橫向背景圖層（機場交通櫃台）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
      { label: '🚄 問 Skyliner 或 N’EX 特急列車月台喺邊', prompt: '機場問特急月台' },
      { label: '💳 問邊度可以買或者增值 Suica 交通卡', prompt: '機場買交通卡' },
      { label: '🕒 問下一班開往市區嘅巴士幾點開出', prompt: '機場問班次時間' },
      { label: '💺 問可唔可以劃指定席（對號座位）', prompt: '機場劃指定席' },
      { label: '🧳 問大件行李可唔可以擺上車廂行李架', prompt: '機場問車廂行李' },
      { label: '📶 問機場 Wi-Fi 租借櫃台喺邊個方向', prompt: '機場問Wi-Fi櫃台' },
      { label: '🏨 到達市區，去酒店大堂前台辦理入住', prompt: '前往酒店前台辦理入住' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '企喺機場交通櫃台前面，無論係問巴士乘車處、買去市區嘅車票，定係確認 JR 路線，都可以喺呢度練習：',
      japanese_demo: '空港リムジンバスの乗り場はどこですか？',
      romaji: 'Kūkō rimujin basu no noriba wa doko desu ka?',
      kana_units: [
        ['空港', 'kūkō'], ['リ', 'ri'], ['ム', 'mu'], ['ジ', 'ji'], ['ン', 'n'],
        ['バ', 'ba'], ['ス', 'su'], ['の', 'no'],
        ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問機場利木津巴士嘅乘車處喺邊度呀？」（空港＝機場；乗り場＝乘車處）',
      cantonese_followup: '你而家想問買車票、查特急列車月台，定係增值交通卡？撳「我想說...」可以揀更多對白！',
      choices: [
        { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
        { label: '🚄 問 Skyliner 或 N’EX 特急列車月台喺邊', prompt: '機場問特急月台' },
        { label: '💳 問邊度可以買或者增值 Suica 交通卡', prompt: '機場買交通卡' }
      ]
    }
  },
  {
    scene: 4,
    id: 'ikebukuro_street_directions',
    icon: '🧭',
    title: '東京街頭（池袋）',
    tagText: '📍 東京街頭（池袋）',
    slotTitle: '場景 4：東京街頭（池袋）',
    slotSub: '點擊選取 16:9 橫圖（池袋街頭問路場景圖）',
    pickerSub: '搵池袋東口、問步行時間、十字路口指路……',
    prompt: '前往池袋街頭問路',
    defaultColors: ['#2c3e50', '#16222f'],
    defaultCanvasTitle: '16:9 橫向背景圖層（東京街頭・池袋）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🚶 問路人去池袋東口要行幾耐', prompt: '池袋問步行時間' },
      { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' },
      { label: '🗺️ 遞手機地圖請路人指明而家喺邊度', prompt: '池袋指地圖問位置' },
      { label: '🚇 問地鐵丸之內線入口喺邊個方向', prompt: '池袋問地鐵入口' },
      { label: '🛗 推住行李或 BB 車，問邊度有升降機', prompt: '池袋問升降機位置' },
      { label: '🛍️ 問附近邊度有大型百貨公司或電器鋪', prompt: '池袋問商場位置' },
      { label: '🚕 問最近的士站（タクシー乗り場）喺邊', prompt: '池袋問的士站' },
      { label: '💊 順路入藥妝店買眼藥水同退稅', prompt: '前往藥妝店購物退稅' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '池袋街頭人來人往好熱鬧，大站出口多又容易行錯邊，想向路人問清楚東口喺邊個方向，可以咁講：',
      japanese_demo: 'すみません、池袋駅の東口はどちらですか？',
      romaji: 'Sumimasen, Ikebukuro-eki no higashiguchi wa dochira desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['池袋駅', 'Ikebukuro-eki'], ['の', 'no'],
        ['東口', 'higashiguchi'], ['は', 'wa'],
        ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問池袋站嘅東口喺邊個方向呀？」（東口＝東出口；どちら＝哪邊／禮貌問方向）',
      cantonese_followup: '喺池袋街頭，你想問步行時間、十字路口指路，定係搵升降機同地鐵入口？',
      choices: [
        { label: '🚶 問路人去池袋東口要行幾耐', prompt: '池袋問步行時間' },
        { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' },
        { label: '🗺️ 遞手機地圖請路人指明而家喺邊度', prompt: '池袋指地圖問位置' }
      ]
    }
  },
  {
    scene: 5,
    id: 'hotel_checkin',
    icon: '🏨',
    title: '酒店大堂前台',
    tagText: '📍 酒店大堂前台',
    slotTitle: '場景 5：酒店大堂前台',
    slotSub: '點擊選取 16:9 橫圖（酒店大堂前台場景圖）',
    pickerSub: '辦理入住、寄存行李、要求安靜房間與 Wi-Fi……',
    prompt: '前往酒店前台辦理入住',
    defaultColors: ['#3b2f2f', '#1c1616'],
    defaultCanvasTitle: '16:9 橫向背景圖層（酒店大堂前台）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🧳 問前台未夠鐘可唔可以寄存行李', prompt: '酒店寄存行李' },
      { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' },
      { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' },
      { label: '🍳 問早餐餐廳喺幾樓同幾點開始供應', prompt: '酒店問早餐時間' },
      { label: '🪥 問可唔可以多拎一套牙刷同毛巾', prompt: '酒店索取備品' },
      { label: '⏰ 問聽日退房（Check-out）最遲幾點', prompt: '酒店問退房時間' },
      { label: '🚕 請前台幫忙預約聽朝去車站嘅的士', prompt: '酒店代叫的士' },
      { label: '❄️ 講房內冷氣／暖氣唔太夠，請職員檢查', prompt: '酒店反映空調問題' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '喺酒店大堂前台呢度，無論係辦理入住、寄存行李，定係想要求遠離電梯嘅安靜房間同 Wi-Fi，都可以隨時演練：',
      japanese_demo: 'チェックインをお願いします。予約した梁です。',
      romaji: 'Chekkuin o onegai shimasu. Yoyaku shita Ryō desu.',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['予約', 'yoyaku'], ['し', 'shi'], ['た', 'ta'],
        ['梁', 'Ryō'], ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該我想辦理入住。我係有預約嘅梁先生。」（チェックイン＝Check-in；予約した＝已預約的）',
      cantonese_followup: '喺酒店大堂前台，你可以練習寄存行李、要求安靜非吸煙房、問早餐時間或索取備品！',
      choices: [
        { label: '🧳 問前台未夠鐘可唔可以寄存行李', prompt: '酒店寄存行李' },
        { label: '🤫 要求遠離電梯嘅安靜非吸煙房', prompt: '酒店安靜房間需求' },
        { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' }
      ]
    }
  },
  {
    scene: 6,
    id: 'izakaya_ordering',
    icon: '🏮',
    title: '居酒屋',
    tagText: '📍 居酒屋',
    slotTitle: '場景 6：居酒屋',
    slotSub: '點擊選取 16:9 橫圖（日式居酒屋場景圖）',
    pickerSub: '睇餐牌問推介、點串燒飲品……',
    prompt: '前往居酒屋點菜',
    defaultColors: ['#4a2518', '#22100a'],
    defaultCanvasTitle: '16:9 橫向背景圖層（居酒屋）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🍢 問店員呢間店最受歡迎係邊款', prompt: '居酒屋問推介' },
      { label: '🧂 揀串燒要鹽燒（塩）定醬燒（タレ）', prompt: '居酒屋揀串燒口味' },
      { label: '🍺 點兩杯飲品（生啤同烏龍茶）', prompt: '居酒屋點飲品' },
      { label: '📖 問有冇英文或附圖片嘅餐牌', prompt: '居酒屋問圖片餐牌' },
      { label: '🧊 飲品要求走冰（氷なし）', prompt: '居酒屋飲品走冰' },
      { label: '➕ 想再追加多一碟炸雞同枝豆', prompt: '居酒屋追加小食' },
      { label: '🚬 問座位係禁煙席定吸煙席', prompt: '居酒屋問禁煙席' },
      { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '居酒屋入面燈籠映住炭火串燒香氣好有氣氛，睇餐牌想問店員有咩招牌推介同點串燒飲品，可以咁講：',
      japanese_demo: 'おすすめは何ですか？焼き鳥の盛り合わせをください。',
      romaji: 'Osusume wa nan desu ka? Yakitori no moriawase o kudasai.',
      kana_units: [
        ['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me'],
        ['は', 'wa'], ['何', 'nan'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
        ['焼き鳥', 'yakitori'], ['の', 'no'],
        ['盛り合わせ', 'moriawase'], ['を', 'o'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有咩推介呀？唔該畀一份串燒拼盤我。」（おすすめ＝推介；盛り合わせ＝拼盤）',
      cantonese_followup: '喺居酒屋，你可以揀串燒鹽燒定醬燒、點飲品走冰，或者追加小食同埋單！',
      choices: [
        { label: '🍢 問店員呢間店最受歡迎係邊款', prompt: '居酒屋問推介' },
        { label: '🧂 揀串燒要鹽燒（塩）定醬燒（タレ）', prompt: '居酒屋揀串燒口味' },
        { label: '🍺 點兩杯飲品（生啤同烏龍茶）', prompt: '居酒屋點飲品' }
      ]
    }
  },
  {
    scene: 7,
    id: 'convenience_store_checkout',
    icon: '🏪',
    title: '便利店',
    tagText: '📍 便利店',
    slotTitle: '場景 7：便利店',
    slotSub: '點擊選取 16:9 橫圖（日本便利店場景圖）',
    pickerSub: '加熱便當、要唔要膠袋、用交通卡 IC 付款……',
    prompt: '前往便利店購物結帳',
    defaultColors: ['#1b3b36', '#0e201d'],
    defaultCanvasTitle: '16:9 橫向背景圖層（便利店）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🍱 請店員幫個便當叮熱', prompt: '便利店叮熱便當' },
      { label: '🛍️ 回應店員唔使膠袋（自備環保袋）', prompt: '便利店唔要膠袋' },
      { label: '💳 講明用 Suica / 交通卡 IC 付款', prompt: '便利店IC卡付款' },
      { label: '🥢 問店員可唔可以畀兩對即棄筷子', prompt: '便利店索取筷子' },
      { label: '🍗 望住熱櫃點一份招牌炸雞塊', prompt: '便利店點熱櫃炸雞' },
      { label: '💰 請店員幫張交通卡增值 2,000 日圓', prompt: '便利店交通卡增值' },
      { label: '☕ 買杯熱咖啡，問咖啡機點樣操作', prompt: '便利店買熱咖啡' },
      { label: '🧾 問可唔可以畀張收據（レシート）', prompt: '便利店要收據' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '喺便利店收銀台前面準備結帳，店員通常會問要唔要膠袋同埋點付款，可以咁樣回應：',
      japanese_demo: 'レジ袋はいりません。Suicaで払います。',
      romaji: 'Rejibukuro wa irimasen. Suica de haraimasu.',
      kana_units: [
        ['レ', 're'], ['ジ', 'ji'], ['袋', 'bukuro'], ['は', 'wa'],
        ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['。', ''],
        ['Suica', 'Suica'], ['で', 'de'],
        ['払', 'hara'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔使膠袋喇。我用 Suica（交通卡）畀錢。」（レジ袋＝膠袋；いりません＝不需要；払います＝支付）',
      cantonese_followup: '喺便利店，你可以練習叮熱便當、點熱櫃炸雞、增值交通卡或者攞餐具！',
      choices: [
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店叮熱便當' },
        { label: '🍗 望住熱櫃點一份招牌炸雞塊', prompt: '便利店點熱櫃炸雞' },
        { label: '💰 請店員幫張交通卡增值 2,000 日圓', prompt: '便利店交通卡增值' }
      ]
    }
  },
  {
    scene: 8,
    id: 'drugstore_tax_free',
    icon: '💊',
    title: '藥妝店',
    tagText: '📍 藥妝店',
    slotTitle: '場景 8：藥妝店',
    slotSub: '點擊選取 16:9 橫圖（日本藥妝店場景圖）',
    pickerSub: '搵眼藥水與護膚品、確認存貨、辦理免稅退稅……',
    prompt: '前往藥妝店購物退稅',
    defaultColors: ['#4a1d36', '#230d19'],
    defaultCanvasTitle: '16:9 橫向背景圖層（藥妝店）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🛂 買滿額度，去櫃台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' },
      { label: '👁️ 問店員人氣眼藥水放喺邊個貨架', prompt: '藥妝店搵商品' },
      { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' },
      { label: '🧴 問邊款保濕護膚品／防曬最受歡迎', prompt: '藥妝店問護膚推介' },
      { label: '🩹 搵膠布同鎮痛貼布放喺邊區', prompt: '藥妝店搵貼布' },
      { label: '💴 問免稅購物最低要買滿幾多錢', prompt: '藥妝店問免稅門檻' },
      { label: '🔒 問免稅密封袋喺回國前係咪唔拆得', prompt: '藥妝店問密封袋規則' },
      { label: '💳 問可唔可以用信用卡或 AlipayHK 付款', prompt: '藥妝店問付款方式' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '日本藥妝店貨架擺滿各式眼藥水同護膚品，想快啲搵到心水商品專櫃，可以直接問店員：',
      japanese_demo: 'すみません、目薬の売り場はどこですか？',
      romaji: 'Sumimasen, megusuri no uriba wa doko desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['目薬', 'megusuri'], ['の', 'no'],
        ['売り場', 'uriba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問眼藥水嘅貨架（專櫃）喺邊度呀？」（目薬＝眼藥水；売り場＝售賣區）',
      cantonese_followup: '搵齊眼藥水同護膚品之後，就可以練習問存貨、問免稅門檻同埋辦理免稅退稅！',
      choices: [
        { label: '🛂 買滿額度，去櫃台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' },
        { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' },
        { label: '🧴 問邊款保濕護膚品／防曬最受歡迎', prompt: '藥妝店問護膚推介' }
      ]
    }
  },
  {
    scene: 9,
    id: 'theme_park_world_bazaar',
    icon: '🏰',
    title: '主題樂園（迪士尼）',
    tagText: '📍 主題樂園（迪士尼）',
    slotTitle: '場景 9：主題樂園（迪士尼）',
    slotSub: '點擊選取 16:9 橫圖（迪士尼世界市集場景圖）',
    pickerSub: '世界市集漫步、問設施排隊時間、巡遊表演時間……',
    prompt: '前往主題樂園遊玩',
    defaultColors: ['#1e3a6e', '#0f1e3a'],
    defaultCanvasTitle: '16:9 橫向背景圖層（主題樂園・迪士尼）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
      { label: '📸 請工作人員幫手喺城堡前影合照', prompt: '樂園請人影相' },
      { label: '🎫 問入場門票同快速通行證點樣用', prompt: '樂園問排隊時間' },
      { label: '🍿 問人氣爆谷桶小食亭喺邊個方向', prompt: '樂園問爆谷桶位置' },
      { label: '👶 問呢個遊樂設施有冇身高限制', prompt: '樂園問身高限制' },
      { label: '🎆 問今晚煙花表演會唔會照常舉行', prompt: '樂園問煙花表演' },
      { label: '🚻 問最近嘅洗手間同育嬰室喺邊', prompt: '樂園問洗手間位置' },
      { label: '🚪 問中途離場再入園要唔要蓋手印', prompt: '樂園問再入園規則' }
    ],
    openingTurn: {
      emotion: 'excited',
      cantonese_chat: '置身東京迪士尼樂園嘅世界市集，望住前面座城堡好有氣氛，想問職員熱門設施要排幾耐可以咁問：',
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問而家呢個遊樂設施嘅排隊時間係幾多分鐘呀？」（アトラクション＝遊樂設施；待ち時間＝排隊時間）',
      cantonese_followup: '喺主題樂園，你可以問巡遊時間、搵爆谷桶、問身高限制，或者請職員幫手影合照！',
      choices: [
        { label: '🎉 問今日花車巡遊表演幾點開始', prompt: '樂園問巡遊時間' },
        { label: '📸 請工作人員幫手喺城堡前影合照', prompt: '樂園請人影相' },
        { label: '🍿 問人氣爆谷桶小食亭喺邊個方向', prompt: '樂園問爆谷桶位置' }
      ]
    }
  },
  {
    scene: 10,
    id: 'craft_workshop_wagashi',
    icon: '🍡',
    title: '手作工坊',
    tagText: '📍 手作工坊',
    slotTitle: '場景 10：手作工坊',
    slotSub: '點擊選取 16:9 橫圖（手作工坊場景圖）',
    pickerSub: '聽導師講解步驟、請教塑形技巧、讚嘆成品……',
    prompt: '前往手作工坊體驗',
    defaultColors: ['#3d3324', '#1d1811'],
    defaultCanvasTitle: '16:9 橫向背景圖層（手作工坊）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🙋 請教導師好似咁樣塑形啱唔啱', prompt: '手作問下一步' },
      { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' },
      { label: '🍵 多謝導師耐心指導並問可唔可以影相', prompt: '手作感謝與拍照' },
      { label: '🎨 問可唔可以自由揀自己鍾意嘅顏色', prompt: '手作問揀顏色' },
      { label: '✋ 問搓揉材料嗰陣力道係咪要輕手啲', prompt: '手作問塑形力度' },
      { label: '⏱️ 問整好之後要等幾耐先定型／完成', prompt: '手作問定型時間' },
      { label: '🎁 問可唔可以幫份成品打包做手信盒', prompt: '手作問打包禮盒' },
      { label: '🍽️ 問整好嘅和菓子可唔可以配抹茶即場食', prompt: '手作問即場品嚐' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家喺手作工坊入面！木桌上面擺齊工具同材料，想請教導師下一步點樣整可以咁問：',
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，可唔可以再教多我一次下一步嘅做法呀？」（手順＝步驟；教えていただけますか＝可以教我嗎）',
      cantonese_followup: '喺手作工坊，你可以請教塑形力度、揀顏色、打包禮盒，或者讚嘆成品同影相！',
      choices: [
        { label: '🙋 請教導師好似咁樣塑形啱唔啱', prompt: '手作問下一步' },
        { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' },
        { label: '🎨 問可唔可以自由揀自己鍾意嘅顏色', prompt: '手作問揀顏色' }
      ]
    }
  },
  {
    scene: 11,
    id: 'emergency_help',
    icon: '🆘',
    title: '街頭警崗(交番)',
    tagText: '📍 街頭警崗(交番)',
    slotTitle: '場景 11：街頭警崗(交番)',
    slotSub: '點擊選取 16:9 橫圖（日本街頭交番警崗場景圖）',
    pickerSub: '唔見銀包或手機報失、唔舒服搵藥房、緊急求助……',
    prompt: '前往突發狀況求助',
    defaultColors: ['#3b2438', '#1d101b'],
    defaultCanvasTitle: '16:9 橫向背景圖層（街頭警崗(交番)）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '👛 描述唔見咗黑色銀包，入面有護照同卡', prompt: '求助遺失銀包' },
      { label: '💊 唔舒服想買感冒藥，問附近藥房喺邊', prompt: '求助尋找藥房' },
      { label: '📱 手機無電，問職員可唔可以借充電器', prompt: '求助手機充電' },
      { label: '📲 唔見咗一部白色外殼嘅智能手機', prompt: '求助遺失手機' },
      { label: '👶 同屋企人／小朋友失散咗，請警察幫手搵', prompt: '求助家人走散' },
      { label: '📝 填寫遺失物申報表，留低聯絡電話', prompt: '求助填寫報失表' },
      { label: '🏥 身體好唔舒服，問最近嘅醫院或診所喺邊', prompt: '求助尋找醫院' },
      { label: '🛫 平安無事，出發去機場離境大堂', prompt: '前往機場離境與免稅店' }
    ],
    openingTurn: {
      emotion: 'surprised',
      cantonese_chat: '喺街頭警崗(交番)前面，萬一旅途中唔見咗銀包、手機或者身體唔舒服，千祈唔好慌張，可以咁樣求助：',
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
      cantonese_meaning: '【同行口語】「唔好意思，我唔見（跌）咗銀包。唔該幫幫我。」（財布＝銀包；落としてしまいました＝不小心弄丟了；助けてください＝請幫幫我）',
      cantonese_followup: '喺街頭警崗(交番)，你可以練習報失銀包或手機、填報失表、問藥房定醫院位置！',
      choices: [
        { label: '👛 描述唔見咗黑色銀包，入面有護照同卡', prompt: '求助遺失銀包' },
        { label: '📲 唔見咗一部白色外殼嘅智能手機', prompt: '求助遺失手機' },
        { label: '💊 唔舒服想買感冒藥，問附近藥房喺邊', prompt: '求助尋找藥房' }
      ]
    }
  },
  {
    scene: 1,
    id: 'tokyo_street',
    icon: '🌸',
    title: '東京街頭（目黑川）',
    tagText: '📍 東京街頭（目黑川）',
    slotTitle: '場景 1：東京街頭（目黑川）',
    slotSub: '點擊選取 16:9 橫圖',
    pickerSub: '街頭漫步、輕鬆聊天……',
    prompt: '前往東京中目黑街角',
    defaultColors: ['#283655', '#1a2236'],
    defaultCanvasTitle: '16:9 橫向背景圖層（東京街頭・目黑川）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🚶 提議一齊沿住目黑川散步傾計', prompt: '前往東京中目黑街角' },
      { label: '🌤️ 傾下今日東京天氣好好、微風好舒服', prompt: '目黑川傾天氣' },
      { label: '🌸 讚嘆沿途街景同河邊風景好靚', prompt: '目黑川讚嘆風景' },
      { label: '📸 問 Misaki 想唔想喺橋邊影張合照', prompt: '目黑川影相留念' },
      { label: '🍰 問附近有冇隱世精品小店或甜品鋪', prompt: '目黑川搵小店' },
      { label: '🦶 行到有啲攰，提議去前面木系咖啡店坐低', prompt: '轉去咖啡店' },
      { label: '🌆 講呢度黃昏氣氛好浪漫、好寫意', prompt: '目黑川黃昏氣氛' },
      { label: '💊 去藥妝店買眼藥水同辦理免稅退稅', prompt: '前往藥妝店購物退稅' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '沿住目黑川河岸吹住微風好舒服，隨時都可以陪你輕鬆練日文，今日過得點樣呀？',
      japanese_demo: '今日はどんな一日だった？',
      romaji: 'Kyō wa donna ichinichi datta?',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'],
        ['ど', 'do'], ['んな', 'nna'],
        ['一日', 'ichinichi'], ['だ', 'da'], ['った', 'tta'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「今日過得點樣呀？」（今日＝今日；どんな＝點樣嘅；一日＝一日）',
      cantonese_followup: '喺東京街頭（目黑川），你可以同美咲傾天氣、讚街景、影相，或者去搵精品小店！',
      choices: [
        { label: '🌤️ 傾下今日東京天氣好好、微風好舒服', prompt: '目黑川傾天氣' },
        { label: '🌸 讚嘆沿途街景同河邊風景好靚', prompt: '目黑川讚嘆風景' },
        { label: '📸 問 Misaki 想唔想喺橋邊影張合照', prompt: '目黑川影相留念' }
      ]
    }
  },
  {
    scene: 2,
    id: 'cafe_indoor',
    icon: '☕',
    title: '木系咖啡店',
    tagText: '📍 木系咖啡店',
    slotTitle: '場景 2：木系咖啡店',
    slotSub: '點擊選取 16:9 橫圖',
    pickerSub: '悠閒歎咖啡、甜品閒聊、輕鬆對話……',
    prompt: '轉去咖啡店',
    defaultColors: ['#4a3525', '#241a14'],
    defaultCanvasTitle: '16:9 橫向背景圖層（木系咖啡店）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🍰 傾下甜品同限定焙茶蛋糕', prompt: '今日傾新聞' },
      { label: '☕ 向店員點一杯熱咖啡同一件芝士蛋糕', prompt: '咖啡店點咖啡甜品' },
      { label: '🪑 問店員有冇靠窗嘅二人座位', prompt: '咖啡店問靠窗位' },
      { label: '😋 讚嘆件蛋糕唔會太甜、好好味', prompt: '咖啡店讚嘆甜品' },
      { label: '🥛 點咖啡時問可唔可以轉燕麥奶或少甜', prompt: '咖啡店客製口味' },
      { label: '🔌 問座位旁邊有冇插座可以用電腦／手機', prompt: '咖啡店問插座' },
      { label: '🎶 傾下店內木系裝潢同輕音樂好治癒', prompt: '咖啡店傾環境氣氛' },
      { label: '🍡 下午去手作工坊體驗', prompt: '前往手作工坊體驗' }
    ],
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '木系咖啡店入面飄住陣陣烘焙咖啡香，環境好舒服，啱晒坐低慢慢練日文：',
      japanese_demo: '今日はカフェでのんびりしてるよ。',
      romaji: 'Kyō wa kafe de nonbiri shite ru yo.',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'], ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
        ['のん', 'non'], ['び', 'bi'], ['り', 'ri'],
        ['し', 'shi'], ['て', 'te'], ['る', 'ru'], ['よ', 'yo'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「今日喺咖啡店悠閒咁休息緊呀。」（のんびりする＝悠閒放鬆）',
      cantonese_followup: '喺木系咖啡店坐住，你可以點咖啡甜品、讚嘆蛋糕好味，或者傾下店內環境氣氛！',
      choices: [
        { label: '☕ 向店員點一杯熱咖啡同一件芝士蛋糕', prompt: '咖啡店點咖啡甜品' },
        { label: '🍰 傾下甜品同限定焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '😋 讚嘆件蛋糕唔會太甜、好好味', prompt: '咖啡店讚嘆甜品' }
      ]
    }
  },
  {
    scene: 12,
    id: 'airport_departure_duty_free',
    icon: '✈️',
    title: '機場離境大堂',
    tagText: '📍 機場離境大堂',
    slotTitle: '場景 12：機場離境大堂',
    slotSub: '點擊選取 16:9 橫圖（機場離境大堂場景圖）',
    pickerSub: '辦理登機手續、查詢登機閘口……',
    prompt: '前往機場離境與免稅店',
    defaultColors: ['#1e3252', '#0d1729'],
    defaultCanvasTitle: '16:9 橫向背景圖層（機場離境大堂）',
    fullWidthSlot: false,
    defaultChoices: [
      { label: '🧳 辦理寄艙行李並請職員貼易碎標籤', prompt: '機場離境寄艙' },
      { label: '🪟 辦理登機手續時要求靠窗（窓側）座位', prompt: '機場離境揀靠窗位' },
      { label: '⚖️ 問寄艙行李有冇超重（重量制限）', prompt: '機場離境問行李重量' },
      { label: '🕒 問幾點開始登機（搭乗開始時刻）', prompt: '機場離境問登機時間' },
      { label: '🛂 問安檢同出境審查通道喺邊個方向', prompt: '機場離境問安檢通道' },
      { label: '🔋 確認行動電源（尿袋）必須隨身手提上機', prompt: '機場離境問行動電源' },
      { label: '🛃 問海關退稅單據檢查櫃台喺邊度', prompt: '機場離境問海關退稅' },
      { label: '🌸 返去東京街頭（目黑川）行下', prompt: '前往東京中目黑街角' }
    ],
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '喺機場離境大堂呢度，無論係辦理登機寄艙定係查詢登機閘口係幾號，都可以預先練熟點同職員溝通：',
      japanese_demo: 'すみません、搭乗口は何番ですか？',
      romaji: 'Sumimasen, tōjōguchi wa nanban desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['搭乗口', 'tōjōguchi'], ['は', 'wa'],
        ['何番', 'nanban'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問登機閘口係幾號呀？」（搭乗口＝登機口；何番＝幾號）',
      cantonese_followup: '喺機場離境大堂，你可以練習揀靠窗位、貼易碎標籤、問行李重量同登機時間！',
      choices: [
        { label: '🧳 辦理寄艙行李並請職員貼易碎標籤', prompt: '機場離境寄艙' },
        { label: '🪟 辦理登機手續時要求靠窗（窓側）座位', prompt: '機場離境揀靠窗位' },
        { label: '⚖️ 問寄艙行李有冇超重（重量制限）', prompt: '機場離境問行李重量' }
      ]
    }
  }
];

window.MISAKI_EPISODES = [
  // ================= 場景 1：東京街頭（目黑川） =================
  {
    keys: ['前往東京中目黑街角', '中目黑街角', '目黑川'],
    scene: 1,
    data: {
      emotion: 'happy',
      cantonese_chat: '沿住目黑川河岸吹住微風好舒服，行街嗰陣隨時可以咁樣輕鬆傾計：',
      japanese_demo: 'ちょっと散歩しながら話そうよ！',
      romaji: 'Chotto sanpo shinagara hanasō yo!',
      kana_units: [
        ['ちょ', 'cho'], ['っと', 'tto'],
        ['散歩', 'sanpo'], ['し', 'shi'], ['な', 'na'], ['が', 'ga'], ['ら', 'ra'],
        ['話', 'hana'], ['そう', 'sō'], ['よ', 'yo'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「一齊散下步邊行邊傾啦！」（散歩＝散步；〜ながら＝一邊〜一邊〜）',
      cantonese_followup: '你想繼續喺目黑川散步傾天氣、讚風景，定係去前面木系咖啡店坐低？',
      choices: [
        { label: '🌤️ 傾下今日東京天氣好好、微風好舒服', prompt: '目黑川傾天氣' },
        { label: '🌸 讚嘆沿途街景同河邊風景好靚', prompt: '目黑川讚嘆風景' }
      ]
    }
  },
  {
    keys: ['目黑川傾天氣'],
    scene: 1,
    data: {
      emotion: 'happy',
      cantonese_chat: '抬頭望住藍天白雲同微風吹過，日本朋友見面最鍾意用天氣打開話題：',
      japanese_demo: '今日は天気がよくて、気持ちいいね！',
      romaji: 'Kyō wa tenki ga yokute, kimochi ii ne!',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'],
        ['天気', 'tenki'], ['が', 'ga'],
        ['よ', 'yo'], ['く', 'ku'], ['て', 'te'], ['、', ''],
        ['気持ち', 'kimochi'], ['い', 'i'], ['い', 'i'], ['ね', 'ne'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「今日天氣好好，感覺好舒服呢！」（天気＝天氣；気持ちいい＝舒服／爽快）',
      cantonese_followup: '呢句無論同朋友散步定同店員寒暄都超級自然！',
      choices: [
        { label: '🌸 讚嘆沿途街景同河邊風景好靚', prompt: '目黑川讚嘆風景' },
        { label: '📸 問 Misaki 想唔想喺橋邊影張合照', prompt: '目黑川影相留念' }
      ]
    }
  },
  {
    keys: ['目黑川讚嘆風景'],
    scene: 1,
    data: {
      emotion: 'excited',
      cantonese_chat: '目黑川兩岸排滿文青小店同綠樹，行過小橋嗰陣可以咁樣讚嘆：',
      japanese_demo: 'ここの景色、本当に綺麗だね！',
      romaji: 'Koko no keshiki, hontō ni kirei da ne!',
      kana_units: [
        ['こ', 'ko'], ['こ', 'ko'], ['の', 'no'],
        ['景色', 'keshiki'], ['、', ''],
        ['本当', 'hontō'], ['に', 'ni'],
        ['綺麗', 'kirei'], ['だ', 'da'], ['ね', 'ne'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「呢度嘅風景真係好靚呢！」（景色＝風景；綺麗＝漂亮）',
      cantonese_followup: '風景咁靚，不如趁光線好影張相留念啦！',
      choices: [
        { label: '📸 問 Misaki 想唔想喺橋邊影張合照', prompt: '目黑川影相留念' },
        { label: '🍰 問附近有冇隱世精品小店或甜品鋪', prompt: '目黑川搵小店' }
      ]
    }
  },
  {
    keys: ['目黑川影相留念'],
    scene: 1,
    data: {
      emotion: 'happy',
      cantonese_chat: '想約埋朋友或者另一半一齊喺街角自拍合照，可以笑住講：',
      japanese_demo: '一緒に写真を撮ろうよ！',
      romaji: 'Issho ni shashin o torō yo!',
      kana_units: [
        ['一緒', 'issho'], ['に', 'ni'],
        ['写真', 'shashin'], ['を', 'o'],
        ['撮', 'to'], ['ろ', 'ro'], ['う', 'u'], ['よ', 'yo'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「我哋一齊影張相啦！」（一緒に＝一齊；撮ろう＝影吧）',
      cantonese_followup: '講完「はい、チーズ！（1、2、3 笑！）」就大功告成！',
      choices: [
        { label: '🍰 問附近有冇隱世精品小店或甜品鋪', prompt: '目黑川搵小店' },
        { label: '🦶 行到有啲攰，提議去前面木系咖啡店坐低', prompt: '轉去咖啡店' }
      ]
    }
  },
  {
    keys: ['目黑川搵小店'],
    scene: 1,
    data: {
      emotion: 'expectant',
      cantonese_chat: '中目黑小巷入面藏住好多特色雜貨同甜品店，想問附近有冇推薦嘅鋪頭：',
      japanese_demo: 'この近くにいいお店はあるかな？',
      romaji: 'Kono chikaku ni ii omise wa aru kana?',
      kana_units: [
        ['こ', 'ko'], ['の', 'no'],
        ['近', 'chika'], ['く', 'ku'], ['に', 'ni'],
        ['い', 'i'], ['い', 'i'], ['お', 'o'], ['店', 'mise'], ['は', 'wa'],
        ['あ', 'a'], ['る', 'ru'], ['か', 'ka'], ['な', 'na'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「呢附近唔知有冇好嘅鋪頭呢？」（近く＝附近；〜かな＝唔知〜呢）',
      cantonese_followup: '用「〜かな」自言自語或同同行朋友商量，語氣好溫柔自然！',
      choices: [
        { label: '🌆 講呢度黃昏氣氛好浪漫、好寫意', prompt: '目黑川黃昏氣氛' },
        { label: '🦶 行到有啲攰，提議去前面木系咖啡店坐低', prompt: '轉去咖啡店' }
      ]
    }
  },
  {
    keys: ['目黑川黃昏氣氛'],
    scene: 1,
    data: {
      emotion: 'happy',
      cantonese_chat: '接近傍晚街燈慢慢亮起，成條河岸變得好有日劇感：',
      japanese_demo: '夕方の街の雰囲気、すごく素敵だね。',
      romaji: 'Yūgata no machi no fun’iki, sugoku suteki da ne.',
      kana_units: [
        ['夕方', 'yūgata'], ['の', 'no'],
        ['街', 'machi'], ['の', 'no'],
        ['雰囲気', 'fun’iki'], ['、', ''],
        ['す', 'su'], ['ご', 'go'], ['く', 'ku'],
        ['素敵', 'suteki'], ['だ', 'da'], ['ね', 'ne'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「黃昏時分街道嘅氣氛真係好正（好有情調）呢。」（夕方＝黃昏；雰囲気＝氣氛；素敵＝極好／迷人）',
      cantonese_followup: '行到有啲攰，不如轉入前面間木系咖啡店坐低歎杯咖啡？',
      choices: [
        { label: '🦶 行到有啲攰，提議去前面木系咖啡店坐低', prompt: '轉去咖啡店' },
        { label: '💊 去藥妝店買眼藥水同辦理免稅退稅', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },

  // ================= 場景 2：木系咖啡店 =================
  {
    keys: ['咖啡', '轉去咖啡店', '休息', '週末'],
    scene: 2,
    data: {
      emotion: 'happy',
      cantonese_chat: '木系咖啡店入面飄住陣陣烘焙咖啡香，今日就喺度悠閒咁休息下啦：',
      japanese_demo: '今日はカフェでのんびりしてるよ。',
      romaji: 'Kyō wa kafe de nonbiri shite ru yo.',
      kana_units: [
        ['今日', 'kyō'], ['は', 'wa'], ['カ', 'ka'], ['フェ', 'fe'], ['で', 'de'],
        ['のん', 'non'], ['び', 'bi'], ['り', 'ri'],
        ['し', 'shi'], ['て', 'te'], ['る', 'ru'], ['よ', 'yo'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「今日喺咖啡店悠閒咁休息緊呀。」（のんびりする＝悠閒放鬆）',
      cantonese_followup: '坐低之後第一件事當然係搵個靠窗位，再點杯熱咖啡同甜品！',
      choices: [
        { label: '☕ 向店員點一杯熱咖啡同一件芝士蛋糕', prompt: '咖啡店點咖啡甜品' },
        { label: '🪑 問店員有冇靠窗嘅二人座位', prompt: '咖啡店問靠窗位' }
      ]
    }
  },
  {
    keys: ['新聞', '今日傾新聞', '甜品', '蛋糕', '期待'],
    scene: 2,
    data: {
      emotion: 'expectant',
      cantonese_chat: '講起甜品我就超期待喇！最近好流行限定焙茶蛋糕，我一直好想試：',
      japanese_demo: '新作のほうじ茶ケーキ、ずっと食べたかったんだ！',
      romaji: 'Shinsaku no hōjicha kēki, zutto tabetakatta nda!',
      kana_units: [
        ['新作', 'shinsaku'], ['の', 'no'],
        ['ほ', 'ho'], ['う', 'u'], ['じ', 'ji'], ['茶', 'cha'],
        ['ケー', 'kē'], ['キ', 'ki'], ['、', ''],
        ['ず', 'zu'], ['っと', 'tto'],
        ['食', 'ta'], ['べ', 'be'], ['た', 'ta'], ['か', 'ka'], ['った', 'tta'], ['ん', 'n'], ['だ', 'da'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「新出嘅焙茶蛋糕，我一直都好想食呀！」（新作＝新品；ずっと＝一直）',
      cantonese_followup: '配埋一杯香濃熱咖啡就最完美！',
      choices: [
        { label: '☕ 向店員點一杯熱咖啡同一件芝士蛋糕', prompt: '咖啡店點咖啡甜品' },
        { label: '😋 讚嘆件蛋糕唔會太甜、好好味', prompt: '咖啡店讚嘆甜品' }
      ]
    }
  },
  {
    keys: ['咖啡店點咖啡甜品'],
    scene: 2,
    data: {
      emotion: 'happy',
      cantonese_chat: '去到木系咖啡店櫃台落單，想叫一杯熱咖啡同一件芝士蛋糕，可以咁講：',
      japanese_demo: 'ホットコーヒーとチーズケーキを一つずつください。',
      romaji: 'Hotto kōhī to chīzukēki o hitotsu zutsu kudasai.',
      kana_units: [
        ['ホ', 'ho'], ['ッ', ''], ['ト', 'tto'], ['コー', 'kō'], ['ヒー', 'hī'], ['と', 'to'],
        ['チー', 'chī'], ['ズ', 'zu'], ['ケー', 'kē'], ['キ', 'ki'], ['を', 'o'],
        ['一', 'hito'], ['つ', 'tsu'], ['ず', 'zu'], ['つ', 'tsu'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀一杯熱咖啡同一件芝士蛋糕（各一份）我。」（一つずつ＝各一個）',
      cantonese_followup: '學識「一つずつ（各一份）」，兩個人點相同套餐或唔同款都好方便！',
      choices: [
        { label: '🥛 點咖啡時問可唔可以轉燕麥奶或少甜', prompt: '咖啡店客製口味' },
        { label: '😋 讚嘆件蛋糕唔會太甜、好好味', prompt: '咖啡店讚嘆甜品' }
      ]
    }
  },
  {
    keys: ['咖啡店問靠窗位'],
    scene: 2,
    data: {
      emotion: 'expectant',
      cantonese_chat: '想坐喺望到街景嘅窗邊位置慢慢傾計，入店時可以問店員：',
      japanese_demo: '窓際の席は空いていますか？',
      romaji: 'Madogiwa no seki wa aite imasu ka?',
      kana_units: [
        ['窓際', 'madogiwa'], ['の', 'no'],
        ['席', 'seki'], ['は', 'wa'],
        ['空', 'a'], ['い', 'i'], ['て', 'te'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問靠窗嘅座位有冇空位呀？」（窓際＝窗邊；空いていますか＝空著嗎）',
      cantonese_followup: '無論喺咖啡店、餐廳定飛機劃位，「窓際（madogiwa）」都係必學單字！',
      choices: [
        { label: '☕ 向店員點一杯熱咖啡同一件芝士蛋糕', prompt: '咖啡店點咖啡甜品' },
        { label: '🔌 問座位旁邊有冇插座可以用電腦／手機', prompt: '咖啡店問插座' }
      ]
    }
  },
  {
    keys: ['咖啡店讚嘆甜品'],
    scene: 2,
    data: {
      emotion: 'happy',
      cantonese_chat: '日本甜品最出名甜度啱啱好，食第一啖嗰陣可以笑住同美咲講：',
      japanese_demo: '甘すぎなくて、すごく美味しいね！',
      romaji: 'Amasuginakute, sugoku oishii ne!',
      kana_units: [
        ['甘', 'ama'], ['す', 'su'], ['ぎ', 'gi'], ['な', 'na'], ['く', 'ku'], ['て', 'te'], ['、', ''],
        ['す', 'su'], ['ご', 'go'], ['く', 'ku'],
        ['美味', 'oi'], ['し', 'shi'], ['い', 'i'], ['ね', 'ne'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「唔會太甜，真係好好味呢！」（甘すぎる＝太甜；美味しい＝好味）',
      cantonese_followup: '形容食物「甘すぎない（唔會太甜）」係日本食評最高級嘅稱讚！',
      choices: [
        { label: '🎶 傾下店內木系裝潢同輕音樂好治癒', prompt: '咖啡店傾環境氣氛' },
        { label: '🍡 下午去手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  },
  {
    keys: ['咖啡店客製口味'],
    scene: 2,
    data: {
      emotion: 'neutral',
      cantonese_chat: '飲鮮奶咖啡（ラテ）想轉豆奶或燕麥奶，落單時可以加句：',
      japanese_demo: 'ミルクを豆乳に変更できますか？',
      romaji: 'Miruku o tōnyū ni henkō dekimasu ka?',
      kana_units: [
        ['ミ', 'mi'], ['ル', 'ru'], ['ク', 'ku'], ['を', 'o'],
        ['豆乳', 'tōnyū'], ['に', 'ni'],
        ['変更', 'henkō'], ['で', 'de'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問牛奶可唔可以轉做豆奶呀？」（豆乳＝豆奶；変更＝更改）',
      cantonese_followup: '如果想轉燕麥奶，只要將「豆乳」換成「オーツミルク（ōtsu miruku）」就得！',
      choices: [
        { label: '😋 讚嘆件蛋糕唔會太甜、好好味', prompt: '咖啡店讚嘆甜品' },
        { label: '🔌 問座位旁邊有冇插座可以用電腦／手機', prompt: '咖啡店問插座' }
      ]
    }
  },
  {
    keys: ['咖啡店問插座'],
    scene: 2,
    data: {
      emotion: 'neutral',
      cantonese_chat: '坐喺咖啡店想順便幫手機或手提電腦叉電，可以問店員：',
      japanese_demo: 'コンセントが使える席はありますか？',
      romaji: 'Konsento ga tsukaeru seki wa arimasu ka?',
      kana_units: [
        ['コ', 'ko'], ['ン', 'n'], ['セ', 'se'], ['ン', 'n'], ['ト', 'to'], ['が', 'ga'],
        ['使', 'tsuka'], ['え', 'e'], ['る', 'ru'],
        ['席', 'seki'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有冇可以用電源插座嘅座位呀？」（コンセント＝電源插座）',
      cantonese_followup: '留意日文「コンセント（konsento）」指牆身電源插座，唔係英文「同意」嘅意思！',
      choices: [
        { label: '🎶 傾下店內木系裝潢同輕音樂好治癒', prompt: '咖啡店傾環境氣氛' },
        { label: '🍡 下午去手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  },
  {
    keys: ['咖啡店傾環境氣氛'],
    scene: 2,
    data: {
      emotion: 'happy',
      cantonese_chat: '聞住咖啡豆香氣同木頭質感，成個人都放鬆晒：',
      japanese_demo: '落ち着く雰囲気で、ずっと居たくなるね。',
      romaji: 'Ochitsuku fun’iki de, zutto itaku naru ne.',
      kana_units: [
        ['落', 'o'], ['ち', 'chi'], ['着', 'tsu'], ['く', 'ku'],
        ['雰囲気', 'fun’iki'], ['で', 'de'], ['、', ''],
        ['ず', 'zu'], ['っと', 'tto'],
        ['居', 'i'], ['た', 'ta'], ['く', 'ku'],
        ['な', 'na'], ['る', 'ru'], ['ね', 'ne'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「氣氛好令人平靜放鬆，令人想一直留喺度呢。」（落ち着く＝平靜／舒適）',
      cantonese_followup: '歎完咖啡充好電，下午一齊去手作工坊體驗整和菓子啦！',
      choices: [
        { label: '🍡 下午去手作工坊體驗', prompt: '前往手作工坊體驗' },
        { label: '🏮 夜晚肚餓，轉去居酒屋點串燒', prompt: '前往居酒屋點菜' }
      ]
    }
  },

  // ================= 場景 3：機場交通櫃台 =================
  {
    keys: ['機場', '入境', '交通櫃台', '成田', '去機場'],
    scene: 3,
    data: {
      emotion: 'expectant',
      cantonese_chat: '企喺機場交通櫃台前面，想問職員去市區嘅利木津巴士或者 JR 櫃台喺邊，可以有禮貌咁講：',
      japanese_demo: '空港リムジンバスの乗り場はどこですか？',
      romaji: 'Kūkō rimujin basu no noriba wa doko desu ka?',
      kana_units: [
        ['空港', 'kūkō'], ['リ', 'ri'], ['ム', 'mu'], ['ジ', 'ji'], ['ン', 'n'],
        ['バ', 'ba'], ['ス', 'su'], ['の', 'no'],
        ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問機場利木津巴士嘅乘車處喺邊度呀？」（空港＝機場；乗り場＝乘車處）',
      cantonese_followup: '你平時去東京落機之後，鍾意搭特急列車定係利木津巴士出市區？',
      choices: [
        { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
        { label: '🚄 問 Skyliner 或 N’EX 特急列車月台喺邊', prompt: '機場問特急月台' }
      ]
    }
  },
  {
    keys: ['機場買車票', '售票處', '車票'],
    scene: 3,
    data: {
      emotion: 'happy',
      cantonese_chat: '喺機場交通櫃台買車票去東京市區好簡單，只要指住路線圖同職員講呢句就得：',
      japanese_demo: '東京駅までの切符を二枚ください。',
      romaji: 'Tōkyō-eki made no kippu o nimai kudasai.',
      kana_units: [
        ['東京駅', 'Tōkyō-eki'], ['ま', 'ma'], ['で', 'de'], ['の', 'no'],
        ['切符', 'kippu'], ['を', 'o'],
        ['二枚', 'nimai'], ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀兩張去東京站嘅車票我。」（切符＝車票；二枚＝兩張）',
      cantonese_followup: '學識呢句，以後喺機場交通櫃台買飛就唔使怕雞同鴨講喇！',
      choices: [
        { label: '🚄 問 Skyliner 或 N’EX 特急列車月台喺邊', prompt: '機場問特急月台' },
        { label: '💺 問可唔可以劃指定席（對號座位）', prompt: '機場劃指定席' }
      ]
    }
  },
  {
    keys: ['機場問特急月台'],
    scene: 3,
    data: {
      emotion: 'expectant',
      cantonese_chat: '買完車票之後，要確認去市區嘅特急列車喺幾號月台（ホーム）上車：',
      japanese_demo: '東京行きの特急電車は何番線ですか？',
      romaji: 'Tōkyō-yuki no tokkyū densha wa nanbansen desu ka?',
      kana_units: [
        ['東京行き', 'Tōkyō-yuki'], ['の', 'no'],
        ['特急電車', 'tokkyū densha'], ['は', 'wa'],
        ['何番線', 'nanbansen'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問開往東京嘅特急列車喺幾號月台呀？」（〜行き＝開往〜；何番線＝幾號月台）',
      cantonese_followup: '日本車站月台一律叫「〜番線（bansen）」，睇準電子顯示屏就唔會搭錯車！',
      choices: [
        { label: '🕒 問下一班開往市區嘅巴士幾點開出', prompt: '機場問班次時間' },
        { label: '🧳 問大件行李可唔可以擺上車廂行李架', prompt: '機場問車廂行李' }
      ]
    }
  },
  {
    keys: ['機場買交通卡'],
    scene: 3,
    data: {
      emotion: 'happy',
      cantonese_chat: '落機想即刻買張旅客版交通卡（Welcome Suica / PASMO）方便搭車同便利店買嘢：',
      japanese_demo: '交通系ICカードはどこで買えますか？',
      romaji: 'Kōtsūkei IC kādo wa doko de kaemasu ka?',
      kana_units: [
        ['交通系', 'kōtsūkei'], ['IC', 'IC'], ['カー', 'kā'], ['ド', 'do'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'],
        ['買', 'ka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問交通系 IC 卡喺邊度可以買到呀？」（買えますか＝可以買到嗎）',
      cantonese_followup: '機場 JR 綠色窗口或專屬自動售票機都可以直接買到同增值！',
      choices: [
        { label: '🎫 問職員去東京站嘅車票喺邊買', prompt: '機場買車票' },
        { label: '📶 問機場 Wi-Fi 租借櫃台喺邊個方向', prompt: '機場問Wi-Fi櫃台' }
      ]
    }
  },
  {
    keys: ['機場問班次時間'],
    scene: 3,
    data: {
      emotion: 'neutral',
      cantonese_chat: '想睇下要唔要趕住上車，可以向櫃台職員確認下一班車嘅開出時間：',
      japanese_demo: '次のバスは何時に出発しますか？',
      romaji: 'Tsugi no basu wa nanji ni shuppatsu shimasu ka?',
      kana_units: [
        ['次', 'tsugi'], ['の', 'no'],
        ['バ', 'ba'], ['ス', 'su'], ['は', 'wa'],
        ['何時', 'nanji'], ['に', 'ni'],
        ['出発', 'shuppatsu'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問下一班巴士幾點開出（出發）呀？」（次の＝下一個；出発＝出發）',
      cantonese_followup: '將「バス」換成「電車（densha）」就變成問下一班火車幾點開！',
      choices: [
        { label: '💺 問可唔可以劃指定席（對號座位）', prompt: '機場劃指定席' },
        { label: '🏨 到達市區，去酒店大堂前台辦理入住', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  {
    keys: ['機場劃指定席'],
    scene: 3,
    data: {
      emotion: 'happy',
      cantonese_chat: '拖住大件行李同家人同行，買特急車票時劃埋指定席坐得最安心：',
      japanese_demo: '指定席を隣同士でお願いします。',
      romaji: 'Shiteiseki o tonari dōshi de onegai shimasu.',
      kana_units: [
        ['指定席', 'shiteiseki'], ['を', 'o'],
        ['隣同士', 'tonari dōshi'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該幫我安排相鄰嘅指定席（對號座位）。」（指定席＝對號座；隣同士＝相鄰並排）',
      cantonese_followup: '「隣同士（tonari dōshi）」超級實用，買新幹線、特急列車或戲院飛都用得著！',
      choices: [
        { label: '🧳 問大件行李可唔可以擺上車廂行李架', prompt: '機場問車廂行李' },
        { label: '🏨 到達市區，去酒店大堂前台辦理入住', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  {
    keys: ['機場問車廂行李'],
    scene: 3,
    data: {
      emotion: 'neutral',
      cantonese_chat: '上車前想確認大件行李箱放喺車廂邊個位置，可以問職員：',
      japanese_demo: '大きいスーツケースはどこに置けますか？',
      romaji: 'Ōkii sūtsukēsu wa doko ni okemasu ka?',
      kana_units: [
        ['大', 'ō'], ['き', 'ki'], ['い', 'i'],
        ['スー', 'sū'], ['ツ', 'tsu'], ['ケー', 'kē'], ['ス', 'su'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'],
        ['置', 'o'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問大件行李箱可以放喺邊度呀？」（スーツケース＝行李箱；置けますか＝可以放置嗎）',
      cantonese_followup: '成田特快（N’EX）同 Skyliner 車廂出入口都有專用密碼鎖行李架！',
      choices: [
        { label: '📶 問機場 Wi-Fi 租借櫃台喺邊個方向', prompt: '機場問Wi-Fi櫃台' },
        { label: '🏨 到達市區，去酒店大堂前台辦理入住', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  {
    keys: ['機場問Wi-Fi櫃台'],
    scene: 3,
    data: {
      emotion: 'expectant',
      cantonese_chat: '落機想先去預約好嘅櫃台拎口袋 Wi-Fi 機或者 SIM 卡，可以問：',
      japanese_demo: 'Wi-Fiルーターの受取カウンターはどこですか？',
      romaji: 'Waifai rūtā no uketori kauntā wa doko desu ka?',
      kana_units: [
        ['Wi-Fi', 'Waifai'], ['ルー', 'rū'], ['ター', 'tā'], ['の', 'no'],
        ['受取', 'uketori'], ['カ', 'ka'], ['ウ', 'u'], ['ン', 'n'], ['ター', 'tā'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問 Wi-Fi 蛋（路由器）嘅領取櫃台喺邊度呀？」（受取＝領取；カウンター＝櫃台）',
      cantonese_followup: '交通同上網都搞掂晒，即刻出發入東京市區去酒店辦理入住！',
      choices: [
        { label: '🏨 到達市區，去酒店大堂前台辦理入住', prompt: '前往酒店前台辦理入住' },
        { label: '🧭 去東京街頭（池袋）練習問路與出口方向', prompt: '前往池袋街頭問路' }
      ]
    }
  },

  // ================= 場景 4：東京街頭（池袋） =================
  {
    keys: ['池袋', '問路', '東口', '方向', '十字路口', '前往池袋街頭問路'],
    scene: 4,
    data: {
      emotion: 'expectant',
      cantonese_chat: '池袋街頭人來人往好熱鬧，大站出口多又容易行錯邊，想向路人問清楚東口喺邊個方向，可以咁講：',
      japanese_demo: 'すみません、池袋駅の東口はどちらですか？',
      romaji: 'Sumimasen, Ikebukuro-eki no higashiguchi wa dochira desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['池袋駅', 'Ikebukuro-eki'], ['の', 'no'],
        ['東口', 'higashiguchi'], ['は', 'wa'],
        ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問池袋站嘅東口喺邊個方向呀？」（東口＝東出口；どちら＝哪邊／禮貌問方向）',
      cantonese_followup: '用「どちら」代替「どこ」問方向會更加斯文得體！想再練埋問行幾耐定係問十字路口指路？',
      choices: [
        { label: '🚶 問路人去池袋東口要行幾耐', prompt: '池袋問步行時間' },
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
      cantonese_meaning: '【對外丁寧語】「由呢度行過去大概要幾多分鐘呀？」（歩いて＝步行；何分ぐらい＝大約幾分鐘）',
      cantonese_followup: '如果對方答「五分ぐらいです（大約五分鐘）」，即係好近好快到喇！',
      choices: [
        { label: '🏢 問 Sunshine City 喺十字路口邊面', prompt: '池袋問地標方向' },
        { label: '🗺️ 遞手機地圖請路人指明而家喺邊度', prompt: '池袋指地圖問位置' }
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
      cantonese_meaning: '【對外丁寧語】「係咪喺下一個十字路口轉右就到呀？」（交差点＝十字路口；右に曲がる＝向右轉）',
      cantonese_followup: '轉左就將「右（migi）」換成「左（hidari）」，直行就係「まっすぐ（massugu）」！',
      choices: [
        { label: '🗺️ 遞手機地圖請路人指明而家喺邊度', prompt: '池袋指地圖問位置' },
        { label: '🚇 問地鐵丸之內線入口喺邊個方向', prompt: '池袋問地鐵入口' }
      ]
    }
  },
  {
    keys: ['池袋指地圖問位置'],
    scene: 4,
    data: {
      emotion: 'expectant',
      cantonese_chat: '喺大站出口出嚟 GPS 有時會漂移，直接開 Google Maps 遞畀路人指住問最準：',
      japanese_demo: 'すみません、今この地図のどこにいますか？',
      romaji: 'Sumimasen, ima kono chizu no doko ni imasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['今', 'ima'], ['こ', 'ko'], ['の', 'no'],
        ['地図', 'chizu'], ['の', 'no'],
        ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問我哋而家喺呢張地圖嘅邊個位置呀？」（地図＝地圖）',
      cantonese_followup: '日本熱心路人通常會幫你轉正地圖方向再指清楚路標！',
      choices: [
        { label: '🚇 問地鐵丸之內線入口喺邊個方向', prompt: '池袋問地鐵入口' },
        { label: '🛗 推住行李或 BB 車，問邊度有升降機', prompt: '池袋問升降機位置' }
      ]
    }
  },
  {
    keys: ['池袋問地鐵入口'],
    scene: 4,
    data: {
      emotion: 'neutral',
      cantonese_chat: '池袋有 JR 同多條東京 Metro 地鐵線，想搵丸之內線閘口可以問：',
      japanese_demo: '地下鉄の丸ノ内線の改札はどこですか？',
      romaji: 'Chikatetsu no Marunouchi-sen no kaisatsu wa doko desu ka?',
      kana_units: [
        ['地下鉄', 'chikatetsu'], ['の', 'no'],
        ['丸ノ内線', 'Marunouchi-sen'], ['の', 'no'],
        ['改札', 'kaisatsu'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問地鐵丸之內線嘅檢票閘口喺邊度呀？」（地下鉄＝地鐵；改札＝檢票閘口）',
      cantonese_followup: '學識「改札（kaisatsu）」，喺東京轉乘唔同鐵路線就唔會搵唔到入閘機！',
      choices: [
        { label: '🛗 推住行李或 BB 車，問邊度有升降機', prompt: '池袋問升降機位置' },
        { label: '🛍️ 問附近邊度有大型百貨公司或電器鋪', prompt: '池袋問商場位置' }
      ]
    }
  },
  {
    keys: ['池袋問升降機位置'],
    scene: 4,
    data: {
      emotion: 'happy',
      cantonese_chat: '拎住戰利品或者行李箱唔想行樓梯，一定要問清楚升降機（エレベーター）喺邊：',
      japanese_demo: 'すみません、エレベーターはどこにありますか？',
      romaji: 'Sumimasen, erebētā wa doko ni arimasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['エ', 'e'], ['レ', 're'], ['ベー', 'bē'], ['ター', 'tā'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問升降機喺邊度呀？」（エレベーター＝升降機；エスカレーター＝扶手電梯）',
      cantonese_followup: '注意分清楚：エレベーター（Elevator）係升降機，エスカレーター（Escalator）係扶手電梯！',
      choices: [
        { label: '🛍️ 問附近邊度有大型百貨公司或電器鋪', prompt: '池袋問商場位置' },
        { label: '🚕 問最近的士站（タクシー乗り場）喺邊', prompt: '池袋問的士站' }
      ]
    }
  },
  {
    keys: ['池袋問商場位置'],
    scene: 4,
    data: {
      emotion: 'expectant',
      cantonese_chat: '池袋東口有西武百貨、PARCO 同 Bic Camera，想問電器鋪喺邊個方向：',
      japanese_demo: '大きな家電量販店はどちらにありますか？',
      romaji: 'Ōkina kaden ryōhanten wa dochira ni arimasu ka?',
      kana_units: [
        ['大', 'ō'], ['き', 'ki'], ['な', 'na'],
        ['家電量販店', 'kaden ryōhanten'], ['は', 'wa'],
        ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['に', 'ni'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問大型電器連鎖店喺邊個方向呀？」（家電量販店＝大型電器鋪）',
      cantonese_followup: '如果直接講店名「ビックカメラ（Bic Camera）」或「ヨドバシカメラ（Yodobashi）」就更直接！',
      choices: [
        { label: '🚕 問最近的士站（タクシー乗り場）喺邊', prompt: '池袋問的士站' },
        { label: '💊 順路入藥妝店買眼藥水同退稅', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },
  {
    keys: ['池袋問的士站'],
    scene: 4,
    data: {
      emotion: 'happy',
      cantonese_chat: '買完大袋細袋想搭的士返酒店，日本街頭通常要行去指定的士站排隊上車：',
      japanese_demo: '一番近いタクシー乗り場はどこですか？',
      romaji: 'Ichiban chikai takushī noriba wa doko desu ka?',
      kana_units: [
        ['一番', 'ichiban'], ['近', 'chika'], ['い', 'i'],
        ['タ', 'ta'], ['ク', 'ku'], ['シー', 'shī'],
        ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問最近的士站喺邊度呀？」（一番近い＝最近；タクシー乗り場＝的士站）',
      cantonese_followup: '日本的士後座車門係自動開關，等司機開門再上車就得，唔使自己拉門！',
      choices: [
        { label: '💊 順路入藥妝店買眼藥水同退稅', prompt: '前往藥妝店購物退稅' },
        { label: '🏨 返酒店大堂前台休息', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },

  // ================= 場景 5：酒店大堂前台 =================
  {
    keys: ['酒店', '辦理入住', 'Check-in', '前台', '前往酒店前台辦理入住'],
    scene: 5,
    data: {
      emotion: 'happy',
      cantonese_chat: '喺酒店大堂前台櫃位前，遞上護照同預訂確認資料時，同職員講呢句就可以順利辦理入住：',
      japanese_demo: 'チェックインをお願いします。予約した梁です。',
      romaji: 'Chekkuin o onegai shimasu. Yoyaku shita Ryō desu.',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['イ', 'i'], ['ン', 'n'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['予約', 'yoyaku'], ['し', 'shi'], ['た', 'ta'],
        ['梁', 'Ryō'], ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該我想辦理入住。我係有預約嘅梁先生。」（チェックイン＝Check-in；予約した＝已預約的）',
      cantonese_followup: '辦入住時仲可以順便練習寄存行李，或者要求遠離電梯嘅安靜房間同 Wi-Fi！',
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
      cantonese_meaning: '【對外丁寧語】「雖然未到入住時間，可唔可以幫我寄存行李呀？」（荷物＝行李；預かってもらえますか＝可以幫我保管嗎）',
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
      cantonese_meaning: '【同行口語】「我希望要遠離電梯、安靜嘅非吸煙房間。」（離れた＝遠離的；禁煙ルーム＝非吸煙房）',
      cantonese_followup: '提出呢個要求之後，職員通常會幫你核對高樓層或走廊盡頭安靜房！',
      choices: [
        { label: '📶 問房內 Wi-Fi 密碼同早餐時間', prompt: '酒店客房設施查詢' },
        { label: '🍳 問早餐餐廳喺幾樓同幾點開始供應', prompt: '酒店問早餐時間' }
      ]
    }
  },
  {
    keys: ['酒店客房設施查詢', 'Wi-Fi', '密碼'],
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
      cantonese_meaning: '【對外丁寧語】「請問房間嘅 Wi-Fi 密碼係咩呀？」（部屋＝房間；パスワード＝Password）',
      cantonese_followup: '有時密碼會直接顯示喺房內電視主畫面上面！',
      choices: [
        { label: '🍳 問早餐餐廳喺幾樓同幾點開始供應', prompt: '酒店問早餐時間' },
        { label: '🪥 問可唔可以多拎一套牙刷同毛巾', prompt: '酒店索取備品' }
      ]
    }
  },
  {
    keys: ['酒店問早餐時間'],
    scene: 5,
    data: {
      emotion: 'expectant',
      cantonese_chat: '訂咗包早餐嘅住宿方案，想確認聽朝早餐喺幾樓食同幾點開始：',
      japanese_demo: '朝食は何階で、何時からですか？',
      romaji: 'Chōshoku wa nankai de, nanji kara desu ka?',
      kana_units: [
        ['朝食', 'chōshoku'], ['は', 'wa'],
        ['何階', 'nankai'], ['で', 'de'], ['、', ''],
        ['何時', 'nanji'], ['か', 'ka'], ['ら', 'ra'],
        ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問早餐喺幾樓，同埋幾點開始呀？」（朝食＝早餐；何階＝幾樓）',
      cantonese_followup: '日本酒店早餐通常 6:30 或 7:00 開始，早啲落去食最齊款式！',
      choices: [
        { label: '🪥 問可唔可以多拎一套牙刷同毛巾', prompt: '酒店索取備品' },
        { label: '⏰ 問聽日退房（Check-out）最遲幾點', prompt: '酒店問退房時間' }
      ]
    }
  },
  {
    keys: ['酒店索取備品'],
    scene: 5,
    data: {
      emotion: 'happy',
      cantonese_chat: '想問前台多拎幾支樽裝水、牙刷或者毛巾上房用，可以禮貌咁講：',
      japanese_demo: 'すみません、タオルと歯ブラシをもう一セットいただけますか？',
      romaji: 'Sumimasen, taoru to haburashi o mō issetto itadakemasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['タ', 'ta'], ['オ', 'o'], ['ル', 'ru'], ['と', 'to'],
        ['歯', 'ha'], ['ブ', 'bu'], ['ラ', 'ra'], ['シ', 'shi'], ['を', 'o'],
        ['も', 'mo'], ['う', 'u'], ['一', 'is'], ['セ', 'se'], ['ッ', ''], ['ト', 'to'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「唔好意思，可唔可以再畀多一套毛巾同牙刷我呀？」（タオル＝毛巾；歯ブラシ＝牙刷）',
      cantonese_followup: '日本環保新例下，好多酒店大堂設有「アメニティバー（備品自助吧）」畀住客自取！',
      choices: [
        { label: '⏰ 問聽日退房（Check-out）最遲幾點', prompt: '酒店問退房時間' },
        { label: '🚕 請前台幫忙預約聽朝去車站嘅的士', prompt: '酒店代叫的士' }
      ]
    }
  },
  {
    keys: ['酒店問退房時間'],
    scene: 5,
    data: {
      emotion: 'neutral',
      cantonese_chat: '想規劃聽朝收拾行李嘅時間，先問清楚酒店標準退房鐘數：',
      japanese_demo: 'チェックアウトは何時までですか？',
      romaji: 'Chekkuauto wa nanji made desu ka?',
      kana_units: [
        ['チェ', 'che'], ['ック', 'kku'], ['ア', 'a'], ['ウ', 'u'], ['ト', 'to'], ['は', 'wa'],
        ['何時', 'nanji'], ['ま', 'ma'], ['で', 'de'],
        ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問退房係到幾點為止呀？」（チェックアウト＝退房；何時まで＝到幾點）',
      cantonese_followup: '日本商務酒店通常 10:00 或 11:00 退房，記住唔好睡過頭！',
      choices: [
        { label: '🚕 請前台幫忙預約聽朝去車站嘅的士', prompt: '酒店代叫的士' },
        { label: '❄️ 講房內冷氣／暖氣唔太夠，請職員檢查', prompt: '酒店反映空調問題' }
      ]
    }
  },
  {
    keys: ['酒店代叫的士'],
    scene: 5,
    data: {
      emotion: 'happy',
      cantonese_chat: '回程日行李多，請酒店前台幫手電召的士去車站或機場最穩陣：',
      japanese_demo: '明日の朝九時にタクシーを一台予約できますか？',
      romaji: 'Ashita no asa kuji ni takushī o ichidai yoyaku dekimasu ka?',
      kana_units: [
        ['明日', 'ashita'], ['の', 'no'], ['朝', 'asa'], ['九時', 'kuji'], ['に', 'ni'],
        ['タ', 'ta'], ['ク', 'ku'], ['シー', 'shī'], ['を', 'o'],
        ['一台', 'ichidai'],
        ['予約', 'yoyaku'], ['で', 'de'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問聽朝九點可唔可以幫我預約一部的士呀？」（一台＝一輛／一部）',
      cantonese_followup: '前一日夜晚同前台預約，第二朝準時落大堂就上得車！',
      choices: [
        { label: '❄️ 講房內冷氣／暖氣唔太夠，請職員檢查', prompt: '酒店反映空調問題' },
        { label: '🏮 安頓好行李，夜晚去居酒屋食飯', prompt: '前往居酒屋點菜' }
      ]
    }
  },
  {
    keys: ['酒店反映空調問題'],
    scene: 5,
    data: {
      emotion: 'sad',
      cantonese_chat: '入房發現冷氣唔夠凍或者中央空調轉唔到模式，可以打內線或落前台講：',
      japanese_demo: '部屋のエアコンがあまり効かないんですが、見てもらえますか？',
      romaji: 'Heya no eakon ga amari kikanai ndesu ga, mite moraemasu ka?',
      kana_units: [
        ['部屋', 'heya'], ['の', 'no'],
        ['エ', 'e'], ['ア', 'a'], ['コ', 'ko'], ['ン', 'n'], ['が', 'ga'],
        ['あ', 'a'], ['ま', 'ma'], ['り', 'ri'],
        ['効', 'ki'], ['か', 'ka'], ['な', 'na'], ['い', 'i'], ['ん', 'n'], ['で', 'de'], ['す', 'su'], ['が', 'ga'], ['、', ''],
        ['見', 'mi'], ['て', 'te'], ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「間房部冷氣唔係好涼（唔太有效），可唔可以幫我睇下呀？」（エアコン＝冷氣／空調；効かない＝無效）',
      cantonese_followup: '如果中央暖氣太焗，仲可以問職員借部風扇（扇風機／senpūki）！',
      choices: [
        { label: '🏮 轉去居酒屋練習點串燒同問推介', prompt: '前往居酒屋點菜' },
        { label: '🏪 落樓下便利店買宵夜同飲品', prompt: '前往便利店購物結帳' }
      ]
    }
  },

  // ================= 場景 6：居酒屋 =================
  {
    keys: ['居酒屋', '點菜', '串燒', '前往居酒屋點菜'],
    scene: 6,
    data: {
      emotion: 'expectant',
      cantonese_chat: '居酒屋入面燈籠映住炭火串燒香氣好有氣氛，睇餐牌想問店員有咩招牌推介同點串燒飲品，可以咁講：',
      japanese_demo: 'おすすめは何ですか？焼き鳥の盛り合わせをください。',
      romaji: 'Osusume wa nan desu ka? Yakitori no moriawase o kudasai.',
      kana_units: [
        ['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me'],
        ['は', 'wa'], ['何', 'nan'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
        ['焼き鳥', 'yakitori'], ['の', 'no'],
        ['盛り合わせ', 'moriawase'], ['を', 'o'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有咩推介呀？唔該畀一份串燒拼盤我。」（おすすめ＝推介；盛り合わせ＝拼盤）',
      cantonese_followup: '落單時店員通常會問串燒要鹽燒定醬燒，我哋一齊練埋點答！',
      choices: [
        { label: '🧂 揀串燒要鹽燒（塩）定醬燒（タレ）', prompt: '居酒屋揀串燒口味' },
        { label: '🍺 點兩杯飲品（生啤同烏龍茶）', prompt: '居酒屋點飲品' }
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
      cantonese_meaning: '【對外丁寧語】「請問呢間店最受歡迎（第一人氣）係邊款呀？」（一番人気＝最受歡迎；どれ＝哪一個）',
      cantonese_followup: '呢句無論喺居酒屋、拉麵店定甜品鋪都一樣啱用！',
      choices: [
        { label: '🧂 揀串燒要鹽燒（塩）定醬燒（タレ）', prompt: '居酒屋揀串燒口味' },
        { label: '🍺 點兩杯飲品（生啤同烏龍茶）', prompt: '居酒屋點飲品' }
      ]
    }
  },
  {
    keys: ['居酒屋揀串燒口味'],
    scene: 6,
    data: {
      emotion: 'happy',
      cantonese_chat: '店員問「塩とタレ、どちらにしますか？（要鹽燒定醬燒？）」，想兩款各半或者揀鹽燒可以講：',
      japanese_demo: '塩とタレ、半分ずつでお願いします。',
      romaji: 'Shio to tare, hanbun zutsu de onegai shimasu.',
      kana_units: [
        ['塩', 'shio'], ['と', 'to'], ['タ', 'ta'], ['レ', 're'], ['、', ''],
        ['半分', 'hanbun'], ['ず', 'zu'], ['つ', 'tsu'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「鹽燒同醬燒，唔該各一半。」（塩＝鹽燒；タレ＝醬燒；半分ずつ＝各一半）',
      cantonese_followup: '鹽燒食到雞肉原汁原味，醬燒香甜送飲品一流，各一半最識食！',
      choices: [
        { label: '🍺 點兩杯飲品（生啤同烏龍茶）', prompt: '居酒屋點飲品' },
        { label: '🧊 飲品要求走冰（氷なし）', prompt: '居酒屋飲品走冰' }
      ]
    }
  },
  {
    keys: ['居酒屋點飲品'],
    scene: 6,
    data: {
      emotion: 'excited',
      cantonese_chat: '日本居酒屋文化入座會先點飲品，想叫一杯生啤同一杯烏龍茶：',
      japanese_demo: '生ビール一つと、ウーロン茶を一つください。',
      romaji: 'Nama bīru hitotsu to, ūroncha o hitotsu kudasai.',
      kana_units: [
        ['生', 'nama'], ['ビー', 'bī'], ['ル', 'ru'], ['一', 'hito'], ['つ', 'tsu'], ['と', 'to'], ['、', ''],
        ['ウー', 'ū'], ['ロ', 'ro'], ['ン', 'n'], ['茶', 'cha'], ['を', 'o'],
        ['一', 'hito'], ['つ', 'tsu'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀一杯生啤，同一杯烏龍茶。」（生ビール＝生啤酒；ウーロン茶＝烏龍茶）',
      cantonese_followup: '飲品上枱一齊舉杯講聲「乾杯（Kanpai）！」就最有氣氛！',
      choices: [
        { label: '🧊 飲品要求走冰（氷なし）', prompt: '居酒屋飲品走冰' },
        { label: '➕ 想再追加多一碟炸雞同枝豆', prompt: '居酒屋追加小食' }
      ]
    }
  },
  {
    keys: ['居酒屋問圖片餐牌'],
    scene: 6,
    data: {
      emotion: 'neutral',
      cantonese_chat: '如果手寫全日文餐牌睇唔明，可以問店員有冇附相片或者外語餐牌：',
      japanese_demo: '写真付きのメニューはありますか？',
      romaji: 'Shashin-tsuki no menyū wa arimasu ka?',
      kana_units: [
        ['写真付き', 'shashin-tsuki'], ['の', 'no'],
        ['メ', 'me'], ['ニュー', 'nyū'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有冇附有相片嘅餐牌呀？」（写真付き＝附有照片）',
      cantonese_followup: '睇住相片指住講「これをお願いします（唔該要呢款）」就零失誤！',
      choices: [
        { label: '➕ 想再追加多一碟炸雞同枝豆', prompt: '居酒屋追加小食' },
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
      ]
    }
  },
  {
    keys: ['居酒屋飲品走冰'],
    scene: 6,
    data: {
      emotion: 'neutral',
      cantonese_chat: '日本餐廳飲品預設裝滿大半杯冰塊，唔想飲咁凍可以講：',
      japanese_demo: '氷なしでお願いします。',
      romaji: 'Kōri nashi de onegai shimasu.',
      kana_units: [
        ['氷', 'kōri'], ['な', 'na'], ['し', 'shi'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該走冰（唔要冰塊）。」（氷＝冰；〜なし＝沒有／走〜）',
      cantonese_followup: '少冰就講「氷少なめで（kōri sukuname de）」！',
      choices: [
        { label: '➕ 想再追加多一碟炸雞同枝豆', prompt: '居酒屋追加小食' },
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
      ]
    }
  },
  {
    keys: ['居酒屋追加小食'],
    scene: 6,
    data: {
      emotion: 'happy',
      cantonese_chat: '食完串燒仲想加單叫多碟日式炸雞同枝豆，舉手叫店員加單：',
      japanese_demo: 'すみません、追加で唐揚げと枝豆をお願いします。',
      romaji: 'Sumimasen, tsuika de karaage to edamame o onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['追加', 'tsuika'], ['で', 'de'],
        ['唐揚げ', 'karaage'], ['と', 'to'],
        ['枝豆', 'edamame'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，我想追加一份日式炸雞同枝豆。」（追加＝加單／追加；枝豆＝毛豆）',
      cantonese_followup: '枝豆係日本居酒屋最經典嘅下酒小食，清爽又好食！',
      choices: [
        { label: '🚬 問座位係禁煙席定吸煙席', prompt: '居酒屋問禁煙席' },
        { label: '🧾 食飽埋單，練習結帳講法', prompt: '居酒屋埋單' }
      ]
    }
  },
  {
    keys: ['居酒屋問禁煙席'],
    scene: 6,
    data: {
      emotion: 'neutral',
      cantonese_chat: '部分傳統居酒屋仍然容許室內吸煙，入座前想確認禁煙座位可以問：',
      japanese_demo: '禁煙席はありますか？',
      romaji: 'Kin’enseki wa arimasu ka?',
      kana_units: [
        ['禁煙席', 'kin’enseki'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有冇禁煙座位呀？」（禁煙席＝非吸煙座位）',
      cantonese_followup: '帶住家人或小朋友去食飯，入座前先問呢句最安心！',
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，唔該埋單。」（お会計＝結帳／埋單）',
      cantonese_followup: '有時店員會遞個牌仔畀你行去收銀處埋單，有時就喺座位直接收款。',
      choices: [
        { label: '🏪 順路去便利店買甜品同水', prompt: '前往便利店購物結帳' },
        { label: '🏨 返酒店大堂前台休息啦', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },

  // ================= 場景 7：便利店 =================
  {
    keys: ['便利店購物', '前往便利店購物結帳', '便利店購物結帳', '便利店結帳'],
    scene: 7,
    data: {
      emotion: 'happy',
      cantonese_chat: '喺便利店收銀台前面準備結帳，店員通常會問要唔要膠袋同埋點付款，可以咁樣回應：',
      japanese_demo: 'レジ袋はいりません。Suicaで払います。',
      romaji: 'Rejibukuro wa irimasen. Suica de haraimasu.',
      kana_units: [
        ['レ', 're'], ['ジ', 'ji'], ['袋', 'bukuro'], ['は', 'wa'],
        ['い', 'i'], ['り', 'ri'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['。', ''],
        ['Suica', 'Suica'], ['で', 'de'],
        ['払', 'hara'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔使膠袋喇。我用 Suica（交通卡）畀錢。」（レジ袋＝膠袋；いりません＝不需要；払います＝支付）',
      cantonese_followup: '日本便利店收銀機旁邊通常有個讀卡器，講完「Suicaで」再自己喺螢幕揀交通系IC拍卡就得！',
      choices: [
        { label: '🍱 請店員幫個便當叮熱', prompt: '便利店叮熱便當' },
        { label: '🛍️ 淨係講「唔使膠袋，多謝」', prompt: '便利店唔要膠袋' }
      ]
    }
  },
  {
    keys: ['便利店叮熱便當', '叮熱'],
    scene: 7,
    data: {
      emotion: 'neutral',
      cantonese_chat: '日本便利店買便當時，想請店員幫你叮熱佢，可以直接同佢講呢句：',
      japanese_demo: 'お弁当を温めてもらえますか？',
      romaji: 'Obentō o atatamete moraemasu ka?',
      kana_units: [
        ['お', 'o'], ['弁当', 'bentō'], ['を', 'o'],
        ['温', 'atata'], ['め', 'me'], ['て', 'te'],
        ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「可唔可以幫我叮熱個便當呀？」（お弁当＝便當；温める＝加熱）',
      cantonese_followup: '店員叮熱完會用專用隔熱袋裝好遞畀你，好貼心！',
      choices: [
        { label: '🥢 問店員可唔可以畀兩對即棄筷子', prompt: '便利店索取筷子' },
        { label: '🍗 望住熱櫃點一份招牌炸雞塊', prompt: '便利店點熱櫃炸雞' }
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
      cantonese_meaning: '【對外丁寧語】「唔緊要，唔使喇，多謝。」（大丈夫です＝唔使客氣／沒問題）',
      cantonese_followup: '如果想買個大膠袋裝嘢，就講「大きい袋を一枚ください（唔該畀一個大袋我）」！',
      choices: [
        { label: '💳 講明用交通卡 IC 付款', prompt: '便利店IC卡付款' },
        { label: '🥢 問店員可唔可以畀兩對即棄筷子', prompt: '便利店索取筷子' }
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
      cantonese_meaning: '【對外丁寧語】「唔該用交通系 IC 卡付款。」（交通系ICカード＝交通電子卡）',
      cantonese_followup: '學識呢句，去到關西（ICOCA）定東京（Suica）都通用，唔怕講錯卡名！',
      choices: [
        { label: '💰 請店員幫張交通卡增值 2,000 日圓', prompt: '便利店交通卡增值' },
        { label: '🧾 問可唔可以畀張收據（レシート）', prompt: '便利店要收據' }
      ]
    }
  },
  {
    keys: ['便利店索取筷子'],
    scene: 7,
    data: {
      emotion: 'neutral',
      cantonese_chat: '買便當、飯糰或杯麵返酒店食，想拎兩對即棄筷子可以講：',
      japanese_demo: 'お箸を二膳ください。',
      romaji: 'Ohashi o nizen kudasai.',
      kana_units: [
        ['お', 'o'], ['箸', 'hashi'], ['を', 'o'],
        ['二膳', 'nizen'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀兩對筷子我。」（お箸＝筷子；二膳＝兩對／兩雙）',
      cantonese_followup: '如果要膠匙羹食甜品或咖哩飯，就講「スプーンを一つください（唔該畀一隻匙羹）」！',
      choices: [
        { label: '🍗 望住熱櫃點一份招牌炸雞塊', prompt: '便利店點熱櫃炸雞' },
        { label: '☕ 買杯熱咖啡，問咖啡機點樣操作', prompt: '便利店買熱咖啡' }
      ]
    }
  },
  {
    keys: ['便利店點熱櫃炸雞'],
    scene: 7,
    data: {
      emotion: 'excited',
      cantonese_chat: '行到收銀台旁邊見到香噴噴嘅熱櫃小食，想點一份招牌日式炸雞：',
      japanese_demo: 'レジ横の唐揚げを一つください。',
      romaji: 'Reji-yoko no karaage o hitotsu kudasai.',
      kana_units: [
        ['レ', 're'], ['ジ', 'ji'], ['横', 'yoko'], ['の', 'no'],
        ['唐揚げ', 'karaage'], ['を', 'o'],
        ['一', 'hito'], ['つ', 'tsu'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀一份收銀台旁邊嘅炸雞我。」（レジ横＝收銀台旁邊；唐揚げ＝日式炸雞）',
      cantonese_followup: 'Lawson 炸雞君（からあげクン）同 FamilyMart 炸雞（ファミチキ）都係宵夜必食！',
      choices: [
        { label: '💰 請店員幫張交通卡增值 2,000 日圓', prompt: '便利店交通卡增值' },
        { label: '☕ 買杯熱咖啡，問咖啡機點樣操作', prompt: '便利店買熱咖啡' }
      ]
    }
  },
  {
    keys: ['便利店交通卡增值'],
    scene: 7,
    data: {
      emotion: 'expectant',
      cantonese_chat: '拍卡發覺餘額唔夠，可以直接喺便利店收銀機用現金幫交通卡增值：',
      japanese_demo: 'Suicaに二千円チャージしてください。',
      romaji: 'Suica ni nisen-en chāji shite kudasai.',
      kana_units: [
        ['Suica', 'Suica'], ['に', 'ni'],
        ['二千円', 'nisen-en'],
        ['チャー', 'chā'], ['ジ', 'ji'],
        ['し', 'shi'], ['て', 'te'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該幫我張 Suica 增值二千日圓。」（チャージ＝增值／Charge）',
      cantonese_followup: '講完將張卡放上讀卡器，再交 2,000 日圓現金畀店員就搞掂！',
      choices: [
        { label: '☕ 買杯熱咖啡，問咖啡機點樣操作', prompt: '便利店買熱咖啡' },
        { label: '🧾 問可唔可以畀張收據（レシート）', prompt: '便利店要收據' }
      ]
    }
  },
  {
    keys: ['便利店買熱咖啡'],
    scene: 7,
    data: {
      emotion: 'happy',
      cantonese_chat: '日本便利店即磨咖啡又平又好飲，畀完錢拎個杯去咖啡機前，唔識撳掣可以問：',
      japanese_demo: 'ホットコーヒーのRサイズを一つ。ボタンはどれですか？',
      romaji: 'Hotto kōhī no āru saizu o hitotsu. Botan wa dore desu ka?',
      kana_units: [
        ['ホ', 'ho'], ['ッ', ''], ['ト', 'tto'], ['コー', 'kō'], ['ヒー', 'hī'], ['の', 'no'],
        ['R', 'āru'], ['サ', 'sa'], ['イ', 'i'], ['ズ', 'zu'], ['を', 'o'],
        ['一', 'hito'], ['つ', 'tsu'], ['。', ''],
        ['ボ', 'bo'], ['タ', 'ta'], ['ン', 'n'], ['は', 'wa'],
        ['ど', 'do'], ['れ', 're'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該要一杯細杯（R Size）熱咖啡。請問應該撳邊個掣呀？」（ボタン＝按鈕）',
      cantonese_followup: '日本便利店咖啡分 R（細杯）同 L（大杯），放好杯蓋好蓋再撳對應色掣就得！',
      choices: [
        { label: '🧾 問可唔可以畀張收據（レシート）', prompt: '便利店要收據' },
        { label: '🏨 買完宵夜返酒店大堂前台休息啦', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },
  {
    keys: ['便利店要收據'],
    scene: 7,
    data: {
      emotion: 'neutral',
      cantonese_chat: '想對清楚銀碼或者記帳，結帳後問店員攞返張收據：',
      japanese_demo: 'レシートをください。',
      romaji: 'Reshīto o kudasai.',
      kana_units: [
        ['レ', 're'], ['シー', 'shī'], ['ト', 'to'], ['を', 'o'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該畀張收據我。」（レシート＝收據／Receipt；領収書＝正式發票）',
      cantonese_followup: '搞掂晒便利店購物，返酒店休息啦！',
      choices: [
        { label: '🏨 買完宵夜返酒店大堂前台休息啦', prompt: '前往酒店前台辦理入住' },
        { label: '💊 順路去藥妝店行下', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },

  // ================= 場景 8：藥妝店 =================
  {
    keys: ['藥妝', '退稅', '免稅', '前往藥妝店購物退稅'],
    scene: 8,
    data: {
      emotion: 'expectant',
      cantonese_chat: '日本藥妝店貨架擺滿各式眼藥水同護膚品，想快啲搵到心水商品專櫃，可以直接問店員：',
      japanese_demo: 'すみません、目薬の売り場はどこですか？',
      romaji: 'Sumimasen, megusuri no uriba wa doko desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['目薬', 'megusuri'], ['の', 'no'],
        ['売り場', 'uriba'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問眼藥水嘅貨架（專櫃）喺邊度呀？」（目薬＝眼藥水；売り場＝售賣區）',
      cantonese_followup: '買夠免稅額度之後，再去指定收銀台辦理免稅退稅手續就最省錢！',
      choices: [
        { label: '🛂 買滿額度，去櫃台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' },
        { label: '📦 問呢款面膜仲有冇新貨／存貨', prompt: '藥妝店問存貨' }
      ]
    }
  },
  {
    keys: ['藥妝店辦理退稅手續'],
    scene: 8,
    data: {
      emotion: 'happy',
      cantonese_chat: '買滿 5,000 日圓（未稅）行去免稅專用收銀台，遞上護照正本同店員講：',
      japanese_demo: 'すみません、免税の手続きをお願いします。はい、パスポートです。',
      romaji: 'Sumimasen, menzei no tetsuzuki o onegai shimasu. Hai, pasupōto desu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['免税', 'menzei'], ['の', 'no'],
        ['手続き', 'tetsuzuki'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['は', 'ha'], ['い', 'i'], ['、', ''],
        ['パ', 'pa'], ['ス', 'su'], ['ポー', 'pō'], ['ト', 'to'],
        ['で', 'de'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「唔好意思，唔該幫我辦理免稅手續。好，呢本係護照。」（免税＝免稅；手続き＝手續；パスポート＝護照）',
      cantonese_followup: '記住免稅品會用透明密封袋封好，離開日本前唔好拆開！',
      choices: [
        { label: '🔒 問免稅密封袋喺回國前係咪唔拆得', prompt: '藥妝店問密封袋規則' },
        { label: '💳 問可唔可以用信用卡或 AlipayHK 付款', prompt: '藥妝店問付款方式' }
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問眼藥水嘅專櫃／貨架喺邊度呀？」（目薬＝眼藥水；売り場＝售賣區）',
      cantonese_followup: '將「目薬」換成「日焼け止め（防曬）」或者「マスク（口罩）」都一樣啱用！',
      choices: [
        { label: '🛂 買滿額度，去櫃台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' },
        { label: '📦 問呢款商品仲有冇存貨', prompt: '藥妝店問存貨' }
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問呢款仲有冇新嘅存貨呀？」（在庫＝存貨／庫存）',
      cantonese_followup: '學識「在庫（zaiko）」，以後幫家人朋友掃貨就唔怕買唔齊！',
      choices: [
        { label: '🧴 問邊款保濕護膚品／防曬最受歡迎', prompt: '藥妝店問護膚推介' },
        { label: '🛂 去收銀台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' }
      ]
    }
  },
  {
    keys: ['藥妝店問護膚推介'],
    scene: 8,
    data: {
      emotion: 'happy',
      cantonese_chat: '日本護膚品同面膜選擇超多，想請美容顧問推介保濕最受歡迎嘅款式：',
      japanese_demo: '保湿に一番人気のスキンケアはどれですか？',
      romaji: 'Hoshitsu ni ichiban ninki no sukinkea wa dore desu ka?',
      kana_units: [
        ['保湿', 'hoshitsu'], ['に', 'ni'],
        ['一番', 'ichiban'], ['人気', 'ninki'], ['の', 'no'],
        ['ス', 'su'], ['キ', 'ki'], ['ン', 'n'], ['ケ', 'ke'], ['ア', 'a'], ['は', 'wa'],
        ['ど', 'do'], ['れ', 're'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問保濕方面最受歡迎嘅護膚品係邊款呀？」（保湿＝保濕；スキンケア＝護膚品）',
      cantonese_followup: '問完仲可以拎試用裝（テスター／tesutā）試下質感！',
      choices: [
        { label: '🩹 搵膠布同鎮痛貼布放喺邊區', prompt: '藥妝店搵貼布' },
        { label: '💴 問免稅購物最低要買滿幾多錢', prompt: '藥妝店問免稅門檻' }
      ]
    }
  },
  {
    keys: ['藥妝店搵貼布'],
    scene: 8,
    data: {
      emotion: 'neutral',
      cantonese_chat: '行街行到腳痠或者擦損腳跟，想買鎮痛貼布同膠布：',
      japanese_demo: '湿布と絆創膏はどこにありますか？',
      romaji: 'Shippu to bansōkō wa doko ni arimasu ka?',
      kana_units: [
        ['湿布', 'shippu'], ['と', 'to'],
        ['絆創膏', 'bansōkō'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問鎮痛貼布同膠布喺邊度呀？」（湿布＝鎮痛貼布；絆創膏＝膠布）',
      cantonese_followup: '日本旅行每日行過萬步，買盒休足時間或鎮痛貼布夜晚貼超舒服！',
      choices: [
        { label: '💴 問免稅購物最低要買滿幾多錢', prompt: '藥妝店問免稅門檻' },
        { label: '🛂 買滿額度，去櫃台辦理免稅退稅手續', prompt: '藥妝店辦理退稅手續' }
      ]
    }
  },
  {
    keys: ['藥妝店問免稅門檻'],
    scene: 8,
    data: {
      emotion: 'expectant',
      cantonese_chat: '想確認差幾多錢先達到退稅門檻，可以問收銀員：',
      japanese_demo: '免税になるには、いくら以上買えばいいですか？',
      romaji: 'Menzei ni naru ni wa, ikura ijō kaeba ii desu ka?',
      kana_units: [
        ['免税', 'menzei'], ['に', 'ni'], ['な', 'na'], ['る', 'ru'], ['に', 'ni'], ['は', 'wa'], ['、', ''],
        ['い', 'i'], ['く', 'ku'], ['ら', 'ra'], ['以上', 'ijō'],
        ['買', 'ka'], ['え', 'e'], ['ば', 'ba'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問要買滿幾多錢以上先可以免稅呀？」（いくら以上＝多少錢以上）',
      cantonese_followup: '一般消耗品同一般物品合計滿 5,000 日圓（未稅）即可辦理退稅！',
      choices: [
        { label: '🔒 問免稅密封袋喺回國前係咪唔拆得', prompt: '藥妝店問密封袋規則' },
        { label: '💳 問可唔可以用信用卡或 AlipayHK 付款', prompt: '藥妝店問付款方式' }
      ]
    }
  },
  {
    keys: ['藥妝店問密封袋規則'],
    scene: 8,
    data: {
      emotion: 'neutral',
      cantonese_chat: '如果部分眼藥水想喺日本旅行期間即刻拆開用，要分開普通結帳（唔入免稅袋）：',
      japanese_demo: '日本を出国するまで、この袋は開けてはいけませんか？',
      romaji: 'Nihon o shukkoku suru made, kono fukuro wa akete wa ikemasen ka?',
      kana_units: [
        ['日本', 'Nihon'], ['を', 'o'],
        ['出国', 'shukkoku'], ['す', 'su'], ['る', 'ru'], ['ま', 'ma'], ['で', 'de'], ['、', ''],
        ['こ', 'ko'], ['の', 'no'], ['袋', 'fukuro'], ['は', 'wa'],
        ['開', 'a'], ['け', 'ke'], ['て', 'te'], ['は', 'wa'],
        ['い', 'i'], ['け', 'ke'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問喺離開日本出境之前，呢個袋係咪唔可以拆開呀？」（出国＝出境；〜てはいけません＝不可以〜）',
      cantonese_followup: '要即刻用嘅物品記得同店員講「これは今使います（呢件我而家要用）」分開計！',
      choices: [
        { label: '💳 問可唔可以用信用卡或 AlipayHK 付款', prompt: '藥妝店問付款方式' },
        { label: '🏰 出發去主題樂園（迪士尼）世界市集', prompt: '前往主題樂園遊玩' }
      ]
    }
  },
  {
    keys: ['藥妝店問付款方式'],
    scene: 8,
    data: {
      emotion: 'happy',
      cantonese_chat: '日本大型藥妝店支援信用卡、Apple Pay 同 AlipayHK，付款前可以確認：',
      japanese_demo: 'クレジットカードやアリペイは使えますか？',
      romaji: 'Kurejitto kādo ya Aripei wa tsukaemasu ka?',
      kana_units: [
        ['ク', 'ku'], ['レ', 're'], ['ジ', 'ji'], ['ッ', ''], ['ト', 'to'],
        ['カー', 'kā'], ['ド', 'do'], ['や', 'ya'],
        ['ア', 'a'], ['リ', 'ri'], ['ペ', 'pe'], ['イ', 'i'], ['は', 'wa'],
        ['使', 'tsuka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問信用卡或者支付寶（Alipay）可唔可以用呀？」（使えますか＝可以使用嗎）',
      cantonese_followup: '買完藥妝戰利品，聽日一齊去主題樂園（迪士尼）玩成日！',
      choices: [
        { label: '🏰 出發去主題樂園（迪士尼）世界市集', prompt: '前往主題樂園遊玩' },
        { label: '🏨 拎住戰利品返酒店大堂前台放低先', prompt: '前往酒店前台辦理入住' }
      ]
    }
  },

  // ================= 場景 9：主題樂園（迪士尼） =================
  {
    keys: ['主題樂園', '迪士尼', '世界市集', '樂園', '前往主題樂園遊玩'],
    scene: 9,
    data: {
      emotion: 'excited',
      cantonese_chat: '置身東京迪士尼樂園嘅世界市集，望住前面座城堡好有氣氛，想問職員熱門設施要排幾耐可以咁問：',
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問而家呢個遊樂設施嘅排隊時間係幾多分鐘呀？」（アトラクション＝遊樂設施；待ち時間＝排隊時間）',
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
      cantonese_meaning: '【對外丁寧語】「請問門票喺邊度買呀？幾點開始可以入場呀？」（チケット＝門票；入れますか＝可以進入嗎）',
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
      cantonese_meaning: '【對外丁寧語】「請問今日嘅巡遊表演幾點開始呀？」（パレード＝巡遊；始まります＝開始）',
      cantonese_followup: '睇巡遊通常開演前 30 分鐘就要喺路線兩旁鋪好野餐墊霸位！',
      choices: [
        { label: '📸 請工作人員幫手影合照', prompt: '樂園請人影相' },
        { label: '🍿 問人氣爆谷桶小食亭喺邊個方向', prompt: '樂園問爆谷桶位置' }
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，可唔可以幫我哋影張相呀？」（写真を撮る＝影相）',
      cantonese_followup: '日本樂園工作人員影相超有儀式感，仲會幫你直度同橫度各影一張！',
      choices: [
        { label: '🍿 問人氣爆谷桶小食亭喺邊個方向', prompt: '樂園問爆谷桶位置' },
        { label: '👶 問呢個遊樂設施有冇身高限制', prompt: '樂園問身高限制' }
      ]
    }
  },
  {
    keys: ['樂園問爆谷桶位置'],
    scene: 9,
    data: {
      emotion: 'excited',
      cantonese_chat: '迪士尼每區爆谷桶款式同口味都唔同，想搵限量爆谷小食車可以問：',
      japanese_demo: 'ポップコーンバケットはどこで売っていますか？',
      romaji: 'Poppukōn baketto wa doko de utte imasu ka?',
      kana_units: [
        ['ポ', 'po'], ['ッ', ''], ['プ', 'pu'], ['コー', 'kō'], ['ン', 'n'],
        ['バ', 'ba'], ['ケ', 'ke'], ['ッ', ''], ['ト', 'to'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'],
        ['売', 'u'], ['って', 'tte'], ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問爆谷桶喺邊度有得賣呀？」（ポップコーン＝爆谷；売っていますか＝有售賣嗎）',
      cantonese_followup: '焦糖味（キャラメル）同醬油牛油味（しょうゆバター）都係超人氣口味！',
      choices: [
        { label: '👶 問呢個遊樂設施有冇身高限制', prompt: '樂園問身高限制' },
        { label: '🎆 問今晚煙花表演會唔會照常舉行', prompt: '樂園問煙花表演' }
      ]
    }
  },
  {
    keys: ['樂園問身高限制'],
    scene: 9,
    data: {
      emotion: 'neutral',
      cantonese_chat: '同小朋友一齊排機動遊戲前，先向入口職員確認有冇身高要求：',
      japanese_demo: 'この乗り物は身長制限がありますか？',
      romaji: 'Kono norimono wa shinchō seigen ga arimasu ka?',
      kana_units: [
        ['こ', 'ko'], ['の', 'no'],
        ['乗', 'no'], ['り', 'ri'], ['物', 'mono'], ['は', 'wa'],
        ['身長制限', 'shinchō seigen'], ['が', 'ga'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問呢個機動遊戲有冇身高限制呀？」（乗り物＝機動遊戲／交通工具；身長制限＝身高限制）',
      cantonese_followup: '達標之後職員仲會幫小朋友戴上一條紀念手環，之後玩其他設施唔使再量高！',
      choices: [
        { label: '🎆 問今晚煙花表演會唔會照常舉行', prompt: '樂園問煙花表演' },
        { label: '🚻 問最近嘅洗手間同育嬰室喺邊', prompt: '樂園問洗手間位置' }
      ]
    }
  },
  {
    keys: ['樂園問煙花表演'],
    scene: 9,
    data: {
      emotion: 'expectant',
      cantonese_chat: '晚上煙花會受高空風速影響，臨近傍晚可以問工作人員今晚有冇煙花：',
      japanese_demo: '今日の夜、花火は上がりますか？',
      romaji: 'Kyō no yoru, hanabi wa agarimasu ka?',
      kana_units: [
        ['今日', 'kyō'], ['の', 'no'], ['夜', 'yoru'], ['、', ''],
        ['花火', 'hanabi'], ['は', 'wa'],
        ['上', 'a'], ['が', 'ga'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問今日夜晚會唔會放煙花呀？」（花火＝煙花；上がります＝升空／施放）',
      cantonese_followup: '喺城堡前廣場望住煙花配音樂，係樂園一日最難忘嘅壓軸時刻！',
      choices: [
        { label: '🚻 問最近嘅洗手間同育嬰室喺邊', prompt: '樂園問洗手間位置' },
        { label: '🚪 問中途離場再入園要唔要蓋手印', prompt: '樂園問再入園規則' }
      ]
    }
  },
  {
    keys: ['樂園問洗手間位置'],
    scene: 9,
    data: {
      emotion: 'neutral',
      cantonese_chat: '排長隊玩設施之前，先搵最近嘅洗手間位置最實際：',
      japanese_demo: 'すみません、一番近いトイレはどこですか？',
      romaji: 'Sumimasen, ichiban chikai toire wa doko desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['一番', 'ichiban'], ['近', 'chika'], ['い', 'i'],
        ['ト', 'to'], ['イ', 'i'], ['レ', 're'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問最近嘅洗手間喺邊度呀？」（トイレ＝洗手間；お手洗い＝更文雅嘅講法）',
      cantonese_followup: '日本洗手間亦常稱為「お手洗い（otearai）」，商場同餐廳用呢個詞更得體！',
      choices: [
        { label: '🚪 問中途離場再入園要唔要蓋手印', prompt: '樂園問再入園規則' },
        { label: '🍡 接著去手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  },
  {
    keys: ['樂園問再入園規則'],
    scene: 9,
    data: {
      emotion: 'happy',
      cantonese_chat: '如果想中途出園去商場或酒店放低戰利品，夜晚再入返樂園睇巡遊：',
      japanese_demo: '再入園したいのですが、ハンドスタンプは必要ですか？',
      romaji: 'Sainyūen shitai no desu ga, hando sutanpu wa hitsuyō desu ka?',
      kana_units: [
        ['再入園', 'sainyūen'], ['し', 'shi'], ['た', 'ta'], ['い', 'i'], ['の', 'no'], ['で', 'de'], ['す', 'su'], ['が', 'ga'], ['、', ''],
        ['ハ', 'ha'], ['ン', 'n'], ['ド', 'do'], ['ス', 'su'], ['タ', 'ta'], ['ン', 'n'], ['プ', 'pu'], ['は', 'wa'],
        ['必要', 'hitsuyō'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「我想中途離場再入園，請問需唔需要蓋透明手印呀？」（再入園＝再次入園；必要＝需要）',
      cantonese_followup: '喺出口處向職員講呢句，蓋好手印並保留當日門票就可以自由進出！',
      choices: [
        { label: '🍡 接著去手作工坊體驗', prompt: '前往手作工坊體驗' },
        { label: '💊 離開前順路去藥妝店買嘢退稅', prompt: '前往藥妝店購物退稅' }
      ]
    }
  },

  // ================= 場景 10：手作工坊 =================
  {
    keys: ['手作', '工坊', '和菓子', '體驗', '前往手作工坊體驗'],
    scene: 10,
    data: {
      emotion: 'expectant',
      cantonese_chat: '坐喺手作工坊嘅木桌前，檯面擺齊工具同材料，想請教導師下一步點樣整可以禮貌咁問：',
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，可唔可以再教多我一次下一步嘅做法呀？」（手順＝步驟；教えていただけますか＝可以教我嗎）',
      cantonese_followup: '用「教えていただけますか」向導師請教非常敬重有禮，導師一定會好開心細心教你！',
      choices: [
        { label: '🙋 請教導師好似咁樣塑形啱唔啱', prompt: '手作問下一步' },
        { label: '🎨 問可唔可以自由揀自己鍾意嘅顏色', prompt: '手作問揀顏色' }
      ]
    }
  },
  {
    keys: ['手作問下一步', '下一步', '做法'],
    scene: 10,
    data: {
      emotion: 'neutral',
      cantonese_chat: '用工具壓塑形花紋嗰陣唔確定力度，可以舉手問導師：',
      japanese_demo: 'こんな感じで合っていますか？',
      romaji: 'Konna kanji de atte imasu ka?',
      kana_units: [
        ['こ', 'ko'], ['んな', 'nna'],
        ['感じ', 'kanji'], ['で', 'de'],
        ['合', 'a'], ['って', 'tte'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問好似咁樣整啱唔啱呀？」（こんな感じ＝這種感覺／這樣子；合っていますか＝對嗎）',
      cantonese_followup: '呢句「合っていますか？」無論學整手作、填表格定確認地址都超級萬用！',
      choices: [
        { label: '✋ 問搓揉材料嗰陣力道係咪要輕手啲', prompt: '手作問塑形力度' },
        { label: '✨ 整好喇！讚嘆成品好精緻好靚', prompt: '手作讚嘆成品' }
      ]
    }
  },
  {
    keys: ['手作讚嘆成品', '成品', '好靚'],
    scene: 10,
    data: {
      emotion: 'happy',
      cantonese_chat: '哇，睇下我哋親手整出嚟嘅成品，色彩同花紋好似藝術品咁靚！可以開開心心講：',
      japanese_demo: 'わあ、すごく綺麗にできた！楽しいね！',
      romaji: 'Wā, sugoku kirei ni dekita! Tanoshii ne!',
      kana_units: [
        ['わ', 'wa'], ['あ', 'a'], ['、', ''],
        ['す', 'su'], ['ご', 'go'], ['く', 'ku'],
        ['綺麗', 'kirei'], ['に', 'ni'],
        ['で', 'de'], ['き', 'ki'], ['た', 'ta'], ['！', ''],
        ['楽', 'tano'], ['し', 'shi'], ['い', 'i'], ['ね', 'ne'], ['！', '']
      ],
      cantonese_meaning: '【同行口語】「哇，整得好靚呀！好好玩呢！」（綺麗にできた＝做得好漂亮；楽しい＝開心／好玩）',
      cantonese_followup: '臨走前記得問可唔可以打包禮盒或者配抹茶即場品嚐！',
      choices: [
        { label: '🎁 問可唔可以幫份成品打包做手信盒', prompt: '手作問打包禮盒' },
        { label: '🍽️ 問整好嘅和菓子可唔可以配抹茶即場食', prompt: '手作問即場品嚐' }
      ]
    }
  },
  {
    keys: ['手作感謝與拍照', '感謝'],
    scene: 10,
    data: {
      emotion: 'happy',
      cantonese_chat: '體驗結束臨走前，向導師鞠躬講聲多謝並問可唔可以影相記錄：',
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
      cantonese_meaning: '【同行口語】「多謝你咁細心教我哋。請問可唔可以影張相呀？」（丁寧に＝細心／禮貌地；〜てもいいですか＝可以〜嗎）',
      cantonese_followup: '整完手作充滿成就感，夜晚一齊去居酒屋食串燒慶祝啦！',
      choices: [
        { label: '🏮 夜晚去居酒屋食串燒慶祝', prompt: '前往居酒屋點菜' },
        { label: '🏰 再去主題樂園（迪士尼）世界市集行下', prompt: '前往主題樂園遊玩' }
      ]
    }
  },
  {
    keys: ['手作問揀顏色'],
    scene: 10,
    data: {
      emotion: 'expectant',
      cantonese_chat: '檯面擺咗粉紅、抹茶綠同淺黃色麵團，想問導師可唔可以自己配搭顏色：',
      japanese_demo: '好きな色を自由に選んでもいいですか？',
      romaji: 'Suki na iro o jiyū ni erande mo ii desu ka?',
      kana_units: [
        ['好', 'su'], ['き', 'ki'], ['な', 'na'],
        ['色', 'iro'], ['を', 'o'],
        ['自由', 'jiyū'], ['に', 'ni'],
        ['選', 'era'], ['ん', 'n'], ['で', 'de'], ['も', 'mo'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問可唔可以自由揀自己鍾意嘅顏色呀？」（好きな色＝喜歡的顏色；自由に＝自由地）',
      cantonese_followup: '櫻花粉配抹茶綠整出嚟嘅季節和菓子最靚最上鏡！',
      choices: [
        { label: '✋ 問搓揉材料嗰陣力道係咪要輕手啲', prompt: '手作問塑形力度' },
        { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' }
      ]
    }
  },
  {
    keys: ['手作問塑形力度'],
    scene: 10,
    data: {
      emotion: 'neutral',
      cantonese_chat: '包餡料或者壓花瓣邊緣嗰陣驚太用力壓扁，可以請教導師：',
      japanese_demo: 'ここは優しく押さえたほうがいいですか？',
      romaji: 'Koko wa yasashiku osaeta hō ga ii desu ka?',
      kana_units: [
        ['こ', 'ko'], ['こ', 'ko'], ['は', 'wa'],
        ['優', 'yasa'], ['し', 'shi'], ['く', 'ku'],
        ['押', 'o'], ['さ', 'sa'], ['え', 'e'], ['た', 'ta'],
        ['ほ', 'hō'], ['う', 'u'], ['が', 'ga'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問呢個位係咪輕輕力（溫柔地）按壓會好啲呀？」（優しく＝輕柔地；〜たほうがいい＝做〜比較好）',
      cantonese_followup: '用指腹輕輕轉動塑形，花紋就會好立體！',
      choices: [
        { label: '⏱️ 問整好之後要等幾耐先定型／完成', prompt: '手作問定型時間' },
        { label: '✨ 讚嘆自己同 Misaki 整嘅和菓子好靚', prompt: '手作讚嘆成品' }
      ]
    }
  },
  {
    keys: ['手作問定型時間'],
    scene: 10,
    data: {
      emotion: 'neutral',
      cantonese_chat: '整陶藝、玻璃或者香薰蠟燭等手作時，想問大概幾耐先風乾定型：',
      japanese_demo: '完成するまで、どのくらい時間がかかりますか？',
      romaji: 'Kansei suru made, dono kurai jikan ga kakarimasu ka?',
      kana_units: [
        ['完成', 'kansei'], ['す', 'su'], ['る', 'ru'], ['ま', 'ma'], ['で', 'de'], ['、', ''],
        ['ど', 'do'], ['の', 'no'], ['く', 'ku'], ['ら', 'ra'], ['い', 'i'],
        ['時間', 'jikan'], ['が', 'ga'],
        ['か', 'ka'], ['か', 'ka'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問到完全整好為止，大概要幾多時間呀？」（完成する＝完成；どのくらい＝大約多少）',
      cantonese_followup: '和菓子整好即刻就食得，如果係蠟燭或銀飾大約等 20 至 30 分鐘冷卻！',
      choices: [
        { label: '🎁 問可唔可以幫份成品打包做手信盒', prompt: '手作問打包禮盒' },
        { label: '🍽️ 問整好嘅和菓子可唔可以配抹茶即場食', prompt: '手作問即場品嚐' }
      ]
    }
  },
  {
    keys: ['手作問打包禮盒'],
    scene: 10,
    data: {
      emotion: 'happy',
      cantonese_chat: '整得咁精緻唔捨得即刻食晒，想問工坊有冇透明小禮盒裝返酒店：',
      japanese_demo: '持ち帰り用の箱に入れていただけますか？',
      romaji: 'Mochikaeri-yō no hako ni irete itadakemasu ka?',
      kana_units: [
        ['持', 'mo'], ['ち', 'chi'], ['帰', 'kae'], ['り', 'ri'], ['用', 'yō'], ['の', 'no'],
        ['箱', 'hako'], ['に', 'ni'],
        ['入', 'i'], ['れ', 're'], ['て', 'te'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問可唔可以幫我放入外帶用嘅盒子入面呀？」（持ち帰り用＝外帶用；箱＝盒子）',
      cantonese_followup: '帶返酒店慢慢影相打卡再品嚐，超有儀式感！',
      choices: [
        { label: '🍽️ 問整好嘅和菓子可唔可以配抹茶即場食', prompt: '手作問即場品嚐' },
        { label: '🍵 多謝導師耐心指導並問可唔可以影相', prompt: '手作感謝與拍照' }
      ]
    }
  },
  {
    keys: ['手作問即場品嚐'],
    scene: 10,
    data: {
      emotion: 'excited',
      cantonese_chat: '和菓子工坊通常設有茶席區，想問可唔可以配一杯手打抹茶即場享用：',
      japanese_demo: '抹茶と一緒にここで食べてもいいですか？',
      romaji: 'Matcha to issho ni koko de tabete mo ii desu ka?',
      kana_units: [
        ['抹茶', 'matcha'], ['と', 'to'], ['一緒', 'issho'], ['に', 'ni'],
        ['こ', 'ko'], ['こ', 'ko'], ['で', 'de'],
        ['食', 'ta'], ['べ', 'be'], ['て', 'te'], ['も', 'mo'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問可唔可以配埋抹茶喺呢度即場食呀？」（抹茶＝抹茶；一緒に＝一齊）',
      cantonese_followup: '微苦回甘嘅抹茶配清甜和菓子，係最正宗嘅日式茶道體驗！',
      choices: [
        { label: '🍵 多謝導師耐心指導並問可唔可以影相', prompt: '手作感謝與拍照' },
        { label: '🏮 夜晚去居酒屋食串燒慶祝', prompt: '前往居酒屋點菜' }
      ]
    }
  },

  // ================= 場景 11：街頭警崗(交番) =================
  {
    keys: ['突發狀況', '求助', '遺失物', '交番', '警崗', '前往突發狀況求助'],
    scene: 11,
    data: {
      emotion: 'surprised',
      cantonese_chat: '喺街頭警崗(交番)前面，萬一喺電車或者商場漏低咗隨身物品，可以向警察講：',
      japanese_demo: 'すみません、電車の中に忘れ物をしました。',
      romaji: 'Sumimasen, densha no naka ni wasuremono o shimashita.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['電車', 'densha'], ['の', 'no'], ['中', 'naka'], ['に', 'ni'],
        ['忘れ物', 'wasuremono'], ['を', 'o'],
        ['し', 'shi'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，我喺電車入面漏低咗嘢（遺失物）。」（電車の中＝電車裡面；忘れ物＝遺失物）',
      cantonese_followup: '日本車站同警崗嘅失物認領系統好完善，接著要清楚講出件物品嘅顏色同特徵！',
      choices: [
        { label: '👛 描述唔見咗黑色銀包，入面有護照同卡', prompt: '求助遺失銀包' },
        { label: '📲 唔見咗一部白色外殼嘅智能手機', prompt: '求助遺失手機' }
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
      cantonese_meaning: '【對外丁寧語】「係黑色皮製嘅銀包。入面仲裝住護照。」（黒い＝黑色的；革＝皮革；入っています＝裝在裡面）',
      cantonese_followup: '好彩好快就搵返！唔見嘢真係嚇一跳，好在學識點用日文溝通。',
      choices: [
        { label: '📝 填寫遺失物申報表，留低聯絡電話', prompt: '求助填寫報失表' },
        { label: '💊 順便學埋唔舒服點樣搵藥房買藥', prompt: '求助尋找藥房' }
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
      cantonese_meaning: '【對外丁寧語】「我身體唔舒服。請問附近有冇藥房呀？」（具合が悪い＝身體不適；薬局＝藥房）',
      cantonese_followup: '去到藥房仲可以同藥劑師講「風邪薬をください（唔該畀盒感冒藥我）」！',
      choices: [
        { label: '🏥 身體好唔舒服，問最近嘅醫院或診所喺邊', prompt: '求助尋找醫院' },
        { label: '📱 手機無電，問職員可唔可以借充電器', prompt: '求助手機充電' }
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
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問有冇可以幫手機充電嘅地方呀？」（スマホ＝智能手機；充電できる＝可以充電）',
      cantonese_followup: '日本好多便利店同車站都有 ChargeSPOT 共享充電器租借機，問呢句即刻搵到！',
      choices: [
        { label: '👛 練習唔見銀包去街頭警崗(交番)報失講法', prompt: '求助遺失銀包' },
        { label: '🛫 準備出發去機場離境大堂', prompt: '前往機場離境與免稅店' }
      ]
    }
  },
  {
    keys: ['求助遺失手機'],
    scene: 11,
    data: {
      emotion: 'sad',
      cantonese_chat: '唔見咗電話最心急，去交番警崗清楚講出手機顏色同外殼特徵：',
      japanese_demo: '白いケースのスマートフォンをなくしました。',
      romaji: 'Shiroi kēsu no sumātofon o nakushimashita.',
      kana_units: [
        ['白', 'shiro'], ['い', 'i'],
        ['ケー', 'kē'], ['ス', 'su'], ['の', 'no'],
        ['ス', 'su'], ['マー', 'mā'], ['ト', 'to'], ['フォ', 'fo'], ['ン', 'n'], ['を', 'o'],
        ['な', 'na'], ['く', 'ku'], ['し', 'shi'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', '']
      ],
      cantonese_meaning: '【同行口語】「我唔見咗一部白色外殼嘅智能手機。」（白い＝白色的；なくしました＝弄丟了）',
      cantonese_followup: '警察會幫你致電你嘅號碼或者查詢車站失物中心！',
      choices: [
        { label: '📝 填寫遺失物申報表，留低聯絡電話', prompt: '求助填寫報失表' },
        { label: '👶 同屋企人／小朋友失散咗，請警察幫手搵', prompt: '求助家人走散' }
      ]
    }
  },
  {
    keys: ['求助家人走散'],
    scene: 11,
    data: {
      emotion: 'surprised',
      cantonese_chat: '喺人多嘅車站或商場同家人或小朋友失散，即刻向警崗警察求助：',
      japanese_demo: 'すみません、家族とはぐれてしまいました。探していただけますか？',
      romaji: 'Sumimasen, kazoku to hagurete shimaimashita. Sagashite itadakemasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['家族', 'kazoku'], ['と', 'to'],
        ['は', 'ha'], ['ぐ', 'gu'], ['れ', 're'], ['て', 'te'],
        ['し', 'shi'], ['ま', 'ma'], ['い', 'i'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta'], ['。', ''],
        ['探', 'saga'], ['し', 'shi'], ['て', 'te'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【同行口語】「唔好意思，我同屋企人失散咗。可唔可以幫我搵呀？」（家族＝家人；はぐれる＝走散）',
      cantonese_followup: '開手機相簿畀警察睇家人今日著咩衫，搵得最快！',
      choices: [
        { label: '📝 填寫遺失物申報表，留低聯絡電話', prompt: '求助填寫報失表' },
        { label: '🏥 身體好唔舒服，問最近嘅醫院或診所喺邊', prompt: '求助尋找醫院' }
      ]
    }
  },
  {
    keys: ['求助填寫報失表'],
    scene: 11,
    data: {
      emotion: 'neutral',
      cantonese_chat: '警崗警察會遞一張「遺失届（報失單）」畀你填寫酒店地址同聯絡方式：',
      japanese_demo: '連絡先はホテルの電話番号でもいいですか？',
      romaji: 'Renrakusaki wa hoteru no denwa bangō de mo ii desu ka?',
      kana_units: [
        ['連絡先', 'renrakusaki'], ['は', 'wa'],
        ['ホ', 'ho'], ['テ', 'te'], ['ル', 'ru'], ['の', 'no'],
        ['電話番号', 'denwa bangō'], ['で', 'de'], ['も', 'mo'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問聯絡方式填酒店嘅電話號碼可唔可以呀？」（連絡先＝聯絡方式；電話番号＝電話號碼）',
      cantonese_followup: '如果用數據卡無日本電話號碼，填酒店電話同房號警察一樣聯絡到你！',
      choices: [
        { label: '🏥 身體好唔舒服，問最近嘅醫院或診所喺邊', prompt: '求助尋找醫院' },
        { label: '🛫 平安無事，出發去機場離境大堂', prompt: '前往機場離境與免稅店' }
      ]
    }
  },
  {
    keys: ['求助尋找醫院'],
    scene: 11,
    data: {
      emotion: 'sad',
      cantonese_chat: '如果發高燒或者唔舒服需要睇醫生，去警崗問清楚最近診所或醫院：',
      japanese_demo: '熱があります。一番近い病院はどこですか？',
      romaji: 'Netsu ga arimasu. Ichiban chikai byōin wa doko desu ka?',
      kana_units: [
        ['熱', 'netsu'], ['が', 'ga'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['一番', 'ichiban'], ['近', 'chika'], ['い', 'i'],
        ['病院', 'byōin'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「我發燒。請問最近嘅醫院喺邊度呀？」（熱がある＝發燒；病院＝醫院）',
      cantonese_followup: '平時買定旅遊保險同記低支援熱線，萬一需要睇醫生就更加安心！',
      choices: [
        { label: '💊 唔舒服想買感冒藥，問附近藥房喺邊', prompt: '求助尋找藥房' },
        { label: '🛫 平安無事，出發去機場離境大堂', prompt: '前往機場離境與免稅店' }
      ]
    }
  },

  // ================= 場景 12：機場離境大堂 =================
  {
    keys: ['離境', '免稅店', '手信', '搭乗口', '登機閘口', '前往機場離境與免稅店'],
    scene: 12,
    data: {
      emotion: 'expectant',
      cantonese_chat: '喺機場離境大堂呢度，無論係辦理登機寄艙定係查詢登機閘口係幾號，都可以預先練熟點同職員溝通：',
      japanese_demo: 'すみません、搭乗口は何番ですか？',
      romaji: 'Sumimasen, tōjōguchi wa nanban desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['搭乗口', 'tōjōguchi'], ['は', 'wa'],
        ['何番', 'nanban'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問登機閘口係幾號呀？」（搭乗口＝登機閘口；何番＝幾號）',
      cantonese_followup: '喺機場離境大堂，你可以練習寄艙貼易碎標籤、揀靠窗位、問行李重量同登機時間！',
      choices: [
        { label: '🧳 辦理寄艙行李並請職員貼易碎標籤', prompt: '機場離境寄艙' },
        { label: '🪟 辦理登機手續時要求靠窗（窓側）座位', prompt: '機場離境揀靠窗位' }
      ]
    }
  },
  {
    keys: ['機場離境寄艙', '寄艙', '易碎', '托運'],
    scene: 12,
    data: {
      emotion: 'happy',
      cantonese_chat: '喺航空公司櫃台辦理寄艙行李時，想請職員幫手貼易碎物品貼紙，可以咁樣講：',
      japanese_demo: '割れ物が入っているので、シールを貼ってください。',
      romaji: 'Waremono ga haitte iru node, shīru o hatte kudasai.',
      kana_units: [
        ['割', 'wa'], ['れ', 're'], ['物', 'mono'], ['が', 'ga'],
        ['入', 'hai'], ['って', 'tte'], ['い', 'i'], ['る', 'ru'], ['の', 'no'], ['で', 'de'], ['、', ''],
        ['シー', 'shī'], ['ル', 'ru'], ['を', 'o'],
        ['貼', 'ha'], ['って', 'tte'],
        ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「因為入面裝住易碎物品，唔該幫我貼張貼紙。」（割れ物＝易碎品；貼ってください＝請貼上）',
      cantonese_followup: '貼好易碎標籤之後，仲可以確認下行李有冇超重同揀埋靠窗位！',
      choices: [
        { label: '🪟 辦理登機手續時要求靠窗（窓側）座位', prompt: '機場離境揀靠窗位' },
        { label: '⚖️ 問寄艙行李有冇超重（重量制限）', prompt: '機場離境問行李重量' }
      ]
    }
  },
  {
    keys: ['機場離境揀靠窗位'],
    scene: 12,
    data: {
      emotion: 'expectant',
      cantonese_chat: '想喺飛機上望住富士山同雲海，Check-in 時可以向地勤人員提出：',
      japanese_demo: 'できれば、窓側の席をお願いできますか？',
      romaji: 'Dekireba, madogawa no seki o onegai dekimasu ka?',
      kana_units: [
        ['で', 'de'], ['き', 'ki'], ['れ', 're'], ['ば', 'ba'], ['、', ''],
        ['窓側', 'madogawa'], ['の', 'no'],
        ['席', 'seki'], ['を', 'o'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'],
        ['で', 'de'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「如果可以嘅話，請問可唔可以幫我安排靠窗嘅座位呀？」（できれば＝如果可以的話；窓側＝靠窗）',
      cantonese_followup: '走廊位就係「通路側（tsūrogawa）」，「できれば」加喺句首非常客氣得體！',
      choices: [
        { label: '⚖️ 問寄艙行李有冇超重（重量制限）', prompt: '機場離境問行李重量' },
        { label: '🕒 問幾點開始登機（搭乗開始時刻）', prompt: '機場離境問登機時間' }
      ]
    }
  },
  {
    keys: ['機場離境問行李重量'],
    scene: 12,
    data: {
      emotion: 'neutral',
      cantonese_chat: '買咗好多手信同藥妝，將行李箱放上磅秤時想確認有冇超重：',
      japanese_demo: '荷物の重さは大丈夫ですか？オーバーしていませんか？',
      romaji: 'Nimotsu no omosa wa daijōbu desu ka? Ōbā shite imasen ka?',
      kana_units: [
        ['荷物', 'nimotsu'], ['の', 'no'],
        ['重', 'omo'], ['さ', 'sa'], ['は', 'wa'],
        ['大丈夫', 'daijōbu'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', ''],
        ['オー', 'ō'], ['バー', 'bā'], ['し', 'shi'], ['て', 'te'],
        ['い', 'i'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問行李嘅重量冇問題嗎？有冇超重呀？」（重さ＝重量；オーバーする＝超過／超重）',
      cantonese_followup: '萬一超重少少，即刻拎一兩件非液體手信放入手提背囊就搞掂！',
      choices: [
        { label: '🔋 確認行動電源（尿袋）必須隨身手提上機', prompt: '機場離境問行動電源' },
        { label: '🕒 問幾點開始登機（搭乗開始時刻）', prompt: '機場離境問登機時間' }
      ]
    }
  },
  {
    keys: ['機場離境問登機時間'],
    scene: 12,
    data: {
      emotion: 'expectant',
      cantonese_chat: '拎到登機證（搭乗券）之後，確認清楚幾點要到達登機閘口準備登機：',
      japanese_demo: '搭乗開始は何時からですか？',
      romaji: 'Tōjō kaishi wa nanji kara desu ka?',
      kana_units: [
        ['搭乗', 'tōjō'], ['開始', 'kaishi'], ['は', 'wa'],
        ['何時', 'nanji'], ['か', 'ka'], ['ら', 'ra'],
        ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問幾點開始登機呀？」（搭乗開始＝開始登機）',
      cantonese_followup: '日本機場登機閘口通常起飛前 30 至 40 分鐘開始登機，記得預留安檢排隊時間！',
      choices: [
        { label: '🛂 問安檢同出境審查通道喺邊個方向', prompt: '機場離境問安檢通道' },
        { label: '🛃 問海關退稅單據檢查櫃台喺邊度', prompt: '機場離境問海關退稅' }
      ]
    }
  },
  {
    keys: ['機場離境問安檢通道'],
    scene: 12,
    data: {
      emotion: 'neutral',
      cantonese_chat: '辦完登機手續準備過保安檢查同出境審查，想問職員入口喺邊：',
      japanese_demo: '保安検査場と出国審査はどこですか？',
      romaji: 'Hoan kensajō to shukkoku shinsa wa doko desu ka?',
      kana_units: [
        ['保安検査場', 'hoan kensajō'], ['と', 'to'],
        ['出国審査', 'shukkoku shinsa'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問保安檢查場同出境審查喺邊度呀？」（保安検査場＝安檢處；出国審査＝出境審查）',
      cantonese_followup: '過安檢前記得飲晒或者倒晒水樽入面嘅水！',
      choices: [
        { label: '🔋 確認行動電源（尿袋）必須隨身手提上機', prompt: '機場離境問行動電源' },
        { label: '🛃 問海關退稅單據檢查櫃台喺邊度', prompt: '機場離境問海關退稅' }
      ]
    }
  },
  {
    keys: ['機場離境問行動電源'],
    scene: 12,
    data: {
      emotion: 'neutral',
      cantonese_chat: '航空公司櫃台都會確認寄艙行李入面有冇鋰電池同行動電源，你可以主動講：',
      japanese_demo: 'モバイルバッテリーは手荷物に入れています。',
      romaji: 'Mobairu batterī wa tenimotsu ni irete imasu.',
      kana_units: [
        ['モ', 'mo'], ['バ', 'ba'], ['イ', 'i'], ['ル', 'ru'],
        ['バ', 'ba'], ['ッ', ''], ['テ', 'te'], ['リー', 'rī'], ['は', 'wa'],
        ['手荷物', 'tenimotsu'], ['に', 'ni'],
        ['入', 'i'], ['れ', 're'], ['て', 'te'],
        ['い', 'i'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「行動電源（尿袋）我已經放入手提行李入面喇。」（モバイルバッテリー＝行動電源；手荷物＝手提行李）',
      cantonese_followup: '講出呢句，地勤人員即刻知你熟規矩，Check-in 速度快好多！',
      choices: [
        { label: '🛃 問海關退稅單據檢查櫃台喺邊度', prompt: '機場離境問海關退稅' },
        { label: '🌸 返去東京街頭（目黑川）行下', prompt: '前往東京中目黑街角' }
      ]
    }
  },
  {
    keys: ['機場離境問海關退稅'],
    scene: 12,
    data: {
      emotion: 'happy',
      cantonese_chat: '過安檢前後想搵海關櫃台掃描護照確認免稅紀錄，可以問職員：',
      japanese_demo: '税関の免税手続きカウンターはどこですか？',
      romaji: 'Zeikan no menzei tetsuzuki kauntā wa doko desu ka?',
      kana_units: [
        ['税関', 'zeikan'], ['の', 'no'],
        ['免税', 'menzei'], ['手続き', 'tetsuzuki'],
        ['カ', 'ka'], ['ウ', 'u'], ['ン', 'n'], ['ター', 'tā'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問海關嘅免稅手續櫃台喺邊度呀？」（税関＝海關）',
      cantonese_followup: '日本目前已全面電子化免稅紀錄，喺海關掃描護照即可順利完成！',
      choices: [
        { label: '🌸 返去東京街頭（目黑川）行下', prompt: '前往東京中目黑街角' },
        { label: '🛫 重新演練機場交通櫃台', prompt: '機場買車票' }
      ]
    }
  },

  // ================= 通用／情緒與日常對話 =================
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
      cantonese_meaning: '【同行口語】「真是的，我真係嬲㗎喇！」（本当に＝真的；怒った＝生氣了）',
      cantonese_followup: '講笑啫～你平時同朋友開玩笑嘅時候會唔會咁樣激對方？',
      choices: [
        { label: '🏰 帶佢去主題樂園（迪士尼）玩返轉賠罪', prompt: '前往主題樂園遊玩' },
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
      cantonese_meaning: '【同行口語】「吓，真係㗎？嚇親我一跳呀！」（びっくりした＝嚇一跳／好驚訝）',
      cantonese_followup: '呢句「びっくりした」喺日本日常對話超級常用，你試下跟住讀一次？',
      choices: [
        { label: '🍰 傾下甜品同限定焙茶蛋糕', prompt: '今日傾新聞' },
        { label: '🏨 去酒店大堂前台練習辦理入住', prompt: '前往酒店前台辦理入住' }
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
      cantonese_meaning: '【對外丁寧語】「請問去車站要點樣行呀？」（駅＝車站；どうやって＝點樣）',
      cantonese_followup: '你之前去東京或者大阪自由行，有冇試過喺大站入面蕩失路？',
      choices: [
        { label: '🧭 去東京街頭（池袋）練習問出口方向', prompt: '前往池袋街頭問路' },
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
      cantonese_meaning: '【對外丁寧語】「唔該畀一碗白飯我。」（一つ＝一個／一份；ください＝請給我）',
      cantonese_followup: '你平時去日本旅行，最鍾意食拉麵定係燒肉多啲呀？',
      choices: [
        { label: '🏮 去居酒屋問招牌推介串燒', prompt: '前往居酒屋點菜' },
        { label: '🍡 下午去手作工坊體驗', prompt: '前往手作工坊體驗' }
      ]
    }
  }
];

window.MISAKI_FREE_CHAT_POOL = [
  {
    tags: ['你好', '哈囉', 'hello', 'hi', '早安', '早晨', '晚安', '唔該'],
    emotion: 'happy',
    cantonese_chat: '哈囉！好開心見到你呀～今日精神點呀？想同我一齊練邊句日文？',
    japanese_demo: '今日も一緒に楽しもうね！',
    romaji: 'Kyō mo issho ni tanoshimō ne!',
    kana_units: [
      ['今日', 'kyō'], ['も', 'mo'], ['一緒', 'issho'], ['に', 'ni'],
      ['楽', 'tano'], ['し', 'shi'], ['も', 'mo'], ['う', 'u'], ['ね', 'ne'], ['！', '']
    ],
    cantonese_meaning: '【同行口語】「今日都一齊開開心心咁玩啦！」',
    cantonese_followup: '你可以撳下面「我想說...」揀情境，或者直接打廣東話同我傾計！'
  },
  {
    tags: ['餓', '食', '飯', '拉麵', '壽司', '燒肉', '餐廳', '美食', '肚餓'],
    emotion: 'expectant',
    cantonese_chat: '講起食嘢我都即刻有啲肚餓添！去日本搵食之前可以咁樣問推介：',
    japanese_demo: 'おすすめの料理は何ですか？',
    romaji: 'Osusume no ryōri wa nan desu ka?',
    kana_units: [
      ['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me'], ['の', 'no'],
      ['料理', 'ryōri'], ['は', 'wa'], ['何', 'nan'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
    ],
    cantonese_meaning: '【對外丁寧語】「有咩招牌推介菜式呀？」（おすすめ＝推介；料理＝菜式）',
    cantonese_followup: '你去日本最想食拉麵、壽司定係居酒屋串燒？'
  },
  {
    tags: ['買', '平', '貴', '錢', '幾錢', '價格', '免稅', '退稅', '藥妝', '手信'],
    emotion: 'happy',
    cantonese_chat: '去日本行街掃貨最緊要識問價錢同免稅！埋單前可以咁樣問店員：',
    japanese_demo: 'これは免税になりますか？',
    romaji: 'Kore wa menzei ni narimasu ka?',
    kana_units: [
      ['こ', 'ko'], ['れ', 're'], ['は', 'wa'], ['免税', 'menzei'],
      ['に', 'ni'], ['な', 'na'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
    ],
    cantonese_meaning: '【對外丁寧語】「呢件可唔可以做免稅呀？」（免税＝免稅）',
    cantonese_followup: '你平時去日本最鍾意買藥妝、零食定係精品？'
  },
  {
    tags: ['路', '點去', '車站', '地鐵', '新幹線', '迷路', '機場', '方向', '邊度'],
    emotion: 'expectant',
    cantonese_chat: '喺東京或者大阪搵路唔使驚，有禮貌咁問路人通常都好樂意幫手㗎：',
    japanese_demo: '駅までどうやって行きますか？',
    romaji: 'Eki made dō yatte ikimasu ka?',
    kana_units: [
      ['駅', 'eki'], ['ま', 'ma'], ['で', 'de'], ['ど', 'do'], ['う', 'u'],
      ['や', 'ya'], ['っ', ''], ['て', 'tte'],
      ['行', 'i'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
    ],
    cantonese_meaning: '【對外丁寧語】「請問去車站要點樣行呀？」（どうやって＝點樣）',
    cantonese_followup: '需要我帶你去「東京街頭（池袋）」或者「街頭警崗(交番)」實戰練下嗎？'
  },
  {
    tags: ['攰', '累', '辛苦', '瞓', '休息', '忙', '壓力', '煩'],
    emotion: 'sad',
    cantonese_chat: '辛苦晒你喇～忙完一日最緊要俾自己抖下氣，唔好太大壓力呀：',
    japanese_demo: 'お疲れ様、ゆっくり休んでね。',
    romaji: 'Otsukaresama, yukkuri yasunde ne.',
    kana_units: [
      ['お', 'o'], ['疲', 'tsuka'], ['れ', 're'], ['様', 'sama'], ['、', ''],
      ['ゆ', 'yu'], ['っく', 'kku'], ['り', 'ri'],
      ['休', 'yasu'], ['ん', 'n'], ['で', 'de'], ['ね', 'ne'], ['。', '']
    ],
    cantonese_meaning: '【同行口語】「辛苦晒喇，好好休息下啦。」（お疲れ様＝辛苦晒）',
    cantonese_followup: '今晚早啲休息，聽日我再陪你輕鬆練兩句日文好唔好？'
  },
  {
    tags: ['天氣', '凍', '熱', '落雨', '好天', '櫻花', '風景', '靚'],
    emotion: 'happy',
    cantonese_chat: '出門旅行遇到好天氣真係成個人都開心晒！可以咁樣讚句風景靚：',
    japanese_demo: 'すごく綺麗な景色だね！',
    romaji: 'Sugoku kirei na keshiki da ne!',
    kana_units: [
      ['す', 'su'], ['ご', 'go'], ['く', 'ku'], ['綺麗', 'kirei'], ['な', 'na'],
      ['景色', 'keshiki'], ['だ', 'da'], ['ね', 'ne'], ['！', '']
    ],
    cantonese_meaning: '【同行口語】「真係好靚嘅風景呀！」（すごく＝非常；景色＝風景）',
    cantonese_followup: '你想唔想去「東京街頭（目黑川）」散下步睇風景？'
  },
  {
    tags: ['討厭', '嬲', '衰', '笨', '傻', '唔理你', '激氣'],
    emotion: 'angry',
    cantonese_chat: '哼！做乜無端端咁講呀，我會真係嬲㗎喎～快啲講句好聽嘅氹返我：',
    japanese_demo: 'もう、ひどいなぁ！プンプン！',
    romaji: 'Mō, hidoi nā! Punpun!',
    kana_units: [
      ['も', 'mo'], ['う', 'u'], ['、', ''],
      ['ひ', 'hi'], ['ど', 'do'], ['い', 'i'], ['な', 'na'], ['ぁ', 'a'], ['！', ''],
      ['プ', 'pu'], ['ン', 'n'], ['プ', 'pu'], ['ン', 'n'], ['！', '']
    ],
    cantonese_meaning: '【同行口語】「真是嘅，好過分呀！嬲嬲豬！」（ひどい＝過分／衰）',
    cantonese_followup: '講笑定認真㗎？快啲同我講句「ごめんね（對唔住）」啦！'
  },
  {
    tags: ['多謝', '謝謝', '感激', '幫手', '幫到'],
    emotion: 'happy',
    cantonese_chat: '唔使客氣呀！幫到你學日文我先至最開心，隨時搵我傾計都得：',
    japanese_demo: 'どういたしまして、いつでも頼ってね！',
    romaji: 'Dō itashimashite, itsudemo tayotte ne!',
    kana_units: [
      ['ど', 'do'], ['う', 'u'], ['い', 'i'], ['た', 'ta'], ['し', 'shi'],
      ['ま', 'ma'], ['し', 'shi'], ['て', 'te'], ['、', ''],
      ['い', 'i'], ['つ', 'tsu'], ['で', 'de'], ['も', 'mo'],
      ['頼', 'tayo'], ['っ', ''], ['て', 'tte'], ['ね', 'ne'], ['！', '']
    ],
    cantonese_meaning: '【同行口語】「唔使客氣，隨時都可以靠我呀！」',
    cantonese_followup: '仲有冇邊句旅遊日文想即刻學埋？'
  },
  {
    tags: [],
    emotion: 'happy',
    cantonese_chat: '哈哈，聽你咁講我超級明白呀！平時同朋友傾計好有同感就會咁講：',
    japanese_demo: 'それ、めっちゃわかるよ！',
    romaji: 'Sore, meccha wakaru yo!',
    kana_units: [
      ['そ', 'so'], ['れ', 're'], ['、', ''],
      ['め', 'me'], ['っちゃ', 'ccha'],
      ['わ', 'wa'], ['か', 'ka'], ['る', 'ru'], ['よ', 'yo'], ['！', '']
    ],
    cantonese_meaning: '【同行口語】「嗰樣嘢我超級明白呀！」（めっちゃ＝超級／好；わかる＝明白）',
    cantonese_followup: '你平時睇日劇或者動漫嘅時候，有冇聽過呢個口頭禪？'
  },
  {
    tags: [],
    emotion: 'expectant',
    cantonese_chat: '原來係咁！唔好勉強自己，每日慢慢嚟練一句實用日文就得㗎喇：',
    japanese_demo: '無理しないで、ゆっくりでいいよ。',
    romaji: 'Muri shinaide, yukkuri de ii yo.',
    kana_units: [
      ['無理', 'muri'], ['し', 'shi'], ['な', 'na'], ['い', 'i'], ['で', 'de'], ['、', ''],
      ['ゆ', 'yu'], ['っく', 'kku'], ['り', 'ri'],
      ['で', 'de'], ['い', 'i'], ['い', 'i'], ['よ', 'yo'], ['。', '']
    ],
    cantonese_meaning: '【同行口語】「唔好勉強自己，慢慢嚟就得㗎喇。」（無理しないで＝唔好勉強；ゆっくり＝慢慢）',
    cantonese_followup: '想唔想試下轉去藥妝店、主題樂園（迪士尼）或者手作工坊練對話？'
  }
];


// 常用旅遊與日常日文漢字詞彙庫（供本地五十音／羅馬字即時對齊引擎優先匹配）
window.MISAKI_KANJI_ROMAJI_LEXICON = {
  '今日': [['今日', 'kyō']],
  '明日': [['明日', 'ashita']],
  '昨日': [['昨日', 'kinō']],
  '毎日': [['毎日', 'mainichi']],
  '今': [['今', 'ima']],
  '天気': [['天気', 'tenki']],
  '気持ち': [['気持', 'kimo'], ['ち', 'chi']],
  '元気': [['元気', 'genki']],
  '大丈夫': [['大丈夫', 'daijōbu']],
  '本当': [['本当', 'hontō']],
  '綺麗': [['綺麗', 'kirei']],
  '素敵': [['素敵', 'suteki']],
  '楽しい': [['楽', 'tano'], ['し', 'shi'], ['い', 'i']],
  '嬉しい': [['嬉', 'ure'], ['し', 'shi'], ['い', 'i']],
  '美味しい': [['美味', 'oi'], ['し', 'shi'], ['い', 'i']],
  '甘い': [['甘', 'ama'], ['い', 'i']],
  '辛い': [['辛', 'kara'], ['い', 'i']],
  '熱い': [['熱', 'atsu'], ['い', 'i']],
  '冷たい': [['冷', 'tsume'], ['た', 'ta'], ['い', 'i']],
  '暑い': [['暑', 'atsu'], ['い', 'i']],
  '寒い': [['寒', 'samu'], ['い', 'i']],
  '高い': [['高', 'taka'], ['い', 'i']],
  '安い': [['安', 'yasu'], ['い', 'i']],
  '大きい': [['大', 'ō'], ['き', 'ki'], ['い', 'i']],
  '小さい': [['小', 'chii'], ['さ', 'sa'], ['い', 'i']],
  '新しい': [['新', 'atara'], ['し', 'shi'], ['い', 'i']],
  '近い': [['近', 'chika'], ['い', 'i']],
  '遠い': [['遠', 'tō'], ['い', 'i']],
  '多い': [['多', 'ō'], ['い', 'i']],
  '少ない': [['少', 'suku'], ['な', 'na'], ['い', 'i']],
  '良い': [['良', 'yo'], ['い', 'i']],
  '悪い': [['悪', 'waru'], ['い', 'i']],
  '好き': [['好', 'su'], ['き', 'ki']],
  '大好き': [['大好き', 'daisuki']],
  '有名': [['有名', 'yūmei']],
  '人気': [['人気', 'ninki']],
  '一番': [['一番', 'ichiban']],
  '一緒': [['一緒', 'issho']],
  '散歩': [['散歩', 'sanpo']],
  '旅行': [['旅行', 'ryokō']],
  '観光': [['観光', 'kankō']],
  '予約': [['予約', 'yoyaku']],
  '確認': [['確認', 'kakunin']],
  '変更': [['変更', 'henkō']],
  '案内': [['案内', 'annai']],
  '説明': [['説明', 'setsumei']],
  '注文': [['注文', 'chūmon']],
  '会計': [['会計', 'kaikei']],
  '支払': [['支払', 'shihara']],
  '現金': [['現金', 'genkin']],
  '割引': [['割引', 'waribiki']],
  '無料': [['無料', 'muryō']],
  '有料': [['有料', 'yūryō']],
  '営業時間': [['営業時間', 'eigyō jikan']],
  '定休日': [['定休日', 'teikyūbi']],
  '東京': [['東京', 'Tōkyō']],
  '東京駅': [['東京駅', 'Tōkyō-eki']],
  '大阪': [['大阪', 'Ōsaka']],
  '京都': [['京都', 'Kyōto']],
  '日本': [['日本', 'Nihon']],
  '日本語': [['日本語', 'Nihongo']],
  '広東語': [['広東語', 'Kantongo']],
  '英語': [['英語', 'Eigo']],
  '中国語': [['中国語', 'Chūgokugo']],
  '電車': [['電車', 'densha']],
  '地下鉄': [['地下鉄', 'chikatetsu']],
  '新幹線': [['新幹線', 'Shinkansen']],
  '特急': [['特急', 'tokkyū']],
  '改札': [['改札', 'kaisatsu']],
  '出口': [['出口', 'deguchi']],
  '入口': [['入口', 'iriguchi']],
  '西口': [['西口', 'nishiguchi']],
  '南口': [['南口', 'minamiguchi']],
  '北口': [['北口', 'kitaguchi']],
  '番線': [['番線', 'bansen']],
  '何番': [['何番', 'nanban']],
  '何時': [['何時', 'nanji']],
  '何分': [['何分', 'nanpun']],
  '何人': [['何人', 'nannin']],
  '一人': [['一人', 'hitori']],
  '二人': [['二人', 'futari']],
  '一つ': [['一つ', 'hitotsu']],
  '二つ': [['二つ', 'futatsu']],
  '三つ': [['三つ', 'mittsu']],
  '一枚': [['一枚', 'ichimai']],
  '二枚': [['二枚', 'nimai']],
  '一杯': [['一杯', 'ippai']],
  '二杯': [['二杯', 'nihai']],
  '水': [['水', 'mizu']],
  'お茶': [['お茶', 'ocha']],
  '抹茶': [['抹茶', 'matcha']],
  '紅茶': [['紅茶', 'kōcha']],
  '牛乳': [['牛乳', 'gyūnyū']],
  '豆乳': [['豆乳', 'tōnyū']],
  'お酒': [['お酒', 'osake']],
  '日本酒': [['日本酒', 'Nihonshu']],
  '焼酎': [['焼酎', 'shōchū']],
  '梅酒': [['梅酒', 'umeshu']],
  '冷酒': [['冷酒', 'reishu']],
  '熱燗': [['熱燗', 'atsukan']],
  '水割り': [['水割', 'mizuwa'], ['り', 'ri']],
  'おすすめ': [['お', 'o'], ['す', 'su'], ['す', 'su'], ['め', 'me']],
  '乾杯': [['乾杯', 'kanpai']],
  '生ビール': [['生ビール', 'nama bīru']],
  'ご飯': [['ご飯', 'gohan']],
  '朝食': [['朝食', 'chōshoku']],
  '昼食': [['昼食', 'chūshoku']],
  '夕食': [['夕食', 'yūshoku']],
  '料理': [['料理', 'ryōri']],
  '刺身': [['刺身', 'sashimi']],
  '寿司': [['寿司', 'sushi']],
  '天ぷら': [['天ぷら', 'tenpura']],
  'うどん': [['うどん', 'udon']],
  'そば': [['そば', 'soba']],
  '餃子': [['餃子', 'gyōza']],
  '枝豆': [['枝豆', 'edamame']],
  '野菜': [['野菜', 'yasai']],
  '果物': [['果物', 'kudamono']],
  '肉': [['肉', 'niku']],
  '鶏肉': [['鶏肉', 'toriniku']],
  '豚肉': [['豚肉', 'butaniku']],
  '牛肉': [['牛肉', 'gyūniku']],
  '魚': [['魚', 'sakana']],
  '卵': [['卵', 'tamago']],
  '塩': [['塩', 'shio']],
  '砂糖': [['砂糖', 'satō']],
  '氷': [['氷', 'kōri']],
  '部屋': [['部屋', 'heya']],
  '禁煙': [['禁煙', 'kin’en']],
  '喫煙': [['喫煙', 'kitsuen']],
  '窓際': [['窓際', 'madogiwa']],
  '窓側': [['窓側', 'madogawa']],
  '通路側': [['通路側', 'tsūrogawa']],
  '鍵': [['鍵', 'kagi']],
  '住所': [['住所', 'jūsho']],
  '地図': [['地図', 'chizu']],
  '場所': [['場所', 'basho']],
  '近く': [['近く', 'chikaku']],
  '右': [['右', 'migi']],
  '左': [['左', 'hidari']],
  '前': [['前', 'mae']],
  '後ろ': [['後ろ', 'ushiro']],
  '隣': [['隣', 'tonari']],
  '中': [['中', 'naka']],
  '外': [['外', 'soto']],
  '上': [['上', 'ue']],
  '下': [['下', 'shita']],
  '時間': [['時間', 'jikan']],
  '電話': [['電話', 'denwa']],
  '携帯': [['携帯', 'keitai']],
  '充電': [['充電', 'jūden']],
  '病院': [['病院', 'byōin']],
  '薬': [['薬', 'kusuri']],
  '風邪薬': [['風邪薬', 'kazegusuri']],
  '熱': [['熱', 'netsu']],
  '具合': [['具合', 'guai']],
  '家族': [['家族', 'kazoku']],
  '友達': [['友達', 'tomodachi']],
  '子供': [['子供', 'kodomo']],
  '名前': [['名前', 'namae']],
  'お願い': [['お願', 'onega'], ['い', 'i']],
  '大丈夫': [['大丈夫', 'daijōbu']],
  '分かりました': [['分', 'wa'], ['か', 'ka'], ['り', 'ri'], ['ま', 'ma'], ['し', 'shi'], ['た', 'ta']],
  'ありがとうございます': [['あ', 'a'], ['り', 'ri'], ['が', 'ga'], ['と', 'to'], ['う', 'u'], ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['す', 'su']],
  'すみません': [['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n']],
  'こんにちは': [['こ', 'ko'], ['ん', 'n'], ['に', 'ni'], ['ち', 'chi'], ['は', 'wa']],
  'こんばんは': [['こ', 'ko'], ['ん', 'n'], ['ば', 'ba'], ['ん', 'n'], ['は', 'wa']],
  'おはようございます': [['お', 'o'], ['は', 'ha'], ['よ', 'yo'], ['う', 'u'], ['ご', 'go'], ['ざ', 'za'], ['い', 'i'], ['ま', 'ma'], ['す', 'su']],
  'いただきます': [['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su']],
  'ごちそうさまでした': [['ご', 'go'], ['ち', 'chi'], ['そ', 'so'], ['う', 'u'], ['さ', 'sa'], ['ま', 'ma'], ['で', 'de'], ['し', 'shi'], ['た', 'ta']]
};
