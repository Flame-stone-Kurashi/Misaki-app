// free_scenes.js
// Misaki App v2.2.8 — 自由切換場景資料定義（8 原有店舖＋4 新景點：動物園、台場、淺草雷門、晴空塔）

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
];
