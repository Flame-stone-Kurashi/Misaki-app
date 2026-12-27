// free_scenes_vocab_patch.js
// Misaki App v2.2.6 — 新場景詞彙補充
(function () {
  if (!window.MISAKI_VOCAB_DICT) window.MISAKI_VOCAB_DICT = {};
  Object.assign(window.MISAKI_VOCAB_DICT, {
    '飼育員': { speakText: '飼育員', units: [['飼', 'shii'], ['育', 'ku'], ['員', 'in']], desc: '動物園飼養員（しいくいん）。' },
    '海風': { speakText: '海風', units: [['海', 'umi'], ['風', 'kaze']], desc: '海風（うみかぜ）。' },
    '御籤': { speakText: 'おみくじ', units: [['お', 'o'], ['み', 'mi'], ['く', 'ku'], ['じ', 'ji']], desc: '神社／寺院抽籤（おみくじ）。' },
    '展望台': { speakText: '展望台', units: [['展望', 'tenbō'], ['台', 'dai']], desc: '觀景／展望台（てんぼうだい）。' }
  });
})();
