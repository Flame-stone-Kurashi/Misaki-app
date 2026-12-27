// free_scenes_voice_matcher.js
// Misaki App v2.2.6 — 8 個自由切換場景語音判定（超寬鬆模式：命中 1 個音節／關鍵字即過關）

(function () {
  function katakanaToHira(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
  }

  function extractSyllableTokens(romaji) {
    var s = String(romaji || '').toLowerCase().replace(/[^a-zāīūēō]/g, ' ');
    var parts = s.split(/\s+/).filter(Boolean);
    var tokens = [];
    parts.forEach(function (p) {
      if (p.length >= 2) tokens.push(p);
      var m = p.match(/(?:sh|ch|ts|ky|gy|ny|hy|my|ry|by|py)?[aeiou][āīūēō]?/g);
      if (m) {
        m.forEach(function (syl) {
          if (syl.length >= 2) tokens.push(syl);
        });
      }
    });
    return tokens;
  }

  window.MISAKI_FREE_SCENE_VOICE_RULES = {
    unagi_shop: {
      core: ['うな重', 'ひつまぶし', '山椒', '何分', '上'],
      fuzzy: ['うなぎ', 'うなじゅう', 'さんしょう', 'じかん', 'なみ', 'とくじょう', 'う', 'な', 'じゅう', 'うえ']
    },
    sushi_shop: {
      core: ['わさび抜き', 'いくら', 'お会計', '軍艦', '回転寿司'],
      fuzzy: ['さびぬき', 'わさび', 'すし', 'かいけい', 'さら', 'かん', 'わ', 'さ', 'び', 'ぬ', 'き']
    },
    ramen_shop: {
      core: ['かた', '替玉', '替え玉', 'トッピング', '濃い'],
      fuzzy: ['かため', 'ばりかた', 'かえだま', 'あじ', 'めん', 'うすめ', 'か', 'た', 'め', 'めん']
    },
    apparel_shop: {
      core: ['試着', 'サイズ', '色違い', '免税'],
      fuzzy: ['しちゃく', 'さいず', 'いろ', 'めんぜい', 'えむ', 'える', 'し', 'ちゃ', 'く']
    },
    shoe_shop: {
      core: ['センチ', 'きつい', 'ぴったり', 'ハーフサイズ'],
      fuzzy: ['せんち', 'ちいさい', 'おおきい', 'ゆるい', 'くつ', 'せ', 'ん', 'ち']
    },
    souvenir_shop: {
      core: ['賞味期限', '小分け', '日持ち', '限定'],
      fuzzy: ['しょうみ', 'こわけ', 'おみやげ', 'はこ', 'ふくろ', 'しょ', 'う', 'み']
    },
    electronics_shop: {
      core: ['電圧', '海外', '保証', '免税', 'モバイルバッテリー'],
      fuzzy: ['でんあつ', 'かいがい', 'ほしょう', 'たいおう', 'めんぜい', 'ばってりー', 'もばいる', 'でん']
    },
    anime_toy_shop: {
      core: ['両替', '在庫', '未開封', '中古', '限定'],
      fuzzy: ['りょうがえ', 'ざいこ', 'ちゅうこ', 'みかいふう', 'がちゃ', 'りょ', 'う', 'が', 'え']
    }
  };

  window.evaluateFreeSceneVoiceMatch = function (sceneKey, transcript, extraRomaji) {
    var rule = window.MISAKI_FREE_SCENE_VOICE_RULES[sceneKey];
    var raw = String(transcript || '').trim();
    if (!raw) return false;
    var clean = raw.replace(/[\s、。！？!?・，,]/g, '').toLowerCase();
    var hira = katakanaToHira(clean);

    if (rule) {
      var allKeywords = rule.core.concat(rule.fuzzy);
      for (var i = 0; i < allKeywords.length; i++) {
        var kw = String(allKeywords[i] || '').toLowerCase();
        var kwHira = katakanaToHira(kw);
        if (clean.indexOf(kw) !== -1 || hira.indexOf(kwHira) !== -1) {
          return true;
        }
      }
    }

    // 單字挑戰超寬鬆音節比對：命中 1 個音節／假名即計過關
    var kanaChars = hira.match(/[\u3040-\u309f]/g) || [];
    if (kanaChars.length >= 1) return true;

    var sylTokens = extractSyllableTokens(extraRomaji);
    for (var j = 0; j < sylTokens.length; j++) {
      if (clean.indexOf(sylTokens[j]) !== -1) return true;
    }

    return false;
  };
})();
