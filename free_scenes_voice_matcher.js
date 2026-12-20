// free_scenes_voice_matcher.js
// Misaki App v2.1.28 — 8 個自由切換場景語音判定（流暢模式：命中 1 個核心詞或容錯近音詞即過關）

(function () {
  function katakanaToHira(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
  }

  window.MISAKI_FREE_SCENE_VOICE_RULES = {
    unagi_shop: {
      core: ['うな重', 'ひつまぶし', '山椒', '何分', '上'],
      fuzzy: ['うなぎ', 'うなじゅう', 'さんしょう', 'じかん', 'なみ', 'とくじょう']
    },
    sushi_shop: {
      core: ['わさび抜き', 'いくら', 'お会計', '軍艦', '回転寿司'],
      fuzzy: ['さびぬき', 'わさび', 'すし', 'かいけい', 'さら', 'かん']
    },
    ramen_shop: {
      core: ['かた', '替玉', '替え玉', 'トッピング', '濃い'],
      fuzzy: ['かため', 'ばりかた', 'かえだま', 'あじ', 'めん', 'うすめ']
    },
    apparel_shop: {
      core: ['試着', 'サイズ', '色違い', '免税'],
      fuzzy: ['しちゃく', 'さいず', 'いろ', 'めんぜい', 'えむ', 'える']
    },
    shoe_shop: {
      core: ['センチ', 'きつい', 'ぴったり', 'ハーフサイズ'],
      fuzzy: ['せんち', 'ちいさい', 'おおきい', 'ゆるい', 'くつ']
    },
    souvenir_shop: {
      core: ['賞味期限', '小分け', '日持ち', '限定'],
      fuzzy: ['しょうみ', 'こわけ', 'おみやげ', 'はこ', 'ふくろ']
    },
    electronics_shop: {
      core: ['電圧', '海外', '保証', '免税'],
      fuzzy: ['でんあつ', 'かいがい', 'ほしょう', 'たいおう', 'めんぜい']
    },
    anime_toy_shop: {
      core: ['両替', '在庫', '未開封', '中古', '限定'],
      fuzzy: ['りょうがえ', 'ざいこ', 'ちゅうこ', 'みかいふう', 'がちゃ']
    }
  };

  window.evaluateFreeSceneVoiceMatch = function (sceneKey, transcript) {
    var rule = window.MISAKI_FREE_SCENE_VOICE_RULES[sceneKey];
    if (!rule) return false;
    var raw = String(transcript || '').trim();
    if (!raw) return false;
    var clean = raw.replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    var hira = katakanaToHira(clean);

    var allKeywords = rule.core.concat(rule.fuzzy);
    for (var i = 0; i < allKeywords.length; i++) {
      var kw = String(allKeywords[i] || '').toLowerCase();
      var kwHira = katakanaToHira(kw);
      if (clean.indexOf(kw) !== -1 || hira.indexOf(kwHira) !== -1) {
        return true;
      }
    }
    return false;
  };
})();
