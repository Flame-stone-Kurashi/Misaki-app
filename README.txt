Misaki App v2.1.29 — 完整 8 個自由切換場景整合包
===================================================

包含檔案：
1. index.html          — 已升至版本 2.1.29，載入 free_scenes.js + vocab patch + voice matcher
2. sw.js               — 已升至 misaki-app-cache-v2.1.29，快取清單已同步
3. app.js              — 已整合：
   - 獨立 windowless 無窗室內判斷（自由切換場景不套用黃昏濾鏡／夜景圖）
   - 地點彈窗雙分頁：「🗺️ 主線地點 (12)」vs「🏪 自由切換 (8)」
   - 自由切換不推進 2 小時遊戲時間，並內建營業時間檢查與重訪問候
   - 若專屬背景圖 bg_free_*.jpg 尚未上傳，會自動回退至現有室內背景圖（bg_6.jpg / bg_8.jpg / bg_4.jpg）
4. free_scenes.js      — 8 個自由切換場景資料定義（餐飲 3＋購物 5）
5. free_scenes_vocab_patch.js   — 32 條 MISAKI_VOCAB_DICT 擴充詞條
6. free_scenes_voice_matcher.js — 流暢模式語音判定函式

部署方式：直接將以上 6 個檔案覆蓋上 GitHub Pages Repo 即可。
