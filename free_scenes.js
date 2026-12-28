// free_scenes.js
// Misaki App v2.3.2 — 8 個自由切換場景資料定義（完整 48 條對白＋單字挑戰＋背景回退）

window.MISAKI_FREE_SCENE_CHOICES = {
  unagi_shop: [
    { icon: '⏱️', label: '問現烤鰻魚飯要等幾耐', prompt: '問現烤鰻魚飯要等幾耐', replyTurn: { emotion: 'happy', cantonese_chat: '日本嘅鰻魚飯好多都係即叫即烤，問定等幾耐最穩陣！', japanese_demo: 'うな重はどのくらい時間がかかりますか？', romaji: 'Unajū wa dono kurai jikan ga kakarimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問鰻魚飯大約要等幾耐呀？」', cantonese_followup: '' } },
    { icon: '🍱', label: '問「並、上、特上」有咩分別', prompt: '問「並、上、特上」有咩分別', replyTurn: { emotion: 'happy', cantonese_chat: '通常「並、上、特上」係睇鰻魚嘅大細同塊數～', japanese_demo: '並と上と特上は何が違いますか？', romaji: 'Nami to jō to tokujō wa nani ga chigaimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問並、上、特上有咩分別呀？」', cantonese_followup: '' } },
    { icon: '🫙', label: '問可唔可以多加醬汁或山椒粉', prompt: '問可唔可以多加醬汁或山椒粉', replyTurn: { emotion: 'happy', cantonese_chat: '鍾意濃味啲可以問店員攞多啲醬汁，再撒山椒粉！', japanese_demo: 'タレを多めにしていただけますか？', romaji: 'Tare o ōme ni shite itadakemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，可唔可以幫我多加啲醬汁呀？」', cantonese_followup: '' } },
    { icon: '🥣', label: '問「三吃」嘅食法順序', prompt: '問「三吃」嘅食法順序', replyTurn: { emotion: 'happy', cantonese_chat: '叫咗三吃唔肯定點食，直接請教店員最唔會失禮！', japanese_demo: 'ひつまぶしの食べ方を教えていただけますか？', romaji: 'Hitsumabushi no tabekata o oshiete itadakemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問可唔可以教我鰻魚飯三吃嘅食法呀？」', cantonese_followup: '' } },
    { icon: '🍲', label: '問有冇肝吸或茶碗蒸套餐', prompt: '問有冇肝吸或茶碗蒸套餐', replyTurn: { emotion: 'happy', cantonese_chat: '鰻魚飯配碗肝吸係絕配，問下係咪原本已經跟餐！', japanese_demo: 'これに肝吸いは付いていますか？', romaji: 'Kore ni kimosui wa tsuite imasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢個餐有冇跟鰻肝湯（肝吸）呀？」', cantonese_followup: '' } },
    { icon: '💳', label: '埋單問收邊款付款方式', prompt: '埋單問收邊款付款方式', replyTurn: { emotion: 'happy', cantonese_chat: '老字號鰻魚飯舖有時只收現金，埋單前記得問一問！', japanese_demo: 'お会計はクレジットカードで払えますか？', romaji: 'Okaikei wa kurejitto kādo de haraemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問埋單可唔可以用信用卡付款呀？」', cantonese_followup: '' } }
  ],
  sushi_shop: [
    { icon: '🍣', label: '問今日三文魚定吞拿魚最推介', prompt: '問今日三文魚定吞拿魚最推介', replyTurn: { emotion: 'happy', cantonese_chat: '食壽司最緊要新鮮，直接問今日有咩時令推介啦！', japanese_demo: '今日のおすすめのネタは何ですか？', romaji: 'Kyō no osusume no neta wa nan desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問今日最推介邊款壽司料呀？」', cantonese_followup: '' } },
    { icon: '🌿', label: '問可唔可以走芥末或者少飯', prompt: '問可唔可以走芥末或者少飯', replyTurn: { emotion: 'happy', cantonese_chat: '唔食得辣講「さび抜き」，想食多幾款就講「シャリ小さめ」！', japanese_demo: 'さび抜きで、シャリ小さめでお願いします。', romaji: 'Sabinuki de, shari chiisame de onegai shimasu.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該幫我走芥末，飯細舊啲。」', cantonese_followup: '' } },
    { icon: '🥚', label: '問軍艦壽司同玉子燒點叫', prompt: '問軍艦壽司同玉子燒點叫', replyTurn: { emotion: 'happy', cantonese_chat: '叫軍艦壽司或者玉子燒好簡單，講數量再加「ください」！', japanese_demo: '軍艦巻きと玉子焼きを一つずつください。', romaji: 'Gunkanmaki to tamagoyaki o hitotsu zutsu kudasai.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該軍艦壽司同玉子燒各要一份。」', cantonese_followup: '' } },
    { icon: '📱', label: '問平板點餐限時同份數點睇', prompt: '問平板點餐限時同份數點睇', replyTurn: { emotion: 'happy', cantonese_chat: '迴轉壽司好多用平板落單，可以問店員切換中文介面！', japanese_demo: 'タブレットは中国語に切り替えられますか？', romaji: 'Taburetto wa chūgokugo ni kirikaeraremasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問部平板機可唔可以轉去中文呀？」', cantonese_followup: '' } },
    { icon: '🍵', label: '問熱茶粉同杯放喺邊度', prompt: '問熱茶粉同杯放喺邊度', replyTurn: { emotion: 'happy', cantonese_chat: '枱面有個熱水喉自己沖抹茶，搵唔到就咁問店員！', japanese_demo: 'お茶の粉と湯呑みはどこにありますか？', romaji: 'Ocha no kona to yunomi wa doko ni arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問茶粉同茶杯喺邊度呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '叫職員過嚟數碟埋單', prompt: '叫職員過嚟數碟埋單', replyTurn: { emotion: 'happy', cantonese_chat: '傳統迴轉壽司要等職員過嚟掃碟計數，咁叫佢哋就得！', japanese_demo: 'お会計をお願いします。お皿の数えをお願いします。', romaji: 'Okaikei o onegai shimasu. Osara no kazoe o onegai shimasu.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該埋單，請幫我數碟。」', cantonese_followup: '' } }
  ],
  ramen_shop: [
    { icon: '🍜', label: '揀麵條硬度（偏硬／普通／偏軟）', prompt: '揀麵條硬度（偏硬／普通／偏軟）', replyTurn: { emotion: 'happy', cantonese_chat: '日本拉麵通常可以揀硬度，「かため」係偏硬！', japanese_demo: '麺はかためでお願いします。', romaji: 'Men wa katame de onegai shimasu.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該啲麵幫我煮硬身少少。」', cantonese_followup: '' } },
    { icon: '🥣', label: '揀湯底濃淡同油量', prompt: '揀湯底濃淡同油量', replyTurn: { emotion: 'happy', cantonese_chat: '怕湯底太鹹太油？可以同店員講淡啲同少油！', japanese_demo: 'スープは薄め、油は少なめにできますか？', romaji: 'Sūpu wa usume, abura wa sukuname ni dekimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問湯底可唔可以整淡啲、少油呀？」', cantonese_followup: '' } },
    { icon: '🥚', label: '加配料（叉燒、味玉、蔥花）', prompt: '加配料（叉燒、味玉、蔥花）', replyTurn: { emotion: 'happy', cantonese_chat: '溏心蛋日文叫「味玉」，加一隻落碗拉麵超滿足！', japanese_demo: 'トッピングで味玉とネギを追加してください。', romaji: 'Toppingu de ajitama to negi o tsuika shite kudasai.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該幫我加配料溏心蛋同多蔥。」', cantonese_followup: '' } },
    { icon: '➕', label: '問可唔可以加「替玉」（加麵）', prompt: '問可唔可以加「替玉」（加麵）', replyTurn: { emotion: 'happy', cantonese_chat: '仲有好多湯唔夠飽，可以直接舉手叫「替玉」加麵底！', japanese_demo: 'すみません、替玉を一つお願いします。', romaji: 'Sumimasen, kaedama o hitotsu onegai shimasu.', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，幫我加一份替玉（淨麵底）。」', cantonese_followup: '' } },
    { icon: '🧄', label: '問蒜泥、辣椒油或醋喺邊', prompt: '問蒜泥、辣椒油或醋喺邊', replyTurn: { emotion: 'happy', cantonese_chat: '食到一半想轉下口味，可以問店員攞蒜泥或者辣油！', japanese_demo: 'にんにくとラー油はありますか？', romaji: 'Ninniku to rāyu wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問有冇蒜泥同辣油呀？」', cantonese_followup: '' } },
    { icon: '🧻', label: '問有冇紙圍裙可以拎', prompt: '問有冇紙圍裙可以拎', replyTurn: { emotion: 'happy', cantonese_chat: '著住淺色衫食拉麵最驚彈到湯，問店員攞「紙エプロン」！', japanese_demo: '紙エプロンをいただけますか？', romaji: 'Kami epuron o itadakemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，可唔可以畀條紙圍裙我呀？」', cantonese_followup: '' } }
  ],
  apparel_shop: [
    { icon: '📏', label: '問呢件有冇 M／L 碼或第隻色', prompt: '問呢件有冇 M／L 碼或第隻色', replyTurn: { emotion: 'happy', cantonese_chat: '睇啱件衫但架上冇啱碼，即刻拎住件衫問店員！', japanese_demo: 'これのMサイズか、他の色はありますか？', romaji: 'Kore no emu saizu ka, hoka no iro wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢件有冇 M 碼或者其他顏色呀？」', cantonese_followup: '' } },
    { icon: '🚪', label: '問可唔可以試身、試身室喺邊', prompt: '問可唔可以試身、試身室喺邊', replyTurn: { emotion: 'happy', cantonese_chat: '買衫試身好正常，同店員講「試着してもいいですか」就得！', japanese_demo: '試着してもいいですか？試着室はどこですか？', romaji: 'Shichaku shite mo ii desu ka? Shichakushitsu wa doko desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問可唔可以試身呀？試身室喺邊度？」', cantonese_followup: '' } },
    { icon: '🧵', label: '問係純棉定混紡、會唔會縮水', prompt: '問係純棉定混紡、會唔會縮水', replyTurn: { emotion: 'happy', cantonese_chat: '日本買冷衫或者襯衫，可以問清楚質地同縮水問題！', japanese_demo: 'これは綿100％ですか？洗うと縮みますか？', romaji: 'Kore wa men hyaku pāsento desu ka? Arau to chijimimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢件係咪 100% 純棉？洗完會唔會縮水？」', cantonese_followup: '' } },
    { icon: '🏷️', label: '問有冇做減價或套裝優惠', prompt: '問有冇做減價或套裝優惠', replyTurn: { emotion: 'happy', cantonese_chat: '見到紅牌唔肯定折咗未，直接問店員有冇做減價！', japanese_demo: 'これはセール対象ですか？割引はありますか？', romaji: 'Kore wa sēru taishō desu ka? Waribiki wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢件有冇做減價折扣呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '問可唔可以辦理免稅退稅', prompt: '問可唔可以辦理免稅退稅', replyTurn: { emotion: 'happy', cantonese_chat: '服裝店一般買滿 5,000 円（未稅）就可以退稅，記得帶護照！', japanese_demo: '免税の手続きはできますか？', romaji: 'Menzei no tetsuzuki wa dekimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢度可唔可以辦理免稅手續呀？」', cantonese_followup: '' } },
    { icon: '🛍️', label: '問膠袋要唔要另外收費', prompt: '問膠袋要唔要另外收費', replyTurn: { emotion: 'happy', cantonese_chat: '日本好多衫舖個袋都要收費，自己有環保袋就唔使買～', japanese_demo: 'ショッピングバッグは有料ですか？', romaji: 'Shoppingu baggu wa yūryō desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問購物袋係咪要另外收費呀？」', cantonese_followup: '' } }
  ],
  shoe_shop: [
    { icon: '👟', label: '問有冇日本 23.5／26 cm 碼', prompt: '問有冇日本 23.5／26 cm 碼', replyTurn: { emotion: 'happy', cantonese_chat: '日本買鞋直接講厘米（cm）最清楚唔會計錯！', japanese_demo: 'この靴の23.5センチはありますか？', romaji: 'Kono kutsu no nijūsan ten go senchi wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢對鞋有冇 23.5 cm 呀？」', cantonese_followup: '' } },
    { icon: '↔️', label: '問有冇半碼或者寬楦款', prompt: '問有冇半碼或者寬楦款', replyTurn: { emotion: 'happy', cantonese_chat: '日本好多波鞋同皮鞋都有出寬楦款，腳板闊可以問下！', japanese_demo: 'ハーフサイズ上か、幅広のタイプはありますか？', romaji: 'Hāfu saizu ue ka, habahiro no taipu wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問有冇大半碼或者寬楦款呀？」', cantonese_followup: '' } },
    { icon: '🧦', label: '問可唔可以左右腳一齊試著', prompt: '問可唔可以左右腳一齊試著', replyTurn: { emotion: 'happy', cantonese_chat: '有時架上只擺一隻鞋，叫店員拎埋另一隻一齊試最準！', japanese_demo: '両足そろえて試着してもいいですか？', romaji: 'Ryōashi soroete shichaku shite mo ii desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問可唔可以左右兩隻一齊試著呀？」', cantonese_followup: '' } },
    { icon: '🚶', label: '問呢款行耐會唔會刮腳／偏細', prompt: '問呢款行耐會唔會刮腳／偏細', replyTurn: { emotion: 'happy', cantonese_chat: '去日本行咁多路，問清楚係咪偏細或者會唔會刮腳好實用！', japanese_demo: 'このモデルは少し小さめの作りですか？', romaji: 'Kono moderu wa sukoshi chiisame no tsukuri desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢款版型係咪少少偏細呀？」', cantonese_followup: '' } },
    { icon: '✨', label: '問有冇防水噴霧或鞋墊推介', prompt: '問有冇防水噴霧或鞋墊推介', replyTurn: { emotion: 'happy', cantonese_chat: '買新波鞋想順便保護好佢，問店員有冇防水噴霧啦！', japanese_demo: 'おすすめの防水スプレーや中敷きはありますか？', romaji: 'Osusume no bōsui supurē ya nakajiki wa arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問有冇推介嘅防水噴霧或者鞋墊呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '問退稅包裝點處理', prompt: '問退稅包裝點處理', replyTurn: { emotion: 'happy', cantonese_chat: '買完鞋最好問定免稅包裝可唔可以即刻著走！', japanese_demo: '免税で買っても、すぐ履いていいですか？', romaji: 'Menzei de katte mo, sugu haite ii desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問免稅買完可唔可以即刻著走呀？」', cantonese_followup: '' } }
  ],
  souvenir_shop: [
    { icon: '🎁', label: '問邊款最適合送畀同事分食', prompt: '問邊款最適合送畀同事分食', replyTurn: { emotion: 'happy', cantonese_chat: '買返去派畀同事，揀返最受歡迎嘅經典款就最省心！', japanese_demo: '会社のみんなに配るのに一番人気のお土産はどれですか？', romaji: 'Kaisha no minna ni kubaru no ni ichiban ninki no omiyage wa dore desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問邊款手信最受歡迎、最適合派畀公司同事呀？」', cantonese_followup: '' } },
    { icon: '📅', label: '問保存期限有幾耐、使唔使雪', prompt: '問保存期限有幾耐、使唔使雪', replyTurn: { emotion: 'happy', cantonese_chat: '生菓子通常好快到期又要雪，買之前問清楚保存方法！', japanese_demo: 'これは賞味期限がどのくらいありますか？要冷蔵ですか？', romaji: 'Kore wa shōmikigen ga dono kurai arimasu ka? Yōreizō desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢盒賞味期限有幾耐？使唔使冷藏呀？」', cantonese_followup: '' } },
    { icon: '📦', label: '問入面有冇獨立小包裝', prompt: '問入面有冇獨立小包裝', replyTurn: { emotion: 'happy', cantonese_chat: '派街坊或者派同事，最緊要係「個包装」方便衛生！', japanese_demo: '中身は一つずつ個包装になっていますか？', romaji: 'Nakami wa hitotsu zutsu kohōsō ni natte imasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問入面係咪每一件都獨立包裝㗎？」', cantonese_followup: '' } },
    { icon: '🎀', label: '問可唔可以加紙袋或送禮包裝', prompt: '問可唔可以加紙袋或送禮包裝', replyTurn: { emotion: 'happy', cantonese_chat: '送畀長輩或朋友想體面少少，可以請店員幫手包裝！', japanese_demo: 'プレゼント用に包んでもらえますか？紙袋もください。', romaji: 'Purezento yō ni tsutsunde moraemasu ka? Kamibukuro mo kudasai.', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問可唔可以幫我做送禮包裝，同埋畀個紙袋我呀？」', cantonese_followup: '' } },
    { icon: '⚠️', label: '問有冇含堅果／酒精／乳製品', prompt: '問有冇含堅果／酒精／乳製品', replyTurn: { emotion: 'happy', cantonese_chat: '如果朋友有食物敏感，買手信前記得問清楚成分！', japanese_demo: 'これにナッツやお酒は入っていますか？', romaji: 'Kore ni nattsu ya osake wa haitte imasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢盒點心有冇含堅果或者酒精呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '問滿幾多円可以免稅', prompt: '問滿幾多円可以免稅', replyTurn: { emotion: 'happy', cantonese_chat: '手信食品屬於消耗品，記得問清楚買滿幾多円免稅！', japanese_demo: 'いくら以上買うと免税になりますか？', romaji: 'Ikura ijō kau to menzei ni narimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問喺度買滿幾多錢可以辦理免稅呀？」', cantonese_followup: '' } }
  ],
  electronics_shop: [
    { icon: '⚡', label: '問呢部支唔支援 220V 海外電壓', prompt: '問呢部支唔支援 220V 海外電壓', replyTurn: { emotion: 'happy', cantonese_chat: '日本家電多數係 100V，帶返香港插電前一定要問清楚！', japanese_demo: 'これは海外の220ボルトにも対応していますか？', romaji: 'Kore wa kaigai no nihyakunijū boruto ni mo taiō shite imasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢部電器支唔支援海外 220V 電壓呀？」', cantonese_followup: '' } },
    { icon: '🛡️', label: '問有冇國際保養或日本限定款', prompt: '問有冇國際保養或日本限定款', replyTurn: { emotion: 'happy', cantonese_chat: '買高價美容儀或者相機，順便問一句有冇國際保修！', japanese_demo: 'これは国際保証が付いていますか？', romaji: 'Kore wa kokusai hoshō ga tsuite imasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢款機有冇跟國際保養㗎？」', cantonese_followup: '' } },
    { icon: '💨', label: '問風筒／捲髮棒有冇負離子溫控', prompt: '問風筒／捲髮棒有冇負離子溫控', replyTurn: { emotion: 'happy', cantonese_chat: '揀日本風筒或者捲髮棒，好多人都會問負離子功能！', japanese_demo: 'このドライヤーはマイナスイオン機能がありますか？', romaji: 'Kono doraiyā wa mainasu ion kinō ga arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢支風筒有冇負離子功能呀？」', cantonese_followup: '' } },
    { icon: '📦', label: '問而家有冇現貨、使唔使等拎', prompt: '問而家有冇現貨、使唔使等拎', replyTurn: { emotion: 'happy', cantonese_chat: '見到陳列品唔代表有現貨，記得問「新品の在庫はありますか」！', japanese_demo: 'これの新品の在庫は今ありますか？', romaji: 'Kore no shinpin no zaiko wa ima arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢部機而家有冇全新現貨呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '問免稅同消耗品要唔要分開計', prompt: '問免稅同消耗品要唔要分開計', replyTurn: { emotion: 'happy', cantonese_chat: '有時買電器又想順便買牙膏，問清楚分唔分開打包最穩陣！', japanese_demo: '家電と消耗品は分けて会計したほうがいいですか？', romaji: 'Kaden to shōmōhin wa wakete kaikei shita hō ga ii desu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問電器同消耗品係咪分開結帳好啲呀？」', cantonese_followup: '' } },
    { icon: '🔌', label: '問可唔可以幫手試開機', prompt: '問可唔可以幫手試開機', replyTurn: { emotion: 'happy', cantonese_chat: '買之前想試清楚操作正唔正常，直接問店員可唔可以試機！', japanese_demo: '電源を入れて動作確認してもらえますか？', romaji: 'Dengen o irete dōsa kakunin shite moraemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，可唔可以幫我開機確認一下操作呀？」', cantonese_followup: '' } }
  ],
  anime_toy_shop: [
    { icon: '✨', label: '問呢款限定版／景品仲有冇貨', prompt: '問呢款限定版／景品仲有冇貨', replyTurn: { emotion: 'happy', cantonese_chat: '搵唔到心水模型或者限定景品，直接拎張相問店員！', japanese_demo: 'この限定品の在庫はまだありますか？', romaji: 'Kono genteihin no zaiko wa mada arimasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢款限定品仲有冇存貨呀？」', cantonese_followup: '' } },
    { icon: '🪙', label: '問扭蛋機喺邊、可唔可以唱散銀', prompt: '問扭蛋機喺邊、可唔可以唱散銀', replyTurn: { emotion: 'happy', cantonese_chat: '扭蛋唔夠 100 円銀仔？直接行去櫃台講「両替」就得！', japanese_demo: 'すみません、100円玉に両替していただけますか？', romaji: 'Sumimasen, hyakuendama ni ryōgae shite itadakemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，可唔可以幫我唱散 100 円銀仔呀？」', cantonese_followup: '' } },
    { icon: '🎲', label: '問呢盒係盲盒定可以揀款', prompt: '問呢盒係盲盒定可以揀款', replyTurn: { emotion: 'happy', cantonese_chat: '驚抽唔中自己想要嘅角色，問清楚係咪隨機盲盒！', japanese_demo: 'これはランダムですか？選べますか？', romaji: 'Kore wa randamu desu ka? Erabemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問呢盒係隨機盲盒定係可以揀款呀？」', cantonese_followup: '' } },
    { icon: '🔍', label: '問盒角有冇花、可唔可以揀盒', prompt: '問盒角有冇花、可唔可以揀盒', replyTurn: { emotion: 'happy', cantonese_chat: '儲盒控最怕盒角壓凹，禮貌咁問店員有冇另一盒靚啲！', japanese_demo: '箱が少しへこんでいるので、別のと交換してもらえますか？', romaji: 'Hako ga sukoshi hekonde iru node, betsu no to kōkan shite moraemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「因為個盒少少凹咗，請問可唔可以換過另一盒呀？」', cantonese_followup: '' } },
    { icon: '📦', label: '問可唔可以留起／包防撞保護', prompt: '問可唔可以留起／包防撞保護', replyTurn: { emotion: 'happy', cantonese_chat: '驚塞入行李箱壓花隻模型？可以請店員幫手包泡泡紙！', japanese_demo: '割れないようにプチプチで包んでいただけますか？', romaji: 'Warenai yō ni puchipuchi de tsutsunde itadakemasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「唔該，可唔可以幫我包層泡泡紙防撞呀？」', cantonese_followup: '' } },
    { icon: '🧾', label: '問會員積分或者退稅點計', prompt: '問會員積分或者退稅點計', replyTurn: { emotion: 'happy', cantonese_chat: '買模型咁易爆預算，記得問埋遊客有冇退稅或者儲分！', japanese_demo: '免税はできますか？ポイントカードは作れますか？', romaji: 'Menzei wa dekimasu ka? Pointo kādo wa tsukuremasu ka?', kana_units: [], cantonese_meaning: '【對外丁寧語】「請問可唔可以辦免稅？可唔可以整會員積分卡呀？」', cantonese_followup: '' } }
  ]
};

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
