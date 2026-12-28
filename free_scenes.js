// free_scenes.js
// Misaki App v2.3.1 — 8 個自由切換場景資料定義（完整 48 條對白＋單字挑戰＋背景回退）

window.MISAKI_FREE_SCENES = [
  {
    key: 'unagi_shop',
    category: 'dining',
    icon: '🍱',
    title: '鰻魚飯專門店',
    tagText: '📍 鰻魚飯專門店',
    pickerSub: '並・上・特上、等候時間、山椒粉與三吃',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_unagi.jpg',
    fallbackBg: './bg_6.jpg',
    wordChallenge: { word: '鰻魚飯', enPinyin: 'Unajū', jp: 'うな重', romaji: 'Unajū', kana_units: [['う', 'u'], ['な', 'na'], ['重', 'jū']], hint: '試下講「うな重」（unajū）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '呢間老字號鰻魚飯專門店即點即烤，香氣超誘人！你可以試下問份量等級（並・上・特上）或者等幾耐：',
      japanese_demo: '上を一つお願いします。あとどのくらいかかりますか？',
      romaji: 'Jō o hitotsu onegai shimasu. Ato dono kurai kakarimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔該要一份『上』等級嘅鰻魚飯。請問大約仲要等幾耐呀？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又返嚟食鰻魚飯啦！今次想試「並」、「上」定係「特上」？',
      japanese_demo: 'ひつまぶしはありますか？',
      romaji: 'Hitsumabushi wa arimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問有冇鰻魚飯三吃呀？」',
      cantonese_followup: ''
    }
  },
  {
    key: 'sushi_shop',
    category: 'dining',
    icon: '🍣',
    title: '壽司店',
    tagText: '📍 壽司店',
    pickerSub: '走芥末、軍艦壽司、平板點餐與數碟結帳',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_sushi.jpg',
    fallbackBg: './bg_6.jpg',
    wordChallenge: { word: '走芥末', enPinyin: 'Wasabi nuki', jp: 'わさび抜き', romaji: 'Wasabi nuki', kana_units: [['わ', 'wa'], ['さ', 'sa'], ['び', 'bi'], ['抜', 'nu'], ['き', 'ki']], hint: '試下講「わさび抜き」（wasabi nuki）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '壽司吧台同迴轉帶都好熱鬧！如果唔食得辣，記得同師傅或店員講「走芥末」：',
      japanese_demo: 'すみません、わさび抜きでお願いします。',
      romaji: 'Sumimasen, wasabi nuki de onegai shimasu.',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔好意思，唔該走芥末。」（〜抜き＝唔要某樣配料）',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '壽司吧台仲有位！今次想先叫軍艦壽司定係刺身？',
      japanese_demo: '軍艦巻きを二貫お願いします。',
      romaji: 'Gunkanmaki o nikan onegai shimasu.',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔該要兩件軍艦壽司。」',
      cantonese_followup: ''
    }
  },
  {
    key: 'ramen_shop',
    category: 'dining',
    icon: '🍜',
    title: '拉麵店',
    tagText: '📍 拉麵店',
    pickerSub: '麵硬度、湯底濃淡、加配料與替玉加麵',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_ramen.jpg',
    fallbackBg: './bg_6.jpg',
    wordChallenge: { word: '加麵', enPinyin: 'Kaedama', jp: '替え玉', romaji: 'Kaedama', kana_units: [['替', 'ka'], ['え', 'e'], ['玉', 'dama']], hint: '試下講「替え玉」（kaedama）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '食券機喺門口，交飛嗰陣店員會問你麵硬度同湯底濃淡，你可以直接咁答：',
      japanese_demo: '麺はカタめ、味は普通でお願いします。',
      romaji: 'Men wa katame, aji wa futsū de onegai shimasu.',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「麵要硬身啲，味道普通唔該。」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟食熱辣辣拉麵！今次想唔想試下加配料或者替玉？',
      japanese_demo: '替え玉をカタめでお願いします！',
      romaji: 'Kaedama o katame de onegai shimasu!',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔該加一份替玉（麵底），要硬身啲！」',
      cantonese_followup: ''
    }
  },
  {
    key: 'apparel_shop',
    category: 'shopping',
    icon: '👕',
    title: '服裝店',
    tagText: '📍 服裝店',
    pickerSub: '尺碼、顏色、試穿與免稅櫃台',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_apparel.jpg',
    fallbackBg: './bg_8.jpg',
    wordChallenge: { word: '試穿', enPinyin: 'Shichaku', jp: '試着', romaji: 'Shichaku', kana_units: [['試', 'shi'], ['着', 'chaku']], hint: '試下講「試着」（shichaku）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '呢間服裝店啲剪裁好日系！見到啱心水嘅外套想試穿，可以問店員：',
      japanese_demo: 'すみません、これ試着してもいいですか？',
      romaji: 'Sumimasen, kore shichaku shite mo ii desu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔好意思，呢件可唔可以試穿呀？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又返嚟睇衫啦！今次想搵邊個尺碼定邊隻顏色？',
      japanese_demo: 'Mサイズの色違いはありますか？',
      romaji: 'Emu saizu no irochigai wa arimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問 M 碼有冇其他顏色呀？」',
      cantonese_followup: ''
    }
  },
  {
    key: 'shoe_shop',
    category: 'shopping',
    icon: '👟',
    title: '鞋店',
    tagText: '📍 鞋店',
    pickerSub: '日本 cm 鞋碼、半碼、夾腳與著感',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_shoe.jpg',
    fallbackBg: './bg_8.jpg',
    wordChallenge: { word: '厘米', enPinyin: 'Senchi', jp: 'センチ', romaji: 'Senchi', kana_units: [['セ', 'se'], ['ン', 'n'], ['チ', 'chi']], hint: '試下講「センチ」（senchi）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '日本鞋碼一律用厘米（cm／センチ）計算，想問店員有冇啱自己嘅碼可以講：',
      japanese_demo: '26.5センチはありますか？',
      romaji: 'Nijū-roku ten go senchi wa arimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問有冇 26.5 厘米嘅碼呀？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟揀波鞋啦！記得試完行兩步睇下有冇夾腳。',
      japanese_demo: '少しきついので、ハーフサイズ大きいのはありますか？',
      romaji: 'Sukoshi kitsui node, hāfu saizu ōkii no wa arimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「有少少緊，請問有冇大半碼嘅？」',
      cantonese_followup: ''
    }
  },
  {
    key: 'souvenir_shop',
    category: 'shopping',
    icon: '🎁',
    title: '手信店',
    tagText: '📍 手信店',
    pickerSub: '賞味期限、分裝袋、限定手信與禮盒包裝',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_souvenir.jpg',
    fallbackBg: './bg_8.jpg',
    wordChallenge: { word: '賞味期限', enPinyin: 'Shōmi kigen', jp: '賞味期限', romaji: 'Shōmi kigen', kana_units: [['賞味', 'shōmi'], ['期限', 'kigen']], hint: '試下講「賞味期限」（shōmi kigen）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '手信架排到滿滿一牆！買返去送畀朋友或同事，最緊要問清楚保存期同分裝袋：',
      japanese_demo: 'これ、賞味期限はいつまでですか？',
      romaji: 'Kore, shōmi kigen wa itsu made desu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問呢款最佳食用日期到幾時呀？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟揀手信啦！今次睇下季節限定款定禮盒包裝？',
      japanese_demo: '小分けの袋をいただけますか？',
      romaji: 'Kowake no fukuro o itadakemasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「可唔可以畀幾個分裝細膠袋我呀？」',
      cantonese_followup: ''
    }
  },
  {
    key: 'electronics_shop',
    category: 'shopping',
    icon: '🔌',
    title: '電器店',
    tagText: '📍 電器店',
    pickerSub: '電壓、海外通用、保養期與免稅手續',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_electronics.jpg',
    fallbackBg: './bg_8.jpg',
    wordChallenge: { word: '海外', enPinyin: 'Kaigai', jp: '海外', romaji: 'Kaigai', kana_units: [['海', 'kai'], ['外', 'gai']], hint: '試下講「海外」（kaigai）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '日本家電電壓係 100V，同香港 220V 唔同，買風筒或小家電前一定要問清楚：',
      japanese_demo: 'これは海外でも使えますか？',
      romaji: 'Kore wa kaigai demo tsukaemasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問呢件喺海外（香港）都可以用嗎？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟睇電器啦！記得睇清楚電壓標示同免稅條件。',
      japanese_demo: '免税の手続きはどこですか？',
      romaji: 'Menzei no tetsuzuki wa doko desu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問免稅手續喺邊度辦理呀？」',
      cantonese_followup: ''
    }
  },
  {
    key: 'anime_toy_shop',
    category: 'shopping',
    icon: '🎮',
    title: '動漫玩具店',
    tagText: '📍 動漫玩具店',
    pickerSub: '兌散銀扭蛋、限定版存貨、未開封與二手',
    hours: [],
    hoursLabel: '全日開放',
    windowless: true,
    bg: './bg_free_anime.jpg',
    fallbackBg: './bg_4.jpg',
    wordChallenge: { word: '存貨', enPinyin: 'Zaiko', jp: '在庫', romaji: 'Zaiko', kana_units: [['在', 'zai'], ['庫', 'ko']], hint: '試下講「在庫」（zaiko）' },
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '一入到動漫玩具店就好興奮！門口成排扭蛋機，唔夠硬幣可以先問店員兌散銀：',
      japanese_demo: 'すみません、両替できますか？',
      romaji: 'Sumimasen, ryōgae dekimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問可以兌散銀（紙幣換硬幣）嗎？」',
      cantonese_followup: ''
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟尋寶啦！今次想扭蛋定係問限定版存貨？',
      japanese_demo: 'この限定品の在庫はありますか？',
      romaji: 'Kono genteihin no zaiko wa arimasu ka?',
      kana_units: [],
      cantonese_meaning: '【對外丁寧語】「請問呢款限定品仲有冇存貨呀？」',
      cantonese_followup: ''
    }
  }
];

if (Array.isArray(window.MISAKI_FREE_SCENES) && window.MISAKI_FREE_SCENE_CHOICES) {
  window.MISAKI_FREE_SCENES.forEach(sc => {
    if (sc && sc.key && window.MISAKI_FREE_SCENE_CHOICES[sc.key]) {
      sc.dialogueChoices = window.MISAKI_FREE_SCENE_CHOICES[sc.key];
    }
  });
}
