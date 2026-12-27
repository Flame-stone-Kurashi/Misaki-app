// free_scenes.js
// Misaki App v2.2.6 — 自由切換場景資料定義（8 原有店舖＋4 新景點：動物園、台場、淺草雷門、晴空塔）

window.MISAKI_FREE_SCENES = [
  {
    key: 'unagi_shop',
    category: 'dining',
    icon: '🍱',
    title: '鰻魚飯專門店',
    tagText: '📍 鰻魚飯專門店',
    pickerSub: '關東風蒲燒鰻魚、山椒粉與份量點餐……',
    bg: './bg_free_unagi.jpg',
    fallbackBg: './bg_6.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '嘩，你聞下陣炭燒香氣！呢度食關東風鰻魚飯，想問份量或山椒粉都可以隨時講。',
      japanese_demo: 'うな重の上を一つください。',
      romaji: 'Unajū no ue o hitotsu kudasai.',
      kana_units: [['う', 'u'], ['な', 'na'], ['重', 'jū'], ['の', 'no'], ['上', 'ue'], ['を', 'o'], ['一', 'hito'], ['つ', 'tsu'], ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']],
      cantonese_meaning: '【對外丁寧語】「唔該畀一份上等鰻魚飯我。」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '鰻魚飯', enPinyin: 'Unajū', jp: 'うな重', romaji: 'Unajū', kana_units: [['う', 'u'], ['な', 'na'], ['重', 'jū']], hint: '試下講「うな重」（unajū）' },
    dialogueChoices: [
      { icon: '🍱', label: '點一份上等鰻魚飯', replyTurn: { emotion: 'happy', cantonese_chat: '好呀，直接講「うな重の上を一つください」就得！', japanese_demo: 'うな重の上を一つください。', romaji: 'Unajū no ue o hitotsu kudasai.', kana_units: [['う', 'u'], ['な', 'na'], ['重', 'jū'], ['の', 'no'], ['上', 'ue'], ['を', 'o'], ['一', 'hito'], ['つ', 'tsu'], ['く', 'ku'], ['だ', 'da'], ['さ', 'sa'], ['い', 'i'], ['。', '']], cantonese_meaning: '【對外丁寧語】「唔該畀一份上等鰻魚飯我。」', cantonese_followup: '' } },
      { icon: '🌿', label: '問有冇山椒粉可以加', replyTurn: { emotion: 'expectant', cantonese_chat: '可以問「山椒はありますか？」！', japanese_demo: '山椒はありますか？', romaji: 'Sanshō wa arimasu ka?', kana_units: [['山椒', 'sanshō'], ['は', 'wa'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問有山椒粉嗎？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'sushi_shop',
    category: 'dining',
    icon: '🍣',
    title: '壽司店',
    tagText: '📍 壽司店',
    pickerSub: '平板點餐、走芥末與魚生點豉油……',
    bg: './bg_free_sushi.jpg',
    fallbackBg: './bg_6.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '檜木吧枱前食壽司最有氣氛！唔食芥末可以講「わさび抜き」。',
      japanese_demo: 'わさび抜きでお願いします。',
      romaji: 'Wasabi nuki de onegai shimasu.',
      kana_units: [['わ', 'wa'], ['さ', 'sa'], ['び', 'bi'], ['抜', 'nu'], ['き', 'ki'], ['で', 'de'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']],
      cantonese_meaning: '【對外丁寧語】「唔該走芥末。」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '走芥末', enPinyin: 'Wasabi nuki', jp: 'わさび抜き', romaji: 'Wasabi nuki', kana_units: [['わ', 'wa'], ['さ', 'sa'], ['び', 'bi'], ['抜', 'nu'], ['き', 'ki']], hint: '試下講「わさび抜き」（wasabi nuki）' },
    dialogueChoices: [
      { icon: '🍣', label: '要求壽司走芥末', replyTurn: { emotion: 'happy', cantonese_chat: '直接講「わさび抜きでお願いします」就得！', japanese_demo: 'わさび抜きでお願いします。', romaji: 'Wasabi nuki de onegai shimasu.', kana_units: [['わ', 'wa'], ['さ', 'sa'], ['び', 'bi'], ['抜', 'nu'], ['き', 'ki'], ['で', 'de'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']], cantonese_meaning: '【對外丁寧語】「唔該走芥末。」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'ramen_shop',
    category: 'dining',
    icon: '🍜',
    title: '拉麵店',
    tagText: '📍 拉麵店',
    pickerSub: '麵硬度、加麵（替玉）與濃淡調整……',
    bg: './bg_free_ramen.jpg',
    fallbackBg: './bg_6.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '熱辣辣拉麵上枱！想揀硬少少嘅麵可以講「かためで」。',
      japanese_demo: '麺はかためでお願いします。',
      romaji: 'Men wa katame de onegai shimasu.',
      kana_units: [['麺', 'men'], ['は', 'wa'], ['か', 'ka'], ['た', 'ta'], ['め', 'me'], ['で', 'de'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']],
      cantonese_meaning: '【對外丁寧語】「唔該拉麵要硬少少。」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '加麵', enPinyin: 'Kaedama', jp: '替え玉', romaji: 'Kaedama', kana_units: [['替', 'ka'], ['え', 'e'], ['玉', 'dama']], hint: '試下講「替え玉」（kaedama）' },
    dialogueChoices: [
      { icon: '🍜', label: '要求麵質偏硬', replyTurn: { emotion: 'happy', cantonese_chat: '講「麺はかためでお願いします」就啱晒！', japanese_demo: '麺はかためでお願いします。', romaji: 'Men wa katame de onegai shimasu.', kana_units: [['麺', 'men'], ['は', 'wa'], ['か', 'ka'], ['た', 'ta'], ['め', 'me'], ['で', 'de'], ['お', 'o'], ['願', 'nega'], ['い', 'i'], ['し', 'shi'], ['ま', 'ma'], ['す', 'su'], ['。', '']], cantonese_meaning: '【對外丁寧語】「唔該拉麵要硬少少。」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'apparel_shop',
    category: 'shopping',
    icon: '👗',
    title: '服裝店',
    tagText: '📍 服裝店',
    pickerSub: '試衫、尺碼與換色查詢……',
    bg: './bg_free_apparel.jpg',
    fallbackBg: './bg_8.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '呢度啲衫款幾啱你，想試身可以問「試着してもいいですか？」！',
      japanese_demo: '試着してもいいですか？',
      romaji: 'Shichaku shite mo ii desu ka?',
      kana_units: [['試着', 'shichaku'], ['し', 'shi'], ['て', 'te'], ['も', 'mo'], ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問可以試穿嗎？」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '試穿', enPinyin: 'Shichaku', jp: '試着', romaji: 'Shichaku', kana_units: [['試', 'shi'], ['着', 'chaku']], hint: '試下講「試着」（shichaku）' },
    dialogueChoices: [
      { icon: '👗', label: '問可唔可以試穿', replyTurn: { emotion: 'happy', cantonese_chat: '直接講「試着してもいいですか？」就得！', japanese_demo: '試着してもいいですか？', romaji: 'Shichaku shite mo ii desu ka?', kana_units: [['試着', 'shichaku'], ['し', 'shi'], ['て', 'te'], ['も', 'mo'], ['い', 'i'], ['い', 'i'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問可以試穿嗎？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'shoe_shop',
    category: 'shopping',
    icon: '👟',
    title: '鞋店',
    tagText: '📍 鞋店',
    pickerSub: '鞋碼、鬆緊度與試著……',
    bg: './bg_free_shoe.jpg',
    fallbackBg: './bg_8.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '行街最緊要對鞋舒服，想問大一個碼可以講「ワンサイズ上はありますか？」！',
      japanese_demo: 'ワンサイズ上はありますか？',
      romaji: 'Wan saizu ue wa arimasu ka?',
      kana_units: [['ワ', 'wa'], ['ン', 'n'], ['サ', 'sa'], ['イ', 'i'], ['ズ', 'zu'], ['上', 'ue'], ['は', 'wa'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問有冇大一個碼呀？」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '厘米', enPinyin: 'Senchi', jp: 'センチ', romaji: 'Senchi', kana_units: [['セ', 'se'], ['ン', 'n'], ['チ', 'chi']], hint: '試下講「センチ」（senchi）' },
    dialogueChoices: [
      { icon: '👟', label: '問有冇大一個碼', replyTurn: { emotion: 'happy', cantonese_chat: '可以問「ワンサイズ上はありますか？」！', japanese_demo: 'ワンサイズ上はありますか？', romaji: 'Wan saizu ue wa arimasu ka?', kana_units: [['ワ', 'wa'], ['ン', 'n'], ['サ', 'sa'], ['イ', 'i'], ['ズ', 'zu'], ['上', 'ue'], ['は', 'wa'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問有冇大一個碼呀？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'souvenir_shop',
    category: 'shopping',
    icon: '🎁',
    title: '手信店',
    tagText: '📍 手信店',
    pickerSub: '賞味期限、獨立包裝與伴手禮……',
    bg: './bg_free_souvenir.jpg',
    fallbackBg: './bg_8.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '買手信返香港最緊要睇保存期，可以問「賞味期限はいつまでですか？」！',
      japanese_demo: '賞味期限はいつまでですか？',
      romaji: 'Shōmi kigen wa itsu made desu ka?',
      kana_units: [['賞味期限', 'shōmi kigen'], ['は', 'wa'], ['い', 'i'], ['つ', 'tsu'], ['ま', 'ma'], ['で', 'de'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問最佳賞味期限到幾時呀？」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '賞味期限', enPinyin: 'Shōmi kigen', jp: '賞味期限', romaji: 'Shōmi kigen', kana_units: [['賞味', 'shōmi'], ['期限', 'kigen']], hint: '試下講「賞味期限」（shōmi kigen）' },
    dialogueChoices: [
      { icon: '🎁', label: '問最佳賞味期限', replyTurn: { emotion: 'happy', cantonese_chat: '直接問「賞味期限はいつまでですか？」！', japanese_demo: '賞味期限はいつまでですか？', romaji: 'Shōmi kigen wa itsu made desu ka?', kana_units: [['賞味期限', 'shōmi kigen'], ['は', 'wa'], ['い', 'i'], ['つ', 'tsu'], ['ま', 'ma'], ['で', 'de'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問最佳賞味期限到幾時呀？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'electronics_shop',
    category: 'shopping',
    icon: '🔌',
    title: '電器店',
    tagText: '📍 電器店',
    pickerSub: '海外電壓、保養與免稅查詢……',
    bg: './bg_free_electronics.jpg',
    fallbackBg: './bg_4.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '買電器返香港記得確認電壓，可以問「海外でも使えますか？」！',
      japanese_demo: '海外でも使えますか？',
      romaji: 'Kaigai de mo tsukaemasu ka?',
      kana_units: [['海外', 'kaigai'], ['で', 'de'], ['も', 'mo'], ['使', 'tsuka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問喺海外都可以用嗎？」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '海外', enPinyin: 'Kaigai', jp: '海外', romaji: 'Kaigai', kana_units: [['海', 'kai'], ['外', 'gai']], hint: '試下講「海外」（kaigai）' },
    dialogueChoices: [
      { icon: '🔌', label: '問海外電壓支援', replyTurn: { emotion: 'expectant', cantonese_chat: '可以問「海外でも使えますか？」！', japanese_demo: '海外でも使えますか？', romaji: 'Kaigai de mo tsukaemasu ka?', kana_units: [['海外', 'kaigai'], ['で', 'de'], ['も', 'mo'], ['使', 'tsuka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問喺海外都可以用嗎？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'anime_toy_shop',
    category: 'shopping',
    icon: '🧸',
    title: '動漫玩具店',
    tagText: '📍 動漫玩具店',
    pickerSub: '限定商品、庫存與扭蛋兌換……',
    bg: './bg_free_anime.jpg',
    fallbackBg: './bg_4.jpg',
    windowless: true,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '呢度好多限定模型同公仔，想問有冇貨可以講「在庫はありますか？」！',
      japanese_demo: '在庫はありますか？',
      romaji: 'Zaiko wa arimasu ka?',
      kana_units: [['在庫', 'zaiko'], ['は', 'wa'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問有存貨嗎？」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '存貨', enPinyin: 'Zaiko', jp: '在庫', romaji: 'Zaiko', kana_units: [['在', 'zai'], ['庫', 'ko']], hint: '試下講「在庫」（zaiko）' },
    dialogueChoices: [
      { icon: '🧸', label: '問有冇存貨', replyTurn: { emotion: 'happy', cantonese_chat: '直接問「在庫はありますか？」！', japanese_demo: '在庫はありますか？', romaji: 'Zaiko wa arimasu ka?', kana_units: [['在庫', 'zaiko'], ['は', 'wa'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問有存貨嗎？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'zoo_scene',
    category: 'shopping',
    icon: '🐼',
    title: '動物園',
    tagText: '📍 動物園',
    pickerSub: '上野動物公園、水豚與展區問路……',
    bg: './bg_free_zoo.jpg',
    fallbackBg: './bg_4.jpg',
    windowless: false,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '快啲過嚟睇！成班水豚呆呆滯滯咁浸喺水度，好得意呀！',
      japanese_demo: 'パンダ舎はどこですか？',
      romaji: 'Panda-sha wa doko desu ka?',
      kana_units: [['パ', 'pa'], ['ン', 'n'], ['ダ', 'da'], ['舎', 'sha'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問熊貓館喺邊度呀？」',
      cantonese_followup: '',
      choices: []
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '又返嚟動物園啦！你睇下隻水豚個樣，係咪好治癒？',
      japanese_demo: '癒し系だよね！',
      romaji: 'Iyashi-kei da yo ne!',
      kana_units: [['癒', 'iya'], ['し', 'shi'], ['系', 'kei'], ['だ', 'da'], ['よ', 'yo'], ['ね', 'ne'], ['！', '']],
      cantonese_meaning: '【同行口語】「好治癒系呢！」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '飼育員', enPinyin: 'Shiikuin', jp: '飼育員', romaji: 'Shiikuin', kana_units: [['飼', 'shii'], ['育', 'ku'], ['員', 'in']], hint: '試下講「飼育員」（shiikuin）' },
    dialogueChoices: [
      { icon: '🐼', label: '問熊貓館喺邊個方向', replyTurn: { emotion: 'happy', cantonese_chat: '想搵熊貓館可以直接問工作人員「パンダ舎はどこですか？」！', japanese_demo: 'パンダ舎はどこですか？', romaji: 'Panda-sha wa doko desu ka?', kana_units: [['パ', 'pa'], ['ン', 'n'], ['ダ', 'da'], ['舎', 'sha'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問熊貓館喺邊度呀？」', cantonese_followup: '' } },
      { icon: '📸', label: '問可唔可以影相、禁唔禁閃光燈', replyTurn: { emotion: 'expectant', cantonese_chat: '睇動物時記得留意禁閃光燈，想問清楚可以講「フラッシュはダメですか？」！', japanese_demo: 'フラッシュはダメですか？', romaji: 'Furasshu wa dame desu ka?', kana_units: [['フ', 'fu'], ['ラ', 'ra'], ['ッ', ''], ['シュ', 'shu'], ['は', 'wa'], ['ダ', 'da'], ['メ', 'me'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問唔可以用閃光燈嗎？」', cantonese_followup: '' } },
      { icon: '🌿', label: '問有冇遮陽位同休息長椅', replyTurn: { emotion: 'happy', cantonese_chat: '行到攰想搵樹蔭或者休息位，可以問「日陰のベンチはどこですか？」！', japanese_demo: '日陰のベンチはどこですか？', romaji: 'Hikage no benchi wa doko desu ka?', kana_units: [['日陰', 'hikage'], ['の', 'no'], ['ベ', 'be'], ['ン', 'n'], ['チ', 'chi'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問遮陽嘅長椅喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🗺️', label: '問園區地圖同出口方向', replyTurn: { emotion: 'neutral', cantonese_chat: '想睇地圖或者去出口，可以講「園内マップはどこにありますか？」！', japanese_demo: '園内マップはどこにありますか？', romaji: 'Ennai mappu wa doko ni arimasu ka?', kana_units: [['園内', 'ennai'], ['マ', 'ma'], ['ッ', ''], ['プ', 'pu'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問園區地圖喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🧴', label: '問洗手間同洗手位置', replyTurn: { emotion: 'happy', cantonese_chat: '摸完欄杆或者食嘢前想洗手，可以問「お手洗いはどこですか？」！', japanese_demo: 'お手洗いはどこですか？', romaji: 'Otearai wa doko desu ka?', kana_units: [['お', 'o'], ['手洗', 'teara'], ['い', 'i'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問洗手間喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🎁', label: '問紀念品店喺邊個方向', replyTurn: { emotion: 'expectant', cantonese_chat: '想買動物公仔做手信，可以問「お土産屋さんはどちらですか？」！', japanese_demo: 'お土産屋さんはどちらですか？', romaji: 'Omiyage-yasan wa dochira desu ka?', kana_units: [['お', 'o'], ['土産', 'miyage'], ['屋', 'ya'], ['さん', 'san'], ['は', 'wa'], ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問紀念品店喺邊個方向呀？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'odaiba_scene',
    category: 'shopping',
    icon: '🌉',
    title: '台場',
    tagText: '📍 台場',
    pickerSub: '海濱公園、彩虹大橋與電車路線……',
    bg: './bg_free_odaiba.jpg',
    fallbackBg: './bg_1.jpg',
    windowless: false,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '日落前吹下海風真係好舒服。我每次做插畫做到好大壓力，都會過嚟台場行下。',
      japanese_demo: '海辺までどうやって行きますか？',
      romaji: 'Umibe made dō yatte ikimasu ka?',
      kana_units: [['海辺', 'umibe'], ['ま', 'ma'], ['で', 'de'], ['ど', 'do'], ['う', 'u'], ['や', 'ya'], ['って', 'tte'], ['行', 'i'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問去海邊要點樣行呀？」',
      cantonese_followup: '',
      choices: []
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '台場海風好大但好寫意，想影相或者去商場都可以！',
      japanese_demo: '風が気持ちいいね！',
      romaji: 'Kaze ga kimochi ii ne!',
      kana_units: [['風', 'kaze'], ['が', 'ga'], ['気持', 'kimo'], ['ち', 'chi'], ['い', 'i'], ['い', 'i'], ['ね', 'ne'], ['！', '']],
      cantonese_meaning: '【同行口語】「陣風吹得好舒服呢！」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '海風', enPinyin: 'Umikaze', jp: '海風', romaji: 'Umikaze', kana_units: [['海', 'umi'], ['風', 'kaze']], hint: '試下講「海風」（umikaze）' },
    dialogueChoices: [
      { icon: '🌊', label: '問去海濱公園嘅路線', replyTurn: { emotion: 'happy', cantonese_chat: '想行去海邊睇景，可以問「海浜公園はどちらですか？」！', japanese_demo: '海浜公園はどちらですか？', romaji: 'Kaihin kōen wa dochira desu ka?', kana_units: [['海浜', 'kaihin'], ['公園', 'kōen'], ['は', 'wa'], ['ど', 'do'], ['ち', 'chi'], ['ら', 'ra'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問海濱公園喺邊個方向呀？」', cantonese_followup: '' } },
      { icon: '🚆', label: '問返市區嘅電車／海鷗線車站', replyTurn: { emotion: 'neutral', cantonese_chat: '回程想搭電車返市區，可以問「ゆりかもめの駅はどこですか？」！', japanese_demo: 'ゆりかもめの駅はどこですか？', romaji: 'Yurikamome no eki wa doko desu ka?', kana_units: [['ゆ', 'yu'], ['り', 'ri'], ['か', 'ka'], ['も', 'mo'], ['め', 'me'], ['の', 'no'], ['駅', 'eki'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問海鷗線車站喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🌅', label: '問日落時間同最佳影相位', replyTurn: { emotion: 'expectant', cantonese_chat: '想睇靚夕陽，可以問「夕日はきれいに見えますか？」！', japanese_demo: '夕日はきれいに見えますか？', romaji: 'Yūhi wa kirei ni miemasu ka?', kana_units: [['夕日', 'yūhi'], ['は', 'wa'], ['き', 'ki'], ['れ', 're'], ['い', 'i'], ['に', 'ni'], ['見', 'mi'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問呢度睇到靚夕陽嗎？」', cantonese_followup: '' } },
      { icon: '🧥', label: '講海邊風大，提醒著多件外套', replyTurn: { emotion: 'happy', cantonese_chat: '海邊夜晚會凍啲，可以講「海辺は少し寒いね」同我互相提點！', japanese_demo: '海辺は少し寒いね。', romaji: 'Umibe wa sukoshi samui ne.', kana_units: [['海辺', 'umibe'], ['は', 'wa'], ['少', 'suko'], ['し', 'shi'], ['寒', 'samu'], ['い', 'i'], ['ね', 'ne'], ['。', '']], cantonese_meaning: '【同行口語】「海邊有少少凍呢。」', cantonese_followup: '' } },
      { icon: '🛍️', label: '問附近大型商場喺邊', replyTurn: { emotion: 'expectant', cantonese_chat: '想入商場行街或者食飯，可以問「ショッピングモールはどこですか？」！', japanese_demo: 'ショッピングモールはどこですか？', romaji: 'Shoppingu mōru wa doko desu ka?', kana_units: [['ショ', 'sho'], ['ッ', ''], ['ピ', 'pi'], ['ン', 'n'], ['グ', 'gu'], ['モー', 'mō'], ['ル', 'ru'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問購物商場喺邊度呀？」', cantonese_followup: '' } },
      { icon: '📷', label: '請途人幫手影橋景合照', replyTurn: { emotion: 'happy', cantonese_chat: '想留低海景合照，可以講「写真を撮ってもらえますか？」！', japanese_demo: '写真を撮ってもらえますか？', romaji: 'Shashin o totte moraemasu ka?', kana_units: [['写真', 'shashin'], ['を', 'o'], ['撮', 'to'], ['って', 'tte'], ['も', 'mo'], ['ら', 'ra'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「可以幫我哋影張相嗎？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'asakusa_kaminarimon_scene',
    category: 'shopping',
    icon: '🏮',
    title: '淺草雷門',
    tagText: '📍 淺草雷門',
    pickerSub: '巨型紅燈籠、參拜禮儀與仲見世通……',
    bg: './bg_free_asakusa.jpg',
    fallbackBg: './bg_9.jpg',
    windowless: false,
    openingTurn: {
      emotion: 'happy',
      cantonese_chat: '早晨！歡迎嚟到充滿江戶風情嘅淺草，一齊行下仲見世通同參拜啦。',
      japanese_demo: 'おみくじはどこにありますか？',
      romaji: 'Omikuji wa doko ni arimasu ka?',
      kana_units: [['お', 'o'], ['み', 'mi'], ['く', 'ku'], ['じ', 'ji'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問求籤處喺邊度呀？」',
      cantonese_followup: '',
      choices: []
    },
    revisitTurn: {
      emotion: 'expectant',
      cantonese_chat: '雷門個大燈籠永遠咁搶眼，仲想買份人形燒食？',
      japanese_demo: '人形焼、おいしそうだね！',
      romaji: 'Ningyōyaki, oishisō da ne!',
      kana_units: [['人形焼', 'ningyōyaki'], ['、', ''], ['おいしそう', 'oishisō'], ['だ', 'da'], ['ね', 'ne'], ['！', '']],
      cantonese_meaning: '【同行口語】「人形燒好似好好食呢！」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '御籤', enPinyin: 'Omikuji', jp: 'おみくじ', romaji: 'Omikuji', kana_units: [['お', 'o'], ['み', 'mi'], ['く', 'ku'], ['じ', 'ji']], hint: '試下講「おみくじ」（omikuji）' },
    dialogueChoices: [
      { icon: '🧧', label: '問求籤位置同抽籤方法', replyTurn: { emotion: 'expectant', cantonese_chat: '抽籤前可以問「おみくじはどこにありますか？」！', japanese_demo: 'おみくじはどこにありますか？', romaji: 'Omikuji wa doko ni arimasu ka?', kana_units: [['お', 'o'], ['み', 'mi'], ['く', 'ku'], ['じ', 'ji'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['に', 'ni'], ['あ', 'a'], ['り', 'ri'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問求籤處喺邊度呀？」', cantonese_followup: '' } },
      { icon: '💧', label: '問洗手池（手水舍）喺邊', replyTurn: { emotion: 'neutral', cantonese_chat: '參拜前先洗手漱口，可以問「手水舎はどこですか？」！', japanese_demo: '手水舎はどこですか？', romaji: 'Temizuya wa doko desu ka?', kana_units: [['手水舎', 'temizuya'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問洗手池喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🎐', label: '問御守售賣處喺邊', replyTurn: { emotion: 'happy', cantonese_chat: '想買平安御守送人，可以問「お守りはどこで買えますか？」！', japanese_demo: 'お守りはどこで買えますか？', romaji: 'Omamori wa doko de kaemasu ka?', kana_units: [['お', 'o'], ['守', 'mamo'], ['り', 'ri'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['買', 'ka'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問御守喺邊度可以買到呀？」', cantonese_followup: '' } },
      { icon: '🍡', label: '問仲見世通有冇即食小食', replyTurn: { emotion: 'expectant', cantonese_chat: '仲見世通有好多傳統點心，想問可以講「食べ歩きできますか？」！', japanese_demo: '食べ歩きできますか？', romaji: 'Tabearuki dekimasu ka?', kana_units: [['食', 'ta'], ['べ', 'be'], ['歩', 'aru'], ['き', 'ki'], ['で', 'de'], ['き', 'ki'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問呢度可以邊行邊食嗎？」', cantonese_followup: '' } },
      { icon: '👘', label: '讚嘆和服街景好有氣氛', replyTurn: { emotion: 'happy', cantonese_chat: '著住和服行淺草真係好啱影相，可以講「着物がすごく似合ってるね」！', japanese_demo: '着物がすごく似合ってるね。', romaji: 'Kimono ga sugoku niatteru ne.', kana_units: [['着物', 'kimono'], ['が', 'ga'], ['す', 'su'], ['ご', 'go'], ['く', 'ku'], ['似合', 'nia'], ['ってる', 'tteru'], ['ね', 'ne'], ['。', '']], cantonese_meaning: '【同行口語】「著和服真係好襯呢。」', cantonese_followup: '' } },
      { icon: '🚇', label: '問淺草站出口方向', replyTurn: { emotion: 'neutral', cantonese_chat: '去搭地鐵可以問「浅草駅の改札はどこですか？」！', japanese_demo: '浅草駅の改札はどこですか？', romaji: 'Asakusa-eki no kaisatsu wa doko desu ka?', kana_units: [['浅草駅', 'Asakusa-eki'], ['の', 'no'], ['改札', 'kaisatsu'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問淺草站閘口喺邊度呀？」', cantonese_followup: '' } }
    ]
  },
  {
    key: 'skytree_scene',
    category: 'shopping',
    icon: '🗼',
    title: '晴空塔',
    tagText: '📍 晴空塔',
    pickerSub: '展望台購票、樓層指引與東京全景……',
    bg: './bg_free_skytree.jpg',
    fallbackBg: './bg_12.jpg',
    windowless: false,
    openingTurn: {
      emotion: 'expectant',
      cantonese_chat: '我哋而家企喺高空展望台附近！望落去成個東京夜景好震撼。',
      japanese_demo: '展望デッキのチケットはどこですか？',
      romaji: 'Tenbō dekki no chiketto wa doko desu ka?',
      kana_units: [['展望', 'tenbō'], ['デ', 'de'], ['ッ', ''], ['キ', 'ki'], ['の', 'no'], ['チ', 'chi'], ['ケ', 'ke'], ['ット', 'tto'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']],
      cantonese_meaning: '【對外丁寧語】「請問展望台門票喺邊度買呀？」',
      cantonese_followup: '',
      choices: []
    },
    revisitTurn: {
      emotion: 'happy',
      cantonese_chat: '晴空塔日景同夜景都好正，想再睇多次樓層指引？',
      japanese_demo: 'すごい景色だね！',
      romaji: 'Sugoi keshiki da ne!',
      kana_units: [['す', 'su'], ['ご', 'go'], ['い', 'i'], ['景色', 'keshiki'], ['だ', 'da'], ['ね', 'ne'], ['！', '']],
      cantonese_meaning: '【同行口語】「好震撼嘅風景呢！」',
      cantonese_followup: '',
      choices: []
    },
    wordChallenge: { word: '展望台', enPinyin: 'Tenbōdai', jp: '展望台', romaji: 'Tenbōdai', kana_units: [['展望', 'tenbō'], ['台', 'dai']], hint: '試下講「展望台」（tenbōdai）' },
    dialogueChoices: [
      { icon: '🎟️', label: '問展望台售票處／入場口', replyTurn: { emotion: 'expectant', cantonese_chat: '買飛或確認入場可以問「展望デッキのチケットはどこですか？」！', japanese_demo: '展望デッキのチケットはどこですか？', romaji: 'Tenbō dekki no chiketto wa doko desu ka?', kana_units: [['展望', 'tenbō'], ['デ', 'de'], ['ッ', ''], ['キ', 'ki'], ['の', 'no'], ['チ', 'chi'], ['ケ', 'ke'], ['ット', 'tto'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問展望台門票喺邊度買呀？」', cantonese_followup: '' } },
      { icon: '🛗', label: '問高速電梯排隊位置', replyTurn: { emotion: 'neutral', cantonese_chat: '上展望台要搭電梯，可以問「エレベーター乗り場はどこですか？」！', japanese_demo: 'エレベーター乗り場はどこですか？', romaji: 'Erebētā noriba wa doko desu ka?', kana_units: [['エ', 'e'], ['レ', 're'], ['ベー', 'bē'], ['ター', 'tā'], ['乗', 'no'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'], ['ど', 'do'], ['こ', 'ko'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問電梯乘車處喺邊度呀？」', cantonese_followup: '' } },
      { icon: '🗻', label: '問可以望到邊啲地標', replyTurn: { emotion: 'happy', cantonese_chat: '天色清朗時可以問「富士山は見えますか？」！', japanese_demo: '富士山は見えますか？', romaji: 'Fujisan wa miemasu ka?', kana_units: [['富士山', 'Fujisan'], ['は', 'wa'], ['見', 'mi'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問睇到富士山嗎？」', cantonese_followup: '' } },
      { icon: '🌧️', label: '問雨天／起霧能見度', replyTurn: { emotion: 'sad', cantonese_chat: '落雨起霧時可以問「今日は景色が見えますか？」！', japanese_demo: '今日は景色が見えますか？', romaji: 'Kyō wa keshiki ga miemasu ka?', kana_units: [['今日', 'kyō'], ['は', 'wa'], ['景色', 'keshiki'], ['が', 'ga'], ['見', 'mi'], ['え', 'e'], ['ま', 'ma'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問今日睇到風景嗎？」', cantonese_followup: '' } },
      { icon: '🛍️', label: '問樓下商場與手信店', replyTurn: { emotion: 'expectant', cantonese_chat: '落返商場行街可以問「お土産売り場は何階ですか？」！', japanese_demo: 'お土産売り場は何階ですか？', romaji: 'Omiyage uriba wa nankai desu ka?', kana_units: [['お', 'o'], ['土産', 'miyage'], ['売', 'u'], ['り', 'ri'], ['場', 'ba'], ['は', 'wa'], ['何階', 'nankai'], ['で', 'de'], ['す', 'su'], ['か', 'ka'], ['？', '']], cantonese_meaning: '【對外丁寧語】「請問手信專櫃喺幾樓呀？」', cantonese_followup: '' } },
      { icon: '💪', label: '同 Misaki 一齊講打氣日文', replyTurn: { emotion: 'happy', cantonese_chat: '喺高空一齊打氣，講「頑張ろう！」最有氣氛！', japanese_demo: '頑張ろう！', romaji: 'Ganbarō!', kana_units: [['頑張', 'ganba'], ['ろう', 'rō'], ['！', '']], cantonese_meaning: '【同行口語】「一齊加油！」', cantonese_followup: '' } }
    ]
  }
];
