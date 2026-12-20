// free_scenes.js
// Misaki App v2.1.29 — 8 個自由切換場景資料定義（全部室內無窗、不推進 2 小時時間、獨立營業時間檢查）
// 搭配 free_scenes_vocab_patch.js 與 free_scenes_voice_matcher.js 使用

window.MISAKI_FREE_SCENES = [
  {
    key: 'unagi_shop',
    category: 'dining',
    icon: '🍱',
    title: '鰻魚飯專門店',
    tagText: '📍 鰻魚飯專門店',
    pickerSub: '並・上・特上、等候時間、山椒粉與三吃',
    hours: [[12, 14], [18, 20]],
    hoursLabel: '12:00–14:00、18:00–20:00',
    windowless: true,
    bg: './bg_free_unagi.jpg',
    fallbackBg: './bg_6.jpg',
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '呢間老字號鰻魚飯專門店即點即烤，香氣超誘人！你可以試下問份量等級（並・上・特上）或者等幾耐：',
      japanese_demo: '上を一つお願いします。あとどのくらいかかりますか？',
      romaji: 'Jō o hitotsu onegai shimasu. Ato dono kurai kakarimasu ka?',
      kana_units: [
        ['上', 'jō'], ['を', 'o'], ['一', 'hito'], ['つ', 'tsu'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', ''],
        ['あ', 'a'], ['と', 'to'], ['ど', 'do'], ['の', 'no'], ['く', 'ku'], ['ら', 'ra'], ['い', 'i'],
        ['か', 'ka'], ['か', 'ka'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該要一份『上』等級嘅鰻魚飯。請問大約仲要等幾耐呀？」',
      cantonese_followup: '點完餐可以試下用山椒粉提香，或者問店員有冇鰻魚飯三吃（ひつまぶし）！'
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又返嚟食鰻魚飯啦！今次想試「並」、「上」定係「特上」？',
      japanese_demo: 'ひつまぶしはありますか？',
      romaji: 'Hitsumabushi wa arimasu ka?',
      kana_units: [
        ['ひ', 'hi'], ['つ', 'tsu'], ['ま', 'ma'], ['ぶ', 'bu'], ['し', 'shi'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有冇鰻魚飯三吃呀？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '🍱 點一份「上」等級鰻魚飯並問等候時間', prompt: 'free_unagi_order' },
      { label: '🍵 問有冇鰻魚飯三吃（ひつまぶし）', prompt: 'free_unagi_hitsumabushi' },
      { label: '🧂 請店員介紹山椒粉食法', prompt: 'free_unagi_sansho' }
    ]
  },
  {
    key: 'sushi_shop',
    category: 'dining',
    icon: '🍣',
    title: '壽司店',
    tagText: '📍 壽司店',
    pickerSub: '走芥末、軍艦壽司、平板點餐與數碟結帳',
    hours: [[11, 22]],
    hoursLabel: '11:00–22:00',
    windowless: true,
    bg: './bg_free_sushi.jpg',
    fallbackBg: './bg_6.jpg',
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '壽司吧台同迴轉帶都好熱鬧！如果唔食得辣，記得同師傅或店員講「走芥末」：',
      japanese_demo: 'すみません、わさび抜きでお願いします。',
      romaji: 'Sumimasen, wasabi nuki de onegai shimasu.',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['わさび', 'wasabi'], ['抜', 'nu'], ['き', 'ki'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，唔該走芥末。」（〜抜き＝唔要某樣配料）',
      cantonese_followup: '食完想埋單可以講「お会計お願いします」，店員就會過嚟數碟結帳。'
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '壽司吧台仲有位！今次想先叫軍艦壽司定係刺身？',
      japanese_demo: '軍艦巻きを二貫お願いします。',
      romaji: 'Gunkanmaki o nikan onegai shimasu.',
      kana_units: [
        ['軍艦', 'gunkan'], ['巻', 'ma'], ['き', 'ki'], ['を', 'o'],
        ['二貫', 'nikan'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該要兩件軍艦壽司。」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '🚫 落單要求走芥末（わさび抜き）', prompt: 'free_sushi_nowasabi' },
      { label: '🍣 點兩件軍艦壽司（軍艦巻き）', prompt: 'free_sushi_gunkan' },
      { label: '🧾 請店員過嚟數碟結帳', prompt: 'free_sushi_bill' }
    ]
  },
  {
    key: 'ramen_shop',
    category: 'dining',
    icon: '🍜',
    title: '拉麵店',
    tagText: '📍 拉麵店',
    pickerSub: '麵硬度、湯底濃淡、加配料與替玉加麵',
    hours: [[11, 22]],
    hoursLabel: '11:00–22:00',
    windowless: true,
    bg: './bg_free_ramen.jpg',
    fallbackBg: './bg_6.jpg',
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '食券機喺門口，交飛嗰陣店員會問你麵硬度同湯底濃淡，你可以直接咁答：',
      japanese_demo: '麺はカタめ、味は普通でお願いします。',
      romaji: 'Men wa katame, aji wa futsū de onegai shimasu.',
      kana_units: [
        ['麺', 'men'], ['は', 'wa'], ['カ', 'ka'], ['タ', 'ta'], ['め', 'me'], ['、', ''],
        ['味', 'aji'], ['は', 'wa'], ['普通', 'futsū'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']
      ],
      cantonese_meaning: '【對外丁寧語】「麵要硬身啲，味道普通唔該。」',
      cantonese_followup: '食到尾覺得唔夠飽，仲可以單獨叫一份替玉（替え玉）加麵！'
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '又嚟食熱辣辣拉麵！今次想唔想試下加配料或者替玉？',
      japanese_demo: '替え玉をカタめでお願いします！',
      romaji: 'Kaedama o katame de onegai shimasu!',
      kana_units: [
        ['替', 'ka'], ['え', 'e'], ['玉', 'dama'], ['を', 'o'],
        ['カ', 'ka'], ['タ', 'ta'], ['め', 'me'], ['で', 'de'],
        ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['！', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔該加一份替玉（麵底），要硬身啲！」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '🍜 要求麵硬度カタめ、湯底普通', prompt: 'free_ramen_custom' },
      { label: '🥚 想加配料（味玉／叉燒）', prompt: 'free_ramen_topping' },
      { label: '➕ 叫一份替玉加麵（替え玉）', prompt: 'free_ramen_kaedama' }
    ]
  },
  {
    key: 'apparel_shop',
    category: 'shopping',
    icon: '👕',
    title: '服裝店',
    tagText: '📍 服裝店',
    pickerSub: '尺碼、顏色、試穿與免稅櫃台',
    hours: [[10, 21]],
    hoursLabel: '10:00–21:00',
    windowless: true,
    bg: './bg_free_apparel.jpg',
    fallbackBg: './bg_8.jpg',
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '呢間服裝店啲剪裁好日系！見到啱心水嘅外套想試穿，可以問店員：',
      japanese_demo: 'すみません、これ試着してもいいですか？',
      romaji: 'Sumimasen, kore shichaku shite mo ii desu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['こ', 'ko'], ['れ', 're'], ['試着', 'shichaku'], ['し', 'shi'], ['て', 'te'], ['も', 'mo'],
        ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，呢件可唔可以試穿呀？」',
      cantonese_followup: '如果想睇同款其他顏色，記得用「色違いはありますか？」！'
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又返嚟睇衫啦！今次想搵邊個尺碼定邊隻顏色？',
      japanese_demo: 'Mサイズの色違いはありますか？',
      romaji: 'Emu saizu no irochigai wa arimasu ka?',
      kana_units: [
        ['M', 'emu'], ['サ', 'sa'], ['イ', 'i'], ['ズ', 'zu'], ['の', 'no'],
        ['色', 'iro'], ['違', 'chiga'], ['い', 'i'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問 M 碼有冇其他顏色呀？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '🪞 問店員呢件可唔可以試穿', prompt: 'free_apparel_try' },
      { label: '🎨 問有冇 M 碼或其他顏色（色違い）', prompt: 'free_apparel_size' },
      { label: '🛂 問免稅櫃台（免税カウンター）喺邊', prompt: 'free_apparel_taxfree' }
    ]
  },
  {
    key: 'shoe_shop',
    category: 'shopping',
    icon: '👟',
    title: '鞋店',
    tagText: '📍 鞋店',
    pickerSub: '日本 cm 鞋碼、半碼、夾腳與著感',
    hours: [[10, 21]],
    hoursLabel: '10:00–21:00',
    windowless: true,
    bg: './bg_free_shoe.jpg',
    fallbackBg: './bg_8.jpg',
    openingTurn: {
      emotion: 'neutral',
      cantonese_chat: '日本鞋碼一律用厘米（cm／センチ）計算，想問店員有冇啱自己嘅碼可以講：',
      japanese_demo: '26.5センチはありますか？',
      romaji: 'Nijū-roku ten go senchi wa arimasu ka?',
      kana_units: [
        ['26.5', 'nijū-roku ten go'], ['セ', 'se'], ['ン', 'n'], ['チ', 'chi'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問有冇 26.5 厘米嘅碼呀？」',
      cantonese_followup: '試著後覺得緊可以講「きつい」，啱啱好就講「ぴったり」！'
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟揀波鞋啦！記得試完行兩步睇下有冇夾腳。',
      japanese_demo: '少しきついので、ハーフサイズ大きいのはありますか？',
      romaji: 'Sukoshi kitsui node, hāfu saizu ōkii no wa arimasu ka?',
      kana_units: [
        ['少', 'suko'], ['し', 'shi'], ['き', 'ki'], ['つ', 'tsu'], ['い', 'i'], ['の', 'no'], ['で', 'de'], ['、', ''],
        ['ハー', 'hā'], ['フ', 'fu'], ['サ', 'sa'], ['イ', 'i'], ['ズ', 'zu'],
        ['大', 'ō'], ['き', 'ki'], ['い', 'i'], ['の', 'no'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「有少少緊，請問有冇大半碼嘅？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '📏 問有冇 26.5 厘米（センチ）', prompt: 'free_shoe_size' },
      { label: '😣 覺得少少夾腳，問有冇大半碼', prompt: 'free_shoe_tight' },
      { label: '👌 著感啱啱好（ぴったり）決定買', prompt: 'free_shoe_fit' }
    ]
  },
  {
    key: 'souvenir_shop',
    category: 'shopping',
    icon: '🎁',
    title: '手信店',
    tagText: '📍 手信店',
    pickerSub: '賞味期限、分裝袋、限定手信與禮盒包裝',
    hours: [[10, 21]],
    hoursLabel: '10:00–21:00',
    windowless: true,
    bg: './bg_free_souvenir.jpg',
    fallbackBg: './bg_8.jpg',
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '手信架排到滿滿一牆！買返去送畀朋友或同事，最緊要問清楚保存期同分裝袋：',
      japanese_demo: 'これ、賞味期限はいつまでですか？',
      romaji: 'Kore, shōmi kigen wa itsu made desu ka?',
      kana_units: [
        ['こ', 'ko'], ['れ', 're'], ['、', ''],
        ['賞味', 'shōmi'], ['期限', 'kigen'], ['は', 'wa'],
        ['い', 'i'], ['つ', 'tsu'], ['ま', 'ma'], ['で', 'de'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問呢款最佳食用日期到幾時呀？」',
      cantonese_followup: '需要派畀多位同事可以講「小分けの袋をいただけますか？」。'
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '又嚟揀手信啦！今次睇下季節限定款定禮盒包裝？',
      japanese_demo: '小分けの袋をいただけますか？',
      romaji: 'Kowake no fukuro o itadakemasu ka?',
      kana_units: [
        ['小分', 'kowake'], ['け', ''], ['の', 'no'], ['袋', 'fukuro'], ['を', 'o'],
        ['い', 'i'], ['た', 'ta'], ['だ', 'da'], ['け', 'ke'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「可唔可以畀幾個分裝細膠袋我呀？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '📅 問賞味期限到幾時', prompt: 'free_souvenir_expiry' },
      { label: '🛍️ 問店員要分裝細膠袋（小分けの袋）', prompt: 'free_souvenir_bags' },
      { label: '🎀 問有冇限定手信或禮盒包裝', prompt: 'free_souvenir_limited' }
    ]
  },
  {
    key: 'electronics_shop',
    category: 'shopping',
    icon: '🔌',
    title: '電器店',
    tagText: '📍 電器店',
    pickerSub: '電壓、海外通用、保養期與免稅手續',
    hours: [[10, 21]],
    hoursLabel: '10:00–21:00',
    windowless: true,
    bg: './bg_free_electronics.jpg',
    fallbackBg: './bg_8.jpg',
    openingTurn: {
      emotion: 'neutral',
      cantonese_chat: '日本家電電壓係 100V，同香港 220V 唔同，買風筒或小家電前一定要問清楚：',
      japanese_demo: 'これは海外でも使えますか？',
      romaji: 'Kore wa kaigai demo tsukaemasu ka?',
      kana_units: [
        ['こ', 'ko'], ['れ', 're'], ['は', 'wa'],
        ['海外', 'kaigai'], ['で', 'de'], ['も', 'mo'],
        ['使', 'tsuka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問呢件喺海外（香港）都可以用嗎？」',
      cantonese_followup: '記得順便問埋保養期（保証）同免稅手續櫃台位置！'
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '又嚟睇電器啦！記得睇清楚電壓標示同免稅條件。',
      japanese_demo: '免税の手続きはどこですか？',
      romaji: 'Menzei no tetsuzuki wa doko desu ka?',
      kana_units: [
        ['免税', 'menzei'], ['の', 'no'], ['手続き', 'tetsuzuki'], ['は', 'wa'],
        ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問免稅手續喺邊度辦理呀？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '⚡ 問呢部電器支唔支援海外電壓', prompt: 'free_elec_voltage' },
      { label: '🛡️ 問保養範圍係咪僅限日本國內', prompt: 'free_elec_warranty' },
      { label: '🛂 問免稅手續辦理櫃台喺邊', prompt: 'free_elec_taxfree' }
    ]
  },
  {
    key: 'anime_toy_shop',
    category: 'shopping',
    icon: '🎮',
    title: '動漫玩具店',
    tagText: '📍 動漫玩具店',
    pickerSub: '兌散銀扭蛋、限定版存貨、未開封與二手',
    hours: [[10, 21]],
    hoursLabel: '10:00–21:00',
    windowless: true,
    bg: './bg_free_anime.jpg',
    fallbackBg: './bg_4.jpg',
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '一入到動漫玩具店就好興奮！門口成排扭蛋機，唔夠硬幣可以先問店員兌散銀：',
      japanese_demo: 'すみません、両替できますか？',
      romaji: 'Sumimasen, ryōgae dekimasu ka?',
      kana_units: [
        ['す', 'su'], ['み', 'mi'], ['ま', 'ma'], ['せ', 'se'], ['ん', 'n'], ['、', ''],
        ['両替', 'ryōgae'], ['で', 'de'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「唔好意思，請問可以兌散銀（紙幣換硬幣）嗎？」',
      cantonese_followup: '搵模型記得睇清楚標籤寫「未開封（全新）」定「中古品（二手）」！'
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '又嚟尋寶啦！今次想扭蛋定係問限定版存貨？',
      japanese_demo: 'この限定品の在庫はありますか？',
      romaji: 'Kono genteihin no zaiko wa arimasu ka?',
      kana_units: [
        ['こ', 'ko'], ['の', 'no'], ['限定', 'gentei'], ['品', 'hin'], ['の', 'no'],
        ['在庫', 'zaiko'], ['は', 'wa'],
        ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']
      ],
      cantonese_meaning: '【對外丁寧語】「請問呢款限定品仲有冇存貨呀？」',
      cantonese_followup: ''
    },
    defaultChoices: [
      { label: '🪙 問店員可唔可以兌散銀扭蛋（両替）', prompt: 'free_anime_change' },
      { label: '📦 問限定版模型仲有冇存貨', prompt: 'free_anime_stock' },
      { label: '🏷️ 確認盒裝係全新未開封定二手商品', prompt: 'free_anime_condition' }
    ]
  }
];
